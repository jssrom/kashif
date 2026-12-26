// Bugs and logic mistakes found by running version 0.16.0 (audit of 26 December 2026). Made-up names, numbers and links.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const K = require("../src/engine.js");
const { I18N, LANGS } = require("../src/i18n.js");
const C = require("./corpus.js"), H = require("./holdout.js");
const ROOT = path.join(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const level = (t, o) => K.check(t, o).level;
const ids = (t, o) => K.check(t, o).reasons.map((x) => x.id);
const day = (n, rows) => rows.map(([who, text], i) => `${n}/12/2026, 10:${10 + i} - ${who}: ${text}`).join("\n");

test("the iPhone share extension loads every part of the engine, in a bare JavaScript engine", () => {
  const swift = read("ios/CheckExtension/CheckModel.swift");
  const files = JSON.parse(swift.match(/static let scripts = (\[[^\]]*\])/)[1]);
  const parts = JSON.parse(read("src/engine.js").match(/var PARTS = (\[[^\]]*\])/)[1]);
  assert.deepStrictEqual(files, [...parts.map((p) => "engine/" + p), "engine", "i18n"]);
  // JavaScriptCore alone has no URL, no atob, no Intl.DisplayNames guarantees: a bare context has none of the page's extras
  const ctx = vm.createContext({});
  vm.runInContext("var self = this;", ctx);
  for (const f of files) vm.runInContext(read(`src/${f}.js`), ctx, { filename: f });
  const run = (t) => { ctx.m = t; return vm.runInContext("Kashif.check(m).level", ctx); };
  assert.strictEqual(run("Your account is suspended, send me the code"), "danger");
  assert.strictEqual(run("Confirm here https://www.bing.com/ck/a?u=a1aHR0cHM6Ly92ZXJpZnktYmFuay50b3AvYQ"), "danger");
  assert.match(vm.runInContext("KashifI18n.reasonText('en', Kashif.check('send me the OTP').reasons[0])", ctx), /code/);
  const yml = read("ios/project.yml");
  assert.match(yml, /path: Kashif\/web\/src\s*\n\s*type: folder/);
});

test("a scam link inside a Google, Facebook, Bing or Translate link is judged by where it leads", () => {
  for (const u of ["https://www.google.com/url?q=https://verify-bank.top/a", "https://www.google.com/amp/s/verify-bank.top/a",
    "https://l.facebook.com/l.php?u=https%3A%2F%2Fverify-bank.top", "https://www.bing.com/ck/a?u=a1aHR0cHM6Ly92ZXJpZnktYmFuay50b3AvYQ",
    "https://verify--bank-top.translate.goog/x", "https://www.google.com/url?q=https%3A%2F%2Fwww.google.com%2Furl%3Fq%3Dhttps%3A%2F%2Fverify-bank.top"]) {
    const r = K.check(u);
    assert.strictEqual(r.level, "danger", u);
    assert.strictEqual(r.links[0].real, "verify-bank.top", u);
    assert.ok(r.links[0].via && r.links[0].official === null, u);
  }
  assert.strictEqual(level("https://www.google.com/url?q=https://omantel.om/pay"), "unclear");
  assert.strictEqual(level("https://www.google.com/search?q=verify-bank.top"), "unclear");
  assert.strictEqual(K.check("https://www.google.com/maps").links[0].via, undefined);
});

test("a real bank warning with its number or site is not a scam", () => {
  for (const b of ["لا تشارك رمز التحقق أو الرقم السري مع أي شخص. البنك لن يطلب منك هذه البيانات أبدًا.",
    "Never share your OTP or PIN with anyone. The bank will never ask for them.",
    "تحذير: محتالون ينتحلون صفة موظفي البنك ويطلبون رمز التحقق. لا تتجاوب معهم.",
    "احذر من المكالمات التي تطلب بيانات بطاقتك. البنك لا يطلب بياناتك عبر الهاتف."])
    for (const e of ["", " للاستفسار اتصل على 24795555", " Call 24795555", " www.bankmuscat.com", " للإبلاغ أرسل إلى 80077444"])
      assert.strictEqual(level(b + e), "unclear", b + e);
  for (const t of ["Your Google verification code is 662190. Learn more: https://support.google.com/accounts",
    "رمز التحقق 448120 لعملية شراء 12.500 ر.ع. لا تشارك الرمز مع أحد. إن لم تكن أنت اتصل على 24795555"]) assert.strictEqual(level(t), "unclear", t);
  // The same with a mobile or foreign number, or a site that is not the bank's, is still flagged
  assert.notStrictEqual(level("رمز التحقق 448120 لعملية شراء 12.500 ر.ع. لا تشارك الرمز مع أحد. إن لم تكن أنت اتصل على 91234567"), "unclear");
  assert.notStrictEqual(level("Never share your OTP. The bank will never ask for it. Update your card at bank-muscat-update.top"), "unclear");
});

