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
  var PARTS = ["text", "rules", "links", "advice", "phones", "chat"];
  var loaded = typeof module !== "undefined" && module.exports ? [require("./engine/text.js"), require("./engine/rules.js"), require("./engine/links.js"), require("./engine/advice.js"), require("./engine/phones.js"), require("./engine/chat.js")]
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
  // so a scam cannot hide in the middle of a long text.
  /** @param {string} message @param {import("../types/kashif").CheckOptions} [options] @returns {Result} */
  function check(message, options) {
    var full = String(message || "");
    var best = checkFull(full, options);
    var chat = parseChat(full);
    if (chat) {
      best.chat = { messages: chat.messages.length, senders: chat.senders };
      var esc = chatEscalation(chat);
      if (esc && !best.reasons.some(function (x) { return x.id === "chat-escalation"; })) {
        best.reasons.unshift({ id: "chat-escalation", weight: 4, params: { from: esc.opener, to: esc.money },
          reason: "المحادثة بدأت برقم خطأ أو تحية من غريب (الرسالة " + esc.opener + ") ثم انتقلت إلى المال أو الاستثمار (الرسالة " + esc.money + ") — هذا مسار شائع لاحتيال طويل" });
        best.reasons.sort(function (a, b) { return b.weight - a.weight; });
        best.score += 4;
        best.level = best.score >= 6 ? "danger" : best.score >= 3 ? "suspicious" : "unclear";
      }
    }
    return best;
  }

  function checkFull(full, options) {
    var best = checkPart(full, options);
    if (full.length <= MAX_INPUT + MAX_TAIL) return best;
    var end = Math.min(full.length, MAX_TOTAL);
    for (var at = MAX_INPUT - OVERLAP; at < end; at += MAX_INPUT - OVERLAP) {
      var part = checkPart(full.slice(at, Math.min(at + MAX_INPUT, end)), options);
      if (part.score > best.score) {
        part.spans = part.spans.map(function (x) { return { start: x.start + at, end: x.end + at }; });
        best = part;
      }
    }
    best.truncated = full.length > MAX_TOTAL;
    return best;
  }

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
    var hasDangerousAsk = hits.some(function (h) { return strongAsks.indexOf(h.id) >= 0; }) ||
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
    var normReq = norm.replace(/(don'?t|do not|never|not)[ _]\S+/g, " ").replace(/(^|\s)(لا|لن|ما|ماتش|متش|مش)\s\S+/g, " ");
    var REQUEST_VERB = { test: function (/** @type {string} */ _s) { return REQUEST_EN.test(normReq) || REQUEST_AR.test(normReq); } };
    var CALL_NUMBER = /(اتصل|اتصلي|اتصلوا|كلمنا|كلمني|تواصل|راسلنا|واتساب|call|dial|ring|contact|whatsapp|text)[^\d\n]{0,25}(\+|00)?\d[\d \-]{6,}/;
    var MONEY_IDS = ["money", "gift-card", "small-fee", "upfront-fee", "deposit-first", "safe-account", "money-mule"];
    // A warning can name a scam ("discounts on fines are fake"); what it never does is ask you to act.
    function asksForSomething() {
      return REQUEST_VERB.test(norm) || CALL_NUMBER.test(norm) || links.length > 0 ||
        hits.some(function (h) { return MONEY_IDS.indexOf(h.id) >= 0; });
    }
    function discount(points) { score = Math.max(0, score - points); }

    // A normal one-time-code message: gives a code, tells you not to share it, no link. The number must sit next to
    // the word "code" (so "3000 dollars" or "Hajj 2027" is not taken for a code)
    // It is also ordinary when it only gives the code ("482913 is your code") and nothing in it asks for a code.
    var asksForCode = K.OTP_ASKS.some(function (re) { return re.test(norm); });
    var givesCode = /(رمز|كود|الرمز|الكود|الرقم السري( المؤقت)?|code|otp|pin|passcode|كوڈ|او ?ٹي ?پي|कोड|ओ ?टी ?पी|কোড|ওটিপি)\D{0,40}\b(\d{4,8}|\d{3}[- ]\d{3})\b|\b(otp|code|pin)\b.{0,90}\b(is|hai)\b ?:? ?\d{4,8}\b|\b(\d{4,8}|\d{3}[- ]\d{3})\b\D{0,40}(رمز|كود|الرمز|الكود|code|otp|pin|passcode|كوڈ|او ?ٹي ?پي|कोड|ओ ?टी ?पी|কোড|ওটিপি)/.test(norm);
    var looksLikeRealCode = givesCode && !asksForCode &&
      (/(لا تشارك|لا تعطي|لا تعط|لا تفصح|do not_share|don'?t_share|never_share|do not share|don'?t share|never share|huwag_|كسي (كو|سي|كي ساته).{0,15}(نه|مت) |شيير نه |(किसी|शेयर|साझा).{0,20}(न|ना|मत|नहीं) |(কাউকে|কারো|শেযার).{0,30} না)/.test(norm) || !hits.some(function (h) { return ["otp", "generic-greeting", "login-alert", "urgency"].indexOf(h.id) < 0; })) &&
      !hits.some(function (h) { return h.id === "code-by-mistake"; }) && !asksForSomething();
    if (looksLikeRealCode) {
      // Cancel only the "asks for a code" sign itself: other signs (a charity account, a fee) still count
      var otpHit = hits.filter(function (h) { return h.id === "otp"; })[0];
      if (otpHit) discount(otpHit.weight);
      hits = hits.filter(function (h) { return h.id !== "otp"; });
      hits.push({ id: "real-code", weight: 0, advice: "otp",
        reason: "تبدو رسالة رمز تحقق عادية. إن لم تطلب هذا الرمز بنفسك فقد يحاول أحد دخول حسابك — لا تعطه لأحد" });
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
    var imperativeAsk = /(^|[^a-z])(send|give|enter|type|transfer|reply with|forward)( (me|us))? (the |your |this )?(code|otp|pin|password|card|money|amount)/.test(norm.replace(/(never|don'?t|do not|not) (send|give|enter|share|type|transfer|forward)/g, "")) ||
      /(^|\s)(ارسل|ارسلي|اعطني|عطني|ادخل|اكتب|حول|ابعث|زودنا)(\s|$)/.test(norm);
    // A bank's warning is about codes, cards and accounts; any other sign means it is not just a warning
    var AWARE_TOPICS = ["otp", "card", "suspended", "update-data", "gov-asks-code", "staff-asks-code", "login-alert", "generic-greeting", "urgency", "safe-account", "id-app-login", "id-app-approve"];
    var onTopic = hits.every(function (h) { return AWARE_TOPICS.indexOf(h.id) >= 0; });
    if (awareness && onTopic && !imperativeAsk && !asksForSomething()) {
      discount(4);
      hits.push({ id: "warning-about-scam", weight: 0, advice: "general",
        reason: "تبدو رسالة تحذير من احتيال، وليست احتيالًا بنفسها" });
    }
    // A message that warns about a scam (it says it is fake) is not itself a scam
    // "Don't believe…" alone is also a scammer's line; a real warning says the thing is fake or denied
    else if (/(نفت|تنفي|ينفي|نفى|اشاعه|شائعه|احتيال|احتياليه|مزيف|مزيفه|مزوره|وهمي|وهميه|احذر|احذروا|scam|fake|hoax|beware)/.test(norm) &&
             /(لا تصدق|لا تصدقوا|لا تصدقون|لا تنخدع|نفت|تنفي|ينفي|نفى|اشاعه|شائعه|رسايل احتيال|رسائل احتيال|رساله احتياليه|don'?t (believe|fall for)|(is|are) (a )?scams?\b|fake message)/.test(norm) &&
             !asksForSomething()) {
      discount(4);
      hits.push({ id: "warning-about-scam", weight: 0, advice: "general",
        reason: "تبدو رسالة تحذير من احتيال، وليست احتيالًا بنفسها" });
    }

    /** @type {import("../types/kashif").Level} */ var level = score >= 6 ? "danger" : score >= 3 ? "suspicious" : "unclear";

    if (opts.source === "qr") {
      hits.push({ id: "qr-dest", weight: 0, advice: "qr", params: { real: links.length ? links[0].real : "" },
        reason: links.length ? "هذا الرمز يفتح موقع «" + links[0].real + "» — تأكد أنه موقع الجهة التي وضعت الرمز"
                             : "هذا الرمز لا يحتوي رابطًا" });
    }

    var adviceKeys = ["general"];
    hits.forEach(function (h) { if (adviceKeys.indexOf(h.advice) < 0) adviceKeys.push(h.advice); });
    if (opts.source === "qr") adviceKeys = ["qr"].concat(adviceKeys.filter(function (k) { return k !== "qr"; }));
    var advice = [];
    adviceKeys.forEach(function (k) {
      (ADVICE[k] || []).forEach(function (a) {
        if (!advice.some(function (x) { return x.id === a[0]; })) advice.push({ id: a[0], text: a[1] });
      });
    });
    var needsAfterClick = level !== "unclear" && (links.length || hasDangerousAsk);
    advice = advice.slice(0, needsAfterClick ? 5 : 6);
    if (needsAfterClick) advice.push({ id: AFTER_CLICK[0], text: AFTER_CLICK[1] });

    var reasons = hits.concat(linkSigns)
      .sort(function (a, b) { return b.weight - a.weight; })
      .map(function (h) { return { id: h.id, reason: h.reason, weight: h.weight, params: h.params || {} }; });

    return {
      level: level,       // "danger" | "suspicious" | "unclear"
      score: score,
      reasons: reasons,
      advice: advice,
      links: links.map(function (l) { return { host: l.host, real: l.real, official: l.official || null }; }),
      phones: phones.map(function (p) { return { number: p.raw, region: p.region, arab: p.arab }; }),
      qr: qr.type === "text" || qr.type === "url" ? null : qr,
      spans: mergeSpans(spans.map(function (x) { return { start: toFull(x.start), end: toFull(x.end), id: x.id, tag: x.tag }; })),
      truncated: long
    };
  }

  function mergeSpans(list) {
    var s = list.filter(function (x) { return x.end > x.start; }).sort(function (a, b) { return a.start - b.start; });
    var out = [];
    s.forEach(function (x) {
      var last = out[out.length - 1];
      if (last && x.start <= last.end) { last.end = Math.max(last.end, x.end); }
      else out.push({ start: x.start, end: x.end });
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
    var digits = new RegExp("\\+?[" + DIG + "](?:[" + DIG + "]|[ \\-.](?=[" + DIG + "])){3,}", "g");
    return s.replace(digits, function (m, off, str) {
      if (m.replace(new RegExp("[^" + DIG + "]", "g"), "").length < 4) return m;
      if (CURRENCY_AFTER.test(str.slice(off + m.length, off + m.length + 8)) || CURRENCY_BEFORE.test(str.slice(Math.max(0, off - 4), off))) return m;
      return MASK;
    });
  }

  function warningText(message, siteUrl, strings) {
    var t = strings || { intro: "تنبيه: وصلتني رسالة احتيال تقول:", dont: "لا تضغطوا أي رابط فيها ولا ترسلوا أي رمز.",
                         site: "افحصوا أي رسالة مشبوهة مجانًا هنا:", removed: "[رابط محذوف]" };
    var src = String(message || "").slice(0, MAX_INPUT);
    var chat = parseChat(src);
    if (chat) src = chat.messages.map(function (m) { return m.text; }).join(" / ");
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
              analyseLink: analyseLink, realDomain: realDomain, lookalikeOf: lookalikeOf, MAX_INPUT: MAX_INPUT, MAX_TAIL: MAX_TAIL, MAX_TOTAL: MAX_TOTAL, warningText: warningText, maskPersonal: maskPersonal, parseChat: parseChat, RULES: RULES, findPhones: findPhones, qrInfo: qrInfo, regionName: regionName, version: "0.15.1" };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Kashif = api;
})(typeof self !== "undefined" ? self : this);
