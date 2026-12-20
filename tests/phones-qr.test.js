// Phone numbers (country of the number) and what a QR code really does
const test = require("node:test");
const assert = require("node:assert");
const K = require("../src/engine.js");
const ids = (t) => K.check(t).reasons.map((x) => x.id);

test("numbers are found with their country, including WhatsApp links and Arabic-Indic digits", () => {
  const p = (t) => K.findPhones(t).map((x) => x.region);
  assert.deepStrictEqual(p("اتصل على +234 803 123 4567"), ["NG"]);
  assert.deepStrictEqual(p("واتساب wa.me/923001234567"), ["PK"]);
  assert.deepStrictEqual(p("call 00971501234567"), ["AE"]);
  assert.deepStrictEqual(p("اتصل ٠٠٩٦٨٢٤٧٩٥٥٥٥"), ["OM"]);
  assert.deepStrictEqual(p("الرمز 482913 والمبلغ 12.500"), []);
});

test("a local bank or body with a foreign number is a sign; a local number is not", () => {
  assert.ok(ids("عميلنا العزيز تم ايقاف بطاقتك، للتفعيل اتصل على +234 803 123 4567").includes("phone-foreign"));
  assert.ok(!ids("بنك مسقط: لتفعيل الخدمة اتصل على +968 2479 5555").includes("phone-foreign"));
  assert.strictEqual(K.check("تعال العشاء الساعة 8، وهذا رقمي في لندن +44 7700 900456").reasons.some((x) => x.id === "phone-foreign"), false);
});

test("QR payment, crypto, text, Wi-Fi and call codes are explained", () => {
  const upi = K.check("upi://pay?pa=winner@okaxis&pn=Prize%20Dept&am=5000&cu=INR&tn=Claim%20prize");
  assert.strictEqual(upi.qr.type, "upi");
  assert.strictEqual(upi.qr.payee, "Prize Dept");
  assert.strictEqual(upi.qr.amount, "5000");
  assert.notStrictEqual(upi.level, "unclear");
  assert.strictEqual(K.check("bitcoin:bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh?amount=0.05").qr.type, "crypto");
  assert.strictEqual(K.qrInfo("0x52908400098527886E0F7030069857D2E4169EE7").type, "crypto");
  const wifi = K.qrInfo("WIFI:T:WPA;S:Free Airport WiFi;P:12345678;;");
  assert.deepStrictEqual([wifi.type, wifi.network, wifi.password], ["wifi", "Free Airport WiFi", true]);
  assert.deepStrictEqual([K.qrInfo("SMSTO:+447700900123:JOIN").type, K.qrInfo("tel:+2348031234567").type], ["sms", "tel"]);
  assert.strictEqual(K.qrInfo("https://example.com").type, "url");
  assert.strictEqual(K.check("hello there").qr, null);
});

test("payment words inside a normal message do not make it a payment code", () => {
  assert.strictEqual(K.check("ادفع لي عن طريق upi لو سمحت").qr, null);
});
