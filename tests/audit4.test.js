// One test for each bug in the report of 25 December 2026
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const K = require("../src/engine.js");
const I = require("../src/i18n.js");
const O = require("../src/ocr-prep.js");
const ids = (t) => K.check(t).reasons.filter((x) => x.weight > 0).map((x) => x.id);
const hosts = (t) => K.check(t).links.map((l) => l.host);
const plain = (s) => s.replace(/[\u2066\u2069]/g, "").replace(/\u2011/g, "-");

test("a link with '@' after the site name is found; an e-mail address is not a link", () => {
  assert.deepStrictEqual(K.extractLinks("visit evil.top/login?u=a@b.com now"), ["evil.top/login?u=a@b.com"]);
  for (const t of ["evil.top/a@b", "evil.top?u=a@b.com", "evil.top#a@b.com"]) assert.deepStrictEqual(hosts(t), ["evil.top"], t);
  for (const t of ["write to ali@example.com", "ali@example.com?subject=hi", "ali@example.com/x"]) assert.deepStrictEqual(hosts(t), [], t);
});

test("'are you Mr. …' is a wrong-number opener with either question mark, only as the whole message", () => {
  for (const t of ["هل انت الاستاذ محمد؟", "هل انت الاستاذ محمد?", "السلام عليكم، هل أنت الدكتور خالد العمري؟"]) assert.ok(ids(t).includes("wrong-number"), t);
  for (const t of ["هل انت الاستاذ المسؤول عن الصف الثالث في مدرسة النور؟", "هل انت الدكتور خالد؟ معك مريض من العيادة وعندي موعد غدا"]) assert.ok(!ids(t).includes("wrong-number"), t);
});

test("only amounts below one are tiny fees", () => {
  for (const t of ["ادفع 150.5 ريال للفاتوره", "ادفع 10.5 ريال", "سدد مبلغ 1,200.50 ريال", "دفع 20.750"]) assert.ok(!ids(t).includes("small-fee"), t);
  for (const t of ["ادفع 0.5 ريال", "ادفع مبلغ 0.250 ريال", "سدد ر.ع 0.99", "ادفع ٠.٥ ريال"]) assert.ok(ids(t).includes("small-fee"), t);
});

test("a code or a photo sent by mistake is not an overpayment; money is", () => {
  for (const t of ["sent you the code by mistake please send it back", "I sent you a 6 digit code by mistake, please send it back", "sent you the wrong photo by mistake, please send it back"])
    assert.ok(!ids(t).includes("overpayment"), t);
  assert.ok(ids("sent you the code by mistake please send it back").includes("code-by-mistake"));
  assert.ok(ids("I sent you 50 OMR by mistake please send it back").includes("overpayment"));
});

test("parts of a long screenshot: only the repeated block is dropped", () => {
  assert.strictEqual(O.joinParts(["Pay now\nOK\nYes", "OK\nYes\nYes\nclick link"]), "Pay now\nOK\nYes\nYes\nclick link");
  assert.strictEqual(O.joinParts(["a\nb\nc", "d\na\ne"]), "a\nb\nc\nd\na\ne");
  assert.strictEqual(O.joinParts(["a\nb", "", "b\nc"]), "a\nb\nc");
  assert.strictEqual(O.joinParts(["one"]), "one");
});

test("in Arabic, a site name inside another one does not break it into pieces", () => {
  const out = I.reasonText("ar", { id: "x", reason: "«bank.com.evil.top» ليس «bank.com»", params: { fake: "bank.com.evil.top", real: "bank.com" } });
  assert.strictEqual(out, "«\u2066bank.com.evil.top\u2069» ليس «\u2066bank.com\u2069»");
  for (const t of ["https://omanpost-pay.top/x", "https://bankmuscat.com.evil.top/x", "https://paypa1.com"])
    for (const r of K.check(t).reasons) {
      const s = I.reasonText("ar", r);
      assert.ok(!/\u2066[^\u2069]*\u2066/.test(s), s);
      assert.strictEqual(plain(s), plain(r.reason));
    }
});

test("an unknown language falls back to English", () => {
  const r = K.check("send me the OTP").reasons[0];
  assert.strictEqual(I.reasonText("xx", r), I.reasonText("en", r));
  assert.deepStrictEqual(I.examples("xx"), I.examples("en"));
  assert.ok(I.adviceText("xx", K.check("send me the OTP").advice[0]));
});

test("a phone number stuck to a word starts at the number", () => {
  const text = "new00971501234567", [p] = K.findPhones(text);
  assert.deepStrictEqual([p.raw, p.start, text.slice(p.start, p.end)], ["00971501234567", 3, "00971501234567"]);
  for (const t of ["call +968 9123 4567", "wa.me/96891234567", "(+44 7700 900123)"]) { const [q] = K.findPhones(t); assert.strictEqual(t.slice(q.start, q.end), q.raw, t); }
});

test("pages anyone can make are not called official", () => {
  for (const h of ["forms.office.com/r/x", "groups.google.com/g/x", "abc.sites.google.com/x"]) {
    const r = K.check("https://" + h);
    assert.ok(r.reasons.some((x) => x.id === "link-userhost") && !r.links[0].official, h);
  }
});

test("'chai bot' is not a trading bot", () => {
  assert.ok(!ids("I love chai bot").includes("invest"));
  assert.ok(ids("our ai bot earns for you").includes("invest"));
});

test("a release that cannot finish changes no file", () => {
  const s = fs.readFileSync(path.join(__dirname, "../scripts/release.js"), "utf8");
  assert.ok(s.indexOf("saveAll();") > s.lastIndexOf("replaceOnce("));
  assert.strictEqual((s.match(/writeFileSync/g) || []).length, 1);
});
