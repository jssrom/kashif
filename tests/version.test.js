// Every place the version lives must agree (set them all with: node scripts/release.js X.Y.Z)
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");

test("VERSION, engine, npm package, service worker and Android app agree", () => {
  const v = read("VERSION").trim();
  assert.match(v, /^\d+\.\d+\.\d+$/);
  assert.strictEqual(require("../src/engine.js").version, v, "src/engine.js");
  assert.strictEqual(JSON.parse(read("package.json")).version, v, "package.json");
  assert.ok(read("sw.js").includes(`const CACHE = "kashif-v${v}";`), "sw.js cache name");
  assert.ok(read("android/app/build.gradle").includes(`versionName "${v}"`), "android versionName");
  assert.ok(read("ios/project.yml").includes(`MARKETING_VERSION: "${v}"`), "iPhone app version");
  assert.ok(read("CHANGELOG.md").split("\n").some((l) => l === "## " + v || l.startsWith("## " + v + " ")), "CHANGELOG entry");
});

test("every file the service worker precaches exists", () => {
  const files = read("sw.js").match(/const FILES = \[([\s\S]*?)\];/)[1].match(/"([^"]+)"/g).map((x) => x.slice(1, -1));
  for (const f of files) if (f !== "./") assert.ok(fs.existsSync(path.join(__dirname, "..", f)), f);
});
