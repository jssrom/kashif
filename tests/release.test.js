// Automatic, signed releases (.github/workflows/release.yml, docs/releasing.md)
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const { section, notes } = require("../scripts/release-notes.js");

const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

test("release notes are the version's own section of the changelog, plus how to check the files", () => {
  const log = "# Changelog\n\n## Unreleased\n- next\n\n## 0.15.0 — 2027-01-01\n- **Chats.** Whole chats\n- more\n\n## 0.14.1\n- old\n";
  assert.strictEqual(section(log, "0.15.0"), "- **Chats.** Whole chats\n- more");
  assert.strictEqual(section(log, "0.14.1"), "- old");
  assert.strictEqual(section(log, "9.9.9"), null);
  const n = notes(log, "0.15.0", "jssrom/kashif");
  assert.ok(n.startsWith("- **Chats.**"));
  assert.ok(n.includes("gh attestation verify kashif-0.15.0.js --repo jssrom/kashif"));
  assert.ok(!n.includes("0.14.1") && !n.includes("next"));
  assert.strictEqual(notes(log, "0.14.1", "x/y", false), "- old\n");
  assert.throws(() => notes(log, "1.0.0", "x/y"));
  // the real changelog has notes for the current version
  assert.ok(section(read("CHANGELOG.md"), read("VERSION").trim()));
});

test("every action in every workflow is pinned to a full commit", () => {
  for (const f of fs.readdirSync(path.join(ROOT, ".github/workflows"))) {
    const uses = [...read(".github/workflows/" + f).matchAll(/^\s*-?\s*uses:\s*(\S+)/gm)].map((m) => m[1]);
    for (const u of uses) assert.match(u, /^[\w.-]+\/[\w./-]+@[0-9a-f]{40}$/, `${f}: ${u}`);
  }
});

test("the release workflow: only the jobs that publish can write, and they don't run the repository's code", () => {
  const wf = read(".github/workflows/release.yml");
  assert.match(wf, /^permissions: \{\}$/m, "nothing by default");
  const jobs = {};
  wf.split(/\n  (?=[\w-]+:\n)/).slice(1).forEach((block) => { jobs[block.split(":")[0]] = block; });
  for (const name of ["check", "build", "android", "publish", "npm", "tag-only"]) assert.ok(jobs[name], name);
  for (const name of ["check", "build", "android"]) assert.ok(!/: write/.test(jobs[name]), name + " is read-only");
  for (const name of ["publish", "npm", "tag-only"]) {
    assert.ok(!/actions\/checkout/.test(jobs[name]), name + " checks out no code");
    assert.ok(!/run: (npm ci|node |gradle)|npm run /.test(jobs[name]), name + " runs no build");
  }
  assert.match(jobs.publish, /attest-build-provenance/);
  assert.match(jobs.publish, /id-token: write/);
  assert.match(jobs.npm, /--provenance/);
  assert.match(jobs.check, /merge-base --is-ancestor/, "only a commit on main can be tagged");
  assert.match(wf, /paths: \[VERSION\]/);
});

test("Android release signing is used only when the key is given", () => {
  const g = read("android/app/build.gradle");
  assert.match(g, /def keystore = System\.getenv\("KASHIF_KEYSTORE"\)/);
  assert.match(g, /if \(keystore\) signingConfig signingConfigs\.release/);
  assert.ok(!/storePassword "|keyPassword "/.test(g), "no password written in the file");
});
