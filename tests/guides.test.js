// Every example on the guide pages must be flagged by Kashif, and the built pages must be current.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const K = require("../src/engine.js");
const G = require("../scripts/guides-data.js");

for (const g of G) {
  test(`guide example is flagged: ${g.slug}`, () => {
    assert.notStrictEqual(K.check(g.example).level, "unclear");
  });
  test(`guide page exists: ${g.slug}`, () => {
    const html = fs.readFileSync(path.join(__dirname, "..", "guides", g.slug, "index.html"), "utf8");
    assert.ok(html.includes(g.h1.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")), "run: node scripts/build-guides.js");
  });
}
test("sitemap lists every guide", () => {
  const xml = fs.readFileSync(path.join(__dirname, "..", "sitemap.xml"), "utf8");
  for (const g of G) assert.ok(xml.includes(`/guides/${g.slug}/`), g.slug);
});
