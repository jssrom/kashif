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

// Each guide has its own share picture (scripts/build-og.js): a small 1200×630 JPEG named in the page
// A new guide may come without one (its page then uses the site's picture); the maintainer adds it later
test("guide pages have their own share picture, 1200×630 and small", () => {
  const fs = require("fs"), path = require("path");
  const root = path.join(__dirname, "..");
  const pages = [];
  for (const d of fs.readdirSync(path.join(root, "guides"))) {
    if (fs.existsSync(path.join(root, "guides", d, "index.html")) && d !== "en") pages.push("guides/" + d);
  }
  for (const d of fs.readdirSync(path.join(root, "guides/en"))) {
    if (fs.existsSync(path.join(root, "guides/en", d, "index.html"))) pages.push("guides/en/" + d);
  }
  const withPicture = pages.filter((p) => fs.existsSync(path.join(root, p, "og.jpg")));
  assert.ok(withPicture.length >= 30, String(withPicture.length));
  for (const p of withPicture) {
    const jpg = path.join(root, p, "og.jpg");
    const b = fs.readFileSync(jpg);
    assert.ok(b.length < 120 * 1024, p + " picture is too big");
    let i = 2, size = null;
    while (i < b.length) {                    // find the frame header for the size
      const m = b[i + 1], len = b.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xc2) { size = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; break; }
      i += 2 + len;
    }
    assert.deepStrictEqual(size, [1200, 630], p);
    const html = fs.readFileSync(path.join(root, p, "index.html"), "utf8");
    assert.ok(html.includes(`content="https://jssrom.github.io/kashif/${p}/og.jpg"`), p + " does not name its picture");
  }
});
