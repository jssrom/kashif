#!/usr/bin/env node
// Builds dist/kashif.js: the engine (src/engine/*.js and src/engine.js) as one file, for the npm package.
// It works with one <script> tag (window.Kashif), with require(), and with bundlers. The parts are placed one
// after another inside a wrapper, unchanged; only the engine's require() calls for its parts are taken out
// (they are already in the file, and bundlers would look for them).
// Run: node scripts/build-dist.js [output file]   (npm runs it before packing)
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const engine = fs.readFileSync(path.join(ROOT, "src", "engine.js"), "utf8");
const parts = JSON.parse(engine.match(/var PARTS = (\[[^\]]*\])/)[1]);
const version = engine.match(/version: "([\d.]+)"/)[1];
const out = process.argv[2] || path.join(ROOT, "dist", "kashif.js");

const body = parts.map((n) => `// ---- src/engine/${n}.js ----\n` + fs.readFileSync(path.join(ROOT, "src", "engine", n + ".js"), "utf8"))
  .concat("// ---- src/engine.js ----\n" + engine.replace(/\[require\("\.\/engine\/[^\]]*\]/, "null")).join("\n");
if (/require\(/.test(body)) throw new Error("dist/kashif.js would still contain require()");

const file = `/*! Kashif ${version} | scam-message checker engine | MIT licence | https://github.com/jssrom/kashif
 * One-file build of src/engine.js and its parts, made by scripts/build-dist.js. Runs on the device; no network.
 */
(function (global, outer) {
  // Inside this wrapper the parts register on a private object, and the engine is handed out at the end
  var self = { KashifParts: {} }, module;
${body}
  if (outer) outer.exports = self.Kashif; else global.Kashif = self.Kashif;
})(typeof globalThis !== "undefined" ? globalThis : this, typeof module !== "undefined" && module.exports ? module : null);
`;
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, file);
console.log(`Wrote ${path.relative(ROOT, out)} (${(file.length / 1024).toFixed(0)} KB, ${parts.length + 1} files, version ${version})`);
