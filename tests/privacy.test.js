// Personal details are hidden before anything is shared, and the privacy promise matches what the code does
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const K = require("../src/engine.js");
const { I18N, LANGS } = require("../src/i18n.js");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");

test("names, codes, card digits, phone numbers and emails are masked", () => {
  const cases = [
    ["Dear Ahmed, your card ending 4421 is blocked. Call +968 9234 5678.", ["Ahmed", "4421", "9234", "5678"]],
    ["عزيزي محمد، رمز التحقق ٤٨٢٩١٣ لا تشاركه. حسابك 0123-4567-8910", ["محمد", "٤٨٢٩١٣", "0123", "8910"]],
    ["مرحبا أحمد هذا رقمي الجديد 99887766", ["أحمد", "99887766"]],
    ["Write to winner@prize-desk.com today", ["winner@prize-desk.com"]],
    ["Hello Sara! Your OTP is 4829. Mr. Khan will call.", ["Sara", "4829", "Khan"]],
  ];
  for (const [text, hidden] of cases) {
    const out = K.maskPersonal(text);
    for (const h of hidden) assert.ok(!out.includes(h), `${h} still shown in: ${out}`);
    assert.ok(out.includes("•••"), out);
  }
});

test("what shows the scam is kept: amounts, short numbers, generic greetings", () => {
  for (const text of ["عزيزي العميل، فزت بـ 5000 ريال خلال 24 ساعة", "Dear customer, pay 0.5 OMR within 24 hours",
                      "Prize: 5000 OMR", "Hi there, win USD 1000 today", "اهلا وسهلا، الخصم 50%", "Dear Sir, your parcel"])
    assert.strictEqual(K.maskPersonal(text), text);
});

test("the family warning removes links and hides personal details", () => {
  const w = K.warningText("Dear Ahmed, card 4421 blocked, call +968 9234 5678 or visit bankmuscat-verify.top", "https://x/",
                          I18N.en.warn);
  for (const h of ["Ahmed", "4421", "9234", "bankmuscat-verify"]) assert.ok(!w.includes(h), w);
  assert.ok(w.includes(I18N.en.warn.removed));
});

test("the privacy answer names the one thing that can leave the phone, in every language", () => {
  for (const l of LANGS) {
    const body = I18N[l].ui.privBody;
    assert.ok(body.includes(I18N[l].ui.warnWa), `${l}: privacy answer should name the WhatsApp warning button`);
    assert.ok(/WhatsApp|واتساب|واٹس ایپ/i.test(body), l);
  }
});

test("no file still claims the browser itself stops the page sending anything", () => {
  for (const f of ["README.md", "README.en.md", "SECURITY.md"]) {
    const s = read(f);
    assert.ok(!s.includes("المتصفح نفسه يمنع"), f);
    assert.ok(!/browser blocks any attempt|no message ever leaves/i.test(s), f);
  }
});

test("the English README's test figures match the corpus", () => {
  const C = require("./corpus.js"), H = require("./holdout.js");
  const scams = Object.values(C.SCAMS).flat().length + H.SCAMS.length, legit = C.LEGIT.length + H.LEGIT.length;
  assert.ok(read("README.en.md").includes(`Tuned test set: ${scams} scam and ${legit} normal messages`));
});

test("the footer's guides label no longer says the guides are Arabic only", () => {
  for (const l of LANGS) assert.ok(!/Arabic guides|عربی گائیڈ|अरबी गाइड|gabay sa Arabic|আরবি গাইড/.test(I18N[l].ui.footerGuides), l);
});
