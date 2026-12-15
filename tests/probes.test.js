// The probe table from the v0.4 review: each message must give the expected result.
const test = require("node:test");
const assert = require("node:assert");
const K = require("../src/engine.js");

const PROBES = [
  ["Security alert: A new sign-in on Windows. If this was you, you don't need to do anything. If not, check activity: https://myaccount.google.com/notifications", ["unclear"]],
  ["Your e-statement is ready. Log in at https://www.bankmuscat.com to view it.", ["unclear"]],
  ["You sent a payment of $20.00. View details at https://www.paypal.com/activity", ["unclear"]],
  ["تم إيقاف بطاقتك مؤقتاً. للتفعيل: bankmuskat.com", ["danger"], "link-lookalike"],
  ["Your receipt: https://paypa1.com/r/77", ["suspicious", "danger"], "link-lookalike"],
  ["عزيزي العميل لديك رصيد مكافآت، تفضل بزيارة omantell-rewards.com", ["danger"], "link-lookalike"],
  ["Your account is limited. Visit pаypal.com/login", ["danger"], "link-mixed-script"],
  ["تم ایقاف حسابک البنکی، حدث بیاناتک", ["danger"]],
  ["عاااجل: تم ايقااااف بطاقتك اضغط هنا bit.ly/a", ["danger"]],
  ["مبروك! للاستلام تواصل واتساب wa.me/447700900123", ["suspicious", "danger"]],
  ["Your Amazon order of iPhone 15 for $999 is confirmed. If you did not order call +1 805 555 0199", ["suspicious", "danger"], "callback"],
  ["Hi, I am Sara from HR. We offer part time job, earn 50-300 USD daily. Contact me on Telegram @hr_sara", ["danger"]],
  ["ارسل لي ر م ز التحقق اللي وصلك", ["suspicious", "danger"]]
];

PROBES.forEach(([text, levels, sign], i) => {
  test(`probe ${i + 1}`, () => {
    const r = K.check(text);
    assert.ok(levels.includes(r.level), `${text} → ${r.level} (${r.reasons.map((x) => x.id)})`);
    if (sign) assert.ok(r.reasons.some((x) => x.id === sign), `missing ${sign}`);
  });
});

test("an official link never produces the word safe", () => {
  const r = K.check("Your e-statement is ready at https://www.bankmuscat.com");
  r.reasons.forEach((x) => assert.ok(!/(^|\s)آمنة?(\s|$)/.test(x.reason.replace("لا يعني أن الرسالة آمنة", ""))));
});

test("highlight spans point at the original text", () => {
  const t = "عاااجل: تم ايقااااف بطاقتك اضغط هنا bit.ly/a";
  const r = K.check(t);
  const parts = r.spans.map((s) => t.slice(s.start, s.end));
  assert.ok(parts.some((p) => p.includes("bit.ly/a")));
  assert.ok(parts.some((p) => p.includes("ايقااااف")));
});
