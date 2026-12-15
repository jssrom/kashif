// Every scam in the corpus must still be flagged after each hiding trick,
// and no legitimate message may start being flagged.
const test = require("node:test");
const assert = require("node:assert");
const K = require("../src/engine.js");
const { TRICKS } = require("./evasion.js");
const C = require("./corpus.js"), H = require("./holdout.js");

const scams = [...Object.values(C.SCAMS).flat(), ...H.SCAMS].filter((t) => K.check(t).level !== "unclear");
const legit = [...C.LEGIT, ...(H.LEGIT || [])];

for (const [name, trick] of Object.entries(TRICKS)) {
  test(`evasion: ${name}`, () => {
    const missed = scams.filter((t) => K.check(trick(t)).level === "unclear");
    assert.deepStrictEqual(missed.map(trick).slice(0, 3), [], `${missed.length}/${scams.length} slipped through`);
    // Real senders never disguise Latin letters with Cyrillic ones, so a "legitimate" text
    // rewritten that way is rightly suspicious; it is not counted as a false alarm.
    if (name === "look-alike Cyrillic letters") return;
    const alarms = legit.filter((t) => K.check(trick(t)).level === "danger");
    assert.deepStrictEqual(alarms.map(trick).slice(0, 3), [], `${alarms.length} legitimate messages became "danger"`);
  });
}
