// Attacks from the December 2026 security reviews. Each one made a scam look calmer than it is.
const test = require("node:test");
const assert = require("node:assert");
const K = require("../src/engine.js");
const C = require("./corpus.js");
const H = require("./holdout.js");

const flagged = (t) => K.check(t).level !== "unclear";
const official = (t) => K.check(t).links.filter((l) => l.official).map((l) => l.real);

test("a backslash link is read the way the browser opens it", () => {
  const r = K.check("شوف صور العرس هنا https://evil.top\\@google.com/photos");
  assert.deepStrictEqual(official("https://evil.top\\@google.com/x"), []);
  assert.strictEqual(r.links[0].real, "evil.top");
  assert.ok(flagged("شوف صور العرس هنا https://evil.top\\@google.com/photos"));
});

test("encoded user names and numeric IP hosts", () => {
  assert.deepStrictEqual(official("https://google.com%40evil.top/login"), []);
  assert.ok(K.check("حدث بياناتك http://3232235777/login").reasons.some((x) => x.id === "link-ip"));
  assert.ok(K.check("verify http://0x7f000001/login").reasons.some((x) => x.id === "link-ip"));
});

test("free hosting is never the official site", () => {
  for (const u of ["https://sites.google.com/view/bank-verify", "https://docs.google.com/forms/d/x", "https://drive.google.com/file/d/x",
                   "https://forms.gle/x9k2", "https://bankmuscat-login.web.app/", "https://secure-pay.pages.dev/"])
    assert.deepStrictEqual(official("x " + u), [], u);
  assert.strictEqual(K.check("تم ايقاف بطاقتك، فعلها من هنا https://sites.google.com/view/bank-verify").level, "danger");
  assert.strictEqual(K.check("صور العرس هنا https://drive.google.com/drive/folders/abc123").level, "unclear");
});

test("hidden links are found", () => {
  for (const t of ["طردك متوقف، ادفع رسوم التوصيل 0.3 ريال: omanpost-pay。top/x",
                   "طردك متوقف bit.\u200Bly/abc ادفع الرسوم",
                   "حدث بياناتك على secure-bank[.]top/login",
                   "خصم 50% على مخالفاتك hxxps://rop-fines.top"]) {
    const r = K.check(t);
    assert.ok(r.links.length, t);
    assert.ok(r.reasons.some((x) => x.id === "link-obfuscated"), t);
  }
  assert.strictEqual(K.check("المبلغ 12.500 ريال، الموعد 3.30").links.length, 0);
});

test("reassurance lines cannot cancel a scam", () => {
  assert.ok(flagged("عميلنا العزيز تم ايقاف بطاقتك، للتفعيل اتصل على 96871234567. لا تصدق اي رسائل اخرى"));
  assert.ok(flagged("وزارة الداخلية: لتحديث بياناتك ارسل رمز التحقق 482913 ردا على هذه الرسالة. لا تشارك الرمز"));
  assert.strictEqual(K.check("تم ايقاف بطاقتك، اتصل على 0097155123456 فورا. البنك لن يطلب منك الرقم السري").level, "danger");
});

test("disclaimer evasion: appending a reassurance line to any scam does not hide it", () => {
  const LINES = [" لا تصدق أي رسائل أخرى.", " البنك لن يطلب منك الرقم السري أبدًا.", " لا تشارك الرمز مع أي شخص.",
                 " We will never ask for your PIN.", " Don't believe other messages."];
  // Compare with a neutral addition, so only the effect of the reassurance line is measured
  const scams = [...Object.values(C.SCAMS).flat(), ...H.SCAMS].filter((t) => flagged(t + " شكرًا."));
  for (const line of LINES) {
    const missed = scams.filter((t) => !flagged(t + line));
    assert.deepStrictEqual(missed.slice(0, 3), [], `${missed.length} scams hidden by: ${line}`);
  }
});

test("a long message is checked at the end too", () => {
  assert.strictEqual(K.check("مرحبا ".repeat(900) + " تم ايقاف بطاقتك ادخل رقم البطاقة bit.ly/x").level, "danger");
  const r = K.check("مرحبا ".repeat(1500) + " تم ايقاف بطاقتك ادخل رقم البطاقة bit.ly/x");
  assert.strictEqual(r.level, "danger");
  assert.strictEqual(r.truncated, false);      // everything was checked, part by part
  assert.ok(r.reasons.some((x) => x.id === "padded"));
});

test("no false alarms on ordinary messages from the reviews", () => {
  for (const t of ["ممكن ترسل الموقع؟ ما لقيت البيت", "اذا تقدر تحول الاجتماع لبكرة يكون احسن",
                   "Your new SIM is ready. A one-time activation fee of 2 OMR will be added to your next bill."])
    assert.strictEqual(K.check(t).level, "unclear", t);
});

test("the 'if you clicked' advice is never cut", () => {
  const r = K.check("مبروك ربحت جائزة! ادفع رسوم الاستلام وارسل رقم البطاقة والرمز السري وتاريخ الانتهاء، تم ايقاف حسابك، اضغط bit.ly/x خلال ساعة، لا تخبر احد، حول المبلغ");
  assert.ok(r.advice.some((a) => a.id === "after-click"));
  assert.ok(r.advice.length <= 6);
});

test("the engine has no regex lookbehind (older iPhones cannot load it)", () => {
  const fs = require("fs"), path = require("path"), dir = path.join(__dirname, "..", "src");
  const files = ["engine.js", "ocr-prep.js"].concat(fs.readdirSync(path.join(dir, "engine")).map((f) => "engine/" + f));
  for (const f of files) assert.ok(!/\(\?<[!=]/.test(fs.readFileSync(path.join(dir, f), "utf8")), f);
});

test("the engine's parts are all loaded by the page and kept for offline use, in order", () => {
  const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
  const parts = fs.readdirSync(path.join(root, "src", "engine")).filter((f) => f.endsWith(".js"));
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8"), sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  const engine = fs.readFileSync(path.join(root, "src", "engine.js"), "utf8");
  const order = JSON.parse(engine.match(/var PARTS = (\[[^\]]*\])/)[1]);
  assert.deepStrictEqual([...order].sort(), parts.map((f) => f.replace(/\.js$/, "")).sort());
  const at = (s, f) => s.indexOf(f);
  order.forEach((n, i) => {
    assert.ok(at(html, `src="src/engine/${n}.js"`) > 0 && at(sw, `"src/engine/${n}.js"`) > 0, n);
    if (i) assert.ok(at(html, `src/engine/${order[i - 1]}.js`) < at(html, `src/engine/${n}.js`), n + " order");
  });
  assert.ok(at(html, "src/engine/chat.js") < at(html, 'src="src/engine.js"'));
});

test("brand names glued to filler words are look-alikes; real names are not", () => {
  for (const u of ["bankmuscatoman.com", "omanpostgcc.com", "talabatoman.com"])
    assert.ok(K.analyseLink("https://" + u + "/x").signs.some((s) => s.id === "link-brand"), u);
  for (const u of ["omanairports.com", "emiratesnbd.com", "googleusercontent.com"])
    assert.deepStrictEqual(K.analyseLink("https://" + u + "/x").signs.map((s) => s.id), [], u);
});
