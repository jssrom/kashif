const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const K = require("../src/engine.js");
const { I18N, LANGS } = require("../src/i18n.js");

// Every id the engine can produce, read from the source so new rules are caught
// (the engine is in several files: the signs are in rules.js and links.js, the advice in advice.js)
const parts = __dirname + "/../src/engine/";
const src = [__dirname + "/../src/engine.js", ...fs.readdirSync(parts).map((f) => parts + f)].map((f) => fs.readFileSync(f, "utf8")).join("\n");
const reasonIds = [...new Set([...src.matchAll(/id: "([a-z0-9-]+)"/g)].map((m) => m[1]))];
const adviceSrc = fs.readFileSync(parts + "advice.js", "utf8");
const adviceBlock = adviceSrc.slice(adviceSrc.indexOf("var ADVICE = {"));
assert.ok(adviceBlock.length > 1000 && reasonIds.length > 80, "the signs and the advice were found in the source");
const adviceIds = [...adviceBlock.matchAll(/\["([a-z0-9-]+)", "/g)].map((m) => m[1]);
reasonIds.push("qr-dest-none");

LANGS.filter((l) => l !== "ar").forEach((lang) => {
  test(`${lang}: every reason is translated`, () => {
    const missing = reasonIds.filter((id) => !I18N[lang].reasons[id]);
    assert.deepStrictEqual(missing, []);
  });
  test(`${lang}: every advice is translated`, () => {
    const missing = adviceIds.filter((id) => !I18N[lang].advice[id]);
    assert.deepStrictEqual(missing, []);
  });
});

LANGS.forEach((lang) => {
  test(`${lang}: interface has every key that Arabic has`, () => {
    const missing = Object.keys(I18N.ar.ui).filter((k) => I18N[lang].ui[k] == null);
    assert.deepStrictEqual(missing, []);
    ["danger", "suspicious", "unclear"].forEach((lv) => assert.strictEqual(I18N[lang].levels[lv].length, 2));
    ["intro", "dont", "site", "removed"].forEach((k) => assert.ok(I18N[lang].warn[k]));
  });
});

test("translated warning keeps the scam link out", () => {
  const w = K.warningText("Pay here https://evil.top/x", "https://x.org/", I18N.en.warn);
  assert.ok(w.startsWith("Warning:") && !w.includes("evil.top") && w.includes("[link removed]"));
});

test("English examples match the expected verdicts", () => {
  const ex = I18N.en.examples.map((e) => K.check(e).level);
  assert.deepStrictEqual(ex, ["danger", "danger", "danger", "unclear"]);
});
