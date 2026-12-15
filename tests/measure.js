// Prints how well Kashif does on the corpus: node tests/measure.js
const K = require("../src/engine.js");
const { SCAMS, LEGIT } = require("./corpus.js");

let total = 0, caught = 0, danger = 0;
const missed = [];
for (const [family, list] of Object.entries(SCAMS)) {
  for (const text of list) {
    total++;
    const r = K.check(text);
    if (r.level !== "unclear") caught++;
    if (r.level === "danger") danger++;
    else if (r.level === "unclear") missed.push(`[${family}] (${r.score}) ${text}`);
  }
}
const alarms = LEGIT.map((t) => [t, K.check(t)]).filter(([, r]) => r.level !== "unclear");
console.log(`Scams caught: ${caught}/${total} (${Math.round(caught / total * 100)}%), as danger: ${danger}`);
console.log(`False alarms: ${alarms.length}/${LEGIT.length}`);
if (missed.length) console.log("\nMISSED:\n" + missed.join("\n"));
if (alarms.length) console.log("\nFALSE ALARMS:\n" + alarms.map(([t, r]) => `(${r.level} ${r.score} ${r.reasons.map(x => x.id)}) ${t}`).join("\n"));
module.exports = { total, caught, alarms: alarms.length, legit: LEGIT.length };
