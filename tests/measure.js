// Prints how well Kashif does: node tests/measure.js
const K = require("../src/engine.js");
const main = require("./corpus.js");
const tuned = require("./holdout.js");
const blind = require("./blind.js");

function run(name, scams, legit) {
  const missed = scams.filter((t) => K.check(t).level === "unclear");
  const danger = scams.filter((t) => K.check(t).level === "danger").length;
  const alarms = legit.filter((t) => K.check(t).level !== "unclear");
  const withLinks = legit.filter((t) => /https?:\/\/|www\./.test(t));
  const linkAlarms = alarms.filter((t) => /https?:\/\/|www\./.test(t));
  if (!scams.length && !legit.length) { console.log(`${name}: empty`); return; }
  console.log(`${name}: scams caught ${scams.length - missed.length}/${scams.length}` +
    ` (${Math.round((scams.length - missed.length) / Math.max(1, scams.length) * 100)}%), as danger ${danger};` +
    ` false alarms ${alarms.length}/${legit.length}` +
    (withLinks.length ? ` (with official links: ${linkAlarms.length}/${withLinks.length})` : ""));
  missed.forEach((t) => console.log("   MISSED: " + t));
  // Accuracy gate: the tuned corpus must stay at 100% caught and 0 false alarms
  if (name === "Tuned corpus" && (missed.length || alarms.length)) process.exitCode = 1;
  alarms.forEach((t) => console.log("   FALSE ALARM: " + t));
}

run("Tuned corpus", [...Object.values(main.SCAMS).flat(), ...tuned.SCAMS], [...main.LEGIT, ...tuned.LEGIT]);
run("Sealed blind set", blind.SCAMS, blind.LEGIT);
