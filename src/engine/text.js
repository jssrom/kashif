/*
 * Kashif engine, part 1 of 7: Text folding: how Arabic, look-alike letters, digits and hidden characters are made comparable.
 * Loaded before src/engine.js in the page (index.html) and the offline cache (sw.js);
 * in Node, src/engine.js requires it. Each part adds what it defines to K, the engine's shared parts.
 */
// @ts-check
(function (/** @type {any} */ root, /** @type {(K: any) => void} */ part) {
  if (typeof module !== "undefined" && module.exports) module.exports = part;
  else (root.KashifParts = root.KashifParts || {})["text"] = part;
})(typeof self !== "undefined" ? self : this, function (K) {
  "use strict";

  // ------------------------------------------------------------------
  // Normalisation: make Arabic spelling, digits and look-alike forms comparable.
  // Messages and patterns are folded by the SAME foldChar(), so they always match.
  // ------------------------------------------------------------------
  var FOLD = {
    "أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا",   // أ إ آ ٱ → ا
    "ى": "ي", "ئ": "ي",                                              // ى ئ → ي
    "ة": "ه", "ؤ": "و",                                              // ة → ه, ؤ → و
    // Persian and Urdu letters (common in text typed on Urdu/Persian keyboards)
    "ی": "ي", "ې": "ي", "ے": "ي",                          // ی ې ے → ي
    "ک": "ك", "ګ": "ك", "ڪ": "ك",                          // ک ګ ڪ → ك
    // Hindi: chandrabindu and anusvara are typed for each other
    "\u0901": "\u0902",
    "ہ": "ه", "ھ": "ه", "ۀ": "ه", "ە": "ه", "ۃ": "ه" // ہ ھ ۀ ە ۃ → ه
  };
  // Hindi and Bengali dots that many people leave out (nukta, chandrabindu),
  // harakat, tatweel and invisible characters (zero-width, soft hyphen, joiners, direction marks, variation selectors)
  var DROP = /[\u093C\u09BC\u0981\u064B-\u065F\u0670\u0640\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180B-\u180F\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0]/;
  // Emoji and pictographs count as a space between words
  var PICTO = /\p{Extended_Pictographic}|[\u2190-\u21FF\u2300-\u23FF\u25A0-\u27BF\u2B00-\u2BFF]/u;
  // Cyrillic and Greek letters that look like Latin ones (for matching words only; links are checked separately)
  var HOMOGLYPH = { "\u0430": "a", "\u0435": "e", "\u043E": "o", "\u0440": "p", "\u0441": "c", "\u0443": "y", "\u0445": "x",
    "\u0456": "i", "\u0458": "j", "\u0455": "s", "\u0501": "d", "\u04BB": "h", "\u0261": "g", "\u03BF": "o", "\u03B1": "a",
    "\u03BD": "v", "\u03C1": "p", "\u03B9": "i", "\u03BA": "k", "\u03C4": "t", "\u03C5": "u" };

  // Fold one character. forPattern keeps case and digits (regex sources need \S, \D ...).
  function foldChar(c, forPattern) {
    if (DROP.test(c)) return "";
    if (FOLD[c]) return FOLD[c];
    if (forPattern) return c;
    if (/\s/.test(c)) return " ";
    var lower = c.toLowerCase();
    if (HOMOGLYPH[lower]) return HOMOGLYPH[lower];
    var code = c.charCodeAt(0);
    if (code >= 0x0660 && code <= 0x0669) return String(code - 0x0660);
    if (code >= 0x06F0 && code <= 0x06F9) return String(code - 0x06F0);
    if (code >= 0x0966 && code <= 0x096F) return String(code - 0x0966);   // Hindi digits
    if (code >= 0x09E6 && code <= 0x09EF) return String(code - 0x09E6);   // Bengali digits
    return c.toLowerCase();
  }

  // Returns the folded text and, for each folded character, its index in the original text.
  function foldWithMap(text, forPattern) {
    var src = String(text || "");
    var out = [], map = [];
    for (var i = 0; i < src.length; i++) {
      var ch = src[i];
      // keep surrogate pairs together
      if (/[\uD800-\uDBFF]/.test(ch) && i + 1 < src.length) { ch += src[i + 1]; }
      if (!forPattern && PICTO.test(ch)) { out.push(" "); map.push(i); if (ch.length === 2) i++; continue; }
      var nk = ch.normalize ? ch.normalize("NFKC") : ch;   // Arabic presentation forms, full-width letters
      for (var j = 0; j < nk.length; j++) {
        var f = foldChar(nk[j], forPattern);
        for (var k = 0; k < f.length; k++) { out.push(f[k]); map.push(i); }
      }
      if (ch.length === 2) i++;
    }
    // A letter repeated 3+ times counts once: عاااجل → عاجل
    var o2 = [], m2 = [];
    for (var n = 0; n < out.length; n++) {
      var c = out[n];
      if (/[a-zء-ي]/i.test(c) && o2.length >= 2 && o2[o2.length - 1] === c && o2[o2.length - 2] === c) continue;
      if (/[a-zء-ي]/i.test(c) && o2.length >= 1 && o2[o2.length - 1] === c && n + 1 < out.length && out[n + 1] === c) {
        // drop runs longer than two down to one: look ahead to see if this run is 3+
        var run = 1; while (n + run < out.length && out[n + run] === c) run++;
        if (run >= 2) { // o2 already has one c, skip the whole run
          n += run - 1; continue;
        }
      }
      if (c === " " && (o2.length === 0 || o2[o2.length - 1] === " ")) continue;   // one space between words
      o2.push(c); m2.push(map[n]);
    }
    return { text: o2.join(""), map: m2 };
  }

  function normalize(text) { return foldWithMap(text, false).text; }

  // Second view of the text with spaced-out Arabic letters joined: "ر م ز" → "رمز"
  function joinSpacedLetters(folded) {
    var t = folded.text, map = folded.map, out = [], m = [];
    var re = /(^|\s)([\u0621-\u064A](?:[ .\-_*•·|][\u0621-\u064A]){2,})(?=[\s.،:,]|$)/g, last = 0, mt;
    while ((mt = re.exec(t))) {
      var start = mt.index + mt[1].length;
      for (var i = last; i < start; i++) { out.push(t[i]); m.push(map[i]); }
      for (var j = start; j < start + mt[2].length; j++) if (/[\u0621-\u064A]/.test(t[j])) { out.push(t[j]); m.push(map[j]); }
      last = start + mt[2].length;
    }
    if (last === 0) return null;
    for (var k = last; k < t.length; k++) { out.push(t[k]); m.push(map[k]); }
    return { text: out.join(""), map: m };
  }

  // Patterns are written in normalised form (ا not أ, ه not ة, ي not ى).
  // weight: how strongly the sign points to a scam.
  // advice: which advice group to show when the rule matches.

  K.FOLD = FOLD; K.DROP = DROP; K.PICTO = PICTO; K.HOMOGLYPH = HOMOGLYPH; K.foldChar = foldChar; K.foldWithMap = foldWithMap; K.normalize = normalize; K.joinSpacedLetters = joinSpacedLetters;
});
