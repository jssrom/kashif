#!/usr/bin/env node
// Refreshes the list of real site-name endings in src/engine/links.js from the "tlds" npm package (IANA data):
//   npm pack tlds && tar xzf tlds-*.tgz && node scripts/update-tlds.js package/index.json
const fs = require("fs");
const path = require("path");
const list = JSON.parse(fs.readFileSync(process.argv[2], "utf8")).filter((t) => /^[a-z]{2,}$/.test(t)).sort();
if (list.length < 1200) throw new Error("The list looks incomplete: " + list.length);
const file = path.join(__dirname, "..", "src", "engine", "links.js");
const src = fs.readFileSync(file, "utf8");
const out = src.replace(/var TLDS = \(" [a-z ]+ "\);/, () => `var TLDS = (" ${list.join(" ")} ");`);
if (!/var TLDS = \(" [a-z ]+ "\);/.test(src)) throw new Error("TLDS not found in src/engine/links.js");
fs.writeFileSync(file, out);
console.log(`${list.length} endings written.`);
