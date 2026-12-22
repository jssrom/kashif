// One test for each bug found in the second audit (December 2026)
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const K = require("../src/engine.js");
const level = (t) => K.check(t).level;
const ids = (t) => K.check(t).reasons.filter((x) => x.weight > 0).map((x) => x.id);
const hosts = (t) => K.check(t).links.map((l) => l.host);

test("a very long link is checked like a short one, and removed whole from the family warning", () => {
  const scam = "شحنتك معلقة، ادفع الرسوم https://omanpost-pay.top/";
  assert.strictEqual(K.check(scam + "a".repeat(2100)).score, K.check(scam + "a").score);
  assert.ok(!K.warningText(scam + "a".repeat(2100), "").includes("aaa"));
});

test("two sentences stuck together are not a link", () => {
  for (const t of ["Your verification code is 482913.Do not share it with anyone.", "Your OTP is 482913.Please do not share it with anyone",
                   "I will call you.Thanks for the help", "See you at 5.In the evening", "file report.pdf attached", "I use Node.js", "Thank you.Click the photo to zoom"])
    assert.deepStrictEqual([hosts(t).length, level(t)], [0, "unclear"], t);
});

test("bare links are still found: ports, stuck Arabic letters, capital endings on odd names", () => {
  assert.deepStrictEqual(hosts("ادفع omanpost-pay.top:8080/a"), ["omanpost-pay.top"]);
  assert.deepStrictEqual(hosts("ادفع omanpost-pay.topالآن"), ["omanpost-pay.top"]);
  assert.deepStrictEqual(hosts("ادفع https://omanpost-pay.topالآن"), ["omanpost-pay.top"]);
  assert.deepStrictEqual(hosts("go to secure-pay.Click"), ["secure-pay.click"]);
  assert.deepStrictEqual(hosts("open paypal.Help"), ["paypal.help"]);
  assert.deepStrictEqual(hosts("evil.click and 163.com and bit.ly/x"), ["evil.click", "163.com", "bit.ly"]);
});

test("official sites and government names are not called imitations", () => {
  for (const h of ["amazon.eg", "ooredoo.qa", "google.ae", "google.com.om", "login.microsoftonline.com", "outlook.office365.com",
                   "visa.vfsglobal.com", "emiratespost.ae", "vodafone.com.eg", "paypal.me/someone", "login.moh.gov.om", "finance.gov.om", "salama.ae", "accountants.com"])
    assert.strictEqual(level("https://" + h), "unclear", h);
});

test("imitations are still caught", () => {
  for (const h of ["paypa1.com", "google.co", "amazon.cm", "omantell.com", "bankmuskat.com", "omanpostgcc.com", "login-microsoftonline.com", "omanpost.com.evil.top", "gov.om.evil.top", "moh-gov-om.top"])
    assert.notStrictEqual(level("https://" + h), "unclear", h);
});

test("QR codes that hand over an account are a strong sign", () => {
  const wa = "2@" + "AbCdEf123456ghij".repeat(4) + ",QrStuV+/=,abcd=,xy=";
  for (const [code, app] of [[wa, "WhatsApp"], ["https://wa.me/settings/linked_devices#" + wa, "WhatsApp"], ["tg://login?token=AQFh2kdj3k4j5", "Telegram"], ["sgnl://linkdevice?uuid=a&pub_key=b", "Signal"]]) {
    const r = K.check(code, { source: "qr" });
    assert.deepStrictEqual([r.level, r.qr && r.qr.app], ["danger", app], code);
  }
  assert.strictEqual(K.check("phonepe://pay?pa=win@ybl&am=5000").qr.type, "upi");
  assert.strictEqual(K.check("ادفع هنا upi://pay?pa=win@ybl&am=5000").qr.type, "upi");
});

test("a scam in the middle of a long message is found, and highlighted in the right place", () => {
  const filler = (n) => { let s = ""; for (let i = 0; s.length < n; i++) s += "word" + (i * 7919 % 1000) + " "; return s; };
  const scam = "Your account is suspended. Send the OTP at http://bankmuscat-login.top/verify";
  for (const before of [5200, 9500, 30000]) {
    const text = filler(before) + scam + " " + filler(9000), r = K.check(text);
    assert.deepStrictEqual([r.level, r.truncated], ["danger", false]);
    assert.ok(r.spans.some((s) => text.slice(s.start, s.end).includes("bankmuscat-login.top")));
  }
  assert.strictEqual(K.check(filler(9000)).level, "unclear");
  assert.strictEqual(K.check(filler(70000)).truncated, true);
});

test("phone numbers: no phantom numbers, right countries, and only a real claim counts", () => {
  const regions = (t) => K.findPhones(t).map((p) => p.region);
  assert.deepStrictEqual(regions("تم خصم 45.00 2026-12-20 من حسابك"), []);
  assert.deepStrictEqual(regions("Bank purchase OMR 5.00 4412345678 ref"), []);
  assert.deepStrictEqual(["+1 416 555 0123", "+1 212 555 0123", "+1 876 555 0123", "+229 97 12 34 56", "+36 20 123 4567", "+7 701 123 4567"].map((n) => regions(n)[0]),
    ["CA", "US", "JM", "BJ", "HU", "KZ"]);
  for (const t of ["I sent the money to your bank, call me +91 98765 43210", "أرسل لي على البريد الإلكتروني أو اتصل +44 7700 900123", "see my post and call me +63 917 123 4567"])
    assert.strictEqual(level(t), "unclear", t);
  for (const t of ["البنك: بطاقتك موقوفة اتصل +229 97 12 34 56", "Dear customer, your ATM card needs attention, call +234 803 123 4567", "معك موظف من البنك، تواصل معي على +44 7700 900123"])
    assert.ok(ids(t).includes("phone-foreign"), t);
});

test("privacy: the message is never written into an address by the phone apps or the shortcut", () => {
  const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
  const java = "android/app/src/main/java/io/github/jssrom/kashif/";
  for (const f of fs.readdirSync(path.join(__dirname, "..", java))) assert.ok(!/#text=|Uri\.encode|substring\(0, MAX/.test(read(java + f)), f);
  assert.ok(!/uses-permission/.test(read("android/app/src/main/AndroidManifest.xml")));
  const { I18N } = require("../src/i18n.js");
  for (const l of Object.keys(I18N)) assert.ok(I18N[l].ui.iosSteps.join(" ").includes("#paste") && !I18N[l].ui.iosSteps.join(" ").includes("#text="), l);
});
