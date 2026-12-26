#!/usr/bin/env node
// Turns training messages into feature numbers for scripts/model/build.py, with the same code the app uses.
// Input: a file with one {"t": message, "y": 1 for a scam or 0, "lang": "English"} per line, from the collections listed
// in docs/model.md. The project's own test messages and the ordinary messages in ordinary.js are added here.
"use strict";
const fs = require("fs");
const K = require("../../src/engine.js");
const C = require("../../tests/corpus.js"), H = require("../../tests/holdout.js"), L = require("../../tests/languages.js");
const [out, file, table] = process.argv.slice(2);   // table: "ar" keeps only the messages the Arabic table is used for
const rows = [];
function add(t, y, w) { if (table === "ar" && !K.modelIsArabic(t)) return; const f = K.modelFeatures(t); if (f.words >= 4) rows.push({ y, w, f: table === "ar" ? [...new Set(f.ids.map((i) => i % 4096))] : f.ids }); }
if (file) fs.readFileSync(file, "utf8").split("\n").filter(Boolean).forEach((line) => {
  const m = JSON.parse(line);
  // Scams in languages with few examples count more; ordinary messages count double (a false alarm costs more)
  // A line can carry its own weight "w": texts written by a generator count less than people's
  add(m.t, m.y, m.w || (m.y ? (m.lang === "English" ? 1 : 8) : 2));
});
const own = (list, y) => list.forEach((t) => add(t, y, y ? 12 : 24));
own([...Object.values(C.SCAMS).flat(), ...H.SCAMS, ...Object.values(L.SCAMS).flat()], 1);
own([...C.LEGIT, ...H.LEGIT, ...Object.values(L.LEGIT || {}).flat()], 0);
for (const m of require("./ordinary.js").make(14)) if (m.k % 5 !== 4 || process.env.ALL) add(m.t, 0, 12);
fs.writeFileSync(out, JSON.stringify(rows));
console.log(rows.length + " messages");
