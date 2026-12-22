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
(function (root) {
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
    "ہ": "ه", "ھ": "ه", "ۀ": "ه", "ە": "ه", "ۃ": "ه" // ہ ھ ۀ ە ۃ → ه
  };
  // Harakat, tatweel and invisible characters (zero-width, soft hyphen, joiners, direction marks, variation selectors)
  var DROP = /[\u064B-\u065F\u0670\u0640\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180B-\u180F\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0]/;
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
  var RULES = [
    { id: "code-by-mistake", weight: 6, advice: "otp",
      reason: "يدّعي أنه أرسل لك رمزًا بالخطأ ويطلب إعادته — حيلة معروفة لسرقة حساب واتساب",
      re: [/(^[وف]?|[^ء-ي][وف]?)(ارسلت|ارسل|وصلك|وصلتك|جاك|جاتك|اجاك|صيفطت|بعتت|بعثت|بعت|دزيت|طرشت).{0,25}(رمز|كود|كود التحقق).{0,25}(بالخطا|غلط|بالغلط|بالغالط|بالغلاط)/,
           /(رمز|كود).{0,15}(وصلك|وصلتك|جاك|جاتك|اجاك).{0,25}(بالخطا|غلط|بالغلط|بالغالط|بالغلاط)/,
           /sent (you )?.{0,20}(code|otp).{0,25}(by mistake|accidentally|mistakenly|wrong number|to the wrong)/] },

    { id: "otp", weight: 4, advice: "otp",
      reason: "يطلب رمز التحقق أو كلمة المرور — لا توجد جهة موثوقة تطلبهما في رسالة",
      re: [/(رمز|كود) (التحقق|التفعيل|التاكيد|المرور|السري)/, /الرقم السري|الرمز السري|\botp\b|\bpin\b|\bcvv\b/,
           /(ارسل|ارسلي|ارسله|عطني|اعطني|ادخل|اكتب|شارك|زودنا|تزويدنا|ابعث|ابعثه|حول).{0,25}(الرمز|الكود|رمز|كود|كلمه المرور|كلمه السر)/,
           /(الكود|الرمز|كود|رمز) (اللي|الي|يلي|لي) (جالك|جاك|اجاك|وصلك|وصلتك|جاتك|هيوصلك|حيوصلك|بيوصلك|رح يوصلك|راح يوصلك|يوصلك|طلعلك|هيجيلك|رح يجيك)/,
           /(وصلك|جالك|جاك|اجاك|هيوصلك|رح يوصلك).{0,25}(كود|رمز).{0,40}(قلي|قولي|قوليلي|قللي|خبرني|ابعتلي|ابعتهولي|دزلي|دزه|عطيني|اعطيني|اكتبلي|صيفطو|صيفطه)/,
           /verification code|one[- ]time (password|code)/,
           /\b(send|share|give|tell|forward|provide|enter|confirm) (me |us )?(the |your |this |that )?(otp|code|pin|password|passcode|verification code)/] },

    { id: "card", weight: 4, advice: "card",
      reason: "يطلب بيانات بطاقتك البنكية",
      re: [/(رقم|بيانات|معلومات) (البطاقه|بطاقتك|الكرت|الكارت|كارتك|كرتك)/, /تاريخ (الانتهاء|انتهاء البطاقه)/,
           /(الارقام|الرقم|الاربع ارقام|التلات ارقام|الثلاث ارقام) (اللي|الي|يلي) (على|ورا|وراء|خلف|ع) (البطاقه|الكارت|الكرت|بطاقتك|كارتك)/,
           /card (number|details)|expiry date|billing (info|details)/] },

    { id: "suspended", weight: 3, advice: "bank",
      reason: "يخوّفك بإيقاف حسابك أو بطاقتك لتتصرف بسرعة",
      re: [/(تم|سيتم|سوف يتم|راح يتم) (ايقاف|تعليق|تجميد|حظر|اغلاق|تقييد|الغاء) (حسابك|بطاقتك|خطك|اشتراكك|الحساب|البطاقه|خدماتك|الخدمات|رقمك|محفظتك|حسابكم)/,
           /(حسابك|بطاقتك|خطك|اشتراكك) (موقوف|معلق|مجمد|محظور|مقيد)/,
           /(بطاقتك|حسابك|كارتك|كرتك|الكارت بتاعك|الحساب بتاعك) (رح |راح |ح )?(تتوقف|توقف|تنوقف|يتوقف|هيتوقف|هتتوقف|حتتوقف|يتقفل|تتقفل|تنقفل|هيتقفل|تتسكر|تنسكر)/,
           /(حسابك|بطاقتك|حسابكم) (محدود|مقيد|تم تقييده)/, /تم تقييد (حسابك|بطاقتك)/,
           /(account|card) (has been |will be |is )?(temporarily )?(suspended|locked|blocked|frozen|deactivated|restricted|limited)/] },

    { id: "update-data", weight: 3, advice: "bank",
      reason: "يطلب تحديث بياناتك أو تأكيد هويتك عبر رابط",
      re: [/(حدث|تحديث|حدّث|اكمل|استكمال|تاكيد) (بياناتك|البيانات|معلوماتك|هويتك|حسابك)/,
           /(update|verify|confirm|validate) (your )?(details|information|info|account|identity)/] },

    { id: "urgency", weight: 2, advice: "general",
      reason: "يستعجلك بمهلة قصيرة حتى لا تفكر",
      re: [/خلال \d+ ?(ساعه|ساعات|دقيقه|دقايق|دقائق|يوم|ايام)/, /(خلال|في غضون) (ساعتين|يومين|دقيقتين|نص ساعه|نصف ساعه)/, /(العرض|الخصم|التخفيض) ينتهي خلال/, /(فورا|حالا|عاجل|اخر فرصه|اخر تنبيه|قبل فوات الاوان|في اقرب وقت|اليوم فقط|الكميه محدوده|لفتره محدوده)/,
           /within \d+ ?(hours?|minutes?|days?)|urgent|immediately|final (notice|warning|reminder)|last chance|act now|today only|limited (time|offer|stock)|offer ends (in|today|tonight)/] },

    { id: "parcel", weight: 2, advice: "parcel",
      reason: "يتحدث عن شحنة أو طرد معلّق — من أكثر رسائل الاحتيال انتشارًا",
      re: [/(شحنتك|طردك|الشحنه|الطرد|طلبيتك|شحنه)/, /(رسوم|رسم) (جمركيه|الجمارك|التوصيل|الشحن|التخزين|اعاده التوصيل)/,
           /عنوان(ك)? (غير مكتمل|غير صحيح|ناقص|غير واضح)/, /(تعذر|لم نتمكن من|فشل) (توصيل|تسليم|التوصيل|التسليم)/,
           /(اعاده|اعد) (جدوله|ارسال) (التوصيل|الشحنه|الطرد)/, /(محجوز|محجوزه|موقوف|موقوفه|معلق|معلقه) (في|لدى) (الجمارك|المستودع|مكتب البريد)/,
           /(الجمارك|جمركي|تخليص جمركي)/,
           /parcel|package|shipment|delivery (fee|attempt|failed|was unsuccessful)|customs (fee|duty|hold|clearance)|redeliver|held at (customs|the warehouse)|could not be delivered|reschedule (your )?delivery/] },

    { id: "prize", weight: 3, advice: "prize",
      reason: "يبشّرك بجائزة أو ربح لم تشارك فيه",
      re: [/(مبروك|مبارك).{0,30}(فزت|ربحت|جائزه|هديه)/, /(فزت|ربحت|كسبت) (ب|في)? ?(جائزه|سحب|مبلغ|سياره|ايفون|هديه)/,
           /(تم اختيارك|تم اختيار رقمك|رقمك (فاز|ربح|من الفائزين))/, /(الفائز|الفائزين|فائز) (في|ب) (السحب|المسابقه|الجائزه)/,
           /(سحب|مسابقه) (شهري|اسبوعي|العملاء|كبرى) .{0,30}(فزت|ربحت|اسمك|رقمك)/, /(مبروك|مبارك).{0,20}(للاستلام|لاستلام|لاستلامها|للحصول عليها)/, /congratulations.{0,40}(won|winner|selected|prize)|you('ve| have) won|claim your (prize|reward|gift)|lucky winner|you('ve| have) been (chosen|selected) (as|to win|for)/, /(ايفون|سياره|جوال|ايباد|بلايستيشن|ساعه) (مجانا|مجاني|مجانيه|هديه) (ل|لكل|لاول)/] },

    { id: "fine", weight: 2, advice: "gov",
      reason: "يتحدث عن مخالفة أو غرامة أو قضية ويطلب الدفع عبر رابط",
      re: [/(مخالفه|مخالفات|غرامه|غرامات|قضيه|المحكمه|الادعاء العام|امر قبض|بلاغ ضدك|مطلوب للتحقيق|تعميم باسمك|مخالفه وقوف|المواقف)/,
           /traffic (fine|violation|ticket)|unpaid (fine|ticket)|parking (fine|violation)|court|arrest warrant|legal action|summons/] },

    { id: "small-fee", weight: 2, advice: "parcel",
      reason: "يطلب مبلغًا صغيرًا جدًا — الهدف الحقيقي أخذ بيانات بطاقتك",
      re: [/(مبلغ|رسوم|رسم) (رمزي|بسيط|زهيد)/, /(ادفع|سدد|دفع) .{0,10}0[.,]\d+/,
           /(small|nominal) fee|pay (only )?(\$|omr|aed|sar)? ?0[.,]\d+/] },

    { id: "refund", weight: 2, advice: "bank",
      reason: "يعدك باسترداد مبلغ أو تعويض",
      re: [/(استرداد|استرجاع|مبلغ مسترد|تعويض|كاش باك)/, /(تستحق|يحق لك) (استرداد|مبلغ|تعويض)/,
           /refund|cashback|reimburse|compensation|entitled to (a )?(refund|payment|compensation)/] },

    { id: "job", weight: 2, advice: "job",
      reason: "عرض عمل سهل بدخل يومي مرتفع — شائع في الاحتيال",
      re: [/(عمل|وظيفه|شغل) (من المنزل|من البيت|اونلاين|جزئي)/, /(دخل|ربح|راتب|ارباح) (يومي|يوميا)/,
           /work from home|part[- ]?time job|daily (income|salary|pay)|earn \$?\d+ (per|a) day/] },

    { id: "like-earn", weight: 3, advice: "job",
      reason: "يعدك بالمال مقابل لايكات أو متابعات أو مهام بسيطة — احتيال المهام المعروف",
      re: [/(لايك|لايكات|متابعه|مشاهده|تقييم) .{0,20}(واربح|وتربح|واكسب|مقابل)/, /like and earn|simple tasks?|task (job|commission)|rat(e|ing) (hotels|products|apps|movies|restaurants)/, /تقييم (الفنادق|المنتجات|التطبيقات|المطاعم|الافلام)/] },

    { id: "invest", weight: 4, advice: "invest",
      reason: "يعد بأرباح مضمونة أو استثمار سريع",
      re: [/(ارباح|عائد|ربح) (مضمون|مضمونه|ثابت|يومي)/, /(ضاعف|مضاعفه) (اموالك|فلوسك|مبلغك|راس مالك)/,
           /guaranteed (profit|return)|double your (money|investment)|no risk|risk[- ]free (investment|profit)/,
           /\d+ ?% (daily|per day|a day|every day|weekly|per week|monthly)|(trading|ai) bot/, /\d+ ?(%|٪) (يوميا|اسبوعيا|شهريا|يومي)|بدون مخاطره|بلا مخاطره|عائد ثابت/] },

    { id: "crypto", weight: 2, advice: "invest",
      reason: "يدعوك للاستثمار في العملات الرقمية أو التداول",
      re: [/(بيتكوين|عملات رقميه|عمله رقميه|تداول|فوركس)/, /crypto|bitcoin|forex|trading signals/] },

    { id: "new-number", weight: 3, advice: "family",
      reason: "شخص يدّعي أنه قريبك برقم جديد — تأكد بالاتصال على رقمه القديم",
      re: [/(هذا|هذي|هاذا|هذاك) رقمي (الجديد|الجديده|المؤقت|الثاني)/, /رقمي (المؤقت|الجديد)/, /(غيرت|بدلت) رقمي/, /(احفظ|احفظي|احفظو) رقمي/,
           /(جوالي|تلفوني|هاتفي|موبايلي) (ضاع|خرب|انسرق|طاح|تكسر|انكسر|مقفل)/, /my (phone|mobile) (broke|is broken|was stolen|got stolen|died|is lost|fell)/,
           /(it'?s|this is) (my )?new number|changed my number|save my new number/] },

    { id: "money", weight: 2, advice: "family",
      reason: "يطلب تحويل مال بسرعة",
      re: [/(حول|حولي|حولو|ارسل|ارسلي) (لي|لى)? ?(مبلغ|فلوس|بيزات|ريال|درهم)/,
           /(تحولين|تحولي|تحولون|تحول|تحوله|تحولها|تحولوا|ترسلين|ترسلي|ترسل) (لي |لى )?(\d+ )?(مبلغ|فلوس|بيزات|ريال|درهم|دينار)/,
           /(احتاج|محتاج|محتاجه|ابي|ابغى|ابغي) \d+ (ريال|درهم|دينار|ر ?ع)/, /(سلفني|سلفيني|تسلفني|تسلفيني|ابي فلوس|احتاج فلوس|محتاج فلوس|محتاجه فلوس)/,
           /(send|transfer|lend) (me )?(some )?(money|cash|\$?\d+)|need (some )?money|i'?m in (big )?trouble|wire (me|the)/] },

    { id: "gift-card", weight: 3, advice: "family",
      reason: "يطلب بطاقات شحن أو بطاقات هدايا — لا تُسترجع بعد إرسالها",
      re: [/(بطاقه|بطاقات|كرت|كروت) (شحن|هدايا|جوجل بلاي|ايتونز|ستيم|ابل)/,
           /gift ?cards?|itunes card|google play card|steam card/] },

    { id: "secrecy", weight: 2, advice: "general",
      reason: "يطلب منك السرية وعدم إخبار أحد",
      re: [/(لا تخبر|لا تخبرين|لا تخبري|لا تقول|لا تقولين|لا تقولي|لا تقل|لا تعلم|لا تعلمين|لا تبلغ|لا تبلغين|لا تقولون) (ل)?(احد|اي احد|حد|ابوي|ابوك|اخوي|اخواني)/,
           /(لا تتصل|لا تتصلين|لا تتصلي|لا تتصلون|لا تكلم|لا تكلمين|لا تدق|لا تدقين) (على|ع) ?(الرقم )?(القديم|رقمي القديم)/,
           /(don'?t|do not) call (my )?(the )?old number/, /(لا تتحدث|لا تتكلم|لا تكلم|لا تخبر|لا تبلغ) (مع )?(ل)?(عائلتك|اهلك|اسرتك|زوجتك|زوجك)/,
           /(don'?t|do not) (tell|talk to|inform|discuss (this|it) with) (your )?(family|wife|husband|relatives)/, /(خلها|خليها|خله) (سر|بيننا)/,
           /don'?t tell (anyone|mom|mum|dad|my (mom|mum|dad|parents)|your (mom|mum|dad|parents))|keep (this|it) (a )?secret|between us/] },

    { id: "click", weight: 1, advice: "general",
      reason: "يدفعك للضغط على رابط",
      re: [/(اضغط|انقر|افتح|ادخل) (على )?(الرابط|هنا|الرابط التالي)/, /click (here|the link|below)|tap (here|the link)|open the link/] },

    // ---------------- Families added from police, bank and FTC warnings (v0.3) ----------------
    { id: "reply-y", weight: 5, advice: "general",
      reason: "يطلب منك الرد بحرف أو رقم أو نسخ الرابط في المتصفح لتفعيله — حيلة لتجاوز حماية الهاتف من الروابط",
      re: [/(رد|ارسل|اكتب|ارد) (ب|بحرف|برقم)? ?(y|نعم|1)\b.{0,50}(لتفعيل|لفتح|ثم افتح|واعد فتح)/, /(اخرج من|اغلق) (الرساله|الرسايل) .{0,15}(ثم|واعد) (افتح|فتح)/,
           /(انسخ|نسخ) الرابط .{0,25}(سفاري|المتصفح|كروم)/,
           /reply (with )?["']?y["']? .{0,50}(activate|open|enable)/, /(exit|close) (the|this) (message|sms) .{0,20}(re-?open|open (it )?again)/, /copy (the|this) link (into|to|in) (your )?(safari|browser|chrome)/] },

    { id: "apk", weight: 5, advice: "apk",
      reason: "يطلب تنزيل تطبيق أو ملف من رابط وليس من المتجر الرسمي — قد يسرق رسائلك وحساباتك البنكية",
      re: [/\.(apk|exe|scr)\b/, /(حمل|نزل|ثبت|تحميل|تنزيل|تثبيت) (التطبيق|البرنامج|تطبيق|برنامج|التحديث|النسخه الجديده) .{0,25}(من|عبر|على|من خلال) (الرابط|هذا الرابط|الموقع)/,
           /(download|install) (the |our |this )?(app|application|update|apk|file) .{0,20}(from|via|using|through|at) (the |this )?(link|below|website)/] },

    { id: "remote-access", weight: 5, advice: "remote",
      reason: "يطلب تثبيت برنامج تحكّم عن بعد — يعطي المحتال السيطرة على جهازك وتطبيقات بنكك",
      re: [/(anydesk|teamviewer|quick ?support|rustdesk|airdroid|any desk|team viewer|انى ديسك|اني ديسك|تيم فيور)/, /(مشاركه الشاشه|شارك الشاشه|share (your )?screen)/] },

    { id: "seed-phrase", weight: 6, advice: "wallet",
      reason: "يطلب عبارة الاسترداد أو ربط محفظتك الرقمية — من يملكها يسرق كل ما في المحفظة",
      re: [/(عباره|كلمات) (الاسترداد|الاسترجاع|الاسترجاع السريه|الامان)/, /(اربط|ربط) (محفظتك|المحفظه)/,
           /(seed|recovery|secret|mnemonic) phrase|connect (your )?wallet|validate (your )?wallet|private key/] },

    { id: "fund-recovery", weight: 5, advice: "recovery",
      reason: "يعرض استرجاع أموال خسرتها في احتيال سابق — احتيال ثانٍ يستهدف الضحايا",
      re: [/(استرداد|استرجاع|نسترجع|نستعيد|نرجع) (اموالك|المبالغ|الاموال|فلوسك|مبالغك) (المسروقه|المفقوده|التي خسرتها|اللي راحت)/, /(خسرت|سرقت) (اموالك|فلوسك).{0,40}(نساعدك|نسترجع|نستعيد)/,
           /(recover|recovery of|get back) (your )?(lost|stolen|scammed) (funds|money|crypto|assets)|fund recovery|funds recovery|we (can )?recover (your )?(funds|money|losses)|recover funds/] },

    { id: "blackmail", weight: 6, advice: "blackmail",
      reason: "تهديد بنشر صور أو مقاطع مقابل المال — ابتزاز، والدفع لا يوقفه",
      re: [/(صورك|صوره لك|فيديو لك|مقطع لك|مقاطعك|فيديوهاتك|محادثاتك|تسجيلك).{0,50}(سانشر|ساشر|بنشر|راح انشر|سوف انشر|سارسل|بارسل|راح ارسل|لاهلك|لعائلتك|لاصدقائك|لمعارفك|فضيحه)/,
           /(ادفع|حول|ارسل) .{0,30}(والا|او) (سانشر|سارسل|افضحك|بنشر|ستنتشر|سيتم نشر|بتنتشر)/, /(ستنتشر|سيتم نشر|سننشر|بنشر) (صورك|فيديوهاتك|مقاطعك|صورتك|محادثاتك)/,
           /(i|we) (have|recorded|got) (your )?(video|photos|pictures|recording).{0,60}(send|share|post|leak|publish)/, /pay .{0,30}or (i|we) (will|'ll) (send|share|post|leak|publish)/,
           /pay .{0,30}(and )?(i|we) ?('ll| will) delete (everything|it all|them|the (video|videos|photos|pictures))/, /(your )?(video|videos|photos|pictures|images) (will go|goes|will be sent|will be shared|will be posted) to (all )?(your )?(contacts|family|friends|followers)/] },

    { id: "is-this-you", weight: 4, advice: "account",
      reason: "يسألك \"هل هذا أنت في الفيديو؟\" برابط — حيلة لسرقة حسابات التواصل",
      re: [/(هل هذا|هذا|هاذا|اهذا) (انت|انتي) .{0,20}(في|ب) ?(الفيديو|الصوره|المقطع|هالفيديو)/, /(شفتك|شفتج|لقيتك) (في|ب) ?(فيديو|مقطع|صوره)/,
           /is (this|that|it) (really )?you in (this|the|that) (video|photo|pic|clip)/, /(look|see) (who|what) i found .{0,20}(video|photo)/] },

    { id: "account-delete", weight: 4, advice: "account",
      reason: "يهدد بحذف حسابك في التواصل الاجتماعي بسبب \"مخالفة\" ويطلب الاعتراض عبر رابط",
      re: [/(حقوق النشر|انتهاك|بلاغات|مخالفه المعايير).{0,60}(حسابك|سيتم حذف|سيتم اغلاق|سيتم ايقاف)/, /(سيتم|راح يتم) (حذف|اغلاق|تعطيل) حسابك/, /(نموذج|طلب) (الاعتراض|التظلم)/,
           /copyright (infringement|violation|complaint)/, /account (will be|has been) (permanently )?(deleted|closed|disabled|removed)/, /appeal (form|here|now)|(blue tick|verified badge|meta verified).{0,30}(apply|form|link|free)/] },

    { id: "tech-support", weight: 4, advice: "tech",
      reason: "يدّعي أن جهازك مصاب أو محظور ويطلب الاتصال أو الدفع — صفحة دعم فني مزيفة",
      re: [/(فيروس|فايروس|برمجيه خبيثه).{0,30}(جهازك|هاتفك|جوالك)/, /(جهازك|هاتفك|جوالك) (مخترق|مصاب|محظور|مقفل|تم حظره|تم اختراقه)/, /(تم حظر|تم قفل) (جهازك|هاتفك)/,
           /(virus|malware|trojan|spyware) (detected|found|alert)/, /your (device|computer|phone|pc|iphone) (is|has been) (infected|hacked|blocked|locked|compromised)/, /call (microsoft|apple|windows|google) (support|helpline)/] },

    { id: "points-expiry", weight: 4, advice: "bank",
      reason: "يقول إن نقاط المكافآت ستنتهي ويطلب استبدالها عبر رابط — احتيال منتشر باسم البنوك وشركات الاتصالات",
      re: [/(نقاط|نقاطك|رصيد نقاط).{0,30}(ستنتهي|تنتهي|على وشك الانتهاء|تنتهي صلاحيتها|ستحذف|منتهيه)/, /(استبدل|استبدال|استرد|اصرف) (نقاطك|النقاط)/,
           /points? (are |is )?(about to |will |going to )?expir/, /redeem (your )?(reward )?points/, /(reward|loyalty|bonus) points.{0,40}(expire|redeem|claim)/] },

    { id: "toll", weight: 2, advice: "gov",
      reason: "يطالب برسوم طرق أو بوابات غير مدفوعة — من أكثر رسائل الاحتيال انتشارًا",
      re: [/(رسوم|رسم) (العبور|الطريق|الطرق|البوابه|البوابات|المرور على|بوابات التعرفه)/, /(سالك|درب|بوابات الطرق).{0,30}(غير مدفوع|مستحق|رصيد|سداد|ادفع)/,
           /unpaid toll|toll (balance|fee|charge|bill|due)|e-?zpass|sunpass|fastrak|salik|darb/] },

    { id: "fine-discount", weight: 4, advice: "gov",
      reason: "يعرض خصمًا على المخالفات عبر رابط — حذّرت منه شرطة عُمان ومرور دبي وأبوظبي",
      re: [/(خصم|تخفيض|تخفيضات).{0,25}(المخالفات|مخالفاتك|المخالفه|الغرامات|مخالفات المرور)/, /(المخالفات|مخالفاتك).{0,40}(خصم|بخصم|تخفيض|بتخفيض|نص السعر|نصف القيمه)/,
           /(\d+ ?% )?(discount|off) (on|for) (your )?(traffic )?(fines|violations|tickets)/] },

    { id: "utility", weight: 3, advice: "general",
      reason: "يهدد بقطع الكهرباء أو الماء أو الخدمة ويطلب الدفع عبر رابط",
      re: [/(فاتوره|فواتير|فاتورتك) (الكهرباء|الماء|المياه|الكهربا).{0,40}(قطع|فصل|متاخره|غير مدفوعه|مستحقه)/, /(سيتم|راح يتم) (قطع|فصل) (الكهرباء|الماء|المياه|التيار|الخدمه|الانترنت)/,
           /(electricity|power|water|utility|gas) (bill|service|supply).{0,40}(disconnect|cut off|overdue|suspend)/, /will be disconnected/] },

    { id: "telecom-line", weight: 3, advice: "account",
      reason: "يهدد بإيقاف رقمك أو شريحتك ويطلب توثيقها عبر رابط",
      re: [/(سيتم|راح يتم) (ايقاف|فصل|الغاء|تعطيل) (خطك|رقمك|شريحتك|الشريحه)/, /(توثيق|تحديث بيانات|تسجيل) (الشريحه|شريحتك|خطك|رقمك)/,
           /(شريحتك|الشريحه|شريحه رقمك) (ستتوقف|سيتم ايقافها|راح تتوقف|بتتوقف|ستفصل|سيتم فصلها|ستلغي|سيتم الغاوها)/,
           /(sim|line|number|mobile service) (will be |has been )?(suspended|deactivated|blocked|terminated)/, /re-?register (your )?sim|sim (verification|registration) (required|pending)/] },

    { id: "subscription", weight: 3, advice: "account",
      reason: "يدّعي فشل دفع اشتراكك ويطلب تحديث بطاقتك عبر رابط",
      re: [/(فشل|تعذر|لم يتم) (الدفع|تجديد|التجديد|خصم|سداد) .{0,20}(اشتراك|الاشتراك|عضويه)/, /(اشتراكك|عضويتك|حسابك في (نتفلكس|شاهد|osn)) (منتهي|معلق|موقوف|سيتم ايقافه)/,
           /payment (failed|declined|unsuccessful|issue)|subscription (has )?(expired|suspended|on hold|cancelled)|update (your )?(payment|billing) (method|details|information)/] },

    { id: "storage-full", weight: 3, advice: "account",
      reason: "يدّعي أن مساحة التخزين ممتلئة وأن صورك ستُحذف",
      re: [/(مساحه|مساحة|التخزين|السحابه).{0,25}(ممتلئ|ممتليء|ممتلئه|ستحذف|سيتم حذف)/, /(صورك|ملفاتك).{0,25}(ستحذف|سيتم حذفها)/,
           /(icloud|cloud|storage) (is )?(full|limit)|your (photos|files|videos).{0,25}(deleted|removed|lost)/] },

    { id: "login-alert", weight: 2, advice: "account",
      reason: "تنبيه دخول مشبوه مع طلب تأكيد عبر رابط — تحقق من داخل التطبيق نفسه",
      re: [/(تسجيل دخول|محاوله دخول|محاوله تسجيل).{0,20}(جديد|جديده|غير معتاد|مشبوه|مشبوهه|من جهاز)/, /نشاط (مشبوه|غير معتاد).{0,20}(حسابك|بطاقتك)/,
           /(unusual|suspicious|new|unrecognized) (login|sign-?in|activity|access)/, /someone (tried|is trying) to (log|sign) in/] },

    { id: "tx-confirm", weight: 3, advice: "bank",
      reason: "يطلب منك إلغاء أو تأكيد عملية لم تقم بها عبر رابط أو رد — البنك الحقيقي يطلب الاتصال برقمه الرسمي",
      re: [/(لالغاء|لايقاف|لرفض) (العمليه|الحواله|الخصم|الطلب).{0,25}(اضغط|الرابط|رد|ارسل)/, /(ان|اذا) لم تكن (انت|قمت بها).{0,25}(اضغط|الرابط|رد ب)/,
           /(if (this|it) (was|wasn'?t) (not )?you|not you\?).{0,30}(click|tap|visit|reply|link)/, /reply (yes|no|y|n) to (confirm|cancel|block|stop)/] },

    { id: "upfront-fee", weight: 4, advice: "fee",
      reason: "يطلب رسومًا مقدمة لتحصل على مال أو جائزة أو قرض أو وظيفة",
      re: [/(رسوم|رسم|مبلغ) (التفعيل|تفعيل|التسجيل|تسجيل|التحويل|فتح الملف|الضمان|التامين|المعامله|الاستلام|التخليص)/, /(ضريبه|رسوم) (السحب|الارباح|الجائزه|التحويل)/, /(ادفع|سدد|حول) (رسوم|ضريبه|مبلغ) (لاستلام|لسحب|لتحويل|لتفعيل|لصرف)/,
           /(release|withdrawal|unlock) fee/,
           /(processing|activation|registration|clearance|handling|insurance) fee.{0,60}(to|before|for) (receive|claim|release|unlock|withdraw|get|collect)/,
           /(receive|claim|withdraw|release|collect|unlock) (your |the )?(loan|prize|reward|winnings|money|funds|payment|parcel|package).{0,60}(processing|activation|registration|clearance|handling|insurance) fee/,
           /(loan|credit|approval|approved|prize|reward|winnings|job|visa|offer letter).{0,80}(processing|activation|registration|clearance|handling|insurance) fee/, /pay (a |the )?(tax|fee|deposit) (to|before) (withdraw|release|receive|unlock|claim)/, /(to (receive|claim|get) (the |your )?(reward|prize|gift|money)).{0,40}(pay|fee|charge)|pay the (delivery|shipping) (charge|fee)/, /(رسوم|رسم|تكلفه) (التوصيل|الشحن) .{0,20}(لاستلام|للاستلام)/,
           /(رسوم|رسم) (المعالجه|معالجه|معالجه الطلب|فتح ملف)/, /(ادفع|سدد|حول).{0,40}قبل (صرف|تحويل|ايداع|استلام) (القرض|التمويل|المبلغ)/] },

    { id: "loan", weight: 3, advice: "loan",
      reason: "يعرض قرضًا فوريًا أو سدادًا للديون بلا شروط — كثيرًا ما ينتهي بطلب رسوم مقدمة",
      re: [/(قرض|قروض|تمويل|سلفه) (فوري|فوريه|بدون كفيل|بدون تحويل راتب|خلال ساعه|مضمون|شخصي فوري|سريع)/, /(سداد|تسديد) (ديونك|المتعثرات|القروض|المديونيات) .{0,20}(فوري|بدون|مضمون)?/,
           /(instant|guaranteed|quick|easy|fast) (loan|approval|cash|financing)/, /pre-?approved (loan|credit|financing)|debt (relief|settlement|clearance)/,
           /(قرض|قروض|تمويل).{0,30}(بدون مستندات|بدون اوراق|بلا مستندات|خلال ساعات|بدون ضمانات)/, /(loan|financing).{0,30}(no documents|no paperwork|within hours)|\d+ ?lakhs?\b.{0,20}loan|loan.{0,20}\d+ ?lakhs?\b/] },

    { id: "inheritance", weight: 4, advice: "prize",
      reason: "يبشّرك بميراث أو مبلغ ضخم من الخارج — من أقدم أنواع الاحتيال",
      re: [/(ميراث|ورث|تركه|وصيه).{0,40}(باسمك|لك|مليون|ملايين|دولار)/, /(مليون|ملايين) (دولار|يورو|جنيه).{0,40}(تحويل|نقل|لك|باسمك)/,
           /inheritance|next of kin|beneficiary of|unclaimed (funds|estate)|(million|m) (usd|dollars|euros|pounds).{0,40}(transfer|claim|your name)|barrister|diplomat(ic)? (box|package)/] },

    { id: "charity", weight: 3, advice: "charity",
      reason: "يطلب تبرعًا لحساب شخصي أو رابط غير رسمي — تسوّل إلكتروني يكثر في رمضان",
      re: [/(تبرع|تبرعوا|ساهم|ساهموا|صدقه|زكاه|كفاله|سقيا|حاله انسانيه|مريض بحاجه|اسره محتاجه).{0,50}(حساب|حول|حولوا|رقم الحساب|stc ?pay|محفظه|الرابط|ايبان|iban)/,
           /(donate|donation|help (this|a) (family|child|patient)).{0,40}(account|link|transfer|wallet|iban|paypal)/] },

    { id: "travel-deal", weight: 3, advice: "booking",
      reason: "عرض حج أو عمرة أو سفر بسعر مغرٍ مع تحويل مسبق — حذّرت منه شرطة دبي",
      re: [/(حج|عمره|حجز حج|تاشيره (حج|عمره)|باقه (حج|عمره)|حمله (حج|عمره)).{0,50}(سعر|خصم|عرض|محدود|ريال|درهم|تحويل|حول|حولوا|مقاعد|سريعه|خلال يوم)/,
           /(hajj|umrah) (package|visa|offer|deal|booking)|cheap (flights?|tickets?).{0,30}(transfer|whatsapp)/] },

    { id: "rental", weight: 3, advice: "booking",
      reason: "إعلان تأجير بسعر مغرٍ يطلب عربونًا قبل المعاينة أو العقد",
      re: [/(شاليه|استراحه|مزرعه|شقه|فيلا|سكن|غرفه|مخيم|مخيمك|عزبه|خيمه|كشته).{0,50}(عربون|تحويل|احجز الان|بسعر رمزي|عرض خاص)/, /(عربون|مقدم) .{0,20}(لحجز|للحجز|لتثبيت الحجز)/,
           /(chalet|apartment|villa|holiday home|room|flat|camp|rest house|tent).{0,60}(deposit|advance payment|transfer first)/,
           /deposit to (confirm|secure|reserve) (the |your )?(booking|reservation|camp|chalet|spot)/] },

    { id: "maid-agency", weight: 3, advice: "booking",
      reason: "عرض عاملة منزلية أو سائق \"متوفر فورًا\" مقابل تحويل مسبق",
      re: [/(عامله منزليه|عاملات منزليه|خادمه|خدامه|شغاله|سائق خاص|مربيه).{0,50}(عربون|تحويل|رسوم|متوفره فورا|بدون انتظار|نقل كفاله)/,
           /(maid|housemaid|domestic worker|nanny|driver) .{0,40}(deposit|fee|available immediately|transfer)/] },

    { id: "too-cheap", weight: 2, advice: "booking",
      reason: "سعر أقل بكثير من السوق — فخ شائع في المتاجر والحسابات الوهمية",
      re: [/(بنص السعر|بربع السعر|بسعر رمزي|ارخص من السوق|بسعر الجمله لفتره)/, /(خصم|تخفيض) (7\d|8\d|9\d) ?(%|٪|بالميه)/,
           /\b(7\d|8\d|9\d) ?% off\b|half price|below market price|clearance sale|unbelievable (discounts?|prices?)/, /(خصومات|اسعار|تخفيضات) خياليه/] },

    { id: "gold", weight: 3, advice: "booking",
      reason: "عرض ذهب أو سبائك بسعر مغرٍ مقابل تحويل مسبق",
      re: [/(ذهب|سبائك|سبيكه|فضه).{0,40}(بسعر|اقل من|عرض|عربون|تحويل|خصم)/, /gold (bars?|bullion|coins?).{0,40}(discount|below|deposit|cheap)/] },

    { id: "recruitment-fee", weight: 4, advice: "job",
      reason: "عرض وظيفة أو تأشيرة عمل يطلب رسومًا — الجهات الحقيقية لا تأخذ رسوم توظيف",
      re: [/(تاشيره عمل|فيزا عمل|عقد عمل|عرض عمل|وظيفه في (الخارج|اوروبا|كندا|بريطانيا|استراليا)).{0,50}(رسوم|تحويل|مبلغ|دفع)/, /(رسوم) (التاشيره|الفيزا|العقد|التوظيف|المقابله|الملف)/,
           /(work|job) visa.{0,30}(fee|payment)|recruitment fee|(offer letter|job offer|interview).{0,40}(pay|fee|deposit)/] },

    { id: "scholarship", weight: 3, advice: "job",
      reason: "منحة دراسية تطلب رسومًا أو تحويلًا",
      re: [/(منحه دراسيه|بعثه دراسيه|منح دراسيه).{0,40}(رسوم|تحويل|سجل الان|مبلغ)/, /scholarship.{0,40}(fee|apply now|payment|deposit)/] },

    { id: "subsidy", weight: 3, advice: "gov",
      reason: "يعدك بدعم أو منحة حكومية عبر رابط — الجهات الحكومية لا تصرف الدعم بهذه الطريقة",
      re: [/(منحه|دعم|اعانه|مساعده|مكرمه) (حكوميه|ماليه|ملكيه|سلطانيه|شهريه|نقديه).{0,40}(رابط|سجل|اضغط|باسمك|لك)/, /(تم صرف|صرف) (دعم|منحه|مكافاه|مكرمه).{0,30}(لك|باسمك|رابط)/,
           /(government|cash|federal) (grant|subsidy|stimulus|relief|benefit).{0,40}(claim|eligible|approved|apply)/, /you are eligible for (a |an )?(grant|subsidy|benefit|payment)/] },

    { id: "id-update", weight: 3, advice: "gov",
      reason: "يطلب تحديث بيانات الهوية أو الإقامة عبر رابط",
      re: [/(تحديث|تجديد|توثيق) (بيانات )?(البطاقه المدنيه|بطاقتك المدنيه|الهويه|هويتك|الاقامه|اقامتك|الجواز|السجل التجاري)/, /(البطاقه المدنيه|الهويه|الاقامه).{0,25}(منتهيه|ستنتهي|موقوفه)/,
           /(update|renew|verify) your (id|emirates id|civil id|residency|iqama|passport|national id)/, /kyc (update|verification|pending|expired|required)/] },

    { id: "card-offer", weight: 3, advice: "bank",
      reason: "يعرض ترقية بطاقتك أو بطاقة ائتمانية حصرية مقابل بياناتك",
      re: [/(ترقيه|تطوير) (بطاقتك|البطاقه|حسابك)/, /بطاقه (ائتمانيه|ائتمان).{0,30}(مجانيه|بدون رسوم|معتمده مسبقا|حصريه|بخصم)/,
           /(upgrade|renew) your (card|account)|pre-?approved credit card|exclusive (discounted )?credit card offer/] },

    { id: "survey-gift", weight: 4, advice: "prize",
      reason: "هدايا أو تذاكر مجانية بمناسبة \"ذكرى\" الشركة مقابل استبيان — تتكرر باسم شركات الطيران والهايبرماركت",
      re: [/(ذكرى|الذكرى|بمناسبه|احتفالا).{0,40}(تذاكر|تذكره|قسائم|كوبونات|بطاقات هدايا|هدايا) (مجانيه|مجانا)/, /(تذاكر|قسائم|كوبون|قسيمه) (مجانيه|مجانا).{0,40}(استبيان|اكمل|شارك|اجب)/,
           /(anniversary|celebrat).{0,40}free (tickets?|vouchers?|gifts?|flights?)/, /complete (a|the|this|our) (short |quick )?survey/] },

    { id: "share-chain", weight: 3, advice: "prize",
      reason: "يطلب نشر الرسالة في عدة مجموعات لتحصل على الجائزة — حيلة لنشر الاحتيال",
      re: [/(ارسلها|انشرها|شاركها|ارسل الرساله|شارك الرساله|انشر الرساله|ارسل الرابط|شارك الرابط) (مع|ل|الى|على|في) ?\d+ (مجموعات|مجموعه|قروبات|قروب|اشخاص|اصدقاء|جروبات)/, /(share|send|forward) (this|it|this message|the message) (with|to) \d+ (groups|friends|contacts|people|chats)/] },

    { id: "greeting-link", weight: 3, advice: "greeting",
      reason: "تهنئة بمناسبة تطلب فتح رابط أو كتابة اسمك — قد تسرق حسابك",
      re: [/(تهنئه|عيد|رمضان|معايده|بطاقه تهنئه).{0,40}(افتح|اضغط|شاهد|اكتب اسمك).{0,20}(الرابط|التهنئه|البطاقه|اسمك)?/, /(اكتب|ضع) اسمك .{0,25}(لتظهر|وشاهد|وشوف)/,
           /(eid|ramadan|new year|christmas|birthday) (greeting|card|wishes).{0,30}(click|open|tap|link)/, /type your name .{0,20}(see|reveal)/] },

    { id: "wrong-number", weight: 3, advice: "wrong",
      reason: "رسالة \"رقم خطأ\" أو تعارف من غريب — بداية شائعة لاحتيال الاستثمار والعلاقات",
      re: [/(عفوا|اسف|اسفه|المعذره|سامحني).{0,25}(رقم غلط|الرقم خطا|رقم خطا|الرقم الغلط|ارسلت لرقم خطا|مو انت)/, /(هل انت|انت) (الاستاذ|استاذ|السيد|الدكتور|الدكتوره) \S+\?/,
           /(sorry,? )?(wrong number|texted the wrong|sent (this|it) to the wrong)/, /^(hi|hello|hey),? (is this|are you) \w+\??$/, /are we still (on|meeting)|do you remember me|long time no see/] },

    { id: "invest-group", weight: 3, advice: "invest",
      reason: "يدعوك إلى مجموعة توصيات أو \"خبير\" استثمار في واتساب أو تيليجرام",
      re: [/(انضم|انضمام|ادخل).{0,20}(قروب|مجموعه|قناه|جروب).{0,20}(تداول|استثمار|توصيات|اسهم|عملات)/, /(مستشار|خبير|مدرب) (مالي|استثمار|استثماري|تداول)/, /(منصه|منصة) (تداول|استثمار)/,
           /join (our|my|the) (whatsapp|telegram|vip) (group|channel)/, /investment (mentor|advisor|coach|platform)|trading (mentor|platform|signals)/] },

    { id: "shares", weight: 3, advice: "invest",
      reason: "يروّج لشراء أسهم شركات كبرى عبر وسيط مجهول — حذّرت منه أرامكو وهيئات السوق",
      re: [/(اسهم|اكتتاب).{0,20}(ارامكو|ادنوك|stc|اعمار|تسلا|امازون|ابل)/, /(استثمر|استثمار).{0,20}(ارامكو|ادنوك|تسلا|امازون).{0,30}(وابدا|واربح|بمبلغ|ب\s?\d)/,
           /(aramco|adnoc|tesla|amazon|apple) (shares|stock|ipo).{0,40}(invest|buy|earn|profit)/] },

    { id: "emergency-relative", weight: 3, advice: "family",
      reason: "يدّعي أن قريبك في حادث أو مشكلة ويطلب مالًا عاجلًا",
      re: [/(حادث|بالمستشفى|في المستشفى|محجوز|بالشرطه|مسجون|موقوف|عالق).{0,40}(حول|ارسل|محتاج|مبلغ|فلوس|بيزات)/,
           /(accident|hospital|jail|arrested|stuck|stranded).{0,40}(send|need|money|wire|transfer)/] },

    { id: "overpayment", weight: 4, advice: "overpay",
      reason: "يدّعي أنه حوّل لك مبلغًا زائدًا بالخطأ ويطلب إرجاعه",
      re: [/(حولت|ارسلت|دفعت) (لك |لكم )?(مبلغ|زياده|اكثر|زياده عن).{0,40}(بالخطا|بالغلط|غلط|رجعه|رجع|اعد|ارجع)/,
           /(حولت|ارسلت|دفعت|نزلت) (لك|لكم)? ?.{0,25}(غلط|بالغلط|بالخطا|خطا).{0,40}(رجع|ارجع|اعد|رد|رجعها|رجعه)/,
           /(sent|paid|transferred) (you )?(too much|extra|more than).{0,40}(refund|return|send back)|overpaid/, /(sent|paid|transferred) you .{0,25}by (mistake|accident).{0,40}(return|send (it )?back|refund)/] },

    { id: "chat-redirect", weight: 2, advice: "chat",
      reason: "يطلب منك الانتقال إلى واتساب أو تيليجرام مع شخص مجهول — المحتالون يهربون من القنوات الرسمية",
      re: [/wa\.me\/|api\.whatsapp\.com\/send|chat\.whatsapp\.com\/|(^|[^a-z])t\.me\/|telegram\.me\//,
           /(تواصل|تواصلوا|راسل|راسلني|راسلنا|كلم|كلمني|كلمنا|اضفني|ضيفني) ?(معنا|معي|معانا)? ?(على|عبر|في|ب)? ?(الواتساب|واتساب|الواتس|واتس|تيليجرام|تلغرام|التلغرام|التيليجرام|التليجرام)/,
           /(contact|message|text|reach|chat with|add|dm) (me|us) (on|via|at|through) (whatsapp|telegram|signal)/,
           // "Contact on Telegram", "reach via WhatsApp": the same request without "me" or "us"
           // (not "message on WhatsApp", which is how apps say a new message arrived)
           /(^|[^a-z])(contact|reach|dm|text|chat) (on|via|through) (whatsapp|telegram|signal)/, /(whatsapp|telegram)( me)?:? ?(@\w{3,}|\+?\d[\d ]{6,})/, /telegram @\w{3,}|@\w{3,} (on|via) telegram/] },

    { id: "callback", weight: 4, advice: "callback",
      reason: "يدّعي طلبًا أو خصمًا لم تقم به ويطلب الاتصال برقم في الرسالة — المتصل سيطلب بياناتك أو يثبّت برنامجًا على جهازك",
      re: [/(order|purchase|subscription|renewal|invoice|membership|charge|transaction).{0,90}(if (you )?(did not|didn'?t|do not|don'?t) (make|order|authorize|authorise|place|recognize|recognise|want)|to cancel|not (you|yours)).{0,40}(call|dial|contact|ring) .{0,15}\+?\d[\d ()-]{6,}/,
           /(if (you )?(did not|didn'?t) (order|make|authorize|place) (this|it)).{0,30}(call|dial|contact) .{0,15}\+?\d[\d ()-]{6,}/,
           /(طلبك|طلب|اشتراك|اشتراكك|تجديد|فاتوره|عمليه شراء|شراء).{0,80}(اذا|ان) (لم|ما) (تقم|تطلب|طلبت|تكن|قمت).{0,40}(اتصل|كلمنا|تواصل).{0,20}\+?\d[\d -]{6,}/,
           /(لالغاء|للالغاء|للاعتراض على) (الطلب|الاشتراك|التجديد|الفاتوره).{0,30}(اتصل|كلمنا|تواصل).{0,20}\+?\d[\d -]{6,}/] },

    // ---- v0.8: types warned about by police and regulators in 2026 ----
    { id: "photo-bait", weight: 2, advice: "device",
      reason: "يقول إنه وجد صورتك أو فيديو لك ويرسل رابطًا — طُعم معروف لسرقة حساب واتساب",
      re: [/(وجدت|لقيت|شفت|شوف|شاهد|انظر) (صورتك|صورك|صوره لك|صوره ليك|فيديو لك|الفيديو حقك|صورتك هنا)/,
           /(i )?(found|saw|look at|check out|is this) (your|ur|ya) (photo|picture|pic|pics|video)/] },

    { id: "device-link", weight: 4, advice: "device",
      reason: "يطلب إدخال رمز ربط أو مسح رمز لربط جهاز بحسابك — هكذا يدخل المحتال إلى واتساب ويقرأ رسائلك",
      re: [/(رمز|كود) (الربط|ربط|الاقتران|اقتران)/, /(اربط|ربط) (جهاز|الجهاز|جهازك|حسابك) .{0,30}(رمز|كود|امسح|ادخل)/,
           /(pairing|linking) code/, /(enter|type|use) (this|the) code to (link|pair|connect|verify)/,
           /(link|pair|connect) (a |your |the )?device.{0,40}(code|scan|qr)/] },

    { id: "flight-refund", weight: 0, advice: "travel",
      reason: "يتحدث عن إلغاء رحلة أو استرداد قيمتها — تابع ذلك من تطبيق شركة الطيران فقط؛ المحتالون استغلوا إلغاء الرحلات بسبب إغلاق الأجواء",
      re: [/(رحلتك|رحلتكم|حجزك|تذكرتك|رحلتكم رقم).{0,50}(الغيت|ملغاه|تم الغاء|الغاء|تاجيل|تعطلت)/,
           /(استرداد|تعويض|استرجاع|ارجاع) (قيمه )?(التذكره|تذكرتك|التذاكر|الرحله|رحلتك|الحجز|حجزك)/,
           /(your )?(flight|booking|reservation|trip).{0,50}(cancel+ed|disrupted|suspended|grounded)/,
           /(refund|compensation|reimbursement).{0,30}(flight|ticket|booking|reservation)/] },

    { id: "dm-details", weight: 4, advice: "travel",
      reason: "يطلب إرسال بيانات حجزك أو بطاقتك في رسالة خاصة — شركات الطيران لا تعالج الاسترداد هكذا، وظهرت حسابات دعم مزيفة تفعل ذلك",
      re: [/(dm|message|send|inbox) us (your )?(booking|reference|pnr|details|card|full name|phone)/,
           /(ارسل|راسلنا|ارسلنا|ابعث).{0,20}(بيانات حجزك|رقم الحجز|رقم حجزك|تفاصيل الحجز).{0,30}(خاص|الخاص|واتساب|رساله)/] },

    { id: "evacuation", weight: 4, advice: "travel",
      reason: "يعرض «إجلاء» أو «خروجًا آمنًا» مقابل رسوم أو تسجيل — ظهرت مواقع وهمية من هذا النوع في أزمة المنطقة",
      re: [/(اجلاء|خروج امن|ممر امن|رحلات الطوارئ|رحله طوارئ).{0,50}(رسوم|احجز|سجل|مقعد|مقاعد|ادفع|تسجيل)/,
           /(evacuation|emergency exit|private exit|extraction|emergency flight).{0,50}(fee|book|register|seat|pay|reserve)/] },

    { id: "insurance", weight: 3, advice: "insurance",
      reason: "يعرض تأمينًا بسعر منخفض جدًا أو بخصم كبير — حذّرت شرطة عُمان من حسابات تأمين وهمية في إنستغرام",
      re: [/(تامين|التامين) (سيارتك|السيارات|سياره|المركبه|مركبتك|شامل|ضد الغير).{0,60}(خصم|عرض|بسعر|فقط|ب ?\d+|ارخص|نص السعر)/,
           /(خصم|عرض|تخفيض).{0,30}(على )?(تامين|التامين) (سيارتك|السيارات|المركبات)/,
           /(car|vehicle|motor|auto) insurance.{0,60}(only|discount|offer|\d+ ?% off|cheap|lowest)/] },

    { id: "official-video-call", weight: 6, advice: "officialcall",
      reason: "يدّعي أن الشرطة أو جهة رسمية ستحقق معك أو تتحقق منك بمكالمة فيديو — الشرطة لا تعمل هكذا، حذّرت منه شرطة عُمان",
      re: [/(مكالمه|اتصال) (فيديو|مرئي|مرئيه).{0,60}(الشرطه|شرطه|التحقق|للتحقق|النيابه|المحكمه|التحقيق|الادعاء)/,
           /(الشرطه|النيابه|المباحث|الادعاء العام|التحريات|المحكمه).{0,60}(مكالمه فيديو|اتصال فيديو|فيديو كول|اتصال مرئي)/,
           /video call.{0,60}(police|verification|verify|officer|court|investigation)/,
           /(police|officer|investigator|court|prosecutor).{0,60}video call/] },

    { id: "customs-hold", weight: 3, advice: "parcel",
      reason: "يقول إن شحنتك محتجزة في الجمارك ويطلب رسومًا أو تصنيفًا — حذّرت جمارك أبوظبي من رسالة بهذا الشكل",
      re: [/(الجمارك|جمركي|جمركيه|الجمركيه).{0,60}(احتجاز|محتجزه|محتجز|حجز|رسوم|سداد|ادفع|تصنيف|تخليص)/,
           /(customs).{0,40}(hold|held|duty|fee|clearance|tariff|classification)/] },

    { id: "event-tickets", weight: 3, advice: "tickets",
      reason: "يبيع تذاكر حدث كبير بعرض «مضمون» أو «آخر فرصة» — رُصدت آلاف المواقع الوهمية لتذاكر كأس العالم",
      re: [/(تذاكر|تذكره|تذكرتين).{0,40}(كاس العالم|المونديال|المباراه|النهائي|الحفل|حفله|حفل|القريه العالميه|موسم الرياض|الفعاليه|المهرجان).{0,60}(متبقيه|اخر|مضمونه|vip|خصم|للبيع|احجز|محدوده|بسعر خاص)/,
           /(باقات|باقه) vip.{0,40}(بسعر خاص|خصم|محدوده|اخر|احجز)/,
           /(world cup|fifa|final|match|concert).{0,30}tickets?.{0,60}(guaranteed|last chance|vip|limited|available|for sale|resale)/,
           /tickets?.{0,30}(world cup|fifa).{0,60}(guaranteed|last chance|vip|limited|for sale|cheap)/,
           /(global village|riyadh season|festival|concert|event).{0,40}(tickets?|vip packages?).{0,60}(special price|last|guaranteed|limited|cheap)|(special price|discounted|last remaining) (tickets?|vip packages?)/] },

    { id: "card-pickup", weight: 6, advice: "cardpickup",
      reason: "يطلب قصّ بطاقتك أو تسليمها لمندوب — البنوك لا ترسل أحدًا لاستلام البطاقة أبدًا",
      re: [/(مندوب|موظف|مندوبنا|ممثل|سائق).{0,40}(سيستلم|لاستلام|يستلم|ياخذ|سياخذ|سيمر).{0,20}(بطاقتك|البطاقه|الشريحه)/,
           /(اقطع|قص|اكسر|اتلف|قطع).{0,20}(بطاقتك|البطاقه).{0,60}(الشريحه|سلم|مندوب|ارسل|احتفظ)/,
           /(courier|agent|representative|officer|driver).{0,40}(collect|pick up|pickup|come for).{0,20}(your )?(card|chip)/,
           /(cut|destroy|cut up).{0,20}(your )?card.{0,60}(chip|courier|collect|hand)/] },

    { id: "id-app-approve", weight: 6, advice: "idapp",
      reason: "يطلب الموافقة على طلب في تطبيق الهوية الرقمية أو اختيار رقم فيه — من يوافق يعطي المحتال الدخول باسمه",
      re: [/(وافق|اقبل|اضغط موافق|اعتمد|اكد|قبول).{0,30}(الطلب|طلب الدخول|الاشعار|التنبيه|الطلب اللي).{0,40}(نفاذ|ابشر|الهويه الرقميه|uae ?pass|الهويه الوطنيه الرقميه|تطبيق الهويه)/,
           /(نفاذ|ابشر|uae ?pass|الهويه الرقميه).{0,50}(وافق|اقبل|موافق|اعتمد|الرقم الذي يظهر|الرقم اللي يطلع|اختر الرقم)/,
           /(approve|accept|confirm|tap).{0,30}(request|notification|prompt).{0,40}(uae ?pass|nafath|absher|digital id|id app)/,
           /(uae ?pass|nafath|absher|digital id).{0,50}(approve|accept|select the number|tap the number)/] },

    // ---- v0.10: Gulf police, central bank and regulator warnings, Sep–Dec 2026 ----
    { id: "safe-account", weight: 6, advice: "safeacct",
      reason: "يطلب نقل أموالك إلى «حساب آمن» — لا يوجد شيء كهذا، والبنك لا يطلب منك تحويل أموالك أبدًا",
      re: [/(حول|حولي|انقل|نقل|تحويل) (جميع |كل )?(اموالك|فلوسك|رصيدك|مبالغك|مدخراتك|الرصيد|المبالغ).{0,30}(حساب|الحساب) (امن|الامن|مؤقت|الامان|الحمايه|محمي)/,
           /حسابك (مخترق|تم اختراقه|معرض للاختراق|في خطر).{0,60}(حول|انقل|تحويل|نقل)/,
           /(move|transfer|send|put) (all )?(of )?(your )?(funds|money|savings|balance).{0,30}(in)?to a (safe|secure|safety|protected|temporary|holding) account/,
           /(safe|safety|protected) account.{0,40}(move|transfer|send)/] },

    { id: "mistaken-forward", weight: 6, advice: "mistaken",
      reason: "يدّعي أنه حوّل لك مالًا بالخطأ ويطلب تحويله إلى رقم أو حساب آخر — قد يورطك في غسل أموال، حذّر منه بنك الكويت المركزي",
      re: [/(حولت|حولنا|ارسلت|نزلت|دفعت|وصلك|وصلتك|انحول|تحول|نزل).{0,40}(بالخطا|بالغلط|غلط|خطا).{0,80}((رقم|حساب) (ثاني|اخر|التالي|اخوي|اختي|اخي|ابوي|امي|صديقي|زوجي|زوجتي|اهلي|الوالد|الوالده)|(على|الى|ل) ?(هذا |ها|هال)?(الرقم|رقم|الحساب|حساب)(?![يك]))/,
           /(ومض|wamd).{0,60}(بالخطا|بالغلط|غلط|by mistake|mistakenly|accidentally|in error)|(بالخطا|بالغلط|by mistake|mistakenly|accidentally|in error).{0,60}(ومض|wamd)/,
           /(sent|transfer+ed|paid|deposited) .{0,40}(by mistake|by accident|accidentally|mistakenly|in error).{0,80}(to|into|on) (this|another|my other|a different|the following|my (brother|sister|friend|wife|husband|mom|mum|dad)'?s?) (number|account|wallet)/] },

    { id: "case-abroad", weight: 5, advice: "embassy",
      reason: "يدّعي أن اسمك مرتبط بقضية أو أن إجراءً قنصليًا يحتاج تحويلًا «للتحقق» — حذّرت منه شرطة دبي والسفارات السعودية",
      re: [/(اسمك|رقمك|هويتك|جوازك|حسابك) (مرتبط|مرتبطه|متورط|وارد|مسجل|مذكور|ظهر) .{0,25}(قضيه|بقضيه|جريمه|بجريمه|غسيل|غسل|تحقيق|بلاغ)/,
           /(قضيه|بلاغ|تحقيق) (في|ب) ?(الخارج|دوله اخرى|بلد اخر)/,
           /(حول|حولي|ادفع|ارسل) .{0,30}(للتحقق|لغرض التحقق|للتاكد).{0,40}(سيعاد|سيرجع|يرجع|يعاد|مسترد|سترجع|نرجعه|سنعيده)/,
           /(اجراء|معامله) (قنصلي|قنصليه|السفاره).{0,40}(دفع|رسوم|حول|تحويل|سداد)/,
           /(your )?(name|id|passport|account|number) (is|was|has been) (linked|connected|involved|associated|flagged) (to|with|in) (a )?(case|crime|investigation|money laundering|smuggling)/,
           /(case|investigation|warrant) (abroad|overseas|in another country)/,
           /(transfer|send|pay) .{0,30}for verification.{0,40}(refund|returned|give it back)/,
           /consular (procedure|process|fee|case).{0,40}(pay|fee|transfer)/] },

    { id: "money-mule", weight: 5, advice: "mule",
      reason: "يطلب استقبال أموال في حسابك وتحويلها مقابل عمولة، أو استخدام حسابك — هذا غسل أموال ويُحاسب عليه صاحب الحساب",
      re: [/(استقبل|استلم|استقبال|استلام) .{0,20}(مبالغ|مبلغ|المبلغ|المبالغ|حوالات|حواله|الحواله|اموال|فلوس).{0,30}حسابك.{0,40}(حول|تحويل|ارسل|ارسال)/,
           /(مقابل|وخذ|واخذ) (عموله|نسبه).{0,40}(تحويل|حول|استقبال|استلام) (مبالغ|مبلغ|المبلغ|حوالات|الاموال|اموال)/,
           /(حول|تحويل|ارسل)(ه|ها)? .{0,20}مقابل (عموله|نسبه)/,
           /(اجر|تاجير|استخدام|استعمال) (حسابك|حسابك البنكي|الحساب البنكي).{0,30}(مقابل|عموله|مبلغ)/,
           /receive (the |some )?(money|funds|payments?|transfers?) (in|into|on|to) your (bank )?account.{0,40}(forward|transfer|send)/,
           /(forward|transfer|pass on|send) (it|the money|them|the funds|funds).{0,30}for (a|your) (commission|cut|fee)/,
           /(rent|lend|use) your (bank )?account.{0,30}(commission|fee|money|pay you)/] },

    { id: "bank-change", weight: 4, advice: "bec",
      reason: "يقول إن الحساب البنكي للمورد أو الشركة تغيّر ويطلب التحويل للحساب الجديد — اتصل بهم على رقم تعرفه أولًا، حذّرت منه شرطة أبوظبي",
      re: [/(تغيرت|تم تغيير|غيرنا|تم تحديث|تعديل) (بيانات |تفاصيل |رقم )?(حسابنا|الحساب البنكي|حسابنا البنكي|الحساب المصرفي|الايبان|ايبان).{0,60}(حول|تحويل|سداد|الدفع|المستحقات|المبالغ|الفواتير)/,
           /(المستحقات|الفواتير|المبالغ المستحقه|الدفعات).{0,40}(الحساب|حسابنا) (البنكي )?الجديد/,
           /(our|the) (bank|banking|account|payment) (details|information|account) (have|has) (been )?(changed|updated)/,
           /(pay|send|remit|transfer).{0,40}(to |into )?(our|the) new (bank )?account/] },

    { id: "deposit-first", weight: 3, advice: "booking",
      reason: "يطلب عربونًا قبل المعاينة أو على حساب شخص آخر — حذّرت منه شرطة البحرين وعُمان في إعلانات البيع الوهمية",
      re: [/(عربون|العربون|مقدم|دفعه مقدمه).{0,30}قبل (المعاينه|الاستلام|ما تشوف|الشوف|ما تعاين)/,
           /(ارسل|حول|حولي|ادفع) (العربون|عربون).{0,40}(حساب|رقم) (اخوي|اختي|ابوي|اخي|صديقي|شخص|زوجي|زوجتي|ثاني|اخر)/,
           /(send|pay|transfer) (a |the )?deposit .{0,40}before (the )?(inspection|viewing|seeing|you see|delivery)/,
           /deposit.{0,30}(to|into) (my|a) (brother|sister|friend|cousin|relative)'?s? account/] },

    { id: "order-link", weight: 2, advice: "booking",
      reason: "البائع يرسل «رابطًا لإتمام الطلب والدفع» — بهذه الطريقة سُرقت بيانات بطاقات في البحرين",
      re: [/(رابط|الرابط) .{0,15}(لاتمام|لاكمال|لاستكمال|اتمام|اكمال) (الطلب|طلبك|الدفع|الشراء|عمليه الشراء)/,
           /link to (complete|finish|confirm) (your )?(order|payment|purchase)/] },

    { id: "id-app-login", weight: 2, advice: "idapp",
      reason: "يطلب الدخول بالهوية الرقمية أو كلمة مرورها من رابط في رسالة — سجّل الدخول من التطبيق الرسمي فقط",
      re: [/(المصادقه|صادق|سجل الدخول|سجل دخولك|تسجيل الدخول|ادخل|الدخول) .{0,25}(هويتي|نفاذ|النفاذ الوطني|الهويه الرقميه|uae ?pass|سند)/,
           /(اسم المستخدم|كلمه المرور|كلمه السر).{0,40}(نفاذ|النفاذ|هويتي|الهويه الرقميه|uae ?pass|ابشر)/,
           /(authenticate|log ?in|sign ?in|verify) (with|using|through|via) (your )?(digital id|national id|uae ?pass|nafath|absher|mobile id|hawyti)/,
           /(username|password).{0,30}(digital id|nafath|uae ?pass|absher)/] },

    { id: "national-day", weight: 3, advice: "prize",
      reason: "يعد بمكافأة أو منحة «بمناسبة العيد الوطني» — حذّرت منه النيابة العامة في البحرين، والجهات الرسمية لا توزّع المكافآت برابط",
      re: [/(مكافاه|مكافات|هديه|هدايا|منحه|جائزه|جوائز|عيديه|مبلغ نقدي) .{0,30}(العيد الوطني|اليوم الوطني|عيد الاتحاد)/,
           /(العيد الوطني|اليوم الوطني|عيد الاتحاد).{0,40}(مكافاه|مكافات|منحه|جائزه|عيديه|مبلغ نقدي)/,
           /national day (reward|gift|bonus|grant|cash|prize)|(reward|gift|bonus|grant|cash|prize).{0,30}(for|on) national day/] },

    { id: "generic-greeting", weight: 1, advice: "general",
      reason: "تحية عامة بلا اسمك — الجهات الحقيقية تعرف اسمك",
      re: [/(عزيزي|عزيزتي) (العميل|العميله|المشترك|المستخدم)/, /عميلنا العزيز/, /dear (customer|user|client|member|sir\/madam)/] }
  ];

  // Patterns can be written with any Arabic spelling (ئ ة أ ى ک ی ...): they are
  // folded here exactly like the message, so both always match.
  function normalizeArabicLetters(src) { return foldWithMap(src, true).text; }
  RULES.forEach(function (r) {
    r.re = r.re.map(function (re) { return new RegExp(normalizeArabicLetters(re.source), re.flags); });
  });

  // ------------------------------------------------------------------
  // Link analysis
  // ------------------------------------------------------------------
  var SHORTENERS = ["bit.ly", "tinyurl.com", "cutt.ly", "is.gd", "rb.gy", "shorturl.at", "tiny.cc",
    "ow.ly", "s.id", "t.ly", "v.gd", "rebrand.ly", "goo.su", "t.co", "short.gy", "bit.do", "lnkd.in",
    "qrco.de", "u.to", "clck.ru", "tinu.be", "shorturl.asia", "shorte.st", "linkfly.to"];

  var RISKY_TLDS = ["top", "xyz", "icu", "click", "live", "shop", "online", "site", "buzz", "vip", "cc",
    "cyou", "sbs", "rest", "monster", "work", "loan", "info", "win", "bond", "lol", "cfd", "qpon",
    "today", "life", "support", "help", "link", "ru", "su", "tk", "ml", "ga", "cf", "gq"];

  var BAIT_WORDS = ["login", "signin", "verify", "verification", "secure", "security", "update",
    "account", "confirm", "support", "unlock", "billing", "refund", "reward", "bonus", "gift", "prize",
    "track", "tracking", "delivery", "parcel", "customs", "fine", "pay", "payment", "wallet", "bank"];

  // Link finding is done in two linear steps so that no message, however long or
  // strange, can make it slow: (1) cut the text into tokens at spaces, (2) test each
  // token with an anchored pattern. (A single big regex here could take minutes on
  // crafted input.)
  var HOSTCH = "a-z0-9\\u0370-\\u03FF\\u0400-\\u04FF";
  var URL_RE = /(?:https?:\/\/|www\.)[^\s<>"'،]+/gi;            // kept for warningText()
  var TOKEN_RE = /[^\s<>"'،]+/g;
  var LEAD_RE = new RegExp("^[^" + HOSTCH + "]+", "i");
  var SCHEME_RE = /^(?:https?:\/\/|www\.)/i;
  var BARE_RE = new RegExp("^[" + HOSTCH + "][" + HOSTCH + "-]*(?:\\.[" + HOSTCH + "-]+)*\\.[a-z]{2,24}(?::\\d{1,5})?(?:[/?#].*)?$", "i");
  var MAX_TOKEN = 2048;

  // Real endings of site names (IANA list). A name without
  // https:// is a link only with one of these, so "code is 482913.Please" or "report.pdf" is not a link.
  // Refresh it with: node scripts/update-tlds.js
  var TLDS = (" aaa aarp abb abbott abbvie abc able abogado abudhabi ac academy accenture accountant accountants aco actor ad ads adult ae aeg aero aetna af afl africa ag agakhan agency ai aig airbus airforce airtel akdn al alibaba alipay allfinanz allstate ally alsace alstom am amazon americanexpress americanfamily amex amfam amica amsterdam analytics android anquan anz ao aol apartments app apple aq aquarelle ar arab aramco archi army arpa art arte as asda asia associates at athleta attorney au auction audi audible audio auspost author auto autos aw aws ax axa az azure ba baby baidu banamex band bank bar barcelona barclaycard barclays barefoot bargains baseball basketball bauhaus bayern bb bbc bbt bbva bcg bcn bd be beats beauty beer berlin best bestbuy bet bf bg bh bharti bi bible bid bike bing bingo bio biz bj black blackfriday blockbuster blog bloomberg blue bm bms bmw bn bnpparibas bo boats boehringer bofa bom bond boo book booking bosch bostik boston bot boutique box br bradesco bridgestone broadway broker brother brussels bs bt build builders business buy buzz bv bw by bz bzh ca cab cafe cal call calvinklein cam camera camp canon capetown capital capitalone car caravan cards care career careers cars casa case cash casino cat catering catholic cba cbn cbre cc cd center ceo cern cf cfa cfd cg ch chanel channel charity chase chat cheap chintai christmas chrome church ci cipriani circle cisco citadel citi citic city ck cl claims cleaning click clinic clinique clothing cloud club clubmed cm cn co coach codes coffee college cologne com commbank community company compare computer comsec condos construction consulting contact contractors cooking cool coop corsica country coupon coupons courses cpa cr credit creditcard creditunion cricket crown crs cruise cruises cu cuisinella cv cw cx cy cymru cyou cz dad dance data date dating datsun day dclk dds de deal dealer deals degree delivery dell deloitte delta democrat dental dentist desi design dev dhl diamonds diet digital direct directory discount discover dish diy dj dk dm dnp do docs doctor dog domains dot download drive dtv dubai dupont durban dvag dvr dz earth eat ec eco edeka edu education ee eg email emerck energy engineer engineering enterprises epson equipment er ericsson erni es esq estate et eu eurovision eus events exchange expert exposed express extraspace fage fail fairwinds faith family fan fans farm farmers fashion fast fedex feedback ferrari ferrero fi fidelity fido film final finance financial fire firestone firmdale fish fishing fit fitness fj fk flickr flights flir florist flowers fly fm fo foo food football ford forex forsale forum foundation fox fr free fresenius frl frogans frontier ftr fujitsu fun fund furniture futbol fyi ga gal gallery gallo gallup game games gap garden gay gb gbiz gd gdn ge gea gent genting george gf gg ggee gh gi gift gifts gives giving gl glass gle global globo gm gmail gmbh gmo gmx gn godaddy gold goldpoint golf goo goodyear goog google gop got gov gp gq gr grainger graphics gratis green gripe grocery group gs gt gu gucci guge guide guitars guru gw gy hair hamburg hangout haus hbo hdfc hdfcbank health healthcare help helsinki here hermes hiphop hisamitsu hitachi hiv hk hkt hm hn hockey holdings holiday homedepot homegoods homes homesense honda horse hospital host hosting hot hotels hotmail house how hr hsbc ht hu hughes hyatt hyundai ibm icbc ice icu id ie ieee ifm ikano il im imamat imdb immo immobilien in inc industries infiniti info ing ink institute insurance insure int international intuit investments io ipiranga iq ir irish is ismaili ist istanbul it itau itv jaguar java jcb je jeep jetzt jewelry jio jll jm jmp jnj jo jobs joburg jot joy jp jpmorgan jprs juegos juniper kaufen kddi ke kerryhotels kerryproperties kfh kg kh ki kia kids kim kindle kitchen kiwi km kn koeln komatsu kosher kp kpmg kpn kr krd kred kuokgroup kw ky kyoto kz la lacaixa lamborghini lamer land landrover lanxess lasalle lat latino latrobe law lawyer lb lc lds lease leclerc lefrak legal lego lexus lgbt li lidl life lifeinsurance lifestyle lighting like lilly limited limo lincoln link live living lk llc llp loan loans locker locus lol london lotte lotto love lpl lplfinancial lr ls lt ltd ltda lu lundbeck luxe luxury lv ly ma madrid maif maison makeup man management mango map market marketing markets marriott marshalls mattel mba mc mckinsey md me med media meet melbourne meme memorial men menu merckmsd mg mh miami microsoft mil mini mint mit mitsubishi mk ml mlb mls mm mma mn mo mobi mobile moda moe moi mom monash money monster mormon mortgage moscow moto motorcycles mov movie mp mq mr ms msd mt mtn mtr mu museum music mv mw mx my mz na nab nagoya name navy nba nc ne nec net netbank netflix network neustar new news next nextdirect nexus nf nfl ng ngo nhk ni nico nike nikon ninja nissan nissay nl no nokia norton now nowruz nowtv np nr nra nrw ntt nu nyc nz obi observer office okinawa olayan olayangroup ollo om omega one ong onl online ooo open oracle orange org organic origins osaka otsuka ott ovh pa page panasonic paris pars partners parts party pay pccw pe pet pf pfizer pg ph pharmacy phd philips phone photo photography photos physio pics pictet pictures pid pin ping pink pioneer pizza pk pl place play playstation plumbing plus pm pn pnc pohl poker politie porn post pr praxi press prime pro prod productions prof progressive promo properties property protection pru prudential ps pt pub pw pwc py qa qpon quebec quest racing radio re read realestate realtor realty recipes red redumbrella rehab reise reisen reit reliance ren rent rentals repair report republican rest restaurant review reviews rexroth rich richardli ricoh ril rio rip ro rocks rodeo rogers room rs rsvp ru rugby ruhr run rw rwe ryukyu sa saarland safe safety sakura sale salon samsclub samsung sandvik sandvikcoromant sanofi sap sarl sas save saxo sb sbi sbs sc scb schaeffler schmidt scholarships school schule schwarz science scot sd se search seat secure security seek select sener services seven sew sex sexy sfr sg sh shangrila sharp shell shia shiksha shoes shop shopping shouji show si silk sina singles site sj sk ski skin sky skype sl sling sm smart smile sn sncf so soccer social softbank software sohu solar solutions song sony soy spa space sport spot sr srl ss st stada staples star statebank statefarm stc stcgroup stockholm storage store stream studio study style su sucks supplies supply support surf surgery suzuki sv swatch swiss sx sy sydney systems sz tab taipei talk taobao target tatamotors tatar tattoo tax taxi tc tci td tdk team tech technology tel temasek tennis teva tf tg th thd theater theatre tiaa tickets tienda tips tires tirol tj tjmaxx tjx tk tkmaxx tl tm tmall tn to today tokyo tools top toray toshiba total tours town toyota toys tr trade trading training travel travelers travelersinsurance trust trv tt tube tui tunes tushu tv tvs tw tz ua ubank ubs ug uk unicom university uno uol ups us uy uz va vacations vana vanguard vc ve vegas ventures verisign versicherung vet vg vi viajes video vig viking villas vin vip virgin visa vision viva vivo vlaanderen vn vodka volvo vote voting voto voyage vu wales walmart walter wang wanggou watch watches weather weatherchannel webcam weber website wed wedding weibo weir wf whoswho wien wiki williamhill win windows wine winners wme wolterskluwer woodside work works world wow ws wtc wtf xbox xerox xihuan xin xxx xyz yachts yahoo yamaxun yandex ye yodobashi yoga yokohama you youtube yt yun za zappos zara zero zip zm zone zuerich zw ");
  // Two-letter or common words that start a sentence after a full stop with no space ("482913.Do not share")
  var SENTENCE_WORDS = " do so no it in is my me am as at to be by us he we if or an now click today help support live work call open for you one new here how ";
  function realBareLink(raw) {
    var m = /^([^/?#:]+)(:\d+)?([/?#].*)?$/.exec(raw);
    if (!m) return false;
    var labels = m[1].split("."), end = labels[labels.length - 1], low = end.toLowerCase();
    if (TLDS.indexOf(" " + low + " ") < 0) return false;
    if (labels.length > 2 || m[2] || m[3]) return true;
    // Two parts and nothing after them: may be two sentences stuck together
    var before = labels[0], sentenceWord = SENTENCE_WORDS.indexOf(" " + low + " ") >= 0;
    if (!sentenceWord) return true;
    if (/^\d+$/.test(before)) return false;                        // "482913.do", "at 5.In the"
    var capital = /^[A-Z][a-z]*$/.test(end);
    if (!capital || /[-\d]/.test(before)) return true;              // "secure-pay.Click", "evil.click"
    return low.length > 2 && BRANDS.some(function (b) { return b.length >= 5 && before.toLowerCase().indexOf(b) >= 0; });
  }
  // "omanpost-pay.topالآن": Arabic letters stuck to the end of a link are not part of it
  function cutGluedArabic(tok) {
    var m = /^((?:https?:\/\/)?[^/?#\u0621-\u064A]*\.([a-z]{2,24})(?::\d{1,5})?)[\u0621-\u064A]/i.exec(tok);
    if (!m) return tok;
    var end = m[2].toLowerCase();
    return TLDS.indexOf(" " + end + " ") >= 0 ? m[1] : tok;
  }

  // A link-only copy of the text that undoes the tricks used to hide links from filters:
  // invisible characters, full-width letters and dots, ideographic dots, [.] (.) {.}, spaced-out dots, and hxxp. map[i] is the
  // position in the original text, so highlights still line up.
  // Endings that are joined across a spaced-out dot (a short list on purpose: common and risky
  // endings and Arab-region country codes; endings that are everyday words, like help, live or win, are left out)
  var SPACED_TLDS = " com net org info biz io co om ae sa qa kw bh eg jo top xyz icu click shop online site vip cc cyou sbs " +
    "cfd qpon ru su tk ml ga cf gq buzz ";
  var LINK_INVISIBLE =/[\u00AD\u034F\u061C\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF]/;
  function linkView(text) {
    var out = [], map = [], i = 0, n = text.length;
    while (i < n) {
      var c = text[i];
      if (LINK_INVISIBLE.test(c)) { i++; continue; }
      if (c === "\u3002" || c === "\uFF0E" || c === "\uFF61") { out.push("."); map.push(i); i++; continue; }
      if ((c === "[" || c === "(" || c === "{") && text[i + 1] === "." && "])}".indexOf(text[i + 2]) >= 0 &&
          /[a-z0-9]/i.test(text[i - 1] || "") && /[a-z0-9]/i.test(text[i + 3] || "")) { out.push("."); map.push(i); i += 3; continue; }
      // A dot with spaces around it before a common ending: "bankmuscat-update . xyz", "secure-pay .top".
      // Only after a Latin label of 3+ characters and before an ending from SPACED_TLDS, so ordinary
      // sentences ("see you . ok", "office . Co-workers") are left alone. "name. com" is not joined:
      // that is how sentences end.
      // (Checked on the cleaned copy, so invisible characters inside the name don't break it; a line break counts as a space.)
      if ((c === " " || c === "\n" || c === "\r" || c === "\t") && /[a-z0-9][a-z0-9-]{2}$/i.test(out.slice(-3).join("")) &&
          /[a-z0-9]$/i.test(out.slice(-1).join(""))) {
        var sd = /^[ \t\r\n]{1,3}\.[ \t]{0,3}([a-z]{2,7})(?=$|[\s\/?#,!؟،):]|\.(?:\s|$)|[\u0600-\u06FF])/i.exec(text.slice(i, i + 16));
        if (sd && SPACED_TLDS.indexOf(" " + sd[1].toLowerCase() + " ") >= 0) {
          out.push("."); map.push(i); i += sd[0].length - sd[1].length; continue;
        }
      }
      if ((c === "h" || c === "H") && /^hxxps?:\/\//i.test(text.slice(i, i + 8))) {
        out.push("h", "t", "t", "p"); map.push(i, i + 1, i + 2, i + 3); i += 4; continue;
      }
      var code = c.charCodeAt(0);
      if (code >= 0xFF01 && code <= 0xFF5E) c = String.fromCharCode(code - 0xFEE0);   // full-width letters: browsers read ｂｉｔ.ｌｙ as bit.ly
      else if (code >= 0x0660 && code <= 0x0669) c = String(code - 0x0660);      // Arabic-Indic digits
      else if (code >= 0x06F0 && code <= 0x06F9) c = String(code - 0x06F0);
      out.push(c); map.push(i); i++;
    }
    map.push(n);
    return { text: out.join(""), map: map };
  }

  // Links with their position in the original text
  function findLinks(text) {
    var found = [], m;
    var orig = String(text || "");
    var view = linkView(orig);
    var src = view.text;
    TOKEN_RE.lastIndex = 0;
    while ((m = TOKEN_RE.exec(src))) {
      var tok = m[0], start = m.index;
      var schemeAt = tok.search(/https?:\/\/|www\./i);
      if (schemeAt > 0) { start += schemeAt; tok = tok.slice(schemeAt); }
      else if (schemeAt < 0) {
        var lead = LEAD_RE.exec(tok);
        if (lead) { if (lead[0].indexOf("@") >= 0) continue; start += lead[0].length; tok = tok.slice(lead[0].length); }
      }
      if (!tok) continue;
      // A very long link is judged by its beginning (the site name is there); it is never skipped
      var whole = tok.length;
      if (tok.length > MAX_TOKEN) tok = tok.slice(0, MAX_TOKEN);
      var cut = cutGluedArabic(tok);
      if (cut.length < tok.length) { tok = cut; whole = tok.length; TOKEN_RE.lastIndex = start + tok.length; }
      var raw = tok.replace(/[.,!?؟)\]»"']+$/, "");
      if (!SCHEME_RE.test(raw) && !(BARE_RE.test(raw) && realBareLink(raw))) continue;
      if (/^\d+(\.\d+)+$/.test(raw)) continue;          // plain decimals like 12.500
      if (!SCHEME_RE.test(raw) && raw.indexOf("@") >= 0) continue;  // e-mail addresses
      var oStart = view.map[start], oEnd = view.map[start + raw.length - 1] + 1;
      // Found only after undoing a hiding trick: the original text differs from the link
      var obfuscated = orig.slice(oStart, oEnd).replace(/[\u0660-\u0669\u06F0-\u06F9]/g, "0") !==
                       raw.replace(/[0-9]/g, function (d, k) { var o = orig[view.map[start + k]]; return /[\u0660-\u0669\u06F0-\u06F9]/.test(o) ? "0" : d; });
      if (whole > MAX_TOKEN) oEnd = view.map[start + whole - 1] + 1;    // the whole link, for highlighting and removal
      found.push({ raw: raw, start: oStart, end: oEnd, obfuscated: obfuscated });
    }
    return found;
  }
  function extractLinks(text) { return findLinks(text).map(function (l) { return l.raw; }); }

  // The host the browser will really open. Uses the browser's own URL parser, so tricks like
  // https://evil.top\@google.com (a backslash is a slash to browsers), %-encoded user names,
  // Unicode names (shown as xn--) and decimal or hex IP addresses (3232235777) are read exactly.
  function legacyHostOf(link) {
    var s = link.replace(/^https?:\/\//i, "").replace(/^www\./i, "");
    var host = s.split(/[\/\\?#]/)[0].toLowerCase();
    if (host.indexOf("@") >= 0) host = host.split("@").pop();
    return host.split(":")[0];
  }
  function hostOf(link) {
    try {
      if (typeof URL === "function") {
        var h = new URL(/^https?:\/\//i.test(link) ? link : "http://" + link).hostname.toLowerCase();
        h = h.replace(/\.$/, "").replace(/^www\./, "");
        if (h) return h;
      }
    } catch (e) {}
    return legacyHostOf(link);
  }

  // Second-level labels used under country domains (example: com.om, co.uk, gov.sa)
  var SECOND_LEVEL = ["com", "co", "net", "org", "gov", "edu", "ac", "mil", "med", "sch", "ltd", "plc", "me", "info", "biz", "nic"];

  // The part of a host name that says who really owns the site.
  // "omanpost.com.secure-pay.top" → "secure-pay.top"
  function realDomain(host) {
    var parts = String(host || "").toLowerCase().split(".").filter(Boolean);
    if (parts.length <= 2) return parts.join(".");
    if (/^\d+$/.test(parts[parts.length - 1])) return parts.join("."); // IP address
    var tld = parts[parts.length - 1], sld = parts[parts.length - 2];
    var n = (tld.length === 2 && SECOND_LEVEL.indexOf(sld) >= 0) ? 3 : 2;
    return parts.slice(-n).join(".");
  }

  // Names scammers like to imitate. Matched as whole words inside a host name.
  var BRANDS = ["paypal", "apple", "icloud", "amazon", "netflix", "whatsapp", "google", "microsoft", "outlook",
    "facebook", "instagram", "tiktok", "snapchat", "dhl", "aramex", "fedex", "ups", "usps", "smsa",
    "omanpost", "omantel", "ooredoo", "vodafone", "bankmuscat", "nbo", "bankdhofar", "sohar", "ahlibank",
    "alizz", "etisalat", "stc", "zain", "batelco", "emiratespost", "saudipost", "absher", "visa", "mastercard",
    "emirates", "qatarairways", "omanair", "salamair", "talabat", "noon", "careem", "uber", "binance"];

  // Official sites of those names (checked by hand; add only domains you have verified).
  var OFFICIAL = {
    google: ["google.com", "youtube.com", "gmail.com", "google.ae", "google.com.om", "google.com.sa", "google.com.qa", "google.com.kw",
      "google.com.bh", "google.com.eg", "google.jo", "google.com.lb", "google.iq", "google.co.ma", "google.dz", "google.tn", "google.com.ly",
      "google.co.in", "google.com.pk", "google.com.bd", "google.com.ph", "google.co.uk", "google.com.tr", "google.de", "google.fr", "google.lk", "google.com.np"], paypal: ["paypal.com"], apple: ["apple.com", "icloud.com"],
    icloud: ["icloud.com", "apple.com"], amazon: ["amazon.com", "amazon.ae", "amazon.sa", "amazon.eg", "amazon.co.uk", "amazon.in", "amazon.com.tr", "amazon.de", "amazon.fr",
      "amazon.it", "amazon.es", "amazon.nl", "amazon.se", "amazon.pl", "amazon.ie", "amazon.com.be", "amazon.co.jp", "amazon.sg",
      "amazon.com.au", "amazon.ca", "amazon.com.mx", "amazon.com.br", "amazon.co.za"],
    netflix: ["netflix.com"], whatsapp: ["whatsapp.com", "whatsapp.net"], microsoft: ["microsoft.com", "live.com", "office.com", "outlook.com", "microsoftonline.com", "office365.com"],
    outlook: ["outlook.com", "live.com", "microsoft.com"], facebook: ["facebook.com", "fb.com", "meta.com"], instagram: ["instagram.com"],
    tiktok: ["tiktok.com"], snapchat: ["snapchat.com"], dhl: ["dhl.com"], aramex: ["aramex.com"], fedex: ["fedex.com"],
    ups: ["ups.com"], usps: ["usps.com"], omanpost: ["omanpost.om"], omantel: ["omantel.om"], ooredoo: ["ooredoo.om", "ooredoo.com", "ooredoo.qa", "ooredoo.com.kw", "ooredoo.dz"],
    vodafone: ["vodafone.om", "vodafone.com", "vodafone.com.eg"], emiratespost: ["emiratespost.ae"], bankmuscat: ["bankmuscat.com"], nbo: ["nbo.om"], bankdhofar: ["bankdhofar.com"],
    sohar: ["soharinternational.com"], ahlibank: ["ahlibank.om"], alizz: ["alizzislamic.com", "alizzislamic.om"],
    rop: ["rop.gov.om"], emirates: ["emirates.com"], qatarairways: ["qatarairways.com"], omanair: ["omanair.com"],
    salamair: ["salamair.com"], talabat: ["talabat.com"], noon: ["noon.com"], careem: ["careem.com"], uber: ["uber.com"],
    binance: ["binance.com"], visa: ["visa.com"], mastercard: ["mastercard.com"]
  };
  var OFFICIAL_OWNER = {};
  Object.keys(OFFICIAL).forEach(function (b) { OFFICIAL[b].forEach(function (d) { if (!OFFICIAL_OWNER[d]) OFFICIAL_OWNER[d] = b; }); });

  // Links that open a chat with an unknown person rather than a website
  var CHAT_HOSTS = ["wa.me", "api.whatsapp.com", "chat.whatsapp.com", "t.me", "telegram.me", "telegram.dog"];

  // Ordinary words that are one letter away from a brand name
  var NOT_LOOKALIKE = ["career", "careers", "apply", "solar", "ample", "uber", "noon", "amazonia",
    "finance", "financial", "salama", "omanoil", "omanport", "omanports", "omanhotel", "omanhotels", "omanfair", "omani", "omania", "mantel", "emirate", "emirati"];

  function editDistance(a, b) {
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++)
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }

  // Undo the usual letter swaps: paypa1 → paypal, g00gle → google, rn → m
  function unswap(name) {
    return name.replace(/0/g, "o").replace(/1/g, "l").replace(/3/g, "e").replace(/5/g, "s").replace(/rn/g, "m").replace(/vv/g, "w");
  }

  // The brand a site name imitates, if any (official sites excluded by the caller)
  function lookalikeOf(realName) {
    var swapped = unswap(realName);
    var tokens = swapped.split(/[-_]+/).filter(Boolean);
    for (var b = 0; b < BRANDS.length; b++) {
      var brand = BRANDS[b];
      if (brand.length < 5) continue;
      for (var t = 0; t < tokens.length; t++) {
        var tok = tokens[t];
        if (NOT_LOOKALIKE.indexOf(tok) >= 0) continue;
        if (tok === brand) {
          // exact name: a lookalike if letters were swapped, or it sits on a site that is not the brand's
          if (swapped !== realName || (tokens.length === 1 && OFFICIAL[brand])) return brand;
          continue;
        }
        var max = brand.length >= 7 ? 2 : (brand.length >= 6 ? 1 : 0);
        if (max && Math.abs(tok.length - brand.length) <= max && editDistance(tok, brand) <= max) return brand;
      }
    }
    return null;
  }

  // Names under .gov.om, .edu.sa ... are given only to government bodies and schools
  var RESTRICTED_RE = /\.(gov|mil|edu)\.(om|ae|sa|qa|kw|bh|eg|jo|iq|lb|sy|ye|ps|ly|sd|dz|tn|ma|in|pk|bd|ph|lk|np|tr|my|sg|au)$|\.gov\.uk$|\.(gov|mil|edu)$/;
  // Country endings that scammers buy freely; the exact brand name there is treated as an imitation
  var OPEN_CC = ["co", "cm", "cc", "to", "ws", "tk", "ml", "ga", "cf", "gq", "su", "ru", "me", "io", "ai", "pw", "la", "vc", "bz", "nu", "tv"];

  // A word that mixes Latin letters with Cyrillic or Greek ones that look the same (pаypal with a Cyrillic а)
  var WORDISH_RE = /[a-z0-9\u0370-\u03FF\u0400-\u04FF.\-]+/gi;
  var LATIN_RE = /[a-z]/i, GRCY_RE = /[\u0370-\u03FF\u0400-\u04FF]/;

  // A known name glued to filler words with no hyphen: bankmuscatoman.com, myomantel.com, omanpostgcc.com.
  // Only these filler words count, so real names that contain a brand (omanairports.com) are not flagged.
  var GLUE_WORDS = ["oman", "om", "gcc", "uae", "ksa", "my", "the", "online", "app", "web", "portal", "pay", "payment",
    "secure", "login", "signin", "verify", "update", "service", "services", "care", "help", "support", "official",
    "card", "cards", "bank", "express", "track", "tracking", "delivery", "post", "rewards", "reward", "gift", "points",
    "account", "id", "net", "mobile", "customer", "client", "center", "centre", "info", "alert", "alerts", "refund"];
  function gluedBrandOf(name) {
    for (var b = 0; b < BRANDS.length; b++) {
      var brand = BRANDS[b];
      if (brand.length < 6 || name === brand) continue;
      var at = name.indexOf(brand);
      if (at < 0) continue;
      var rest = [name.slice(0, at), name.slice(at + brand.length)].filter(Boolean);
      if (rest.length && rest.every(function (r) { return GLUE_WORDS.indexOf(r) >= 0; })) return brand;
    }
    return null;
  }

  function brandIn(tokens) {
    for (var i = 0; i < tokens.length; i++) if (BRANDS.indexOf(tokens[i]) >= 0) return tokens[i];
    return null;
  }

  // Sites where anyone can publish a page. They are never "the official site" of a company,
  // and the whole sub-domain is the owner (bankmuscat-login.web.app).
  var USER_HOSTS = ["sites.google.com", "docs.google.com", "drive.google.com", "forms.gle", "storage.googleapis.com",
    "firebasestorage.googleapis.com", "script.google.com", "1drv.ms", "onedrive.live.com", "dropbox.com", "linktr.ee", "paypal.me"];
  var USER_SUFFIXES = ["web.app", "firebaseapp.com", "github.io", "pages.dev", "workers.dev", "vercel.app", "netlify.app",
    "blogspot.com", "wixsite.com", "weebly.com", "notion.site", "glitch.me", "framer.website", "carrd.co", "000webhostapp.com"];
  var OWN_SITES = ["jssrom.github.io"];   // Kashif itself
  function userHostOf(host) {
    if (OWN_SITES.indexOf(host) >= 0) return null;
    if (USER_HOSTS.indexOf(host) >= 0) return host;
    for (var i = 0; i < USER_SUFFIXES.length; i++) {
      var suf = USER_SUFFIXES[i];
      if (host === suf) return host;
      if (host.slice(-suf.length - 1) === "." + suf) {
        var lead = host.slice(0, -suf.length - 1).split(".");
        return lead[lead.length - 1] + "." + suf;
      }
    }
    return null;
  }

  function analyseLink(link, opts) {
    var host = hostOf(link);
    var signs = [];
    var parts = host.split(".");
    var tld = parts[parts.length - 1];
    var userHost = userHostOf(host);
    var real = userHost || realDomain(host);
    var sub = host.length > real.length ? host.slice(0, host.length - real.length - 1) : "";
    var subLabels = sub ? sub.split(".") : [];
    var subTokens = sub ? sub.split(/[.\-_0-9]+/).filter(Boolean) : [];
    var realName = real.split(".")[0];
    var realTokens = realName.split(/[\-_0-9]+/).filter(Boolean);
    var hostTokens = host.split(/[.\-_0-9]+/).filter(Boolean);
    var official = userHost ? null : OFFICIAL_OWNER[real];
    var restricted = !userHost && RESTRICTED_RE.test("." + real);

    // wa.me, t.me ...: opens a chat with an unknown number or account
    if (CHAT_HOSTS.indexOf(host) >= 0) {
      signs.push({ id: "link-chat", weight: 1, params: { host: host },
        reason: "الرابط (" + host + ") يفتح محادثة مع رقم أو حساب مجهول، وليس موقعًا رسميًا" });
      return { link: link, host: host, real: real, signs: signs, chat: true };
    }

    if (official) {
      // A neutral note only: the rest of the message is still checked, and this never means "safe".
      signs.push({ id: "link-official", weight: 0, params: { real: real },
        reason: "الرابط يذهب إلى «" + real + "»، وهو الموقع الرسمي المعروف. هذا لا يعني أن الرسالة آمنة؛ تأكد من باقي محتواها" });
    } else {
      // A domain name hidden at the start of the link: omanpost.com.evil.top
      var fakeLooksLikeSite = subLabels.some(function (l) {
        return ["com", "net", "org", "gov", "om", "ae", "sa", "qa", "kw", "bh"].indexOf(l) >= 0;
      });
      // "visa.example.com" or "noon.example.com" are ordinary words, not a company name
      var subBrand = brandIn(subTokens.filter(function (x) { return ["visa", "noon", "sohar", "ups"].indexOf(x) < 0; }));
      if (restricted) { /* the name is checked by the country's registry */ }
      else if (fakeLooksLikeSite || subBrand) {
        signs.push({ id: "link-disguise", weight: 4, params: { real: real, fake: sub },
          reason: "الرابط يبدأ بـ «" + sub + "» ليبدو رسميًا، لكن الموقع الحقيقي هو «" + real + "»" });
      }
      // A misspelled or borrowed brand name: paypa1.com, bankmuskat.com, omantell-rewards.com
      var look = restricted || userHost === "paypal.me" ? null : lookalikeOf(realName);
      // The exact name on a country's own ending (vodafone.xx): often a real branch that is not on our list yet
      if (look === realName && tld.length === 2 && OPEN_CC.indexOf(tld) < 0) {
        signs.push({ id: "link-unlisted", weight: 2, params: { real: real, brand: look },
          reason: "«" + real + "» يحمل اسم «" + look + "»، لكنه ليس في قائمتنا للمواقع الرسمية — تأكد منه من تطبيق الشركة أو موقعها المعروف" });
      } else if (look) {
        signs.push({ id: "link-lookalike", weight: 5, params: { real: real, brand: look },
          reason: "اسم الموقع «" + real + "» يقلّد «" + look + "» وليس موقعه الرسمي" });
      } else {
        // A known name glued to other words: omanpost-delivery.top
        var realBrand = restricted || userHost === "paypal.me" ? null : realTokens.length > 1 ? brandIn(realTokens) :
          (userHost || BRANDS.indexOf(realName) >= 0 ? null : gluedBrandOf(realName));
        if (realBrand) {
          signs.push({ id: "link-brand", weight: 3, params: { brand: realBrand, real: real },
            reason: "اسم الموقع «" + real + "» يقلّد اسم «" + realBrand + "» بإضافة كلمات أخرى" });
        }
      }
      if (RISKY_TLDS.indexOf(tld) >= 0 && SHORTENERS.indexOf(host) < 0 && !userHost)
        signs.push({ id: "link-tld", weight: 3, params: { tld: tld }, reason: "امتداد الموقع (." + tld + ") يكثر استخدامه في الاحتيال" });
      // Bait words as whole words of the host name, never inside another word (bankmuscat ≠ bank)
      var NOT_BAIT = /^(accountan(t|ts|cy)|accounting|supporters?|supportive|trackers?|gifted|payments?gateway)$/;
      function baitIn(tokens) {
        return BAIT_WORDS.filter(function (w) {
          return tokens.some(function (t) {
            return !NOT_BAIT.test(t) && (t === w || t === w + "s" || (w.length >= 5 && t.length > w.length && (t.indexOf(w) === 0 || t.slice(-w.length) === w)));
          });
        });
      }
      var bait = restricted ? [] : baitIn(hostTokens);
      // In front of the site's own name (login.example.com) such a word is ordinary, so it counts less
      var baitWeight = !userHost && bait.length && !baitIn(real.split(/[.\-_0-9]+/).filter(Boolean)).length ? 1 : 3;
      if (bait.length)
        signs.push({ id: "link-bait", weight: baitWeight, params: { word: bait[0] }, reason: "اسم الموقع يحتوي كلمات مثل «" + bait[0] + "» لإيهامك أنه رسمي" });
      if ((host.match(/-/g) || []).length >= 2)
        signs.push({ id: "link-hyphens", weight: 2, reason: "اسم الموقع فيه شرطات كثيرة، وهذا شائع في المواقع المزيّفة" });
      if (parts.length >= 5)
        signs.push({ id: "link-deep", weight: 2, reason: "اسم الموقع طويل بأجزاء كثيرة ليخفي الاسم الحقيقي" });
    }

    if (SHORTENERS.indexOf(host) >= 0)
      signs.push({ id: "link-short", weight: 3, params: { host: host }, reason: "رابط مختصر (" + host + ") يخفي الموقع الحقيقي" });
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || /^(\d{8,10}|0x[0-9a-f]{8})$/.test(host))   // also the one-number form 3232235777
      signs.push({ id: "link-ip", weight: 4, reason: "الرابط رقم بدل اسم موقع — لا تستخدمه الجهات الموثوقة" });
    if (host.indexOf("xn--") >= 0)
      signs.push({ id: "link-punycode", weight: 4, reason: "اسم الموقع فيه حروف مقنّعة تشبه حروفًا أخرى" });
    if (/^http:\/\//i.test(link))
      signs.push({ id: "link-http", weight: 1, reason: "الرابط غير مشفّر (http)" });
    if (/^https?:\/\/[^\/]*@/i.test(link))
      signs.push({ id: "link-at", weight: 3, reason: "الرابط فيه علامة @ تخفي الموقع الحقيقي" });
    if (opts && opts.obfuscated)
      signs.push({ id: "link-obfuscated", weight: 3, reason: "الرابط مكتوب بطريقة مموّهة ليفلت من الفلاتر — المواقع الحقيقية لا تفعل ذلك" });
    if (userHost && !official)
      signs.push({ id: "link-userhost", weight: 2, params: { real: real },
        reason: "الرابط على «" + real + "»، موقع يستطيع أي شخص إنشاء صفحة فيه — لا تديره الجهة التي تذكرها الرسالة" });
    return { link: link, host: host, real: real, signs: signs, official: official || null };
  }

  // ------------------------------------------------------------------
  // Advice
  // ------------------------------------------------------------------
  var ADVICE = {
    general: [["no-click", "لا تضغط أي رابط في الرسالة ولا ترد عليها."],
              ["official", "إن كانت تدّعي أنها من جهة معروفة، تواصل مع الجهة من تطبيقها أو رقمها الرسمي، وليس من الرسالة."]],
    otp:     [["otp-never", "لا ترسل أي رمز يصلك لأي شخص، حتى لو كان صديقًا أو قريبًا."],
              ["otp-2fa", "فعّل التحقق بخطوتين في واتساب: الإعدادات ← الحساب ← التحقق بخطوتين."]],
    card:    [["card-never", "لا تكتب بيانات بطاقتك في أي رابط وصلك برسالة."]],
    bank:    [["bank-nolink", "البنوك لا تطلب تحديث البيانات أو التفعيل عبر رابط في رسالة."],
              ["bank-call", "اتصل ببنكك على الرقم المكتوب خلف بطاقتك إن كنت قلقًا."]],
    parcel:  [["parcel-official", "تابع شحنتك من موقع شركة الشحن أو تطبيقها مباشرة، وليس من الرابط."]],
    prize:   [["prize-nofee", "لا توجد جائزة تطلب منك دفع رسوم أو بيانات بطاقة لاستلامها."]],
    gov:     [["gov-official", "ادفع المخالفات والرسوم الحكومية من التطبيقات والمواقع الرسمية فقط."]],
    job:     [["job-nopay", "الوظيفة الحقيقية لا تطلب منك دفع مال أو إيداع مبلغ لتبدأ."]],
    invest:  [["invest-none", "لا يوجد استثمار حقيقي بأرباح مضمونة. لا تحوّل أي مبلغ."]],
    family:  [["family-call", "اتصل بقريبك على رقمه القديم المعروف قبل أن تحوّل أي مبلغ."]],
    apk:     [["apk-store", "لا تثبّت أي تطبيق من رابط في رسالة. حمّل التطبيقات من المتجر الرسمي فقط."],
              ["apk-installed", "إن ثبّته بالفعل: افصل الإنترنت، واحذف التطبيق، واتصل ببنكك فورًا."]],
    remote:  [["remote-never", "لا تثبّت برامج التحكم عن بعد بطلب من أي شخص، ولا تشارك شاشتك أثناء مكالمة."]],
    wallet:  [["wallet-phrase", "لا تكتب عبارة الاسترداد ولا تربط محفظتك بأي موقع وصلك برابط."]],
    recovery:[["recovery-scam", "لا توجد جهة تسترجع الأموال المسروقة مقابل رسوم مقدمة. تواصل مع الشرطة وبنكك فقط."]],
    blackmail:[["blackmail-nopay", "لا تدفع ولا تتفاوض؛ الدفع عادةً يزيد الطلبات ولا يوقفها."],
               ["blackmail-report", "احتفظ بالرسائل كدليل، وأوقف التواصل، وأبلغ الشرطة. طلب المساعدة هو التصرف الصحيح."]],
    account: [["account-official", "افتح التطبيق نفسه للتحقق من أي تنبيه عن حسابك، ولا تسجّل الدخول من رابط في رسالة."]],
    tech:    [["tech-ignore", "أغلق الصفحة ولا تتصل بأي رقم يظهر فيها؛ الشرطة والشركات لا تحظر جهازك عبر صفحة إنترنت."]],
    fee:     [["fee-upfront", "أي جهة تطلب رسومًا مقدمة لتعطيك مالًا أو جائزة أو قرضًا أو وظيفة هي على الأغلب محتالة."]],
    loan:    [["loan-licensed", "تعامل مع البنوك وجهات التمويل المرخصة فقط، ولا تدفع أي رسوم مقدمة عبر تحويل أو رابط."]],
    charity: [["charity-licensed", "تبرّع عبر الجهات الخيرية المرخصة وقنواتها الرسمية فقط، وليس لحسابات شخصية."]],
    booking: [["booking-verify", "لا تدفع عربونًا قبل التأكد أن المعلن جهة مرخصة، وبعقد أو إيصال رسمي."]],
    greeting:[["greeting-link", "التهاني الحقيقية لا تحتاج رابطًا ولا كتابة اسمك. لا تفتح الرابط."]],
    wrong:   [["wrong-noreply", "لا ترد على رسائل \"الرقم الخطأ\" من الغرباء؛ الرد يؤكد أن رقمك فعّال. احظر الرقم."]],
    overpay: [["overpay-check", "تحقق من رصيدك في تطبيق البنك نفسه، ولا تُرجع أي مبلغ بناءً على رسالة أو صورة إيصال."]],
    chat:    [["chat-unknown", "لا تنتقل إلى واتساب أو تيليجرام مع جهة لا تعرفها؛ الجهات الحقيقية تتواصل عبر قنواتها الرسمية."]],
    callback:[["callback-official", "لا تتصل بالرقم الموجود في الرسالة. اتصل بالرقم المكتوب على بطاقتك أو في التطبيق الرسمي."]],
    qrpay:   [["qrpay-never-receive", "لا تمسح رمز دفع إلا لتدفع ثمن شيء اشتريته بنفسك. رمز QR لا يستقبل مالًا أبدًا، ومن يقول «امسح لتستلم» محتال."],
              ["qrpay-check-name", "قبل تأكيد الدفع، اقرأ اسم المستفيد والمبلغ في تطبيقك لا في الرسالة."]],
    device:  [["device-code", "لا تُدخل أي رمز ربط ولا تمسح رمز QR بطلب من رسالة. افحص الأجهزة المرتبطة في واتساب: الإعدادات ← الأجهزة المرتبطة."]],
    travel:  [["travel-official", "تابع إلغاء الرحلة أو الاسترداد من تطبيق شركة الطيران أو موقعها الرسمي فقط، ولا ترسل بيانات حجزك لحساب في الرسائل الخاصة."]],
    insurance:[["insurance-licensed", "اشترِ التأمين من الشركة مباشرة أو من وسيط مرخص، وتأكد من الوثيقة قبل أن تدفع."]],
    officialcall:[["officialcall-hangup", "الشرطة والجهات الرسمية لا تحقق معك عبر مكالمة فيديو ولا تطلب رمزًا أو بيانات بطاقة. أغلق المكالمة واتصل بالرقم الرسمي."]],
    tickets: [["tickets-official", "اشترِ التذاكر من المنصة الرسمية للحدث فقط؛ لا تدفع مقابل لقطة شاشة أو تذكرة معروضة في رسالة."]],
    cardpickup:[["cardpickup-never", "البنك لا يرسل أحدًا لاستلام بطاقتك ولا يطلب قصّها. اتصل بالرقم المكتوب خلف البطاقة."]],
    safeacct:[["safeacct-none", "لا يوجد «حساب آمن» تنقل إليه أموالك. البنك لا يطلب منك تحويل أموالك أبدًا؛ اتصل به على الرقم المكتوب خلف بطاقتك."]],
    mistaken:[["mistaken-bank", "إن وصلك مبلغ لا تعرفه فلا تحوّله لأي رقم أو حساب. اتصل ببنكك ليُرجعه بنفسه إلى المرسل، فإعادة تحويله قد تورطك في غسل أموال."]],
    embassy: [["embassy-hangup", "السفارات والشرطة لا تطلب تحويل مال «للتحقق» ولا تطلب أن تُخفي الأمر عن عائلتك. أغلق المكالمة واتصل بالجهة على رقمها الرسمي."]],
    mule:    [["mule-never", "لا تستقبل أموال غيرك في حسابك ولا تحوّلها مقابل عمولة، ولا تؤجّر حسابك لأحد. هذا غسل أموال ويُحاسب عليه صاحب الحساب."]],
    bec:     [["bec-call", "قبل أي تحويل إلى حساب بنكي جديد، اتصل بالمورد على رقم تعرفه من قبل، وليس الرقم الموجود في الرسالة."]],
    idapp:   [["idapp-own", "لا توافق على أي طلب في تطبيق الهوية لم تبدأه أنت بنفسك، حتى لو طلب منك شخص ذلك."]],
    qr:      [["qr-sticker", "تأكد أن رمز QR ليس ملصقًا فوق الرمز الأصلي، وأن الموقع يخص الجهة نفسها."],
              ["qr-nopay", "لا تدفع ولا تكتب بياناتك في موقع فتحته من رمز QR في مكان عام، إلا إذا تأكدت أنه موقع الجهة الرسمي."]]
  };

  var AFTER_CLICK = ["after-click", "إن ضغطت الرابط أو أدخلت بياناتك: كلّم بنكك فورًا لإيقاف البطاقة، وغيّر كلمات المرور."];

  // ------------------------------------------------------------------
  // Main check
  // ------------------------------------------------------------------
  // ---------- Phone numbers ----------
  // International calling codes → region (ISO 3166). Longest prefix wins.
  var CALLING = {
    "968": "OM", "971": "AE", "966": "SA", "965": "KW", "974": "QA", "973": "BH", "20": "EG", "962": "JO", "961": "LB", "963": "SY", "964": "IQ", "970": "PS", "967": "YE", "212": "MA",
    "213": "DZ", "216": "TN", "218": "LY", "249": "SD", "222": "MR", "252": "SO", "253": "DJ", "269": "KM", "211": "SS", "220": "GM", "221": "SN", "223": "ML", "224": "GN", "225": "CI",
    "226": "BF", "227": "NE", "228": "TG", "229": "BJ", "230": "MU", "231": "LR", "232": "SL", "233": "GH", "234": "NG", "235": "TD", "236": "CF", "237": "CM", "238": "CV", "239": "ST",
    "240": "GQ", "241": "GA", "242": "CG", "243": "CD", "244": "AO", "245": "GW", "246": "IO", "248": "SC", "250": "RW", "251": "ET", "254": "KE", "255": "TZ", "256": "UG", "257": "BI",
    "258": "MZ", "260": "ZM", "261": "MG", "262": "RE", "263": "ZW", "264": "NA", "265": "MW", "266": "LS", "267": "BW", "268": "SZ", "27": "ZA", "290": "SH", "291": "ER", "297": "AW",
    "298": "FO", "299": "GL", "30": "GR", "31": "NL", "32": "BE", "33": "FR", "34": "ES", "350": "GI", "351": "PT", "352": "LU", "353": "IE", "354": "IS", "355": "AL", "356": "MT",
    "357": "CY", "358": "FI", "359": "BG", "36": "HU", "370": "LT", "371": "LV", "372": "EE", "373": "MD", "374": "AM", "375": "BY", "376": "AD", "377": "MC", "378": "SM", "380": "UA",
    "381": "RS", "382": "ME", "383": "XK", "385": "HR", "386": "SI", "387": "BA", "389": "MK", "39": "IT", "40": "RO", "41": "CH", "420": "CZ", "421": "SK", "423": "LI", "43": "AT",
    "44": "GB", "45": "DK", "46": "SE", "47": "NO", "48": "PL", "49": "DE", "500": "FK", "501": "BZ", "502": "GT", "503": "SV", "504": "HN", "505": "NI", "506": "CR", "507": "PA",
    "508": "PM", "509": "HT", "51": "PE", "52": "MX", "53": "CU", "54": "AR", "55": "BR", "56": "CL", "57": "CO", "58": "VE", "590": "GP", "591": "BO", "592": "GY", "593": "EC",
    "594": "GF", "595": "PY", "596": "MQ", "597": "SR", "598": "UY", "599": "CW", "60": "MY", "61": "AU", "62": "ID", "63": "PH", "64": "NZ", "65": "SG", "66": "TH", "670": "TL",
    "673": "BN", "674": "NR", "675": "PG", "676": "TO", "677": "SB", "678": "VU", "679": "FJ", "680": "PW", "681": "WF", "682": "CK", "683": "NU", "685": "WS", "686": "KI", "687": "NC",
    "688": "TV", "689": "PF", "690": "TK", "691": "FM", "692": "MH", "7": "RU", "81": "JP", "82": "KR", "84": "VN", "850": "KP", "852": "HK", "853": "MO", "855": "KH", "856": "LA",
    "86": "CN", "880": "BD", "886": "TW", "90": "TR", "91": "IN", "92": "PK", "93": "AF", "94": "LK", "95": "MM", "960": "MV", "972": "IL", "975": "BT", "976": "MN", "977": "NP",
    "98": "IR", "992": "TJ", "993": "TM", "994": "AZ", "995": "GE", "996": "KG", "998": "UZ", "1": "US" };
  // +1 is shared: Canada and the Caribbean have their own area codes. +7 6/7… is Kazakhstan.
  var PLUS1 = { CA: "204 226 236 249 250 257 263 289 306 343 354 365 367 368 382 403 416 418 428 431 437 438 450 468 474 506 514 519 548 579 581 584 587 604 613 639 647 672 683 705 709 742 753 778 780 782 807 819 825 867 873 879 902 905 942", JM: "658 876", TT: "868", BS: "242", BB: "246", DO: "809 829 849", AI: "264", AG: "268", VG: "284", VI: "340", KY: "345", BM: "441", GD: "473", TC: "649", MS: "664", SX: "721", LC: "758", DM: "767", VC: "784", PR: "787 939", KN: "869", GU: "671", MP: "670", AS: "684" };
  function regionOf(cc, digits) {
    if (cc === "1") { var area = digits.slice(1, 4); for (var r in PLUS1) if ((" " + PLUS1[r] + " ").indexOf(" " + area + " ") >= 0) return r; }
    if (cc === "7" && /^7[67]/.test(digits)) return "KZ";
    return CALLING[cc];
  }
  // Arab countries: numbers a bank or government body in the region would plausibly use
  var ARAB_CODES = ["968", "971", "966", "965", "974", "973", "20", "962", "961", "963", "964", "970", "967", "212",
    "213", "216", "218", "249", "222", "252", "253", "269"];
  // A country's name in the reader's language (Intl), or its code where the platform has no names
  function regionName(lang, region) {
    try { if (typeof Intl !== "undefined" && Intl.DisplayNames) return new Intl.DisplayNames([lang === "tl" ? "fil" : lang], { type: "region" }).of(region); }
    catch (e) {}
    return region;
  }
  function callingCode(digits) {
    for (var n = 3; n >= 1; n--) if (CALLING[digits.slice(0, n)]) return digits.slice(0, n);
    return null;
  }
  // International numbers (+… or 00…) and WhatsApp links (wa.me/…), with their region
  function findPhones(text) {
    var view = linkView(String(text || "")), src = view.text, out = [], m;
    // "00" counts only at the start of a number, so "45.00 2026-12-20" (an amount and a date) is not a phone number
    var re = /(?:\+\s?|(?:^|[^\d.,:/+\-])00)(\d[\d \-().]{6,18}\d)|(?:wa\.me\/|whatsapp\.com\/send\/?\?phone=)(\d{8,15})/gi;
    while ((m = re.exec(src))) {
      var digits = (m[1] || m[2]).replace(/\D/g, "");
      if (digits.length < 8 || digits.length > 15) continue;
      var cc = callingCode(digits);
      if (!cc) continue;
      var raw = m[0].replace(/^[^+\dw]+/i, "");
      var at = m.index + m[0].indexOf(raw.charAt(0));
      out.push({ raw: raw, digits: digits, cc: cc, region: regionOf(cc, digits), arab: ARAB_CODES.indexOf(cc) >= 0,
                 start: view.map[at], end: view.map[Math.min(at + raw.length, view.map.length - 1) - 1] + 1 });
    }
    return out;
  }

  // ---------- QR code contents ----------
  // What a scanned code really does, when it is not a web link
  function params(q) {
    var o = {};
    (q || "").split("&").forEach(function (kv) {
      var i = kv.indexOf("="); if (i < 0) return;
      try { o[kv.slice(0, i).toLowerCase()] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, " ")); }
      catch (e) { o[kv.slice(0, i).toLowerCase()] = kv.slice(i + 1); }
    });
    return o;
  }
  function qrInfo(data) {
    var s = String(data || "").trim(), m;
    // Codes that link a new device to your account: whoever shows you the code gets the account
    if (/^(https?:\/\/wa\.me\/settings\/linked_devices\S*|[12]@[A-Za-z0-9+\/=,_\-]{40,})$/i.test(s)) return { type: "device", app: "WhatsApp" };
    if (/^(tg:\/\/login\?|https?:\/\/t\.me\/login\/)/i.test(s)) return { type: "device", app: "Telegram" };
    if (/^(sgnl:\/\/linkdevice|tsdevice:)/i.test(s)) return { type: "device", app: "Signal" };
    if (/^https:\/\/(www\.)?discord(app)?\.com\/ra\//i.test(s)) return { type: "device", app: "Discord" };
    if ((m = /^(?:upi:\/\/(?:pay|mandate|collect)|(?:phonepe|paytmmp|paytm|gpay|tez|bhim|credpay):\/\/(?:upi\/)?(?:pay|mandate|collect))\/?\?(.*)$/i.exec(s))) {
      var p = params(m[1]);
      return { type: "upi", payee: p.pn || "", address: p.pa || "", amount: p.am || "", currency: p.cu || (p.am ? "INR" : ""), note: p.tn || "" };
    }
    if (/^000201/.test(s) && /6304[0-9A-F]{4}$/i.test(s)) return { type: "merchant" };        // EMV payment code
    if (/^WIFI:/i.test(s)) {
      var f = function (k) { var r = new RegExp("[:;]" + k + ":((?:\\\\.|[^;])*)", "i").exec(s); return r ? r[1].replace(/\\(.)/g, "$1") : ""; };
      return { type: "wifi", network: f("S"), security: f("T") || "nopass", password: !!f("P") };
    }
    if ((m = /^tel:(.+)$/i.exec(s))) return { type: "tel", number: m[1].trim() };
    if ((m = /^(?:sms|smsto|mms|mmsto):([^?:]*)[?:]?(?:body=)?(.*)$/i.exec(s)))
      return { type: "sms", number: m[1].trim(), body: (function () { try { return decodeURIComponent(m[2]); } catch (e) { return m[2]; } })() };
    if ((m = /^mailto:([^?]*)/i.exec(s)) || (m = /^MATMSG:TO:([^;]*)/i.exec(s))) return { type: "mail", to: m[1] };
    if ((m = /^(bitcoin|ethereum|litecoin|tron|usdt|bitcoincash|dogecoin|monero|ripple|solana|bnb|binancecoin):([^?]+)\??(.*)$/i.exec(s)))
      return { type: "crypto", coin: m[1].toLowerCase(), address: m[2], amount: params(m[3]).amount || params(m[3]).value || "" };
    if (/^(bc1[a-z0-9]{20,60}|[13][a-km-zA-HJ-NP-Z1-9]{25,34}|0x[a-fA-F0-9]{40}|T[1-9A-HJ-NP-Za-km-z]{33})$/.test(s))
      return { type: "crypto", coin: "", address: s, amount: "" };
    if (/^geo:/i.test(s)) return { type: "geo" };
    if (/^BEGIN:VCARD/i.test(s)) { var fn = /\nFN[^:]*:(.*)/i.exec(s); return { type: "contact", name: fn ? fn[1].trim() : "" }; }
    if ((m = /^MECARD:(?:.*;)?N:([^;]*)/i.exec(s))) return { type: "contact", name: m[1] };
    if (/^(https?:\/\/|www\.)/i.test(s)) return { type: "url" };
    return { type: "text" };
  }

  var MAX_INPUT = 5000;   // a long message is checked in parts of 5000 characters
  var MAX_TAIL = 2000;    // the first part is read together with the last 2000 characters
  var MAX_TOTAL = 60000;  // beyond this only the beginning and the end are checked, and the page says so
  var OVERLAP = 600;      // parts overlap, so a scam on the edge between two parts is seen whole

  // Checks a message. A long one is checked part by part, and the most suspicious part gives the result,
  // so a scam cannot hide in the middle of a long text.
  // ---------- A whole conversation ----------
  // A chat copied or exported from WhatsApp: "[20/12/2026, 10:15:32] Name: text", "20/12/2026, 10:15 - Name: text",
  // "[10:15 PM, 12/20/2026] Name: text", also with Arabic-Indic digits and direction marks. Returns its messages
  // (sender and text) when there are 3 or more, else null.
  var CHAT_LINE = /^\[?(?:\d{1,4} ?[\/.\-] ?\d{1,2} ?[\/.\-] ?\d{1,4}[,،]? +\d{1,2}:\d{2}(?::\d{2})?(?: ?[AaPpصم]\.?[Mm]?\.?)?|\d{1,2}:\d{2}(?::\d{2})?(?: ?[AaPpصم]\.?[Mm]?\.?)?[,،] *\d{1,4} ?[\/.\-] ?\d{1,2} ?[\/.\-] ?\d{1,4}) *\]? *(?:- *)?([^:\n]{1,40}?): ?/;
  var CHAT_NOTE = /^[\s\u200e\u200f]*(?:<?(?:image|video|audio|sticker|GIF|document|Media|contact card) omitted>?|This message was deleted\.?|You deleted this message\.?|Missed (?:voice|video) call|تم حذف هذه الرسالة\.?|لقد حذفت هذه الرسالة\.?)[\s\u200e\u200f]*$/i;
  function parseChat(text) {
    var src = String(text || "");
    // Same length as the original: direction marks become spaces, Arabic-Indic digits become 0-9
    // (and the narrow or no-break space iPhones put before AM/PM, and a Windows line ending's \r)
    var flat = src.replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\u00a0\u202f\r]/g, " ").replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
                  .replace(/[\u06f0-\u06f9]/g, function (d) { return String(d.charCodeAt(0) - 0x06f0); });
    var msgs = [], pos = 0;
    flat.split("\n").forEach(function (line) {
      var m = CHAT_LINE.exec(line.replace(/^\s+/, ""));
      if (m) msgs.push({ who: m[1].trim(), start: pos + line.indexOf(m[0].trim().charAt(0)) + m[0].trim().length, text: "" });
      if (msgs.length) {
        var last = msgs[msgs.length - 1];
        var body = m ? line.replace(/^\s+/, "").slice(m[0].length) : line;
        last.text += (last.text ? "\n" : "") + src.substr(pos + (line.length - body.length), body.length).replace(/\r$/, "");
      }
      pos += line.length + 1;
    });
    // Empty lines and WhatsApp's own notes ("image omitted", "This message was deleted") are not messages
    msgs = msgs.filter(function (x) { return x.text.trim() && !CHAT_NOTE.test(x.text); });
    if (msgs.length < 3) return null;
    var who = {}; msgs.forEach(function (x) { who[x.who] = 1; });
    return { messages: msgs.map(function (x) { return { who: x.who, text: x.text }; }), senders: Object.keys(who).length };
  }
  // How a long scam starts (a wrong number or a friendly hello from a stranger) and where it goes (money)
  var CHAT_OPENER = /^\W*(hi|hello|hey|good (morning|evening|afternoon)|how are you( doing)?|nice to meet you|مرحبا|السلام عليكم|هلا|اهلا|كيف حالك|صباح الخير|مساء الخير|تشرفنا)\W*$/i;
  var CHAT_MONEY = ["invest", "crypto", "invest-group", "shares", "like-earn", "job", "money", "deposit-first", "gift-card",
                    "recruitment-fee", "upfront-fee", "loan", "money-mule", "safe-account", "fund-recovery"];
  function chatEscalation(chat) {
    var opener = -1, money = -1, who = null;
    chat.messages.slice(0, 80).forEach(function (m, i) {
      var r = checkPart(m.text);
      var ids = r.reasons.map(function (x) { return x.id; });
      if (opener < 0 && (ids.indexOf("wrong-number") >= 0 || CHAT_OPENER.test(normalize(m.text).trim()))) { opener = i; who = m.who; }
      else if (opener >= 0 && money < 0 && m.who === who && ids.some(function (id) { return CHAT_MONEY.indexOf(id) >= 0; })) money = i;
    });
    return opener >= 0 && money > opener ? { opener: opener + 1, money: money + 1 } : null;
  }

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
    var norm = folded.text;
    var joined = joinSpacedLetters(folded);   // "ر م ز" → "رمز"
    var hits = [], spans = [];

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
    var linkSigns = [];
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
      "prize", "callback", "refund", "id-app-approve", "id-app-login", "flight-refund", "insurance"];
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
                      "safe-account", "mistaken-forward", "national-day"];
    var softAsks = ["parcel", "refund", "login-alert", "greeting-link", "inheritance", "loan",
                    "flight-refund", "insurance", "customs-hold", "event-tickets",
                    "order-link", "id-app-login", "deposit-first"];
    var hasDangerousAsk = hits.some(function (h) { return strongAsks.indexOf(h.id) >= 0; }) ||
      (riskySigns.length > 0 && hits.some(function (h) { return softAsks.indexOf(h.id) >= 0; }));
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
    var REQUEST_VERB = { test: function () { return REQUEST_EN.test(normReq) || REQUEST_AR.test(normReq); } };
    var CALL_NUMBER = /(اتصل|اتصلي|اتصلوا|كلمنا|كلمني|تواصل|راسلنا|واتساب|call|dial|ring|contact|whatsapp|text)[^\d\n]{0,25}(\+|00)?\d[\d \-]{6,}/;
    var MONEY_IDS = ["money", "gift-card", "small-fee", "upfront-fee", "deposit-first", "safe-account", "money-mule"];
    // A warning can name a scam ("discounts on fines are fake"); what it never does is ask you to act.
    function asksForSomething() {
      return REQUEST_VERB.test(norm) || CALL_NUMBER.test(norm) || links.length > 0 ||
        hits.some(function (h) { return MONEY_IDS.indexOf(h.id) >= 0; });
    }
    function discount(points) { score = Math.max(0, score - points); }

    // A normal one-time-code message: gives a code, tells you not to share it, no link
    var looksLikeRealCode = /\b(\d{4,8}|\d{3}[- ]\d{3})\b/.test(norm) &&
      /(لا تشارك|لا تعطي|لا تعط|لا تفصح|do not_share|don'?t_share|never_share|do not share|don'?t share|never share)/.test(norm) &&
      !hits.some(function (h) { return h.id === "code-by-mistake"; }) && !asksForSomething();
    if (looksLikeRealCode) {
      discount(4);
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

    // Moving the talk to WhatsApp or Telegram around a prize, job, investment or loan
    var offers = ["prize", "job", "like-earn", "invest", "crypto", "invest-group", "shares", "loan", "upfront-fee", "recruitment-fee", "inheritance", "gold",
                  "event-tickets", "money-mule", "deposit-first"];
    if ((ids.indexOf("chat-redirect") >= 0 || links.some(function (l) { return l.chat; })) &&
        hits.some(function (h) { return offers.indexOf(h.id) >= 0; })) {
      score += 3;
      hits.push({ id: "chat-with-offer", weight: 3, advice: "chat",
        reason: "عرض مال أو جائزة أو وظيفة مع طلب التواصل عبر واتساب أو تيليجرام — أسلوب معروف للاحتيال" });
    }

    // Awareness messages from banks ("staff will never ask for your PIN") are warnings too,
    // but only when nothing in the message asks you to send, enter or transfer anything
    var awareness = /(will never|would never|never ask|لن (يطلب|يطلبوا|نطلب|تطلب|يتصل|نتصل|يستلم|يستلموا)|لا نطلب|لا يطلب|لا تطلب)/.test(norm) ||
      // An official body that warns people not to do something ("the central bank warns: don't transfer…")
      /(يحذر|تحذر|يهيب|تهيب)(?![ء-ي]).{0,80}(لا ت|من )|\bwarns?\b.{0,60}(never|don'?t|do not)/.test(norm);
    var imperativeAsk = /(^|[^a-z])(send|give|enter|type|transfer|reply with|forward)( (me|us))? (the |your |this )?(code|otp|pin|password|card|money|amount)/.test(norm.replace(/(never|don'?t|do not|not) (send|give|enter|share|type|transfer|forward)/g, "")) ||
      /(^|\s)(ارسل|ارسلي|اعطني|عطني|ادخل|اكتب|حول|ابعث|زودنا)(\s|$)/.test(norm);
    // A bank's warning is about codes, cards and accounts; any other sign means it is not just a warning
    var AWARE_TOPICS = ["otp", "card", "suspended", "update-data", "gov-asks-code", "login-alert", "generic-greeting", "urgency", "safe-account", "id-app-login", "id-app-approve"];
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

    var level = score >= 6 ? "danger" : score >= 3 ? "suspicious" : "unclear";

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

  var api = { check: check, normalize: normalize, extractLinks: extractLinks,
              analyseLink: analyseLink, realDomain: realDomain, lookalikeOf: lookalikeOf, MAX_INPUT: MAX_INPUT, MAX_TAIL: MAX_TAIL, MAX_TOTAL: MAX_TOTAL, warningText: warningText, maskPersonal: maskPersonal, parseChat: parseChat, RULES: RULES, findPhones: findPhones, qrInfo: qrInfo, regionName: regionName, version: "0.14.1" };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Kashif = api;
})(typeof self !== "undefined" ? self : this);
