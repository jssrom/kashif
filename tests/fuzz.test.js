// No message may make Kashif slow (protection against inputs crafted to freeze the page).
const test = require("node:test");
const assert = require("node:assert");
const K = require("../src/engine.js");

const N = 6000;
const rep = (s, n = N) => s.repeat(Math.ceil(n / s.length)).slice(0, n);
const AR = "ابتثجحخدذرزسشصضطظعغفقكلمنهوي";
let seed = 7;
const rand = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const rnd = (alpha, n) => Array.from({ length: n }, () => alpha[Math.floor(rand() * alpha.length)]).join("");

const CASES = {
  "one letter repeated": rep("a"), "www repeated": rep("w"), "long host": rep("a-") + ".com",
  "long url": "https://" + rep("a.") + "com/" + rep("x"), "arabic letter run": rep("ا"), "arabic words": rep("تم ايقاف "),
  "spaced letters": rep("ر "), "dots and hyphens": rep(".-"), "many links": rep("bit.ly/x "), "digits": rep("1"), "digits and commas": rep("12,"), "amounts": rep("rs 500 "), "daily amounts": rep("123 daily "),
  "urdu code word": rep("کوڈ "), "hindi code word": rep("कोड "), "bengali code word": rep("কোড "), "filipino words": rep("ang code mo "),
  "emoji": rep("🔴"), "latin+cyrillic": rep("aа"), "at signs": rep("@a "), "near-miss arabic": rep("خلال ساعه رسوم الشحن تم اختيارك "),
  "near-miss english": rep("if you did not order call "), "callback stress": "order " + rep("x ") + " if you did not order call +1",
  "random arabic": rnd(AR + " ", N), "random latin": rnd("abcdefghijklmnopqrstuvwxyz .-/:", N),
  "random mix": rnd(AR + "abcxyz0123 .-/:@аο", N), "very long input": rep("تم ايقاف بطاقتك اضغط هنا bit.ly/x ", 200000)
};

for (const [name, text] of Object.entries(CASES)) {
  test(`fast on: ${name}`, () => {
    const t0 = process.hrtime.bigint();
    K.check(text);
    K.warningText(text, "https://example.org/");
    const ms = Number(process.hrtime.bigint() - t0) / 1e6;
    assert.ok(ms < 1500, `${name} took ${ms.toFixed(0)} ms`);
  });
}

test("very long messages are checked up to the limit and marked", () => {
  const r = K.check("تم ايقاف بطاقتك اضغط هنا bit.ly/x " + rep("ا", 70000));
  assert.strictEqual(r.truncated, true);
  assert.notStrictEqual(r.level, "unclear");
});

test("family warning removes bare links too", () => {
  const w = K.warningText("فعّل بطاقتك: bankmuskat.com/x الآن", "");
  assert.ok(!w.includes("bankmuskat"));
});
