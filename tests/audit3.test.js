// One test for each scam the third check missed (December 2026)
const test = require("node:test");
const assert = require("node:assert");
const K = require("../src/engine.js");
const level = (t) => K.check(t).level;
const ids = (t) => K.check(t).reasons.filter((x) => x.weight > 0).map((x) => x.id);
const hosts = (t) => K.check(t).links.map((l) => l.host);

test("a link written with a spaced-out dot is found and marked as disguised", () => {
  for (const [t, host] of [["حسابك موقوف ادخل على bankmuscat-update . xyz", "bankmuscat-update.xyz"],
                           ["pay at omanpost-fee .top/pay", "omanpost-fee.top"],
                           ["ادفع على omanpost-fee\n.top/pay", "omanpost-fee.top"],
                           ["visit secure-pay  .  com now", "secure-pay.com"]]) {
    assert.deepStrictEqual(hosts(t), [host], t);
    assert.ok(ids(t).includes("link-obfuscated"), t);
  }
  assert.strictEqual(level("حسابك موقوف ادخل على bankmuscat-update . xyz"), "danger");
});

test("ordinary sentences with a spaced-out full stop are not links", () => {
  for (const t of ["Good morning team . ok see you at 9", "See you at the office . Co-workers are waiting",
                   "Thanks guys . live tonight at 8", "The price is 12 . 500 OMR", "The meeting ended. com back tomorrow",
                   "I am at home . win or lose we celebrate", "ok . om"])
    assert.deepStrictEqual([hosts(t).length, level(t)], [0, "unclear"], t);
});

test("full-width letters in a link are read the way the browser reads them", () => {
  assert.deepStrictEqual(hosts("تم إيقاف بطاقتك، فعّلها من ｂｉｔ.ｌｙ/x9"), ["bit.ly"]);
  assert.ok(ids("تم إيقاف بطاقتك، فعّلها من ｂｉｔ.ｌｙ/x9").includes("link-obfuscated"));
});

test("a job offer that says 'Contact on Telegram' (without me or us) is caught", () => {
  const t = "Hey, are you free for a remote part-time job? Earn 30-50 USD daily liking YouTube videos. Contact on Telegram";
  assert.strictEqual(level(t), "danger");
  assert.ok(ids(t).includes("chat-redirect"));
  // how apps announce a new message is not a request to move the chat
  assert.ok(!ids("You have a new message on WhatsApp from Mum").includes("chat-redirect"));
});

test("a fake telecom regulator that threatens your SIM and asks for the code is likely a scam", () => {
  for (const t of ["مرحبا، أنا موظف في هيئة الاتصالات، شريحتك ستتوقف خلال ساعة ما لم تؤكد هويتك. أرسل لي الرمز اللي وصلك",
                   "Telecom Regulatory Authority: your SIM will be suspended today. Send us the verification code you received"]) {
    assert.strictEqual(level(t), "danger", t);
    assert.ok(ids(t).includes("gov-asks-code"), t);
  }
  // the regulator's own warning stays a warning
  assert.strictEqual(level("هيئة تنظيم الاتصالات تحذر: لا تشارك رمز التحقق مع أي شخص"), "unclear");
});
