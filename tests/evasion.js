/*
 * Evasion tricks scammers use to slip past filters. Each one is applied to every
 * scam in the corpus; Kashif must still flag the result. Add new tricks here as
 * they are seen in real messages.
 */
const ZW = ["​", "‌", "‍", "⁠", "­", "͏", "؜"];
const HOMO = { a: "а", e: "е", o: "о", p: "р", c: "с", y: "у", x: "х", i: "і" };

// Apply a function to letters but never inside links (a broken link no longer works for the scammer either)
function outsideLinks(text, fn) {
  return text.split(/(\s+)/).map((w) => (/(https?:\/\/|www\.|\.[a-z]{2,}(\/|$))/i.test(w) ? w : fn(w))).join("");
}
let n = 0;
const every = (k) => () => (n++ % k === 0);

const TRICKS = {
  "invisible characters inside words": (t) => outsideLinks(t, (w) => [...w].map((c, i) => (i % 2 && /\p{L}/u.test(c) ? ZW[i % ZW.length] + c : c)).join("")),
  "stretched letters (tatweel)": (t) => t.replace(/([بتثجحخسشصضطظعغفقكلمنهي])(?=[ء-ي])/g, "$1ــ"),
  "added diacritics": (t) => t.replace(/([ء-ي])/g, (c, _, i) => (i % 3 ? c : c + "َ")),
  "Persian/Urdu letters": (t) => t.replace(/ي/g, "ی").replace(/ك/g, "ک"),
  "emoji between words": (t) => t.replace(/ /g, (m, i) => (i % 2 ? " 🔴 " : " ")),
  "line breaks between words": (t) => t.replace(/ /g, (m, i) => (i % 3 ? " " : "\n")),
  "extra spaces": (t) => t.replace(/ /g, "   "),
  "full-width latin": (t) => outsideLinks(t, (w) => w.replace(/[A-Za-z]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0xFEE0))),
  "look-alike Cyrillic letters": (t) => outsideLinks(t, (w) => w.replace(/[aeopcyxi]/g, (c) => (every(2)() ? HOMO[c] : c))),
  "MiXeD CaSe": (t) => t.replace(/[a-z]/gi, (c, i) => (i % 2 ? c.toUpperCase() : c.toLowerCase())),
  "Arabic-Indic digits": (t) => t.replace(/[0-9]/g, (d) => String.fromCharCode(0x0660 + +d)),
  "dots between Arabic letters": (t) => t.replace(/(^|\s)(بطاقتك|حسابك|الرمز|رمز)(?=\s|$|[.،:])/g, (m, a, w) => a + [...w].join(".")),
  "repeated letters": (t) => outsideLinks(t, (w) => w.replace(/([ء-يa-z])/gi, (c, _, i) => (i % 7 ? c : c + c + c)))
};
module.exports = { TRICKS };
