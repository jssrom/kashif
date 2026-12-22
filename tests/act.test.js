// After a scam: steps for what happened, official reporting numbers, and ways to share Kashif
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const { I18N, LANGS } = require("../src/i18n.js");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");

// Checked against official or reputable sources in December 2026 (see CHANGELOG.md)
const NUMBERS = ["80077444", "901", "330330", "66815757", "992", "97283939"];

test("every situation has steps in every language", () => {
  for (const l of LANGS) for (const c of ["link", "card", "code", "money", "app"]) {
    const steps = I18N[l].ui.cases[c];
    assert.ok(Array.isArray(steps) && steps.length >= 3, `${l}.${c}`);
  }
});

test("the same reporting numbers appear in every language, and nothing else that looks like a number", () => {
  for (const l of LANGS) {
    const all = I18N[l].ui.hotlines.join(" ");
    for (const n of NUMBERS) assert.ok(all.includes(n), `${l} is missing ${n}`);
    const found = (all.match(/\b\d{3,8}\b/g) || []).sort();
    assert.deepStrictEqual([...new Set(found)].sort(), [...NUMBERS].sort(), `${l} has an unexpected number`);
    assert.strictEqual(I18N[l].ui.hotlines.length, 7, l);
  }
});

test("each situation button has its steps, and the page has the panel and share buttons", () => {
  const html = read("index.html");
  for (const c of ["link", "card", "code", "money", "app"]) assert.ok(html.includes(`data-case="${c}"`), c);
  assert.ok(html.includes('data-share="kashif"') && html.includes('data-share="family"'));
  assert.ok(html.includes('id="fast"'));
});

test("the family message carries the site address and setup steps for both phones", () => {
  for (const l of LANGS) {
    const f = I18N[l].ui.familyText;
    assert.ok(f.includes("{url}") && /Android|أندرويد|اینڈرائیڈ/.test(f) && /iPhone|آيفون|آئی فون/.test(f), l);
    assert.ok(!f.includes("{install}"), l);
  }
});
