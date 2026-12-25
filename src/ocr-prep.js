// Kashif: preparing a screenshot or photo of a screen for reading, and tidying the text read from it.
// Loaded only when a picture is read (with Tesseract.js); everything here stays on the device.
// @ts-check
(function (/** @type {any} */ root) {
  "use strict";

  // Turns the pixels into grey with a stretched contrast, and dark-mode pictures (light text on a dark
  // background, like WhatsApp at night) into dark-on-light. A photo of a screen is often dim and greyish;
  // stretching the darkest and lightest 1% to black and white makes its letters clearer.
  // data: RGBA bytes (ImageData.data), changed in place. Returns what was done.
  function prepPixels(data) {
    var hist = new Uint32Array(256), n = 0, i, y;
    for (i = 0; i < data.length; i += 16) {          // every 4th pixel is enough to judge
      hist[(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) | 0]++; n++;
    }
    if (!n) return { inverted: false, lo: 0, hi: 255 };
    function at(p) { var want = n * p, sum = 0; for (var v = 0; v < 256; v++) { sum += hist[v]; if (sum >= want) return v; } return 255; }
    var lo = at(0.01), hi = at(0.99), mid = at(0.5);
    var inverted = mid < 110;
    if (hi - lo < 24) { lo = Math.max(0, lo - 12); hi = Math.min(255, hi + 12); }   // a nearly blank picture: leave it be
    var map = new Uint8ClampedArray(256), span = hi - lo;
    for (y = 0; y < 256; y++) {
      var v = (y - lo) * 255 / span;
      map[y] = inverted ? 255 - v : v;
    }
    for (i = 0; i < data.length; i += 4) {
      y = map[(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) | 0];
      data[i] = data[i + 1] = data[i + 2] = y;
    }
    return { inverted: inverted, lo: lo, hi: hi };
  }

  // How much to scale a picture before reading: small pictures are enlarged (letters need to be
  // about 20 pixels tall to be read well), big photos are shrunk to 1600 pixels wide.
  function scaleFor(width) {
    if (width < 1000) return Math.min(2.5, 1200 / width);
    return Math.min(1, 1600 / width);
  }

  var MARKS = /^[\s\u200e\u200f\u202a-\u202e\u2066-\u2069]+|[\s\u200e\u200f\u202a-\u202e\u2066-\u2069]+$/g;
  // A line with only a clock, battery, signal, a message time or stray specks of an icon
  var NOISE_WORD = /^(?:\d{1,2}[:.]\d{2}(?:[:.]\d{2})?|[AaPp]\.?[Mm]\.?|ص|م|\d{1,3}(?:[.,]\d{1,2})?%|[345]G\+?|LTE\+?|VoLTE|Wi-?Fi|\d{1,3}|[^\w\u0600-\u06ff\u0900-\u09ff]{1,3}|\w)$/;
  var TLD = "com|net|org|info|top|xyz|site|online|link|live|click|shop|vip|cc|co|me|io|app|icu|buzz|cfd|sbs|lol|ly|om|ae|sa|qa|kw|bh|in|pk|ph|bd|uk|us";
  var SPACED_DOT = new RegExp("([a-z0-9-]{2,})(?: \\. ?|\\. )(" + TLD + ")(?![a-z0-9])", "gi");

  // Tidies text read from a picture: removes status-bar and time-only lines, mends the start of links
  // ("hitps://", "ttps://", "https: //") and a space read beside a dot ("bank-login. top").
  function cleanOcr(text) {
    return String(text || "").split("\n").map(function (line) {
      line = line.replace(MARKS, "");
      var words = line.split(/\s+/).filter(Boolean);
      if (!words.length || words.every(function (w) { return NOISE_WORD.test(w); })) return null;
      return line
        .replace(/(^|[\s"'“«(\[])["'“«]?(?:(?:hi|h|n)?t?tps?|https?s)\s?:\s?\/\s?\/\s?(?=[a-z0-9])/gi, function (m, pre) {
          return pre + (/s\s?:/i.test(m) ? "https://" : "http://");
        })
        .replace(/\bwww\s?\.\s?(?=[a-z0-9])/gi, "www.")
        .replace(SPACED_DOT, "$1.$2");
    }).filter(function (l) { return l !== null; }).join("\n");
  }

  // Joins the parts of a long screenshot. Parts overlap, so the last lines of one can come again as the
  // first lines of the next: only that repeated block (up to 5 lines, in the same order) is dropped.
  // A line that is really written twice stays.
  function joinParts(texts) {
    var out = [];
    texts.forEach(function (txt) {
      var lines = String(txt || "").split("\n").map(function (l) { return l.trim(); }).filter(Boolean);
      var skip = 0;
      for (var k = Math.min(5, lines.length, out.length); k > 0 && !skip; k--)
        if (out.slice(-k).join("\n") === lines.slice(0, k).join("\n")) skip = k;
      out = out.concat(lines.slice(skip));
    });
    return out.join("\n");
  }

  var api = { prepPixels: prepPixels, scaleFor: scaleFor, cleanOcr: cleanOcr, joinParts: joinParts };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.KashifOcr = api;
})(typeof self !== "undefined" ? self : this);
