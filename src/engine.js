/*
 * كاشف — محرّك فحص رسائل الاحتيال
 * Kashif scam-message checker engine.
 *
 * Runs fully on the user's device: no network calls.
 * Works in the browser (window.Kashif) and in Node (require).
 *
 * To add a new scam pattern, edit RULES below and add a sample
 * message to tests/samples.json. See CONTRIBUTING.md.
 */
// @ts-check
(function (/** @type {any} */ root) {
  "use strict";
  /** @typedef {import("../types/kashif").Result} Result */
  /** @typedef {{ id: string, weight: number, reason?: string, advice?: string, params?: Record<string, any> }} Hit */
  /** @typedef {{ start: number, end: number, id?: string, tag?: string }} RawSpan */

  // The engine's parts (src/engine/*.js), in order; each adds what it defines to K
  var K = {};
  var PARTS = ["text", "rules", "links", "advice", "phones", "chat", "model"];
  var loaded = typeof module !== "undefined" && module.exports ? [require("./engine/text.js"), require("./engine/rules.js"), require("./engine/links.js"), require("./engine/advice.js"), require("./engine/phones.js"), require("./engine/chat.js"), require("./engine/model.js")]
    : PARTS.map(function (n) { return (root.KashifParts || {})[n]; });
  loaded.forEach(function (part, i) { if (!part) throw new Error("Kashif: src/engine/" + PARTS[i] + ".js is not loaded"); part(K); });
  var foldWithMap = K.foldWithMap, joinSpacedLetters = K.joinSpacedLetters, RULES = K.RULES, findLinks = K.findLinks, WORDISH_RE = K.WORDISH_RE, LATIN_RE = K.LATIN_RE, GRCY_RE = K.GRCY_RE, analyseLink = K.analyseLink, ADVICE = K.ADVICE, AFTER_CLICK = K.AFTER_CLICK, regionName = K.regionName, findPhones = K.findPhones, params = K.params, qrInfo = K.qrInfo, parseChat = K.parseChat, chatEscalation = K.chatEscalation;
  // Used by the parts at check time
  var normalize = K.normalize, extractLinks = K.extractLinks, realDomain = K.realDomain, lookalikeOf = K.lookalikeOf;

  var MAX_INPUT = 5000;   // a long message is checked in parts of 5000 characters
  var MAX_TAIL = 2000;    // the first part is read together with the last 2000 characters
  var MAX_TOTAL = 60000;  // beyond this only the beginning and the end are checked, and the page says so
  var OVERLAP = 600;      // parts overlap, so a scam on the edge between two parts is seen whole

  // Checks a message. A long one is checked part by part, and the most suspicious part gives the result,
  // so a scam cannot hide in the middle of a long text. A WhatsApp chat is checked message by message.
  /** @param {string} message @param {import("../types/kashif").CheckOptions} [options] @returns {Result} */
  function check(message, options) {
    var full = String(message || "");
    var chat = parseChat(full);
    return chat ? checkChat(full, chat, options || {}) : checkFull(full, options);
  }

  // ---------- A whole chat ----------
  // Each message is read by itself, and together with the same person's messages just before it (a scam is often
  // sent in pieces). Messages from different people or far apart are never added up: an ordinary long chat would
  // look like a scam. options.me: the reader's own name in the chat, whose messages are left out.
  var CHAT_RUN = 4;
  function checkChat(full, chat, options) {
    var msgs = chat.messages, me = options.me && chat.names.indexOf(options.me) >= 0 ? options.me : null;
    var use = [], total = 0, cut = false;
    // Newest first, so a chat longer than the limit loses its oldest messages
    for (var i = msgs.length - 1; i >= 0; i--) {
      total += msgs[i].text.length;
      if (total > MAX_TOTAL && use.length) { cut = true; break; }
      use.unshift(i);
    }
    var best = null, bestRun = [], mine = Object.create(null), links = [], phones = [];
    // Each different text is checked once ("ok" can come a hundred times), so a chat of thousands of messages stays quick
    var done = Object.create(null);
    function one(k) { var t = msgs[k].text; return done[t] || (done[t] = checkFull(t, options)); }
    function says(k) { return one(k).reasons.some(function (x) { return x.weight > 0; }); }
    use.forEach(function (k) {
      if (msgs[k].who === me) return;
      var r = one(k);
      if (!best || r.score > best.score) { best = r; bestRun = [k]; }
      r.links.forEach(function (l) { if (links.length < 8 && !links.some(function (x) { return x.host === l.host && x.real === l.real; })) links.push(l); });
      r.phones.forEach(function (p) { if (phones.length < 8 && !phones.some(function (x) { return x.number === p.number; })) phones.push(p); });
      // A warning or a real code says "code" and "bank" too; it is not a piece of a scam
      if (r.reasons.some(function (x) { return x.id === "warning-about-scam" || x.id === "real-code"; })) return;
      var run = mine[msgs[k].who] = (mine[msgs[k].who] || []).concat(k).slice(-CHAT_RUN);
      if (run.length > 1 && run[run.length - 1] - run[0] < 12 && run.some(says)) {
        // Only what makes a combined scam: signs from different messages that belong together
        var joined = checkFull(run.map(function (x) { return msgs[x].text; }).join("\n"), options);
        if (joined.score > best.score && joined.reasons.some(function (x) { return CHAT_COMBOS.indexOf(x.id) >= 0; })) { best = joined; bestRun = run; }
      }
    });
    if (!best) best = checkFull("", options);
    // The long scam is one person's: the result shows that person's message, not someone else's signs
    var esc = chatEscalation(chat, me, one);
    if (esc && (!bestRun.length || msgs[bestRun[0]].who !== esc.who || bestRun[bestRun.length - 1] < esc.money - 1)) { bestRun = [esc.money - 1]; best = one(esc.money - 1); }
    best = Object.assign({}, best, { reasons: best.reasons.slice() });      // a copy: what follows adds to it
    // The place of each marked part in the original text
    var starts = [], len = 0;
    bestRun.forEach(function (k) { starts.push([len, k]); len += msgs[k].text.length + 1; });
    best.spans = best.spans.map(function (x) {
      var o = { start: toChat(x.start), end: toChat(x.end - 1) + 1 };
      if (x.id) o.id = x.id; if (x.tag) o.tag = x.tag;
      return o;
    });
    function toChat(p) {
      var s = starts[0]; starts.forEach(function (x) { if (x[0] <= p) s = x; });
      var at = msgs[s[1]].at, q = Math.min(p - s[0], Math.max(0, msgs[s[1]].text.length - 1)), line = at[0];
      at.forEach(function (x) { if (x[0] <= q) line = x; });
      return line[1] + (q - line[0]);
    }
    best.truncated = cut;
    if (links.length) best.links = best.links.concat(links.filter(function (l) { return !best.links.some(function (x) { return x.host === l.host && x.real === l.real; }); }));
    if (phones.length) best.phones = best.phones.concat(phones.filter(function (p) { return !best.phones.some(function (x) { return x.number === p.number; }); }));
    best.chat = { messages: msgs.length, senders: chat.senders, names: chat.names };
    if (esc) {
      best.reasons.unshift({ id: "chat-escalation", weight: 4, params: { from: esc.opener, to: esc.money },
        reason: "المحادثة بدأت برقم خطأ أو تحية من غريب (الرسالة " + esc.opener + ") ثم انتقلت إلى المال أو الاستثمار (الرسالة " + esc.money + ") — هذا مسار شائع لاحتيال طويل" });
      best.reasons.sort(function (a, b) { return b.weight - a.weight; });
      best.score += 4;
      best.level = levelOf(best.score);
      if (best.level !== "unclear" && best.advice.length < 3) best.advice = adviceFor(["invest", "chat", "general"], true);
    }
    if (best.level !== "unclear" && bestRun.length) {
      // Which message raised it: of a run, the one with the most signs by itself
      var top = bestRun[bestRun.length - 1], high = -1;
      bestRun.forEach(function (k) { var sc = one(k).score; if (sc > high) { high = sc; top = k; } });
      best.chat.flagged = { number: top + 1, who: msgs[top].who, text: msgs[top].text, from: bestRun[0] + 1, to: bestRun[bestRun.length - 1] + 1 };
    }
    return best;
  }
  // Signs that only exist when two parts of a scam meet
  var CHAT_COMBOS = ["relative-money", "chat-with-offer", "staff-asks-code", "code-by-mistake"];
  /** @param {number} score @returns {import("../types/kashif").Level} */
  function levelOf(score) { return score >= 6 ? "danger" : score >= 3 ? "suspicious" : "unclear"; }

  function checkFull(full, options) {
    var best = checkPart(full, options);
    if (full.length <= MAX_INPUT + MAX_TAIL) return best;
    var end = Math.min(full.length, MAX_TOTAL);
    for (var at = MAX_INPUT - OVERLAP; at < end; at += MAX_INPUT - OVERLAP) {
      var part = checkPart(full.slice(at, Math.min(at + MAX_INPUT, end)), options);
      if (part.score > best.score) {
        part.spans = part.spans.map(function (x) { x.start += at; x.end += at; return x; });
        best = part;
      }
    }
    best.truncated = full.length > MAX_TOTAL;
    return best;
  }

  // Numbers banks and authorities use: short codes, free and shared-cost numbers, and Gulf landlines. A scammer's
  // number is nearly always a mobile or a foreign one. This never makes a message fine: it only means that giving
  // such a number in a WARNING, or in a real code message, is not counted as asking the reader to do something.
  function institutionNumber(raw) {
    var d = String(raw).replace(/\D/g, "").replace(/^00/, "");
    if (/^(968|971|966|965|974|973)\d{7,9}$/.test(d) && !/^[1-9]\d{6,7}$/.test(d)) d = d.slice(3);
    return /^(\d{3,6}|(800|600|920)\d{4,7}|1\d{6,7}|2\d{7}|4\d{7}|0[1-4679]\d{7})$/.test(d);
  }
  var CONTACT_RE = /(اتصل|اتصلي|اتصلوا|الاتصال|كلمنا|تواصل|ابلغ|بلغ|للابلاغ|للتبليغ|للاستفسار|للمساعده|ارسل|ارسلها|ارسله|call|dial|contact|text|sms|forward|report)[^\d\n]{0,40}((?:\+|00)?\d[\d \-]{1,15}\d)/g;
  // The text without its "for questions call 24…" lines, when every number in them is an institution's
  function withoutContacts(norm) {
    return norm.replace(CONTACT_RE, function (m, _v, num) { return institutionNumber(num) ? " " : m; });
  }
  // A sentence that warns about scams, or says what the bank never asks
  var WARNISH = /(^|[^ء-ي])(لا|لن|ولا|ولن|فلا) (تشارك|تعط|تفصح|ترسل|تصدق|تنخدع|تتجاوب|تستجب|ترد|تفتح|تضغط|تحول|تنقل|تثق|تتفاعل|تدخل|تكتب|يطلب|نطلب|تطلب|يتصل|نتصل|تتصل|يستلم|نستلم|يرسل|نرسل)|احذر|تحذر|يحذر|تحذير|تنبيه امني|انتبه|محتال|نصاب|احتيال|مزيف|مزور|وهمي|انتحال|ينتحل|نفت|تنفي|ينفي|نفي |اشاعه|شايعه|\bnever\b|\b(will|would) not (ask|call|request)|\bwon'?t (ask|call|request)|\b(do not|don'?t)[ _](share|give|send|believe|fall|respond|reply|click|open|trust|forward|provide|enter|move|transfer)|\bscam|\bfraud|\bfake\b|\bbeware\b|\bwarns?\b|\bwarning\b|\bhoax\b|\bphishing\b|\bnahi (poochta|poochte|mangta|mangte)\b/;
  // Where a warning may start in the middle of a line: "…pay here Beware of fake messages", "… the bank will never ask"
  var WARN_START = /(\s)(?=(?:احذر|إحذر|تحذير|انتبه|تنبيه|beware|warning)(?:[^a-zء-ي]|وا |ي )|(?:(?:البنك|بنكك|المصرف|نحن|موظفونا|we|the bank|our staff|staff) )?(?:لن |لا (?:تشارك|تعط|تفصح|تصدق|تنخدع|نطلب|يطلب)|will never|would never|never (?:ask|share)|(?:do not|don'?t) (?:share|believe|fall))|\d{4,8} (?:is|هو) )/gi;
  // A sentence that gives the reader a code: "482913 is your code"
  var GIVES_CODE = /(رمز|الرمز|كود) [^\da-z]{0,60}: ?\d{4,8}\b|(رمز|كود|الرمز|الكود|الرقم السري( المؤقت)?|code|otp|pin|passcode|كوڈ|او ?ٹي ?پي|कोड|ओ ?टी ?पी|কোড|ওটিপি)\D{0,40}\b(\d{4,8}|\d{3}[- ]\d{3})\b|\b(otp|code|pin)\b.{0,90}\b(is|hai)\b ?:? ?\d{4,8}\b|\b(\d{4,8}|\d{3}[- ]\d{3})\b\D{0,40}(رمز|كود|الرمز|الكود|code|otp|pin|passcode|كوڈ|او ?ٹي ?پي|कोड|ओ ?टी ?पी|কোড|ওটিপি)/;
  // What is left of a message once its warning sentences are taken out. A real warning leaves nothing that looks like
  // a scam; a scam with "beware of fake messages" added to it still has its own request there.
  function besidesWarnings(text) {
    // A question keeps its mark at the start of what follows it (\u0002), to tell a quoted rumour from a statement
    // Text broken into very short lines (copied from a narrow bubble): there a new line is not a new sentence
    var lines = String(text).split("\n");
    if (lines.length > 3 && text.length / lines.length < 25) text = lines.join(" ");
    var pieces = String(text).replace(WARN_START, "$1\u0001").replace(/[؟?](?=\s|$)/g, "\u0001\u0002")
      .split(/[.!۔।\n\u0001]+(?=\s|$)|[\n\u0001]|(?=[،,;؛]\s)/);
    /** @type {string[]} */ var kept = []; var warned = false;
    pieces.forEach(function (p, i) {
      if (!p) return;
      // "25% off fines? The police denied it": the question is the rumour, not an offer
      if (p[0] === "\u0002") {
        p = p.slice(1);
        if (kept.join(" ").length < 160 && /خصم|مخالف|جايز|دعم|منحه|مكافا|discount|\bfines?\b|grant|prize|bonus|free /.test(normalize(kept.join(" "))) &&
            /نفت|تنفي|ينفي|نفي |اشاعه|شايعه|غير صحيح|\bhoax\b|not true|\bdenied\b/.test(normalize(pieces.slice(i).join(" ")))) kept = [];
      }
      if (!normalize(p).trim()) return;
      var comma = /^[،,;؛]/.test(p), n = normalize(p.replace(/^[،,;؛]\s*/, ""));
      if (WARNISH.test(n) || GIVES_CODE.test(n)) { warned = true; return; }
      // "…, or your card details": the end of the same sentence
      if (comma && warned && /^(او|ولا|و|or|nor|and)[ ء-ي]/.test(n)) return;
      if (!comma) warned = false;
      kept.push(p);
    });
    return kept.join("\n");
  }

  // A way to act on the message: a long number, a chat app, "call", "reply", "link"
  var HOOK = /\d[\d \-]{6,20}\d|whats ?app|telegram|viber|wa\.me|\breply\b|\bcall\b|\blink\b|واتس|تيليج|تلجرام|اتصل|تواصل|راسل|رابط/;

  /** @param {string} message @param {any} [options] @returns {Result} */
  function checkPart(message, options) {
    var opts = options || {};
    var full = String(message || "");
    var long = full.length > MAX_INPUT + MAX_TAIL;
    var GAP = "\n…\n";
    var tailStart = long ? full.length - MAX_TAIL : 0;
    var text = long ? full.slice(0, MAX_INPUT) + GAP + full.slice(tailStart) : full;
    // Position in the checked text → position in the original message
    function toFull(i) { return (!long || i <= MAX_INPUT) ? i : Math.max(tailStart, i - MAX_INPUT - GAP.length + tailStart); }
    var folded = foldWithMap(text, false);
    // "never share the code" is a warning, not a request: join the negation to the verb with "_"
    // (same length, so highlight positions stay right; no regex lookbehind, which old Safari lacks)
    folded.text = folded.text.replace(/\b(don'?t|do not|never|not) (send|share|give|forward|provide|enter|confirm)\b/g, "$1_$2");
    // The same in Filipino: "huwag itong ibigay" (do not give it)
    folded.text = folded.text.replace(/\bhuwag( (na|mo|po|itong|ito|kang|ninyong|niyong|n'yong))* (ibigay|ipadala|ibahagi|i-?share|i-?send|sabihin)\b/g,
      function (m) { return m.replace(/ /g, "_"); });
    var norm = folded.text;
    var joined = joinSpacedLetters(folded);   // "ر م ز" → "رمز"
    /** @type {Hit[]} */ var hits = [];
    /** @type {RawSpan[]} */ var spans = [];

    function spanOf(view, re) {
      var m = new RegExp(re.source, re.flags.replace("g", "")).exec(view.text);
      if (!m || !m[0].length) return null;
      var a = m.index + (m[0].length - m[0].replace(/^\s+/, "").length);
      var b = m.index + m[0].replace(/\s+$/, "").length - 1;
      if (b < a) return null;
      return { start: view.map[a], end: view.map[b] + 1 };
    }

    RULES.forEach(function (r) {
      var found = null;
      for (var i = 0; i < r.re.length && !found; i++) {
        if (r.re[i].test(norm)) found = spanOf(folded, r.re[i]) || { start: -1, end: -1 };
        else if (joined && r.re[i].test(joined.text)) found = spanOf(joined, r.re[i]) || { start: -1, end: -1 };
      }
      if (found) {
        hits.push({ id: r.id, weight: r.weight, reason: r.reason, advice: r.advice });
        if (found.start >= 0) spans.push({ start: found.start, end: found.end, id: r.id });
      }
    });

    var found = findLinks(text);
    var links = found.map(function (f) { var l = analyseLink(f.raw, { obfuscated: f.obfuscated }); l.start = f.start; l.end = f.end; return l; });
    var CALL_NUMBER_EARLY = /(اتصل|اتصلي|اتصلوا|كلمنا|كلمني|تواصل|راسلنا|واتساب|call|dial|ring|contact|whatsapp)[^\d\n]{0,25}(\+|00)?\d[\d \-]{6,}/;
    /** @type {Hit[]} */ var linkSigns = [];
    links.forEach(function (l) {
      var risky = false;
      l.signs.forEach(function (s) {
        if (s.weight > 0) risky = true;
        if (!linkSigns.some(function (x) { return x.id === s.id; })) linkSigns.push(s);
      });
      if (risky) spans.push({ start: l.start, end: l.end, tag: "link" });
    });

    // Words that mix Latin with look-alike Cyrillic or Greek letters
    var mm; WORDISH_RE.lastIndex = 0;
    while ((mm = WORDISH_RE.exec(text))) {
      if (!(LATIN_RE.test(mm[0]) && GRCY_RE.test(mm[0]))) continue;
      if (!linkSigns.some(function (x) { return x.id === "link-mixed-script"; }))
        linkSigns.push({ id: "link-mixed-script", weight: 5, params: { word: mm[0] },
          reason: "«" + mm[0] + "» فيه حروف من أبجدية أخرى تشبه الحروف الإنجليزية — حيلة لتقليد اسم موقع معروف" });
      spans.push({ start: mm.index, end: mm.index + mm[0].length, id: "link-mixed-script" });
    }
    // A long message that is mostly the same words repeated, or blank lines, is padded to hide its content
    if (full.length > MAX_INPUT) {
      var words = full.slice(0, 20000).split(/\s+/).filter(Boolean);
      var uniq = {}; words.forEach(function (w) { uniq[w] = 1; });
      var blank = (full.match(/\s/g) || []).length / full.length;
      if (words.length > 200 && (Object.keys(uniq).length / words.length < 0.15 || blank > 0.6))
        linkSigns.push({ id: "padded", weight: 2, reason: "الرسالة محشوّة بكلام مكرر أو فراغات طويلة لإخفاء محتواها عن الفحص" });
    }
    var riskySigns = linkSigns.filter(function (x) { return x.weight > 0; });

    // ---- Phone numbers: a "local" bank or government body asking you to call a foreign number
    var phones = findPhones(text);
    var CLAIMS = ["suspended", "card", "update-data", "gov-asks-code", "official-video-call", "parcel", "customs-hold",
      "fine", "fine-discount", "toll", "utility", "telecom-line", "safe-account", "login-alert", "points-expiry",
      "prize", "callback", "refund", "app-support", "debt-threat", "id-app-approve", "id-app-login", "flight-refund", "insurance"];
    // The message speaks AS a bank or official body (its first words, "dear customer", "this is the bank…").
    // Only mentioning one ("I sent it to your bank", «البريد الإلكتروني») is not a claim.
    var CLAIMS_TO_BE = /^\W{0,3}(ال)?(بنك|مصرف|شرطه|وزاره|جمارك|نيابه|بريد (?!ال?الكتروني))|(^|\s)(عميلنا|عزيزي العميل|عزيزتي العميله|عميل البنك)|(معك|معاك|انا من|نحن|احنا|من قبل|يتحدث معك|قسم|موظف|فريق) .{0,25}(بنك|البنك|المصرف|الشرطه|شرطه|وزاره|الوزاره|الجمارك|النيابه)|^\W{0,3}(the )?([a-z&]+ ){0,3}(bank|police|ministry|customs|post)\b ?([:\-–,.!]|of\b|alert|notice|dept|department)|dear (valued )?(customer|client|user|account holder|cardholder)|(this is|calling from|we are|i am from|i'?m from|on behalf of) (the )?.{0,25}\b(bank|police|ministry|customs)\b/;
    var claimsLocal = hits.some(function (h) { return CLAIMS.indexOf(h.id) >= 0; }) ||
      CLAIMS_TO_BE.test(norm);
    var foreign = phones.filter(function (p) { return !p.arab; })[0];
    if (foreign && claimsLocal) {
      hits.push({ id: "phone-foreign", weight: 3, advice: "callback", params: { region: foreign.region, number: foreign.raw },
        reason: "رقم الاتصال أو واتساب في الرسالة من " + regionName("ar", foreign.region) + " (" + foreign.raw + ")، بينما تدّعي الرسالة أنها من بنك أو جهة رسمية — هذه الجهات تستخدم أرقامًا محلية" });
      spans.push({ start: foreign.start, end: foreign.end, id: "phone-foreign" });
    }
    // Asked to call a number written in the message itself, by someone claiming to be a bank or official body
    if (claimsLocal && CALL_NUMBER_EARLY.test(norm) && !hits.some(function (h) { return h.id === "callback"; }))
      hits.push({ id: "phone-call-given", weight: 2, advice: "callback",
        reason: "تطلب الاتصال برقم مكتوب في الرسالة نفسها — اتصل فقط بالرقم المكتوب خلف بطاقتك أو في الموقع والتطبيق الرسميين" });

    // ---- QR codes and payment links that do something other than open a page
    var qr = qrInfo(full);
    if (qr.type === "text") {      // a payment link inside an ordinary message
      var payLink = /(^|\s)((?:upi|phonepe|paytmmp|paytm|gpay|tez|bhim|credpay):\/\/\S+)/i.exec(text);
      if (payLink) { var inner = qrInfo(payLink[2]); if (inner.type === "upi") qr = inner; }
    }
    var QR_SIGNS = {
      device: [6, "qr-device", "رمز يربط جهازًا جديدًا بحسابك في " + (qr.app || "") + ": من أعطاك الرمز سيقرأ رسائلك ويتحكم بحسابك — لا تمسحه إلا إذا كان على شاشة جهازك أنت"],
      upi: [3, "qr-pay", "رمز دفع: مسحه بتطبيق الدفع يرسل مالًا من حسابك. رمز QR لا يستقبل مالًا أبدًا — من يقول «امسح لتستلم المبلغ» محتال"],
      merchant: [2, "qr-pay-merchant", "رمز دفع لتاجر: مسحه يدفع من حسابك — تأكد من اسم التاجر والمبلغ في تطبيقك قبل التأكيد"],
      crypto: [3, "qr-crypto", "رمز عملة رقمية: يرسل عملات إلى عنوان مجهول، والدفع لا يمكن استرجاعه"],
      sms: [2, "qr-sms", "رمز يرسل رسالة نصية جاهزة إلى رقم — قد تكون رسالة مدفوعة أو تشترك بها في خدمة"],
      wifi: [1, "qr-wifi", "رمز يربط هاتفك بشبكة واي فاي — اتصل فقط بشبكات تعرف أصحابها؛ الشبكة الوهمية ترى ما ترسله"],
      tel: [1, "qr-tel", "رمز يتصل برقم هاتف عند مسحه — تأكد لمن الرقم قبل الاتصال"]
    };
    if (QR_SIGNS[qr.type]) {
      var qs = QR_SIGNS[qr.type];
      hits.push({ id: qs[1], weight: qs[0], advice: { upi: "qrpay", merchant: "qrpay", crypto: "wallet", sms: "qrpay", device: "device" }[qr.type] || "general",
                  params: qr.type === "device" ? { app: qr.app } : {}, reason: qs[2] });
    }

    var score = 0;
    hits.forEach(function (h) { score += h.weight; });
    linkSigns.forEach(function (s) { score += s.weight; });

    // A link next to a request for money or data is the classic combination
    // Asks that are dangerous with any link, and asks that are dangerous only with a risky link
    var strongAsks = ["otp", "card", "suspended", "update-data", "small-fee", "upfront-fee", "points-expiry", "fine-discount",
                      "subscription", "telecom-line", "id-update", "account-delete", "storage-full", "tx-confirm", "survey-gift",
                      "subsidy", "card-offer", "is-this-you", "utility", "prize", "fine", "toll", "callback",
                      "photo-bait", "device-link", "evacuation", "card-pickup", "id-app-approve", "official-video-call", "dm-details",
                      "safe-account", "mistaken-forward", "national-day", "app-support", "debt-threat"];
    var softAsks = ["parcel", "parcel-fee", "parcel-address", "refund", "tax-refund", "login-alert", "greeting-link", "inheritance", "loan",
                    "flight-refund", "insurance", "customs-hold", "event-tickets",
                    "order-link", "id-app-login", "deposit-first"];
    // "Track your parcel at…" is ordinary; a problem you must fix through the link is not
    var PARCEL_PROBLEM = /(fail|unable|could ?n[o']t|unsuccessful|missed|attempt|return|address|fee\b|charge|confirm|re-?schedul|update|hold|held|pay\b|paid|waiting|pending|verify|within|تعذر|فشل|عنوان|رسوم|ادفع|سدد|تحديث|تاكيد|محجوز|معلق|پته|فيس|पता|शुल्क|ঠিকানা|ফি |bayad|kulang|hindi)/;
    // A notice whose only links are the company's own site or a government one ("pay it at absher.sa") is not that mix
    var unknownLink = riskySigns.length > 0 || links.some(function (l) { return l.chat || (!l.official && !l.restricted); });
    var hasDangerousAsk = hits.some(function (h) { return strongAsks.indexOf(h.id) >= 0 && (unknownLink || h.id === "otp" || h.id === "card"); }) ||
      // a parcel or refund message is ordinary when its link is the company's own; any other site is a reason to look twice
      ((riskySigns.length > 0 || links.some(function (l) { return !l.official && !l.restricted && !l.chat; })) &&
        hits.some(function (h) { return softAsks.indexOf(h.id) >= 0 && (h.id !== "parcel" || riskySigns.length > 0 || PARCEL_PROBLEM.test(norm)); }));
    if (links.length && hasDangerousAsk) {
      score += 2;
      hits.push({ id: "link-with-ask", weight: 2, advice: "general",
        reason: "رابط مع طلب بيانات أو مال — هذا أخطر مزيج في رسائل الاحتيال" });
    }

    // Discounts for real code messages and bank warnings exist to avoid false alarms, but a scammer
    // can add the same words. So they apply only when the message asks for nothing: no request to
    // send or reply, no number to call, no link, no money, no government name, no strong scam sign.
    // Requests to act. Negated verbs ("never send", «لا ترسل») are removed first: they are warnings.
    var REQUEST_EN = /\b(send|reply|forward|share|give|tell|enter|type|confirm|text|click|tap|open|call|dial|pay|transfer|install|scan)\b[^.!?\n]{0,30}\b(code|otp|pin|password|card|number|details|yes|no|it|link|here|now|app|amount|fee|money)\b/;
    var REQUEST_AR = /(^|\s)[وف]?(ارسل|ارسلي|ارسله|ارسلها|ارسلوا|ابعث|ابعثه|ابعت|ابعتلي|ابعته|ابعتهولي|اعطني|عطني|عطيني|اعطيني|ادخل|اكتب|حول|حولي|حولوا|زودنا|رد|ردي|ردوا|اعد|قلي|قولي|قوليلي|خبرني|دزلي|دزه|صيفط|صيفطو|صيفطه|صيفطلي|رجعه|رجعيه|اضغط|افتح|سجل|حدث|فعل|ادفع|سدد|ثبت|حمل|امسح|اتصل|اتصلي|كلمنا|تواصل|راسلنا)(\s|$)|(ترسله|ترسلها|ترسلولي|تبعتهولي|تبعتلي|تدزلي|تدزه|تصيفطو|تصيفطهولي|تعطيني|تعطيهولي|تقولي|تقللي|تخبرني|تحولي)(\s|$|[؟?،,.])/;
    // "Enter the code 482913": it gives the code, it does not ask for it
    var givenCode = links.length ? /(?!)/g : /(ادخل|استخدم) (الرمز|الكود|رمز \S+|كود \S+) ?:? ?\d{4,8}(?!\d)/g;
    // "Call the number behind your card" is the right advice, not a request
    var cardNumberCall = /(اتصل|اتصلت|الاتصال|تواصل|كلم)[^.\n]{0,30}(ظهر|خلف|ورا|وراء) (البطاقه|بطاقتك)/;
    var normReq = withoutContacts(norm).replace(givenCode, " ").replace(cardNumberCall, " ").replace(/(اذا|لو|ان|من|حين|عندما) (اتصل|كلمك|راسلك|ارسل)(?= )/g, " ").replace(/\bif (some|any)(one|body) (calls?|asks?|texts?)\b/g, " ").replace(/(don'?t|do not|never|not)[ _]\S+/g, " ").replace(/(^|\s)(لا|لن|ما|ماتش|متش|مش)\s\S+/g, " ");
    var REQUEST_VERB = { test: function (/** @type {string} */ _s) { return REQUEST_EN.test(normReq) || REQUEST_AR.test(normReq); } };
    var CALL_NUMBER = /(اتصل|اتصلي|اتصلوا|كلمنا|كلمني|تواصل|راسلنا|واتساب|call|dial|ring|contact|whatsapp|text)[^\d\n]{0,25}(\+|00)?\d[\d \-]{6,}/;
    var MONEY_IDS = ["money", "gift-card", "small-fee", "upfront-fee", "deposit-first", "safe-account", "money-mule"];
    // A warning can name a scam ("discounts on fines are fake"); what it never does is ask you to act.
    // Its own official site or an institution's number, given "for questions", is not a request.
    var ownContacts = links.every(function (l) { return !l.chat && (l.official || l.restricted) && !l.signs.some(function (x) { return x.weight > 0 && x.id !== "link-http"; }); });
    function asksForSomething() {
      return REQUEST_VERB.test(norm) || CALL_NUMBER.test(withoutContacts(norm)) || !ownContacts ||
        hits.some(function (h) { return MONEY_IDS.indexOf(h.id) >= 0; });
    }
    // Wordings that a rule reads as a request although they are not one are taken out, and the rule is asked again about
    // the rest: "arrives within 2 days" is not a deadline, "do not give the code to anyone" does not ask for it.
    /** @param {string[]} ids @param {RegExp} re @param {boolean} [always] */
    function askAgainWithout(ids, re, always) {
      if (!hits.some(function (h) { return ids.indexOf(h.id) >= 0; }) || !re.test(norm) || (!always && asksForSomething())) return;
      var rest = norm.replace(new RegExp(re.source, "g"), " ");
      hits = hits.filter(function (h) {
        if (ids.indexOf(h.id) < 0) return true;
        var rule = RULES.filter(function (r) { return r.id === h.id; })[0];
        if (rule.re.some(function (x) { return x.test(rest); })) return true;
        score -= h.weight; spans = spans.filter(function (x) { return x.id !== h.id; });
        return false;
      });
    }
    askAgainWithout(["urgency"], /(يصل|تصل|سيصل|ستصل|وصول|الوصول|التوصيل|التسليم|اخلاء|ستظهر|سيعاد|يرجع|يطلع|ايداعه|اضافه المبلغ|استلمها|استلامها)[^.\n]{0,45}خلال \S+ ?\S+/);
    askAgainWithout(["id-update", "update-data"], /(تم|جري|نتيجه|طلبك) (تجديد|تحديث|تعديل|استلام طلبك|قبول طلبك|تاكيد موعدك|لتجديد|لتحديث)[^.\n]{0,60}/);
    askAgainWithout(["card", "callback"], cardNumberCall, true);
    if (!links.length && !phones.length) askAgainWithout(["otp"], /\b(otp|code|pin|mpin|password)\b[^.\n]{0,30}\b(na|mat|nahi) (kar\w*|bata\w*|share|de\w*|dijiye)\b|\bkisi (ko|ke)\b[^.\n]{0,30}\b(otp|code|pin)\b[^.\n]{0,20}\b(na|mat|nahi)\b|(ओटीपी|कोड|पिन)[^.।\n]{0,40}(न|ना|मत) (बताएं|साझा|शेयर|दें)|(ওটিপি|কোড|পিন)[^.।\n]{0,40}(দেবেন|দিবেন|বলবেন|শেয়ার করবেন) না|(او ٹی پی|کوڈ|پن)[^.۔\n]{0,40}(نہ|مت) (بتائیں|شیئر|دیں)/);
    askAgainWithout(["otp"], /(اتصل|اتصال|كلم|يبي|يقول)[^\n]{0,60}(ما عطيته|ما عطيتهم|ما عطاه|وسكر|وقفلت|سكرت)|(بعد|بسبب) ادخال الرقم السري|(^|[^ء-ي])(لا|لن|ما|عدم|بعدم|ولا) (احد )?(تشارك|تعط|يعط|تفصح|مشاركه|نطلب|يطلب|عطيت|تقم ابدا باعطاء)[^.\n]{0,60}/, !/(غيري|سوي|ارسل|ارسال|زود|تزويد|عطني|اعطني|iban|ايبان|تحويل|ادفع|رابط)/.test(norm) && links.length === 0 && phones.length === 0);

    // Signs that come only from an institution's number or an official link next to the word "code"
    function dropContactSigns() {
      hits = hits.filter(function (h) {
        if (["phone-call-given", "link-with-ask", "callback"].indexOf(h.id) < 0) return true;
        score -= h.weight; return false;
      });
    }

    // A normal one-time-code message: gives a code, tells you not to share it, no link. The number must sit next to
    // the word "code" (so "3000 dollars" or "Hajj 2027" is not taken for a code)
    // It is also ordinary when it only gives the code ("482913 is your code") and nothing in it asks for a code.
    var asksForCode = K.OTP_ASKS.some(function (re) { return re.test(norm.replace(givenCode, " ")); });
    var givesCode = GIVES_CODE.test(norm);
    var looksLikeRealCode = givesCode && !asksForCode &&
      (/(لا تشارك|لا تعطي|لا تعط|لا تفصح|لن (نطلب|يطلب) .{0,20}(الرمز|الكود)|do not_share|don'?t_share|never_share|do not share|don'?t share|never share|huwag_|كسي (كو|سي|كي ساته).{0,15}(نه|مت) |شيير نه |(किसी|शेयर|साझा).{0,20}(न|ना|मत|नहीं) |(কাউকে|কারো|শেযার).{0,30} না)/.test(norm) || !hits.some(function (h) { return ["otp", "generic-greeting", "login-alert", "urgency", "phone-call-given", "link-with-ask", "callback"].indexOf(h.id) < 0; })) &&
      !hits.some(function (h) { return h.id === "code-by-mistake"; }) && !asksForSomething();
    if (looksLikeRealCode && !opts.rest) {
      // Cancel only the "asks for a code" sign itself: other signs (a charity account, a fee) still count
      var otpHit = hits.filter(function (h) { return h.id === "otp"; })[0];
      if (otpHit) score -= otpHit.weight;
      if (checkPart(besidesWarnings(text), { rest: true }).score < 3) dropContactSigns();
      hits = hits.filter(function (h) { return h.id !== "otp"; });
      hits.push({ id: "real-code", weight: 0, advice: "otp",
        reason: "تبدو رسالة رمز تحقق عادية. إن لم تطلب هذا الرمز بنفسك فقد يحاول أحد دخول حسابك — لا تعطه لأحد" });
    }

    // A notice that leaves you nothing to act on but the owner's own channel: its app, its branch, its official site, the
    // number behind your card. No other link, no person's number, no request. What it says may still be untrue, so one
    // sign stays, and the result keeps its warning.
    var OWN_CHANNEL = /(التطبيق|تطبيقنا|تطبيق (البنك|ابشر|نفاذ|توكلنا|سهل|هويتي|mystc)|منصه (ابشر|ايفاء|نفاذ|توكلنا)|(عبر|من خلال|في) (ابشر|سداد|ايفاء)|القنوات (البنكيه )?الرسميه|اقرب (فرع|صراف)|(ظهر|خلف|ورا|وراء) (البطاقه|بطاقتك)|الرقم الموحد)/;
    // The same in Hindi, Urdu, Bengali and Filipino, in their letters or in Latin ones
    var OWN_CHANNEL_WORLD = /\b(nearest branch|(official|mobile|banking) app|branch (me|mein|visit|se)|branch visit|app (me|mein|se|kholen|kholein|open|check)|sa app|sa branch)\b|(नजदीकी शाखा|शाखा में|ऐप (में|से|खोल))|(قریبی برانچ|برانچ (سے|میں)|ایپ (سے|میں))|(নিকটস্থ শাখা|শাখায়|অ্যাপ থেকে|অ্যাপে)/;
    var arabicText = /[ء-ي]/.test(norm) && !/[ٹڈڑںھگچپ]/.test(text);
    var NOTICES = ["urgency", "fine", "login-alert", "id-update", "update-data", "generic-greeting", "parcel", "refund", "utility",
      "suspended", "id-app-login", "customs-hold", "phone-call-given"];
    var ownNotice = score >= 3 && !asksForSomething() && (arabicText ? OWN_CHANNEL.test(norm) || links.length > 0 : OWN_CHANNEL_WORLD.test(norm)) && !(links.length === 0 && /رابط|اضغط|\blink\b|\bclick\b|لنک|کلک|लिंक|क्लिक|লিংক|ক্লিক/.test(norm)) && !/ارسال|تزويد|صوره|تيليج|تليج|تلجرام|واتس|@/.test(norm) &&
      phones.every(function (p) { return institutionNumber(p.raw); }) &&
      hits.every(function (h) { return NOTICES.indexOf(h.id) >= 0; });
    if (ownNotice) {
      hits = hits.sort(function (a, b) { return a.weight - b.weight; }).slice(0, 1);
      hits[0] = { id: hits[0].id, weight: Math.min(hits[0].weight, 2), reason: hits[0].reason, advice: hits[0].advice };
      score = hits[0].weight;
      linkSigns = linkSigns.filter(function (x) { return x.weight === 0; });
    }

    // A shop's advert with a shortened link: worth a note, not a warning. Not when it speaks of a bank, a prize, an account or a
    // job, asks for anything, or promises an unlikely discount.
    var shopAdvert = links.length > 0 && links.every(function (l) { return l.signs.some(function (x) { return x.id === "link-short"; }); }) &&
      /(خصم|تخفيض|عروض|عرض خاص|توصيل مجاني|التوصيل مجان|اسعار اقل)|\d ?(gb|mb|জিবি|এমবি|মিনিট|মি\.|minutes?)(?![a-z])|ডিসকাউন্ট|ছাড়|কালেকশন|শাখায়|flat \d+% (off|discount)/.test(norm) &&
      !/(بنك|مصرف|جايز|جوايز|فزت|ربحت|مبروك|بطاقت|حساب|رمز|مخالف|غرام|فاتور|استثم|راتب|وظيف|قرض|نقاط|شحنت|طرد|هويه|ارسل|سجل|سدد|سداد|قسط|ادفع|مهله|اشتراك)|\b(bank|account|otp|pin|prize|won|winner|win|jit\w*|job|income|loan|invest\w*|card|kyc|verify|suspend\w*|parcel|package|claim|free gift)\b|ব্যাংক|অ্যাকাউন্ট|একাউন্ট|ওটিপি|পিন |পুরস্কার|জিত|লটারি|চাকরি|ইনকাম|লোন|বিনিয়োগ|বাজি|কার্ড/.test(norm) &&
      !/(^|\D)([89]\d|100) ?[%٪]|[%٪] ?([89]\d|100)(\D|$)/.test(norm) &&
      hits.every(function (h) { return h.id === "urgency" || (h.id === "refund" && /ক্যাশব্যাক|cashback/.test(norm) && /[ক-হ]|\btk\b|৳|\dtk/.test(norm)) || h.id === "link-with-ask"; }) && linkSigns.every(function (x) { return x.id === "link-short" || x.id === "link-http"; });
    if (shopAdvert) {
      hits = [];
      linkSigns = linkSigns.filter(function (x) { return x.id === "link-short"; }).map(function (x) {
        return { id: x.id, weight: 2, params: x.params, reason: x.reason };
      });
      score = 2;
    }

    // The link to the family's, the class's or a clinic's own chat, with nothing else in the message
    if (score === 3 && hits.length === 1 && hits[0].id === "chat-redirect" && linkSigns.length === 1 && linkSigns[0].id === "link-chat" &&
        /(العايله|عايلتنا|الاهل|الرحله|المدرسه|الصف|الفصل|الجيران|الحي|عزيمه|العزيمه|التجمع|الزواج|للعيد|للجمعه|موعدك|جلستك|عياده|العياده)/.test(norm)) {
      hits = []; score = 1;
    }

    // "New number" plus a request for money is the classic relative-impersonation scam
    var ids = hits.map(function (h) { return h.id; });
    if (ids.indexOf("new-number") >= 0 && (ids.indexOf("money") >= 0 || ids.indexOf("gift-card") >= 0)) {
      score += 2;
      hits.push({ id: "relative-money", weight: 2, advice: "family",
        reason: "رقم جديد يدّعي أنه قريبك ويطلب مالًا — اتصل بقريبك على رقمه القديم أولًا" });
    }

    // A message in the name of a ministry, the police or another official body that asks for a code,
    // a password or a bank account number: the most-reported Gulf pattern in late 2026
    var govBody = /(وزاره|الوزاره|الشرطه|شرطه|الداخليه|الجمارك|البلديه|الادعاء العام|النيابه|الامن العام|نظام الحمايه|نظام الدعم|الدعم الوطني|جهه حكوميه|هييه (تنظيم )?الاتصالات|تنظيم الاتصالات|ministry|police|government|customs|municipality|public security|public prosecution|telecom(munications)? (regulatory )?authority|telecom regulator)/;
    var bankAccountAsk = /(رقم|بيانات) (حسابك|الحساب) (البنكي|المصرفي)|ايبان|\biban\b|bank account (number|details)/;
    if (govBody.test(norm) && (ids.indexOf("otp") >= 0 || bankAccountAsk.test(norm) || ids.indexOf("id-app-login") >= 0)) {
      score += 2;
      hits.push({ id: "gov-asks-code", weight: 2, advice: "gov",
        reason: "يدّعي أنه جهة حكومية ويطلب رمزًا أو كلمة مرور أو رقم حساب بنكي — الجهات الحكومية لا تطلب ذلك في رسالة" });
    }

    // Someone claiming to be bank staff or customer service who asks for the code (in any Arabic dialect):
    // real staff never ask for it
    var staffClaim = /(خدمه العملاء|خدمه الزبائن|خدمه الزبناء|الخدمه ديال الزبناء|موظف (في |ب)?(البنك|المصرف)|(من|في|ب|ف) ?(البنك|المصرف) ?(،|,)? ?(راح|رح|هي|غادي)?|customer (service|care|support)|bank (staff|employee|officer)|from (your|the) bank|بينك (سي|كا نمايند).{0,12}|बैंक (से|का अधिकारी)|ব্যাংক (থেকে|কর্মকর্তা)|\b(taga|mula sa|galing sa|taga-) ?-?(bangko|bank|gcash|maya)\b)/;
    if (staffClaim.test(norm) && ids.indexOf("otp") >= 0 && ids.indexOf("gov-asks-code") < 0) {
      score += 2;
      hits.push({ id: "staff-asks-code", weight: 2, advice: "otp",
        reason: "يدّعي أنه موظف بنك أو خدمة عملاء ويطلب الرمز — الموظفون الحقيقيون لا يطلبونه أبدًا" });
    }

    // Moving the talk to WhatsApp or Telegram around a prize, job, investment or loan
    var offers = ["prize", "job", "easy-income", "visa-offer", "like-earn", "invest", "crypto", "invest-group", "shares", "loan", "upfront-fee", "recruitment-fee", "inheritance", "gold",
                  "event-tickets", "money-mule", "deposit-first"];
    if ((ids.indexOf("chat-redirect") >= 0 || links.some(function (l) { return l.chat; })) &&
        hits.some(function (h) { return offers.indexOf(h.id) >= 0; })) {
      score += 3;
      hits.push({ id: "chat-with-offer", weight: 3, advice: "chat",
        reason: "عرض مال أو جائزة أو وظيفة مع طلب التواصل عبر واتساب أو تيليجرام — أسلوب معروف للاحتيال" });
    }

    // Awareness messages from banks ("staff will never ask for your PIN") are warnings too,
    // but only when nothing in the message asks you to send, enter or transfer anything
    var awareness = /(will never|would never|never ask|لن (يطلب|يطلبوا|نطلب|تطلب|يتصل|نتصل|يستلم|يستلموا)|لا نطلب|لا يطلب|لا تطلب|\bnahi (poochta|poochte|mangta|mangte)\b)/.test(norm) ||
      // An official body that warns people not to do something ("the central bank warns: don't transfer…")
      /(يحذر|تحذر|يهيب|تهيب)(?![ء-ي]).{0,80}(لا ت|من )|\bwarns?\b.{0,60}(never|don'?t|do not)/.test(norm);
    var imperativeAsk = /(^|[^a-z])(send|give|enter|type|transfer|reply with|forward)( (me|us))? (the |your |this )?(code|otp|pin|password|card|money|amount)/.test(normReq.replace(/(never|don'?t|do not|not) (send|give|enter|share|type|transfer|forward)/g, "")) ||
      /(^|\s)(ارسل|ارسلي|اعطني|عطني|ادخل|اكتب|حول|ابعث|زودنا)(\s|$)/.test(normReq);
    // A message that warns about a scam (it says it is fake) is not itself a scam
    // "Don't believe…" alone is also a scammer's line; a real warning says the thing is fake or denied
    var warnsOfScam = /(نفت|تنفي|ينفي|نفي|اشاعه|شايعه|احتيال|احتياليه|محتال|نصاب|مزيف|مزيفه|مزوره|وهمي|وهميه|احذر|احذروا|تحذر|scam|fake|hoax|beware|fraudster)/.test(norm) &&
        /(لا تصدق|لا تصدقوا|لا تصدقون|لا تنخدع|لا تتجاوب|لا تستجب|لا تتفاعل|لا تعطونهم|نفت|تنفي|ينفي|نفي|اشاعه|شايعه|رسايل احتيال|رساله احتياليه|رسايل (وهميه|مزيفه)|روابط (وهميه|مزيفه)|الروابط (الوهميه|المزيفه)|محتالو|don'?t[ _](believe|fall for|respond|reply)|do not[ _](respond|reply)|(is|are) (a )?scams?\b|fake (message|text|sms|link)|(scammers|fraudsters) (are |may |will |often )?(pos|pretend|ask|call|send|claim|imperson))/.test(norm);
    if ((awareness || warnsOfScam) && !imperativeAsk && !asksForSomething() && score > 0 && !opts.rest &&
        !hits.some(function (h) { return h.id === "fund-recovery"; })) {
      // Judged by what is left when the warning sentences are taken out, so a scam cannot hide behind one
      var rest = checkPart(besidesWarnings(text), { rest: true });
      if (rest.score < 3) {
        var stay = rest.reasons.map(function (x) { return x.id; });
        hits = hits.filter(function (h) { return stay.indexOf(h.id) >= 0; });
        linkSigns = linkSigns.filter(function (h) { return h.weight === 0 || h.id === "link-http"; });
        score = rest.score;
        hits.push({ id: "warning-about-scam", weight: 0, advice: "general",
          reason: "تبدو رسالة تحذير من احتيال، وليست احتيالًا بنفسها" });
      }
    }

    // The small statistical model, last: an extra sign when the wording resembles reported scams and the message has a
    // way to act on it (a link that is not official, a number, a chat or a call). Never in a warning or a real code.
    if (!opts.rest && opts.source !== "qr" && score < 6 && !ownNotice &&
        !hits.some(function (h) { return h.id === "warning-about-scam" || h.id === "real-code"; }) &&
        (links.some(function (l) { return !l.official && !l.restricted; }) || phones.length > 0 || HOOK.test(norm)) && K.modelSays(text)) {
      score += 3;
      hits.push({ id: "model", weight: 3, advice: "general",
        reason: "صياغة الرسالة تشبه رسائل احتيال حقيقية بلّغ عنها الناس (تقدير إحصائي على جهازك)" });
    }

    var level = levelOf(score);

    if (opts.source === "qr") {
      hits.push({ id: "qr-dest", weight: 0, advice: "qr", params: { real: links.length ? links[0].real : "" },
        reason: links.length ? "هذا الرمز يفتح موقع «" + links[0].real + "» — تأكد أنه موقع الجهة التي وضعت الرمز"
                             : "هذا الرمز لا يحتوي رابطًا" });
    }

    // The advice for the strongest sign comes first ("don't pay" for blackmail), then the general rules, then the rest
    var adviceKeys = [];
    hits.slice().sort(function (a, b) { return b.weight - a.weight; }).forEach(function (h) {
      if (h.advice && h.advice !== "general" && adviceKeys.indexOf(h.advice) < 0) adviceKeys.push(h.advice);
    });
    adviceKeys.splice(adviceKeys.length ? 1 : 0, 0, "general");
    if (opts.source === "qr") adviceKeys = ["qr"].concat(adviceKeys.filter(function (k) { return k !== "qr"; }));
    var advice = adviceFor(adviceKeys, level !== "unclear" && (links.length > 0 || hasDangerousAsk));

    var reasons = hits.concat(linkSigns)
      .sort(function (a, b) { return b.weight - a.weight; })
      .map(function (h) { return { id: h.id, reason: h.reason, weight: h.weight, params: h.params || {} }; });

    return {
      level: level,       // "danger" | "suspicious" | "unclear"
      score: score,
      reasons: reasons,
      advice: advice,
      links: links.map(function (l) {
        /** @type {import("../types/kashif").LinkInfo} */ var o = { host: l.host, real: l.real, official: l.official || null };
        if (l.via) o.via = l.via;
        return o;
      }),
      phones: phones.map(function (p) { return { number: p.raw, region: p.region, arab: p.arab }; }),
      qr: qr.type === "text" || qr.type === "url" ? null : qr,
      spans: mergeSpans(spans.map(function (x) { return { start: toFull(x.start), end: toFull(x.end), id: x.id, tag: x.tag }; })),
      truncated: long
    };
  }

  /** @param {string[]} keys @param {boolean} afterClick */
  function adviceFor(keys, afterClick) {
    /** @type {import("../types/kashif").Advice[]} */ var out = [];
    keys.forEach(function (k) {
      (ADVICE[k] || []).forEach(function (a) {
        if (!out.some(function (x) { return x.id === a[0]; })) out.push({ id: a[0], text: a[1] });
      });
    });
    // The first line is shown as "First step", so it must be something to do, not a fact about scams
    if (out.length > 1 && ["prize-nofee", "job-nopay", "fee-upfront", "bank-nolink"].indexOf(out[0].id) >= 0) out.splice(1, 0, out.shift());
    out = out.slice(0, afterClick ? 5 : 6);
    if (afterClick) out.push({ id: AFTER_CLICK[0], text: AFTER_CLICK[1] });
    return out;
  }

  function mergeSpans(list) {
    var s = list.filter(function (x) { return x.end > x.start; }).sort(function (a, b) { return a.start - b.start; });
    var out = [];
    s.forEach(function (x) {
      var last = out[out.length - 1];
      if (last && x.start <= last.end) { last.end = Math.max(last.end, x.end); }
      else {
        /** @type {import("../types/kashif").Span} */ var o = { start: x.start, end: x.end };
        if (x.id) o.id = x.id;      // which sign marked this part (the first one, when several overlap)
        if (x.tag) o.tag = x.tag;
        out.push(o);
      }
    });
    return out;
  }

  // Short warning to share with family, without the scam's links.
  // strings (optional) translates it: { intro, dont, site, removed }
  // ---------- Hiding personal details before anything is shared ----------
  // The family warning and reports quote the message, which can hold the reader's name, a real code, card digits or
  // phone numbers. Emails, runs of 4 or more digits (not amounts next to a currency) and the name after a greeting
  // become •••. Short numbers ("24 hours", "0.5") and amounts ("5000 OMR") are kept, since they show the scam.
  var MASK = "•••";
  var DIG = "0-9\u0660-\u0669\u06F0-\u06F9";
  var CURRENCY_AFTER = /^\s?(omr|o\.?m\.?r|ro|aed|sar|qar|kwd|bhd|usd|egp|inr|pkr|php|bdt|riyals?|rials?|dirhams?|dinars?|rupees?|dollars?|\$|ريال|ر\.?\s?ع|ر\.?\s?س|درهم|دينار|دولار|جنيه|روبية|بيسة)/i;
  var CURRENCY_BEFORE = /(omr|aed|sar|qar|kwd|bhd|usd|egp|inr|pkr|php|bdt|rs\.?|\$|₹)\s?$/i;
  var NOT_NAMES = /^(customer|client|sir|madam|user|member|friend|friends|all|team|valued|subscriber|there|everyone|parent|colleague|applicant|winner|العميل|العميلة|عميلنا|عميلتنا|المشترك|المشتركة|مشتركنا|الكريم|الكريمة|المستخدم|الفائز|الفائزة|المواطن|المقيم|وسهلا|والله|بك|بكم|فيك|فيكم|حبيبي|حبيبتي|اخوي|أخوي|اختي|أختي|يا|جميعا|جميعًا|الجميع)$/i;
  function maskPersonal(text) {
    var s = String(text || "");
    // Lengths are capped (as in real addresses) so a long run of letters cannot make this slow
    s = s.replace(/[A-Za-z0-9._%+\-]{1,64}@[A-Za-z0-9.\-]{1,253}\.[A-Za-z]{2,24}/g, MASK);
    s = s.replace(/(\b(?:dear|hi|hello|hey|mr\.?|mrs\.?|ms\.?|miss)\s+)([A-Z][A-Za-z\u00C0-\u024F'\-]+)/gi, function (m, g, name) {
      return /^[A-Z\u00C0-\u00DE]/.test(name) && !NOT_NAMES.test(name) ? g + MASK : m;
    });
    s = s.replace(/((?:^|[\s،,.!؟])(?:عزيزي|عزيزتي|السيد|السيدة|الأستاذ|الاستاذ|الأستاذة|الاستاذة|مرحبا|مرحباً|أهلا|اهلا|هلا)\s+)([\u0621-\u064A]{2,})/g, function (m, g, name) {
      return NOT_NAMES.test(name) ? m : g + MASK;
    });
    // The rest of a full name after the first one: "Ahmed bin Saeed", "Khalid Al Mahrouqi", «خالد المحروقي»
    s = s.replace(/•••(?:\s+(?:بن|ابن|بنت|آل)\s+[\u0621-\u064A]{2,20}|\s+ال[\u0621-\u064A]{2,20}(?:ي|ية)(?![\u0621-\u064A])|\s+(?:[Bb]in|[Bb]int|[AaEe]l)[ \-][A-Za-z]{2,20}|\s+(?:Al|El)-?[A-Z][a-z]{1,20}|\s+[A-Z][a-z]{1,20}(?=\s{0,2}[,،:!])){1,4}/g, MASK);
    var digits = new RegExp("\\+?[" + DIG + "](?:[" + DIG + "]|[ \\-.](?=[" + DIG + "])){3,}", "g");
    return s.replace(digits, function (m, off, str) {
      if (m.replace(new RegExp("[^" + DIG + "]", "g"), "").length < 4) return m;
      if (CURRENCY_AFTER.test(str.slice(off + m.length, off + m.length + 8)) || CURRENCY_BEFORE.test(str.slice(Math.max(0, off - 4), off))) return m;
      return MASK;
    });
  }

  // The report a reader can send: personal details hidden, links made unclickable. The site's NAME is kept whole, even
  // with digits in it (omanpost-882134.top): it is the main evidence. Of a chat, only the messages that raised the sign.
  function reportText(message, result) {
    var src = String(message || ""), chat = parseChat(src);
    if (chat) {
      var hit = result && result.chat && result.chat.flagged, who = hit && hit.who;
      src = chat.messages.map(function (m, i) { return { n: i + 1, m: m }; })
        .filter(function (x) { return !hit || (x.n >= hit.from && x.n <= hit.to && x.m.who === who); })
        .map(function (x) { return x.n + ". " + x.m.text; }).join("\n");
    }
    var out = "", pos = 0;
    findLinks(src).forEach(function (l) {
      var m = /^((?:https?:\/\/)?)([^/?#]*)([\s\S]*)$/i.exec(l.raw); if (!m) return;
      out += maskPersonal(src.slice(pos, l.start)) + m[1].replace(/^http/i, "hxxp") + m[2].replace(/^[^@]*@/, MASK + "@").replace(/\./g, "[.]") +
        maskPersonal(m[3].replace(/[^/=&?#]*@[^/=&?#]*|[^/=&?#]*%40[^/=&?#]*/g, MASK)).replace(/\./g, "[.]");
      pos = l.end;
    });
    return (out + maskPersonal(src.slice(pos))).trim();
  }

  function warningText(message, siteUrl, strings) {
    var t = strings || { intro: "تنبيه: وصلتني رسالة احتيال تقول:", dont: "لا تضغطوا أي رابط فيها ولا ترسلوا أي رمز.",
                         site: "افحصوا أي رسالة مشبوهة مجانًا هنا:", removed: "[رابط محذوف]" };
    var chat = parseChat(message), hit = chat && check(message).chat;
    // Of a chat, the message that raised the sign; its other messages are private
    var src = hit ? (hit.flagged ? hit.flagged.text : "") : String(message || "").slice(0, MAX_INPUT);
    var links = findLinks(src), cut = "", pos = 0;
    links.forEach(function (l) { cut += src.slice(pos, l.start) + t.removed; pos = l.end; });
    cut += src.slice(pos);
    var excerpt = maskPersonal(cut)
      .replace(/\s+/g, " ")
      .trim();
    if (excerpt.length > 110) excerpt = excerpt.slice(0, 110) + "…";
    var lines = [t.intro, "«" + excerpt + "»", t.dont];
    if (siteUrl) lines.push(t.site + " " + siteUrl);
    return lines.join("\n");
  }


  K.checkPart = checkPart;

  var api = { check: check, normalize: normalize, extractLinks: extractLinks,
              analyseLink: analyseLink, realDomain: realDomain, lookalikeOf: lookalikeOf, MAX_INPUT: MAX_INPUT, MAX_TAIL: MAX_TAIL, MAX_TOTAL: MAX_TOTAL, warningText: warningText, maskPersonal: maskPersonal, reportText: reportText, modelFeatures: K.modelFeatures, modelIsArabic: K.modelIsArabic, modelScore: K.modelScore, parseChat: parseChat, RULES: RULES, findPhones: findPhones, qrInfo: qrInfo, regionName: regionName, version: "0.19.0" };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Kashif = api;
})(typeof self !== "undefined" ? self : this);
