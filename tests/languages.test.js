// Urdu, Hindi, Bengali, Filipino, and wordings missed before (tests/languages.js); wordings learned from real scam texts
const test = require("node:test");
const assert = require("node:assert");
const K = require("../src/engine.js");
const { I18N } = require("../src/i18n.js");
const { SCAMS, LEGIT } = require("./languages.js");
const level = (t) => K.check(t).level;

for (const l of Object.keys(SCAMS)) test("scams are caught: " + l, () => { for (const t of SCAMS[l]) assert.notStrictEqual(level(t), "unclear", t); });
for (const l of Object.keys(LEGIT)) test("ordinary look-alikes are not flagged: " + l, () => { for (const t of LEGIT[l]) assert.strictEqual(level(t), "unclear", t); });

// Written for these tests in the style of real texts; no real message, name or number is copied
test("the wordings of real scam texts", () => {
  for (const t of ["عزيز العميل تم حظر بطاقة الصراف الآلي الخاصة بك، اتصل بهذا الرقم للتحديث 0550000000",
    "Aap ka number lucky draw mein nikla hai, 10 lakh inaam ke liye is number par rabta karein",
    "Aap ka account band ho jayega, jo code aya hai wo bata dein", "Your a/c will be blocked today, submit your PAN card at https://kyc-form.example.com",
    "Your shipping address is incomplete. Please update it here: https://post-form.example.com", "You are eligible for a tax refund of 312.50. Claim at https://refund-form.example.com",
    "Hi mum, my phone broke and this is a temporary number, text me on whatsapp", "New account (usdt-club.example.com): user mila88, password: 4455, balance 900,000 USDT",
    "Bhai galti se aap ke number par 2000 ka load chala gaya, wapis kar dein"])
    assert.notStrictEqual(level(t), "unclear", t);
});
test("real code messages and tracking links are not flagged", () => {
  for (const t of ["482913 is your Maya verification code.", "Meezan Bank: your OTP for a transaction of PKR 4,500.00 is 093871.", "Aap ka Careem verification code 3381 hai.",
    "Your parcel is out for delivery. Track it at https://courier.example.com/track", "Apna MPIN kisi ko na batayen. Bank kabhi aap se OTP nahi poochta."])
    assert.strictEqual(level(t), "unclear", t);
});
test("a code message that also asks for the code is still caught", () => {
  for (const t of ["482913 is your code. Send me the code now", "رمز التحقق 482913، ارسل لي الرمز", "আপনার কোড 482913, কোডটি পাঠান"]) assert.notStrictEqual(level(t), "unclear", t);
});
test("every sign has a reason in every language", () => {
  for (const r of K.RULES) for (const l of Object.keys(I18N)) if (l !== "ar") assert.ok(I18N[l].reasons[r.id], l + " " + r.id);
});
