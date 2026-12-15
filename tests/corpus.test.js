const test = require("node:test");
const assert = require("node:assert");
const K = require("../src/engine.js");
const main = require("./corpus.js");
const blind = require("./holdout.js");

const scams = [...Object.values(main.SCAMS).flat(), ...blind.SCAMS];
const legit = [...main.LEGIT, ...blind.LEGIT];

test(`every scam in the corpus is flagged (${scams.length} messages)`, () => {
  const missed = scams.filter((t) => K.check(t).level === "unclear");
  assert.deepStrictEqual(missed, []);
});

test(`no legitimate message is flagged (${legit.length} messages)`, () => {
  const alarms = legit.filter((t) => K.check(t).level !== "unclear");
  assert.deepStrictEqual(alarms, []);
});
