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

// English guides
const EN = require("../scripts/guides-data-en.js");
for (const [slug, g] of Object.entries(EN)) {
  test(`English guide example is flagged: ${slug}`, () => {
    assert.ok(G.some((x) => x.slug === slug), "same slug as an Arabic guide");
    assert.notStrictEqual(K.check(g.example).level, "unclear");
    const html = fs.readFileSync(path.join(__dirname, "..", "guides", "en", slug, "index.html"), "utf8");
    assert.ok(html.includes('hreflang="ar"') && html.includes('lang="en"'), "run: node scripts/build-guides.js");
  });
}
test("every guide names at least one result reason that exists", () => {
  const ids = new Set(K.RULES.map((r) => r.id).concat(["relative-money", "gov-asks-code"]));
  for (const g of G) {
    assert.ok(g.ids && g.ids.length, g.slug);
    for (const id of g.ids) assert.ok(ids.has(id), `${g.slug}: unknown reason ${id}`);
  }
});
