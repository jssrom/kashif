// Egyptian, Levantine, Maghrebi and Iraqi Arabic (issues #11 to #14): every scam in tests/dialects.js is caught,
// and none of the ordinary look-alikes is flagged
const test = require("node:test");
const assert = require("node:assert");
const K = require("../src/engine.js");
const D = require("./dialects.js");

for (const [name, { scams, legit }] of Object.entries(D)) {
  test(`${name}: every scam is caught as likely a scam`, () => {
    assert.ok(scams.length >= 10);
    for (const m of scams) assert.strictEqual(K.check(m).level, "danger", m);
  });
  test(`${name}: ordinary messages using the same words are not flagged`, () => {
    assert.ok(legit.length >= 5);
    for (const m of legit) assert.strictEqual(K.check(m).level, "unclear", m);
  });
}

test("asking for a Wi-Fi, game or discount code is ordinary; asking for the code you just got is not", () => {
  for (const m of ["يا ماما ابعتيلي كود الواي فاي بتاع البيت", "ماما صيفطي ليا الكود ديال الويفي", "خالة دزيلي رمز الواي فاي",
    "حبيبي دزلي كود الببجي مالتك", "ابعتلي كود الخصم بتاع طلبات", "تابعت كود الخصم غلط في الطلب"])
    assert.ok(!K.check(m).reasons.some((r) => r.id === "otp"), m);
  for (const m of ["ابعت الكود اللي هيوصلك", "صيفط ليا الكود اللي غادي يوصلك", "دزلي الرمز اللي يوصلك", "وصلك كود بالغلط، فيك تبعتلي ياه؟"])
    assert.ok(K.check(m).reasons.some((r) => r.id === "otp"), m);
});

test("someone claiming to be bank staff who asks for the code gets its own sign", () => {
  const r = K.check("أنا من خدمة الزبائن بالبنك، رح يجيك كود هلق، قلّي ياه لنفك الحظر عن بطاقتك");
  assert.strictEqual(r.level, "danger");
  assert.ok(r.reasons.some((x) => x.id === "staff-asks-code"));
  // a bank's own warning about this is not flagged
  assert.strictEqual(K.check("تنبيه: موظفو البنك وخدمة العملاء لن يطلبوا منك رمز التحقق أبدًا. لا تشارك الرمز مع أي شخص.").level, "unclear");
});

test("a real code message is still recognised, and a number is a code only next to the word code", () => {
  for (const m of ["Your verification code is 482913. Do not share it with anyone.", "رمز التحقق الخاص بك هو 5521، لا تشارك الرمز مع أي شخص"])
    assert.ok(K.check(m).reasons.some((r) => r.id === "real-code"), m);
  // an amount or a year plus "don't share the code" does not cancel other signs
  const r = K.check("تبرع الآن لأسرة فقيرة، الحساب الشخصي OM00 1234 5678 لا تشارك الرمز مع أي شخص.");
  assert.notStrictEqual(r.level, "unclear");
});
