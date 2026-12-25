#!/usr/bin/env node
// One command for a release: node scripts/release.js 0.12.0
// Updates every place the version lives (VERSION, engine, service-worker cache, Android app),
// writes the real test figures into the README, and checks that CHANGELOG.md has an entry.
// tests/version.test.js fails if any of these disagree, so a half-updated release cannot ship.
"use strict";
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.join(__dirname, "..");
const file = (f) => path.join(root, f);
// Changes are collected and written together, so a missing pattern stops the release before any file is touched
const pending = new Map();
const read = (f) => (pending.has(f) ? pending.get(f) : fs.readFileSync(file(f), "utf8"));
const write = (f, s) => pending.set(f, s);
const saveAll = () => pending.forEach((s, f) => fs.writeFileSync(file(f), s));

const v = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(v || "")) { console.error("Usage: node scripts/release.js X.Y.Z"); process.exit(1); }

function replaceOnce(f, re, to) {
  const s = read(f);
  if (!re.test(s)) throw new Error(`${f}: pattern not found ${re}`);
  write(f, s.replace(re, to));
}

write("VERSION", v + "\n");
replaceOnce("src/engine.js", /version: "\d+\.\d+\.\d+"/, `version: "${v}"`);
replaceOnce("package.json", /"version": "\d+\.\d+\.\d+"/, `"version": "${v}"`);
replaceOnce("sw.js", /const CACHE = "kashif-v\d+\.\d+\.\d+";/, `const CACHE = "kashif-v${v}";`);

// Android: versionName follows the project; versionCode only ever goes up
const gradle = read("android/app/build.gradle");
const oldCode = Number((gradle.match(/versionCode (\d+)/) || [])[1] || 0);
// Rerunning for the same version must not raise the build number again
const code = gradle.includes(`versionName "${v}"`) ? oldCode : oldCode + 1;
replaceOnce("android/app/build.gradle", /versionCode \d+/, `versionCode ${code}`);
replaceOnce("android/app/build.gradle", /versionName "[^"]*"/, `versionName "${v}"`);

// iPhone app
replaceOnce("ios/project.yml", /MARKETING_VERSION: "[^"]*"/, `MARKETING_VERSION: "${v}"`);

// Real figures from the test corpus into the README
const K = require(file("src/engine.js"));
const C = require(file("tests/corpus.js"));
const H = require(file("tests/holdout.js"));
const scams = Object.values(C.SCAMS).flat().length + H.SCAMS.length;
const legit = C.LEGIT.length + H.LEGIT.length;
const patterns = K.RULES.reduce((n, r) => n + r.re.length, 0);
replaceOnce("README.md", /تضم \d+ نمطًا/, `تضم ${patterns} نمطًا`);
replaceOnce("README.md", /\(\d+ رسالة احتيال و\d+ رسالة سليمة/, `(${scams} رسالة احتيال و${legit} رسالة سليمة`);
replaceOnce("README.en.md", /Tuned test set: \d+ scam and \d+ normal messages/, `Tuned test set: ${scams} scam and ${legit} normal messages`);

saveAll();

// Plain line check (no regular expression built from input)
const hasEntry = read("CHANGELOG.md").split("\n").some((l) => l === "## " + v || l.startsWith("## " + v + " "));
if (!hasEntry)
  console.warn(`! CHANGELOG.md has no "## ${v}" entry yet — add one before tagging.`);

execFileSync(process.execPath, ["--test", ...fs.readdirSync(file("tests")).filter((f) => f.endsWith(".test.js")).map((f) => "tests/" + f)],
  { cwd: root, stdio: "inherit" });
console.log(`\nVersion ${v} (Android versionCode ${code}); README: ${scams} scams, ${legit} normal messages, ${patterns} patterns.`);
console.log(`Next: check CHANGELOG.md has "## ${v}", run npm test, then open a pull request. Merging it releases v${v}\n` +
  `automatically: tag, signed files, GitHub release and npm (see docs/releasing.md).`);