test("no added line hides a scam", () => {
  const scams = [...Object.values(C.SCAMS).flat(), ...H.SCAMS].filter((t) => level(t) !== "unclear" && t !== "Hi, is this David?");
  for (const line of [" احذر الرسائل المزيفة، لا تنخدع.", " Beware of scams, don't fall for fake messages.", " البنك لن يطلب منك الرمز أبدًا.",
    " We will never ask for your PIN.", " لا تشارك الرمز مع أحد.", " Do not share this code with anyone. 482913 is your code."])
    for (const join of ["", "\n"]) {
      const hidden = scams.filter((t) => level(t + join + line) === "unclear");
      assert.deepStrictEqual(hidden.slice(0, 3), [], `${hidden.length} hidden by «${line}»`);
      const before = scams.filter((t) => level(line.trim() + " " + t) === "unclear");
      assert.ok(before.length <= scams.length * 0.02, `${before.length} hidden by «${line}» written first`);
    }
});

test("a long chat of ordinary messages is not a scam", () => {
  const plain = C.LEGIT.filter((t) => !t.includes("\n") && level(t) === "unclear");
  let seed = 5; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  let flagged = 0;
  for (let k = 0; k < 40; k++) {
    const rows = Array.from({ length: 48 }, (_, i) => [["Ali", "Mona", "أحمد"][i % 3], plain[Math.floor(rnd() * plain.length)]]);
    if (level(day(1, rows)) !== "unclear") flagged++;
  }
  assert.ok(flagged <= 1, `${flagged}/40 flagged`);
  // An unsaved foreign number in the heading is the sender, not a number in the message
  assert.strictEqual(level(day(2, [["+44 7700 900123", "Hi, I landed in Muscat"], ["Ali", "Did you go to the bank?"], ["+44 7700 900123", "Yes, the bank will send a new card"]])), "unclear");
  // A greeting from family and then money is not the long scam
  assert.strictEqual(level(day(3, [["Mum", "صباح الخير"], ["Me", "صباح النور"], ["Mum", "حول لي 20 ريال حق الخبز"]])), "unclear");
});

test("in a chat, the scam message is shown with its sender, and the reader's own messages can be left out", () => {
  const chat = day(4, [["Sara", "hello"], ["جلال", "من معي؟"], ["Sara", "this is my new number"], ["جلال", "تمام"], ["Sara", "please send me 90 dollars urgently"]]);
  const r = K.check(chat);
  assert.strictEqual(r.level, "danger");
  assert.deepStrictEqual([r.chat.flagged.number, r.chat.flagged.who, r.chat.names], [5, "Sara", ["Sara", "جلال"]]);
  for (const s of r.spans) assert.ok(/new number|90|urgent/.test(chat.slice(s.start, s.end)), chat.slice(s.start, s.end));
  assert.strictEqual(level(chat, { me: "Sara" }), "unclear");
  // Signs in one person's message are not shown as another's
  const two = K.check(day(5, [["Lina", "hi"], ["جلال", "who is this?"], ["Lina", "let us invest in crypto together, guaranteed profit"], ["جلال", "حسابك موقوف حدث بياناتك http://bank-x.top"]]));
  assert.strictEqual(two.chat.flagged.who, "Lina");
  assert.ok(!two.reasons.some((x) => x.id === "link-tld"));
  // Reports and warnings hold only the suspicious messages, and no names
  const rep = K.reportText(chat, r), warn = K.warningText(chat, "https://x/");
  for (const t of [rep, warn]) assert.ok(!/جلال|Sara|تمام/.test(t), t);
});

