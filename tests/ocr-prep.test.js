// Preparing pictures for reading, and tidying the text read from them (src/ocr-prep.js)
const test = require("node:test");
const assert = require("node:assert");
const O = require("../src/ocr-prep.js");

const pixels = (vals) => { const d = new Uint8ClampedArray(vals.length * 4); vals.forEach((v, i) => { d.set([v, v, v, 255], i * 4); }); return d; };

test("a dim, greyish photo gets its contrast stretched to black and white", () => {
  const vals = []; for (let i = 0; i < 4000; i++) vals.push(i % 10 === 0 ? 90 : 160);   // dark letters on a grey screen
  const d = pixels(vals), r = O.prepPixels(d);
  assert.strictEqual(r.inverted, false);
  assert.strictEqual(d[0], 0);          // a letter becomes black
  assert.strictEqual(d[4], 255);        // the background becomes white
});

test("dark mode (light text on a dark background) becomes dark on light", () => {
  const vals = []; for (let i = 0; i < 4000; i++) vals.push(i % 10 === 0 ? 230 : 20);
  const d = pixels(vals), r = O.prepPixels(d);
  assert.strictEqual(r.inverted, true);
  assert.strictEqual(d[0], 0);
  assert.strictEqual(d[4], 255);
});

test("a blank picture is left as it is, without amplifying specks", () => {
  const d = pixels(new Array(400).fill(250)); O.prepPixels(d);
  assert.ok(d[0] > 100, String(d[0]));
});

test("small pictures are enlarged and big photos shrunk", () => {
  assert.ok(O.scaleFor(400) > 2);
  assert.ok(O.scaleFor(900) > 1);
  assert.strictEqual(O.scaleFor(1200), 1);
  assert.strictEqual(O.scaleFor(4000), 0.4);
  assert.ok(O.scaleFor(200) <= 2.5);
});

test("status-bar, clock and time-only lines are dropped; the message stays", () => {
  const read = ["\u200e4G 87% 9:41\u200f", "Dear customer, your card is blocked", "10:20 PM", "PM 10:20 1", "91 6 46", "Your code is 4821", "4821", "Pay 500 OMR", "I paid 50% already", "عزيزي العميل", "م 10:21"].join("\n");
  assert.deepStrictEqual(O.cleanOcr(read).split("\n"), ["Dear customer, your card is blocked", "Your code is 4821", "4821", "Pay 500 OMR", "I paid 50% already", "عزيزي العميل"]);
});

test("misread link starts and spaces beside a dot are mended", () => {
  const cases = [
    ["hitps://bank-verify.top/login", "https://bank-verify.top/login"],
    ['"ttps://bank-verify.top login', 'https://bank-verify.top login'],
    ["htps://x.com", "https://x.com"],
    ["go to https: // secure.site now", "go to https://secure.site now"],
    ["http:/ /a.b", "http://a.b"],
    ["visit www. example .com now", "visit www.example.com now"],
    ["https://bank-oman. top/verify", "https://bank-oman.top/verify"],
    ["ftp://files.example.com", "ftp://files.example.com"],
    ["The meeting ends at 5. Come early", "The meeting ends at 5. Come early"],
    ["I like it. Come over", "I like it. Come over"]
  ];
  for (const [a, b] of cases) assert.strictEqual(O.cleanOcr(a), b, a);
});

test("mended text is still flagged by the checker", () => {
  const K = require("../src/engine.js");
  const r = K.check(O.cleanOcr("9:41 4G 87%\nYour card is blocked. Verify at hitps://bank-verify. top/login\n10:20 PM"));
  assert.strictEqual(r.level, "danger");
  assert.ok(r.links.some((l) => /bank-verify\.top/.test(l.host || l.url || JSON.stringify(l))));
});
