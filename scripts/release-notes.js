#!/usr/bin/env node
// Prints the release notes for one version: its section of CHANGELOG.md, then how to check the files.
// Used by .github/workflows/release.yml. Run: node scripts/release-notes.js 0.15.0
"use strict";
const fs = require("fs");
const path = require("path");

function section(changelog, version) {
  const lines = changelog.split("\n");
  const start = lines.findIndex((l) => l === "## " + version || l.startsWith("## " + version + " "));
  if (start < 0) return null;
  let end = lines.findIndex((l, i) => i > start && /^## /.test(l));
  if (end < 0) end = lines.length;
  return lines.slice(start + 1, end).join("\n").trim();
}

function notes(changelog, version, repo, withFiles = true) {
  const body = section(changelog, version);
  if (body == null) throw new Error(`CHANGELOG.md has no "## ${version}" section`);
  if (!withFiles) return body + "\n";
  return `${body}

---

### Checking the files

Every file below was built from this release's commit by GitHub Actions, and signed with Sigstore
(no private key is involved: the signature names the workflow and commit that built it).

\`\`\`sh
gh attestation verify kashif-${version}.js --repo ${repo}   # any file from this release
sha256sum --check SHA256SUMS.txt
\`\`\`

| File | What it is |
| --- | --- |
| \`kashif-web-${version}.zip\` | The website, to host Kashif yourself |
| \`kashif-${version}.js\` | The engine as one file (\`window.Kashif\` or \`require\`) |
| \`kashif-scam-check-${version}.tgz\` | The npm package, as published |
| \`kashif-${version}.sigstore.json\` | The signed record of how the files were built |
| \`SHA256SUMS.txt\` | Checksums of the files |
`;
}

module.exports = { section, notes };

if (require.main === module) {
  const version = process.argv[2];
  if (!/^\d+\.\d+\.\d+$/.test(version || "")) { console.error("Usage: node scripts/release-notes.js X.Y.Z [--notes-only]"); process.exit(1); }
  const changelog = fs.readFileSync(path.join(__dirname, "..", "CHANGELOG.md"), "utf8");
  process.stdout.write(notes(changelog, version, process.env.GITHUB_REPOSITORY || "jssrom/kashif", !process.argv.includes("--notes-only")));
}
