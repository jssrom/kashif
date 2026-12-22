// Awkward input: odd types, odd characters, odd phone exports, and inputs crafted to be slow.
// Nothing may throw, freeze, or quote personal details.
const test = require("node:test");
const assert = require("node:assert");
const K = require("../src/engine.js");
const O = require("../src/ocr-prep.js");

const fast = (name, fn, ms = 1500) => {
  const t0 = process.hrtime.bigint(); fn();
  const took = Number(process.hrtime.bigint() - t0) / 1e6;
  assert.ok(took < ms, `${name} took ${took.toFixed(0)} ms`);
};

test("odd values never throw and come out unclear", () => {
  const odd = [null, undefined, 42, 0, true, {}, [], "", "   ", "\n\n\n", "\uD800", "\uDFFF\uD800", "\u0000abc\u0000",
    "\u202Eevil\u202C", "\uFEFF", "🔴".repeat(50), "👨‍👩‍👧‍👦", "ـــــ", "\u0627\u0651\u064E", "<img src=x onerror=alert(1)>", "${7*7}{{7*7}}"];
  for (const v of odd) {
    const r = K.check(v);
    assert.ok(["unclear", "safe"].includes(r.level), JSON.stringify(v) + " → " + r.level);
    assert.strictEqual(typeof K.warningText(v, ""), "string");
    assert.strictEqual(typeof K.maskPersonal(v), "string");
    assert.strictEqual(typeof O.cleanOcr(v), "string");
    K.parseChat(v);
  }
});

test("inputs crafted to be slow are fast in the newer parts too", () => {
  const A = "A".repeat(100000), a = "a".repeat(100000);
  fast("names after a greeting", () => K.maskPersonal("Dear " + A));
  fast("a long address-like run", () => K.maskPersonal(a + "@" + a));
  fast("many digits", () => K.maskPersonal("1 ".repeat(100000)));
  fast("Arabic greeting run", () => K.maskPersonal("عزيزي ".repeat(30000)));
  fast("a chat line with no colon", () => K.parseChat("[1/1/2026, 1:11] " + a + "\n".repeat(3)));
  fast("thousands of chat lines", () => K.check(Array.from({ length: 6000 }, (_, i) => `[20/12/2026, 10:${String(i % 60).padStart(2, "0")}:00] P${i % 3}: message ${i}`).join("\n")));
  fast("a chat full of scam lines", () => K.check(Array.from({ length: 3000 }, () => "[20/12/2026, 10:00] X: invest in crypto, guaranteed profit, contact on Telegram").join("\n")));
  fast("spaced link starts", () => O.cleanOcr("h t t p s : / / ".repeat(20000)));
  fast("spaced dots", () => O.cleanOcr("a .".repeat(50000)));
  fast("noise-only lines", () => O.cleanOcr("1 2 3\n".repeat(50000)));
});

test("chats exported on iPhone (narrow spaces before PM) or on Windows (\\r\\n) are read the same", () => {
  const lines = ["Hi, is this David?", "No, wrong number", "You can invest in crypto too, start with 500 USDT"];
  const who = ["Sara", "Me", "Sara"];
  const variants = [
    lines.map((l, i) => `[20/12/2026, 10:1${i}:32\u202fPM] ${who[i]}: ${l}`).join("\r\n"),
    lines.map((l, i) => `12/20/26, 10:1${i}\u202fPM - ${who[i]}: ${l}`).join("\n"),
    lines.map((l, i) => `20/12/2026, 22:1${i} - ${who[i]}: ${l}`).join("\r\n"),
    lines.map((l, i) => `\u200e[20/12/2026, 10:1${i}:32 PM] ${who[i]}: ${l}`).join("\n")
  ];
  for (const v of variants) {
    const c = K.parseChat(v);
    assert.ok(c, v.slice(0, 40));
    assert.deepStrictEqual(c.messages.map((m) => m.who), who, v.slice(0, 40));
    assert.deepStrictEqual(c.messages.map((m) => m.text), lines);
    assert.strictEqual(K.check(v).reasons[0].id, "chat-escalation");
  }
});

test("WhatsApp's own notes in a chat are not messages", () => {
  const chat = ["Hello", "\u200eimage omitted", "<Media omitted>", "This message was deleted", "who is this?", "تم حذف هذه الرسالة", "nice to meet you, let us invest together"]
    .map((l, i) => `[20/12/2026, 10:1${i}:00] ${i % 2 ? "Me" : "Sara"}: ${l}`).join("\n");
  const c = K.parseChat(chat);
  assert.deepStrictEqual(c.messages.map((m) => m.text), ["Hello", "who is this?", "nice to meet you, let us invest together"]);
});

test("a message written over several lines in a chat stays one message", () => {
  const c = K.parseChat("[20/12/2026, 10:15:32] Sara: Hi\nthis is a second line\n[20/12/2026, 10:16:01] Me: who\n[20/12/2026, 10:17:01] Sara: ok");
  assert.strictEqual(c.messages[0].text, "Hi\nthis is a second line");
});

test("a chat-like list that is not a chat (a timetable, a log) is not treated as one", () => {
  for (const t of ["Meeting at 10:30 - Room 4: bring laptops\nok\nthanks",
    "10:00 Breakfast\n12:30 Lunch: rice\n19:00 Dinner",
    "Error at 12/20/2026 10:15: disk full\nretry\nok"]) assert.strictEqual(K.parseChat(t), null, t);
});

test("hidden direction marks and invisible letters in a link do not hide it", () => {
  for (const t of ["Your card is blocked, verify at https://bank\u200b-verify.top/login",
    "Your card is blocked, verify at \u200ehttps://bank-verify.top/login\u200f",
    "Your card is blocked, verify at https://bank-verify.top/login\u00a0now"]) {
    assert.strictEqual(K.check(t).level, "danger", JSON.stringify(t));
  }
});

test("the report and the family warning never quote an email, a long number or a greeted name", () => {
  const t = "Dear Fatima, your account 0012 3456 7890 is frozen. Reply to help.desk@bank-verify.top or call +968 9123 4567. Pay 25 OMR.";
  for (const out of [K.maskPersonal(t), K.warningText(t, "")]) {
    for (const hidden of ["Fatima", "3456", "help.desk", "9123"]) assert.ok(!out.includes(hidden), hidden + " in " + out);
  }
  assert.ok(K.maskPersonal(t).includes("25 OMR"));
});
