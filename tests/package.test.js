// The npm package (kashif-scam-check): its files exist, the one-file build matches the source,
// and the type declarations name exactly what the engine exports.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const K = require("../src/engine.js");

test("package.json points at files that exist and leaves the website out", () => {
  assert.ok(!pkg.private, "the package can be published");
  for (const f of [pkg.main, pkg.types, pkg.exports["."].default, pkg.exports["."].types, pkg.exports["./i18n"]])
    assert.ok(fs.existsSync(path.join(ROOT, f)), f);
  for (const f of pkg.files.filter((x) => x !== "dist/")) assert.ok(fs.existsSync(path.join(ROOT, f)), f);
  for (const site of ["index.html", "app.js", "guides/", "vendor/", "sw.js"]) assert.ok(!pkg.files.includes(site), site);
  assert.strictEqual(pkg.license, "MIT");
});

test("the one-file build (dist/kashif.js) gives the same results as the source, with require() or a script tag", () => {
  const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "kashif-dist-")), "kashif.js");
  execFileSync(process.execPath, [path.join(ROOT, "scripts", "build-dist.js"), out], { stdio: "ignore" });
  const src = fs.readFileSync(out, "utf8");
  assert.ok(!/\brequire\(/.test(src), "no require() left for bundlers to follow");
  const D = require(out);
  assert.deepStrictEqual(Object.keys(D), Object.keys(K));
  const C = require("./corpus.js");
  for (const m of [].concat(C.SCAMS, C.LEGIT)) assert.deepStrictEqual(D.check(m), K.check(m), m);
  const page = {}; page.globalThis = page; vm.createContext(page); vm.runInContext(src, page);
  assert.strictEqual(page.Kashif.check("Your card is blocked, verify at https://bank-verify.top/login").level, "danger");
  assert.strictEqual(page.KashifParts, undefined, "the parts stay private");
});

test("the type declarations name exactly what the engine exports", () => {
  const dts = fs.readFileSync(path.join(ROOT, "types", "kashif.d.ts"), "utf8");
  const declared = [...dts.matchAll(/^export (?:function|const) (\w+)/gm)].map((m) => m[1]).sort();
  assert.deepStrictEqual(declared, Object.keys(K).sort());
});
