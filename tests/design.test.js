// The look stays consistent: one tokens file, no emoji icons, every new label translated
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const { I18N, LANGS } = require("../src/i18n.js");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");

const defined = (css) => new Set([...css.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map((m) => m[1]));
// A variable with a fallback, such as var(--kb,0px), is set from code and need not be defined in CSS
const used = (css) => new Set([...css.matchAll(/var\((--[a-z0-9-]+)\s*\)/gi)].map((m) => m[1]));

test("colours are defined once, in src/tokens.css", () => {
  const tokens = defined(read("src/tokens.css"));
  for (const v of ["--bg", "--card", "--ink", "--muted", "--line", "--red", "--amber", "--green", "--r-card", "--fs-md", "--dur"])
    assert.ok(tokens.has(v), v);
  for (const f of ["index.html", "guides/guides.css"]) {
    const css = read(f);
    assert.ok(!/--bg:#|--ink:#|--red:#/.test(css), `${f} redefines colour tokens`);
    const local = defined(css);
    for (const v of used(css)) assert.ok(tokens.has(v) || local.has(v), `${f} uses ${v}, which no file defines`);
  }
});

test("every page loads the tokens file before its own styles", () => {
  const app = read("index.html");
  assert.ok(app.indexOf('href="src/tokens.css"') > 0 && app.indexOf('href="src/tokens.css"') < app.indexOf("<style>"));
  for (const g of ["guides/index.html", "guides/card-blocked/index.html", "guides/en/card-blocked/index.html"])
    assert.ok(read(g).includes("src/tokens.css"), g);
  assert.ok(read("sw.js").includes('"src/tokens.css"'), "available offline");
});

test("icons are drawn, not emoji", () => {
  const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
  for (const f of ["index.html", "app.js"]) assert.ok(!emoji.test(read(f)), f);
});

test("each verdict has its own shape", () => {
  const app = read("app.js");
  for (const level of ["danger", "suspicious", "unclear"]) assert.match(app, new RegExp(`SHAPES = [^;]*${level}:`), level);
});

test("the summary's labels exist in every language", () => {
  for (const l of LANGS) for (const k of ["whyMore", "firstStep", "checkedWith"])
    assert.ok(typeof I18N[l].ui[k] === "string" && I18N[l].ui[k].length, `${l}.${k}`);
});
