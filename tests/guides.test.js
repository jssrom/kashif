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

// Guides in six languages: the drafts are complete, in their own script, and linked to each other
test("every guide exists in all six languages, complete and in the right script", () => {
  const SCRIPT = { ur: /[\u0600-\u06ff]/, hi: /[\u0900-\u097f]/, bn: /[\u0980-\u09ff]/, tl: /\b(ang|ng|mo|sa)\b/ };
  for (const l of ["ur", "hi", "tl", "bn"]) {
    const D = require(`../scripts/guides-data-${l}.js`);
    for (const g of G) {
      const x = D[g.slug];
      assert.ok(x, `${l}/${g.slug} is missing`);
      for (const f of ["title", "h1", "desc", "intro", "example"]) assert.ok(typeof x[f] === "string" && x[f].length > 5, `${l}/${g.slug}.${f}`);
      assert.ok(x.signs.length >= 3 && x.todo.length >= 3 && x.faq.length >= 1, `${l}/${g.slug} lists`);
      for (const f of ["h1", "intro", "desc"]) assert.match(x[f], SCRIPT[l], `${l}/${g.slug}.${f} is not in ${l}`);
      assert.strictEqual(K.check(x.example).level, "danger", `${l}/${g.slug} example`);
    }
  }
});

test("guide pages in each language: right direction, a draft note, links to the other languages and to the app in that language", () => {
  const pages = { ar: "guides/card-blocked/", en: "guides/en/card-blocked/", ur: "guides/ur/card-blocked/", hi: "guides/hi/card-blocked/", tl: "guides/tl/card-blocked/", bn: "guides/bn/card-blocked/" };
  const dir = { ar: "rtl", ur: "rtl", en: "ltr", hi: "ltr", tl: "ltr", bn: "ltr" };
  for (const [l, p] of Object.entries(pages)) {
    const html = fs.readFileSync(path.join(__dirname, "..", p, "index.html"), "utf8");
    assert.ok(html.includes(`<html lang="${l}" dir="${dir[l]}">`), p);
    assert.strictEqual(html.includes('class="draft"'), !["ar", "en"].includes(l), p + " draft note");
    for (const o of Object.keys(pages)) if (o !== l) assert.ok(html.includes(`hreflang="${o}" lang="${o}"`), `${p} links to ${o}`);
    assert.ok(html.includes(`?lang=${l}#check`), p + " opens the app in its language");
    assert.ok(html.includes(`hreflang="${l}" href="https://jssrom.github.io/kashif/${p}"`), p + " hreflang");
  }
});

test("each language has its own address: listed in the app page, the sitemap, and with its own description", () => {
  const root = path.join(__dirname, "..");
  const index = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const sitemap = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
  const { I18N, LANGS } = require("../src/i18n.js");
  assert.ok(index.includes('hreflang="x-default" href="https://jssrom.github.io/kashif/"'));
  for (const l of LANGS) {
    assert.ok(index.includes(`hreflang="${l}" href="https://jssrom.github.io/kashif/?lang=${l}"`), l);
    assert.ok(sitemap.includes(`<loc>https://jssrom.github.io/kashif/?lang=${l}</loc>`), l);
    assert.ok(I18N[l].ui.metaDesc && I18N[l].ui.metaDesc.length > 60, l);
  }
});
