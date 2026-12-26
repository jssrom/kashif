// Whole conversations, "new this month" data, and phone-number-only checks
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const K = require("../src/engine.js");
const { LANGS } = require("../src/i18n.js");

const IOS = `[20/12/2026, 10:15:32] Sara: Hi, is this David?
[20/12/2026, 10:16:01] Me: No, wrong number
[20/12/2026, 10:16:40] Sara: Oh sorry! Nice to meet you anyway. Where are you from?
[21/12/2026, 09:02:11] Me: Muscat
[22/12/2026, 21:30:05] Sara: My uncle taught me crypto trading, I made 300% profit this month. You can invest too, start with 500 USDT`;
const ANDROID = `20/12/2026, 10:15 - +44 7700 900123: Hello
20/12/2026, 10:16 - Ali: who is this?
20/12/2026, 10:20 - +44 7700 900123: Nice to meet you. I work in HR. Part time job, earn 50 USD daily, contact me on Telegram`;
const ARABIC = `[٢٠‏/١٢‏/٢٠٢٦، ١٠:١٥:٣٢ م] سارة: مرحبا
[٢٠‏/١٢‏/٢٠٢٦، ١٠:١٦:٠١ م] أحمد: من معي؟
[٢٢‏/١٢‏/٢٠٢٦، ٩:٣٠:٠٥ م] سارة: عندي فرصة استثمار مضمونة بأرباح ٣٠٪ شهريا، تبي تستثمر معي؟`;
const COPIED = `[10:15 PM, 12/20/2026] Sara: Hello
[10:16 PM, 12/20/2026] Me: hi, who is this?
[10:17 PM, 12/20/2026] Sara: let us invest in crypto together, guaranteed profit every week`;
const FAMILY = `[20/12/2026, 10:15:32] Mum: Good morning
[20/12/2026, 10:16:01] Me: Morning!
[20/12/2026, 10:16:40] Mum: Dinner at 8, bring bread`;

test("chats exported or copied from WhatsApp are split into messages", () => {
  for (const [chat, n] of [[IOS, 5], [ANDROID, 3], [ARABIC, 3], [COPIED, 3], [FAMILY, 3]]) {
    const c = K.parseChat(chat);
    assert.ok(c, chat.slice(0, 30));
    assert.strictEqual(c.messages.length, n);
    assert.strictEqual(c.senders, 2);
  }
  assert.strictEqual(K.parseChat(ARABIC).messages[2].who, "سارة");
  assert.strictEqual(K.parseChat("Meeting at 10:30 - Room 4: bring laptops\nok\nthanks"), null);
  assert.strictEqual(K.parseChat("one line only"), null);
});

test("a chat that goes from a wrong number or a stranger's hello to money is flagged as a whole", () => {
  for (const chat of [IOS, ANDROID, ARABIC, COPIED]) {
    const r = K.check(chat);
    assert.strictEqual(r.level, "danger", chat.slice(0, 40));
    assert.strictEqual(r.reasons[0].id, "chat-escalation");
    assert.ok(r.chat && r.chat.messages >= 3);
  }
  const fam = K.check(FAMILY);
  assert.strictEqual(fam.level, "unclear");
  assert.ok(!fam.reasons.some((x) => x.id === "chat-escalation"));
});

test("the family warning for a chat quotes the messages, not dates and names", () => {
  const w = K.warningText(IOS, "https://x/");
  assert.ok(!/20\/12\/2026|Sara:/.test(w), w);
  assert.ok(w.includes("crypto"), w);                         // the message that raised the sign
  assert.ok(!/Muscat|wrong number/.test(w), w);              // and none of the others
});

test("'new this month' has every item in all six languages, and its guides exist", () => {
  const ctx = { self: {} }; vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "src/alerts.js"), "utf8"), ctx);
  const A = ctx.self.KashifAlerts;
  assert.match(A.month, /^\d{4}-\d{2}$/);
  assert.ok(A.items.length >= 3 && A.items.length <= 8);
  for (const it of A.items) {
    for (const l of LANGS) assert.ok(Array.isArray(it.text[l]) && it.text[l].length === 2 && it.text[l][0] && it.text[l][1], l);
    if (it.guide) assert.ok(fs.existsSync(path.join(__dirname, "..", "guides", it.guide, "index.html")), it.guide);
  }
});
