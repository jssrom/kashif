const test = require("node:test");
const assert = require("node:assert");
const K = require("../src/engine.js");
const samples = require("./samples.json");

samples.forEach((s, i) => {
  test(`sample ${i + 1} is ${s.level}`, () => {
    const r = K.check(s.text);
    assert.strictEqual(r.level, s.level, `${s.text}\n→ ${r.level} (${r.score}) ${r.reasons.map(x => x.id)}`);
  });
});

test("normalize unifies spelling and digits", () => {
  assert.strictEqual(K.normalize("أَحْمَد ٢٤"), "احمد 24");
});

test("extracts links with and without scheme", () => {
  assert.deepStrictEqual(K.extractLinks("افتح bit.ly/ab او https://x.top/p."), ["bit.ly/ab", "https://x.top/p"]);
});

test("decimal amounts are not links", () => {
  assert.deepStrictEqual(K.extractLinks("المبلغ 12.500 ريال"), []);
});

test("warning text removes the scam links", () => {
  const w = K.warningText("اضغط هنا https://evil.top/x الآن", "https://example.org/kashif/");
  assert.ok(!w.includes("evil.top"));
  assert.ok(w.includes("https://example.org/kashif/"));
});

test("result always has advice", () => {
  assert.ok(K.check("bit.ly/x").advice.length > 0);
});

test("real domain is found behind a disguise", () => {
  assert.strictEqual(K.realDomain("omanpost.com.secure-pay.top"), "secure-pay.top");
  assert.strictEqual(K.realDomain("www.rop.gov.om"), "rop.gov.om");
  assert.strictEqual(K.realDomain("login.bank.co.uk"), "bank.co.uk");
  const r = K.check("https://omanpost.com.secure-pay.top/x");
  assert.ok(r.reasons.some(x => x.id === "link-disguise" && x.params.real === "secure-pay.top"));
  assert.strictEqual(r.links[0].host, "omanpost.com.secure-pay.top");
  assert.strictEqual(r.links[0].real, "secure-pay.top");
  assert.strictEqual(r.links[0].official, null);
});

test("brand glued to other words is flagged", () => {
  const r = K.check("https://omanpost-delivery.top/pay");
  assert.ok(r.reasons.some(x => x.id === "link-brand"));
});

test("QR source adds QR advice first", () => {
  const r = K.check("https://pay-parking.click/p", { source: "qr" });
  assert.strictEqual(r.advice[0].id, "qr-sticker");
  assert.ok(r.reasons.some(x => x.id === "qr-dest"));
});

test("advice and reasons carry ids for translation", () => {
  const r = K.check("تم إيقاف بطاقتك اضغط هنا bit.ly/x");
  r.advice.forEach(a => assert.ok(a.id && a.text));
  r.reasons.forEach(x => assert.ok(x.id && x.reason));
});