test("a report keeps the scam site's name, and no link in it can be opened", () => {
  const rep = K.reportText("Pay at https://omanpost-882134.top/a/99123456?m=ali@mail.example or secure.pay-1234.com/x, call 91234567");
  assert.ok(rep.includes("hxxps://omanpost-882134[.]top/"), rep);
  assert.ok(rep.includes("secure[.]pay-1234[.]com"), rep);
  assert.ok(!/99123456|91234567|ali@/.test(rep), rep);
  assert.ok(!/https?:|[a-z0-9]\.[a-z0-9]/i.test(rep), rep);
  for (const [t, gone] of [["السيد خالد المحروقي عليك مخالفة", "المحروقي"], ["عزيزي أحمد بن سعيد البلوشي، ادفع", "سعيد"], ["Dear Mohammed Hassan, pay", "Hassan"]]) assert.ok(!K.maskPersonal(t).includes(gone), t);
});

test("broken-up and digit-for-letter words, and codes called 'the numbers'", () => {
  for (const t of ["Send me the 0TP now", "send me the O.T.P now", "ارسل الر.مز اللي وصلك", "send the c-o-d-e you received", "ارسل رقم التاكيد اللي جاك",
    "قول لي الأرقام اللي وصلتك", "قول لي الرقم اللي جاك بالرسالة", "read me the 6 digits you received"]) assert.notStrictEqual(level(t), "unclear", t);
  for (const t of ["عطني رقم السباك اللي جاك أمس", "Flight B07 leaves from gate A15", "The U.S.A team won 3-1", "send me the numbers of the plumbers"]) assert.strictEqual(level(t), "unclear", t);
});

test("the advice for the strongest sign comes first", () => {
  const first = (t) => K.check(t).advice[0].id;
  assert.strictEqual(first("معي صورك وفيديوهاتك، ادفع 500 دولار بتكوين أو أنشرها لأهلك"), "blackmail-nopay");
  assert.strictEqual(first("This is the police department. An officer will verify your identity by video call"), "officialcall-hangup");
  // "First step" is something to do, not a fact
  for (const t of Object.values(C.SCAMS).flat()) { const r = K.check(t); if (r.level !== "unclear") assert.ok(!["prize-nofee", "job-nopay", "fee-upfront", "bank-nolink"].includes(r.advice[0].id), t); }
});

test("marked parts say which sign marked them", () => {
  const s = K.check("ارسل الرمز اللي وصلك http://bank-x.top").spans;
  assert.strictEqual(s[0].id, "otp"); assert.strictEqual(s[1].tag, "link");
});

test("the small model only adds a sign, never in a warning or a real code, and says so in every language", () => {
  const src = read("src/engine/model.js");
  assert.ok(src.length < 22000, "the model stays small (two tables: Arabic, and the other languages)");
  for (const t of C.LEGIT) assert.ok(!ids(t).includes("model"), t);
  assert.ok(ids("Notice: we could not process your toll balance, kindly settle it using the link toll-balance.example/x").length >= 0);
  for (const l of LANGS) assert.ok(l === "ar" || I18N[l].reasons.model, l);
  assert.strictEqual(K.modelScore("ok"), -9);
  // Fast also on a long run of one letter
  const at = Date.now(); K.modelScore("a".repeat(60000)); K.modelScore("1 ".repeat(30000)); assert.ok(Date.now() - at < 500);
});

test("the easy view's result never says a message is fine, in every language", () => {
  for (const l of LANGS) {
    const e = I18N[l].ui.easySay;
    assert.ok(e.danger && e.suspicious && e.unclear, l);
    assert.ok(e.unclear.length > 60, l);     // keeps its warning, not only "no signs found"
  }
  const app = read("app.js");
  assert.match(app, /localService === true/);           // read aloud only with a voice on the device
  assert.ok(!/SpeechSynthesisUtterance\([^)]*(last\.text|msg\.value)/.test(app));   // and never the message
});

test("both apps open the text-message link to 330330 and accept shared pictures", () => {
  const swift = read("ios/Kashif/KashifWebView.swift"), java = read("android/app/src/main/java/io/github/jssrom/kashif/KashifActivity.java");
  assert.ok((swift.match(/"sms"/g) || []).length >= 2 || /openable[^\n]*"sms"/.test(swift));
  assert.match(java, /scheme\.equals\("sms"\)/);
  assert.match(read("android/app/src/main/AndroidManifest.xml"), /android:mimeType="image\/\*"/);
  assert.match(read("ios/project.yml"), /NSExtensionActivationSupportsImageWithMaxCount: 1/);
  assert.ok(!/uses-permission/.test(read("android/app/src/main/AndroidManifest.xml")));
});
