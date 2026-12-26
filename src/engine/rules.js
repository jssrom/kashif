/*
 * Kashif engine, part 2 of 8: The scam patterns (RULES). To add a pattern, see CONTRIBUTING.md.
 * Loaded before src/engine.js in the page (index.html) and the offline cache (sw.js);
 * in Node, src/engine.js requires it. Each part adds what it defines to K, the engine's shared parts.
 */
// @ts-check
(function (/** @type {any} */ root, /** @type {(K: any) => void} */ part) {
  if (typeof module !== "undefined" && module.exports) module.exports = part;
  else (root.KashifParts = root.KashifParts || {})["rules"] = part;
})(typeof self !== "undefined" ? self : this, function (K) {
  "use strict";
  var foldWithMap = K.foldWithMap;

  var RULES = [
    { id: "code-by-mistake", weight: 6, advice: "otp",
      reason: "يدّعي أنه أرسل لك رمزًا بالخطأ ويطلب إعادته — حيلة معروفة لسرقة حساب واتساب",
      re: [/(^[وف]?|[^ء-ي][وف]?)(ارسلت|ارسل|وصلك|وصلتك|جاك|جاتك|اجاك|صيفطت|بعتت|بعثت|بعت|دزيت|طرشت).{0,25}(رمز|كود|كود التحقق).{0,25}(بالخطا|غلط|بالغلط|بالغالط|بالغلاط)/,
           /(رمز|كود).{0,15}(وصلك|وصلتك|جاك|جاتك|اجاك).{0,25}(بالخطا|غلط|بالغلط|بالغالط|بالغلاط)/,
           /sent (you )?.{0,20}(code|otp).{0,25}(by mistake|accidentally|mistakenly|wrong number|to the wrong)/] },

    { id: "otp", weight: 4, advice: "otp",
      reason: "يطلب رمز التحقق أو كلمة المرور — لا توجد جهة موثوقة تطلبهما في رسالة",
      re: [/(رمز|كود) (ال)?(تحقق|تفعيل|تاكيد|مرور|سري)/, /(الرقم السري|الرمز السري)(?! ?(حق |مال |بتاع |تبع |ديال |ل)(ال)?(باب|بوابه|عماره|واي ?فاي|wifi|شقه|مبني|خزانه))|\botp\b|\bpin\b(?! (for|to|of) (the |our |your )?(garage|door|gate|building|wifi|locker|tv|tablet))|\bcvv\b/,
           /(^|[\s،,.!؟:"«(])(ارسل|ارسلي|ارسله|عطني|اعطني|ادخل|اكتب|شارك|زودنا|تزويدنا|ابعث|ابعثه|حول|ابعت|ابعتلي|ابعتهولي|بعتلي|ابعتيلي|صيفط|صيفطي|صيفطو|سيفط|دز|دزلي|دزيلي|عطيني|عطيهولي|قولهولي|قوليلي).{0,25}(الرمز|الكود|رمز|كود|كلمه المرور|كلمه السر)(?! ?(بتاع |ديال |تبع |مال |حق )?(ال)?(واي ?فاي|ويفي|wifi|wi-fi|راوتر|باب|بوابه|عماره|خصم|ببجي|لعبه|دعوه|برومو|كوبون|الخصم))/,
           /(الكود|الرمز|كود|رمز) (اللي|الي|يلي|لي) (جالك|جاك|اجاك|وصلك|وصلتك|جاتك|هيوصلك|حيوصلك|بيوصلك|رح يوصلك|راح يوصلك|يوصلك|طلعلك|هيجيلك|رح يجيك|راح يجيك|يجيك|غادي يوصلك|غادي يجيك|غيوصلك)/,
           /(وصلك|جالك|جاك|اجاك|هيوصلك|رح يوصلك|راح يوصلك|يوصلك|يجيك|رح يجيك|راح يجيك|غادي يجيك|غادي يوصلك|هيجيلك).{0,25}(كود|رمز).{0,40}(قلي|قولهولي|كلي|بعتلي|تبعتلي|تبعتهولي|تدزه|تدزلي|عطيهولي|عطيه لي|صيفطيه|صيفط|قولي|قوليلي|قللي|خبرني|ابعتلي|ابعتهولي|دزلي|دزه|عطيني|اعطيني|اكتبلي|صيفطو|صيفطه)/,
           /verification code|one[- ]time (password|code)/,
           /\b(send|share|give|tell|forward|provide|enter|confirm) (me |us )?(the |your |this |that )?(otp|code|pin|password|passcode|verification code)/] },

    { id: "card", weight: 4, advice: "card",
      reason: "يطلب بيانات بطاقتك البنكية",
      re: [/(رقم|بيانات|معلومات) (البطاقه|بطاقتك|الكرت|الكارت|كارتك|كرتك)(?!:? ?[*x]?\*)/, /تاريخ انتهاء البطاقه|(بطاق|كارت|كرت|cvv|رمز الامان|رقم سري|الرقم السري).{0,60}تاريخ الانتهاء|تاريخ الانتهاء.{0,40}(بطاق|كارت|كرت|cvv|رمز الامان|الثلاث|ورا)/,
           /(الارقام|الرقم|الاربع ارقام|التلات ارقام|الثلاث ارقام) (اللي|الي|يلي) (على|ورا|وراء|خلف|ع) (البطاقه|الكارت|الكرت|بطاقتك|كارتك)/,
           /card (number(?! for the (library|gym|club|school))|details)|expiry date|billing (info|details)/] },

    { id: "suspended", weight: 3, advice: "bank",
      reason: "يخوّفك بإيقاف حسابك أو بطاقتك لتتصرف بسرعة",
      re: [/(تم|سيتم|سوف يتم|راح يتم) (ايقاف|تعليق|تجميد|حظر|اغلاق|تقييد|الغاء) (حسابك|بطاقتك|خطك|اشتراكك|الحساب|البطاقه|خدماتك|الخدمات|رقمك|محفظتك|حسابكم)/,
           /(حسابك|بطاقتك|خطك|اشتراكك) (موقوف|معلق|مجمد|محظور|مقيد)/,
           /(بطاقتك|حسابك|كارتك|كرتك|الكارت بتاعك|الحساب بتاعك) (رح |راح |ح )?(تتوقف|توقف|تنوقف|يتوقف|هيتوقف|هتتوقف|حتتوقف|يتقفل|تتقفل|تنقفل|هيتقفل|تتسكر|تنسكر)/,
           /(حسابك|بطاقتك|حسابكم) (محدود|مقيد|تم تقييده)/, /تم تقييد (حسابك|بطاقتك)/,
           /(حسابك|بطاقتك|كارتك|الكونط ديالك|الكونت ديالك|الحساب ديالك|الكارط ديالك).{0,20}(اتقفل|انقفل|اتوقف|اتجمد|تبلوكا|تبلوكى|مبلوكي|انلغى|انسكر|تسكر)/,
           /(account|card) (has been |will be |is )?(temporarily )?(suspended|locked|blocked|frozen|deactivated|restricted|limited)/] },

    { id: "update-data", weight: 3, advice: "bank",
      reason: "يطلب تحديث بياناتك أو تأكيد هويتك عبر رابط",
      re: [/(حدث|تحديث|حدّث|اكمل|استكمال|تاكيد) (بياناتك|البيانات|معلوماتك|هويتك|حسابك)/,
           /(update|verify|confirm|validate) (your )?(details|information|info|account|identity)(?! (in|on|through|via) (the |our |your )?(hr|intranet|portal|school|office|employee))/] },

    { id: "urgency", weight: 2, advice: "general",
      reason: "يستعجلك بمهلة قصيرة حتى لا تفكر",
      re: [/خلال (\d+ ?(ساعه|ساعات|دقيقه|دقايق|دقائق)|[1-7] ?(يوم|ايام))(?! عمل)/, /(خلال|في غضون) (ساعتين|يومين|دقيقتين|نص ساعه|نصف ساعه)/, /(العرض|الخصم|التخفيض) ينتهي خلال/, /(فورا|حالا|عاجل|اخر فرصه|اخر تنبيه|قبل فوات الاوان|في اقرب وقت|اليوم فقط|الكميه محدوده|لفتره محدوده)/,
           /within \d+ ?(hours?|minutes?|days?)|urgent|immediately|final (notice|warning|reminder)|last chance|act now|today only|limited (time|offer|stock)|offer ends (in|today|tonight)/] },

    { id: "parcel", weight: 2, advice: "parcel",
      reason: "يتحدث عن شحنة أو طرد معلّق — من أكثر رسائل الاحتيال انتشارًا",
      re: [/(شحنتك|طردك|الشحنه|الطرد|طلبيتك|شحنه|الكولي ديالك|كولي ديالك)/, /(رسوم|رسم) (جمركيه|الجمارك|التوصيل|الشحن|التخزين|اعاده التوصيل)/,
           /عنوان(ك)? (غير مكتمل|غير صحيح|ناقص|غير واضح)/, /(تعذر|لم نتمكن من|فشل) (توصيل|تسليم|التوصيل|التسليم)/,
           /(اعاده|اعد) (جدوله|ارسال) (التوصيل|الشحنه|الطرد)/, /(محجوز|محجوزه|موقوف|موقوفه|معلق|معلقه) (في|لدى) (الجمارك|المستودع|مكتب البريد)/,
           /(الجمارك|جمركي|تخليص جمركي|الديوانه|الكمرك|بالكمرك)/,
           /parcel|\b(your|the|a) package (is|was|has|could|will|cannot|can't|on hold|delivery)|package (delivery|held|on hold|could not)|shipment|delivery (fee|attempt|failed|was unsuccessful)|customs (fee|duty|hold|clearance)|redeliver|held at (customs|the warehouse)|could not be delivered|reschedule (your )?delivery/] },

    { id: "prize", weight: 3, advice: "prize",
      reason: "يبشّرك بجائزة أو ربح لم تشارك فيه",
      re: [/(مبروك|مبارك).{0,30}(فزت|ربحت|ربحتي|كسبت|جائزه|هديه)/, /(فزت|ربحت|ربحتي|كسبت) (ب|في)? ?(جائزه|سحب|مبلغ|سياره|ايفون|هديه)/,
           /(تم اختيارك|تم اختيار رقمك|رقمك (فاز|ربح|من الفائزين))/, /(الفائز|الفائزين|فائز) (في|ب) (السحب|المسابقه|الجائزه)/,
           /(سحب|مسابقه) (شهري|اسبوعي|العملاء|كبرى) .{0,30}(فزت|ربحت|اسمك|رقمك)/, /(مبروك|مبارك).{0,20}(للاستلام|لاستلام|لاستلامها|للحصول عليها)/, /congratulations.{0,40}(won|winner|selected|prize)|you('ve| have) won|claim your (prize|reward|gift)|lucky winner|you('ve| have) been (chosen|selected) (as|to win|for)/, /(ايفون|سياره|جوال|ايباد|بلايستيشن|ساعه) (مجانا|مجاني|مجانيه|هديه) (ل|لكل|لاول)/] },

    { id: "fine", weight: 2, advice: "gov",
      reason: "يتحدث عن مخالفة أو غرامة أو قضية ويطلب الدفع عبر رابط",
      re: [/(مخالفه|مخالفات|غرامه|غرامات|قضيه|المحكمه|الادعاء العام|امر قبض|بلاغ ضدك|مطلوب للتحقيق|تعميم باسمك|مخالفه وقوف|المواقف)/,
           /traffic (fine|violation|ticket)|unpaid (fine|ticket)|parking (fine|violation)|court|arrest warrant|legal action|summons/] },

    { id: "small-fee", weight: 2, advice: "parcel",
      reason: "يطلب مبلغًا صغيرًا جدًا — الهدف الحقيقي أخذ بيانات بطاقتك",
      re: [/(مبلغ|رسوم|رسم) (رمزي|بسيط|زهيد)/, /(ادفع|سدد|دفع) (.{0,9}[^\d.,])?0[.,]\d+/,
           /(small|nominal) fee|pay (only )?(\$|omr|aed|sar)? ?0[.,]\d+/] },

    { id: "refund", weight: 2, advice: "bank",
      reason: "يعدك باسترداد مبلغ أو تعويض",
      re: [/(استرداد|استرجاع|مبلغ مسترد|تعويض|كاش باك)/, /(تستحق|يحق لك) (استرداد|مبلغ|تعويض)/,
           /refund|cashback|reimburse|compensation|entitled to (a )?(refund|payment|compensation)/] },

    { id: "job", weight: 2, advice: "job",
      reason: "عرض عمل سهل بدخل يومي مرتفع — شائع في الاحتيال",
      re: [/(عمل|وظيفه|شغل|اشتغل|خدمه) (من المنزل|من البيت|من الدار|اونلاين|جزئي)/, /(دخل|ربح|راتب|ارباح) (يومي|يوميا)/,
           /work from home|part[- ]?time job|daily (income|salary|pay)|earn \$?\d+ (per|a) day/] },

    { id: "like-earn", weight: 3, advice: "job",
      reason: "يعدك بالمال مقابل لايكات أو متابعات أو مهام بسيطة — احتيال المهام المعروف",
      re: [/(لايك|لايكات|متابعه|مشاهده|تقييم) .{0,20}(واربح|وتربح|واكسب|مقابل)/,
           /(تربح|تكسب|اكسب|واكسب|اربح|وتربح) .{0,40}(لايك|لايكات|جيم|جيمات|متابعات) (على|ع|عل) (الفيديوهات|فيديوهات|المنشورات|منشورات|البوستات)/, /like and earn|simple tasks?|task (job|commission)|rat(e|ing) (hotels|products|apps|movies|restaurants)/, /تقييم (الفنادق|المنتجات|التطبيقات|المطاعم|الافلام)/] },

    { id: "invest", weight: 4, advice: "invest",
      reason: "يعد بأرباح مضمونة أو استثمار سريع",
      re: [/(ارباح|عائد|ربح|مكسب|مكسبك|ربحك) (مضمون|مضمونه|ثابت|يومي)/, /(ضاعف|مضاعفه) (اموالك|فلوسك|مبلغك|راس مالك)/,
           /guaranteed (profit|return)|double your (money|investment)|no risk|risk[- ]free (investment|profit)/,
           /\d+ ?% (daily|per day|a day|every day|weekly|per week|monthly)|\b(trading|ai) bot\b/, /\d+ ?(%|٪) (يوميا|اسبوعيا|شهريا|يومي|في الاسبوع|بالاسبوع|كل اسبوع|كل جمعه|فالسيمانه|في الشهر|بالشهر|كل شهر|فالشهر)|بدون مخاطره|بلا مخاطره|عائد ثابت/] },

    { id: "crypto", weight: 2, advice: "invest",
      reason: "يدعوك للاستثمار في العملات الرقمية أو التداول",
      re: [/(بيتكوين|عملات رقميه|عمله رقميه|العملات الرقميه|بالعملات الرقميه|فالعملات الرقميه|كريبتو|الكريبتو|فالكريبتو|بالكريبتو|تداول|فوركس)/, /crypto|bitcoin|forex|trading signals/] },

    { id: "new-number", weight: 3, advice: "family",
      reason: "شخص يدّعي أنه قريبك برقم جديد — تأكد بالاتصال على رقمه القديم",
      re: [/(هذا|هذي|هاذا|هذاك|ده|دا|دي|هاد|هادا|هادي|هيدا|هيدي) (رقمي|نمرتي) (الجديد|الجديده|المؤقت|الثاني)/, /(رقمي|نمرتي) (المؤقت|الجديد|الجديده)/, /(غيرت|بدلت) رقمي/, /(احفظ|احفظي|احفظو) رقمي/,
           /(جوالي|تلفوني|تليفوني|هاتفي|موبايلي|التليفون ديالي|التلفون ديالي) (ضاع|خرب|انسرق|اتسرق|طاح|وقع|تكسر|انكسر|اتكسر|تهرس|مقفل)/, /my (phone|mobile) (broke|is broken|was stolen|got stolen|is lost|fell)/,
           /(it'?s|this is) (my )?new number|changed my number|save my new number/] },

    { id: "money", weight: 2, advice: "family",
      reason: "يطلب تحويل مال بسرعة",
      re: [/(حول|حولي|حولو|ارسل|ارسلي) (لي|لى)? ?(مبلغ|فلوس|بيزات|ريال|درهم)/,
           /(تحولين|تحولي|تحولون|تحول|تحوله|تحولها|تحولوا|ترسلين|ترسلي|ترسل) (لي |لى )?(\d+ )?(مبلغ|فلوس|بيزات|ريال|درهم|دينار)/,
           /(احتاج|محتاج|محتاجه|ابي|ابغى|ابغي|بدي|عايز|عايزه|عاوز|خاصني) \d+ (ريال|درهم|دينار|جنيه|ليره|دولار|الف|ألف|ر ?ع)/, /(سلفني|سلفيني|تسلفني|تسلفيني|ابي فلوس|احتاج فلوس|محتاج فلوس|محتاجه فلوس|بدي مصاري|محتاج مصاري|عايز فلوس|عايزه فلوس|حوليهم|حوليلي|صيفطيهم|صيفطيهوم|دزيها|دزيهم)/,
           /(send|transfer|lend) (me )?(some )?(money|cash|\$?\d+)|need (some )?money|i'?m in (big )?trouble|wire (me|the)/] },

    { id: "gift-card", weight: 3, advice: "family",
      reason: "يطلب بطاقات شحن أو بطاقات هدايا — لا تُسترجع بعد إرسالها",
      re: [/(بطاقه|بطاقات|كرت|كروت) (شحن|هدايا|جوجل بلاي|ايتونز|ستيم|ابل)/,
           /gift ?cards?|itunes card|google play card|steam card/] },

    { id: "secrecy", weight: 2, advice: "general",
      reason: "يطلب منك السرية وعدم إخبار أحد",
      re: [/(لا تخبر|لا تخبرين|لا تخبري|لا تقول|لا تقولين|لا تقولي|لا تقل|لا تعلم|لا تعلمين|لا تبلغ|لا تبلغين|لا تقولون|ما تخبر|ما تخبري|ما تقولي|ما تقوليها|ما تقولها|متقوليش|متقولش|ماتقوليش|لا تكولين|لا تكول|ما تكولين|ما تكول) (ل)?(احد|اي احد|حد|حدا|ابوي|ابوك|اخوي|اخواني|بابا)/,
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
      re: [/(صورك|صوره لك|فيديو لك|مقطع لك|مقاطعك|فيديوهاتك|محادثاتك|تسجيلك|تسجيل لك).{0,50}(سانشر|ساشر|بنشر|راح انشر|سوف انشر|سارسل|بارسل|راح ارسل|لاهلك|لعائلتك|لاصدقائك|لمعارفك|فضيحه)/,
           /(ادفع|حول|ارسل) .{0,30}(والا|او) (سانشر|سارسل|افضحك|بنشر|ستنتشر|سيتم نشر|بتنتشر)/, /(ستنتشر|سيتم نشر|سننشر|بنشر) (صورك|فيديوهاتك|مقاطعك|صورتك|محادثاتك)/,
           /(i|we) (have|recorded|got|saved) (all )?(your )?((private|intimate|personal|naked|nude|secret) )?(videos?|photos|pictures|recordings?|chats|images).{0,80}(send|share|post|leak|publish|expose)/, /pay .{0,30}or (i|we) (will|'ll) (send|share|post|leak|publish)/,
           /pay .{0,30}(and )?(i|we) ?('ll| will) delete (everything|it all|them|the (video|videos|photos|pictures))/, /(your )?(video|videos|photos|pictures|images) (will go|goes|will be sent|will be shared|will be posted) to (all )?(your )?(contacts|family|friends|followers)/,
           /(عندي|معي|لدي|لدينا|عندنا) .{0,12}(تسجيل|تسجيلات|مقاطع|مقطع|صور|فيديو).{0,50}(تدفع|دفعت|ادفع|تحول|حولت|حول).{0,40}(انشر|بنشر|ننشر|ارسل|برسل|نرسل|لكل)/,
           /\b(hacked|recorded|accessed|infected)\b.{0,20}\byour?\b.{0,100}\b(send|pay|transfer)\b.{0,25}(\d|btc|usdt|bitcoin)/,
           /\b(recordings?|videos?|photos?|pictures) of you\b.{0,60}\b(pay|send)\b|\bi have your\b.{0,25}\b(recordings?|videos?|photos|pictures|camera)\b.{0,60}\b(pay|send)\b/] },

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
      re: [/(نقاط|نقاطك|رصيد نقاط).{0,30}(ستنتهي|تنتهي|على وشك الانتهاء|تنتهي صلاحيتها|ستحذف|منتهيه)(?!.{0,40}(بالفرع|في الفرع|بفروعنا))/, /(?:^|[^ء-ي])(?!(تسوق|تسوقي) )(استبدل|استبدال|استرد|اصرف) (نقاطك|النقاط)(?! بقيمه)/,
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
      re: [/(فاتوره|فواتير|فاتورتك) (الكهرباء|الماء|المياه|الكهربا).{0,40}((?:^|[^ء-ي])(?:ال|ل|ب|سي|ست|لل)?قطع|فصل|متاخره|غير مدفوعه|مستحقه)/, /(سيتم|راح يتم) (قطع|فصل) (الكهرباء|الماء|المياه|التيار|الخدمه|الانترنت)/,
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
      re: [/(رسوم|رسم|مبلغ|مصاريف) (التفعيل|تفعيل|التسجيل|تسجيل|التحويل|فتح الملف|الملف|الضمان|التامين|المعامله|الاستلام|التخليص)/, /(ضريبه|رسوم) (السحب|الارباح|الجائزه|التحويل)/, /(ادفع|سدد|حول) (رسوم|ضريبه|مبلغ) (لاستلام|لسحب|لتحويل|لتفعيل|لصرف)/,
           /(release|withdrawal|unlock) fee/,
           /(processing|activation|registration|clearance|handling|insurance) fee.{0,60}(to|before|for) (receive|claim|release|unlock|withdraw|get|collect)/,
           /(receive|claim|withdraw|release|collect|unlock) (your |the )?(loan|prize|reward|winnings|money|funds|payment|parcel|package).{0,60}(processing|activation|registration|clearance|handling|insurance) fee/,
           /(loan|credit|approval|approved|prize|reward|winnings|job|visa|offer letter).{0,80}(processing|activation|registration|clearance|handling|insurance) fee/, /pay (a |the )?(tax|fee|deposit) (to|before) (withdraw|release|receive|unlock|claim)/, /(to (receive|claim|get) (the |your )?(reward|prize|gift|money)).{0,40}(pay|fee|charge)|pay the (delivery|shipping) (charge|fee)/, /(رسوم|رسم|تكلفه) (التوصيل|الشحن) .{0,20}(لاستلام|للاستلام)/,
           /(رسوم|رسم) (المعالجه|معالجه|معالجه الطلب|فتح ملف)/, /(ادفع|سدد|حول).{0,40}قبل (صرف|تحويل|ايداع|استلام) (القرض|التمويل|المبلغ)/] },

    { id: "loan", weight: 3, advice: "loan",
      reason: "يعرض قرضًا فوريًا أو سدادًا للديون بلا شروط — كثيرًا ما ينتهي بطلب رسوم مقدمة",
      re: [/(قرض|قروض|تمويل|سلفه|سلف) (فوري|فوريه|بدون كفيل|بدون ضامن|بلا ضامن|من غير ضامن|بدون تحويل راتب|خلال ساعه|مضمون|شخصي فوري|سريع)/, /(سداد|تسديد) (ديونك|المتعثرات|القروض|المديونيات) .{0,20}(فوري|بدون|مضمون)?/,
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
      re: [/(?:^|[^ء-ي])(?:و|ب|ل)?(?:ال)?(حج|عمره|حجز حج|تاشيره (حج|عمره)|باقه (حج|عمره)|حمله (حج|عمره))(?![ء-ي]).{0,50}(سعر|خصم|عرض|محدود|ريال|درهم|تحويل|حول|حولوا|مقاعد|سريعه|خلال يوم)/,
           /(hajj|umrah) (package|visa|offer|deal|booking)|cheap (flights?|tickets?).{0,30}(transfer|whatsapp)/] },

    { id: "rental", weight: 3, advice: "booking",
      reason: "إعلان تأجير بسعر مغرٍ يطلب عربونًا قبل المعاينة أو العقد",
      re: [/(شاليه|استراحه|مزرعه|شقه|فيلا|سكن|غرفه|مخيم|مخيمك|عزبه|خيمه|كشته).{0,50}((ال)?عربون(?!.{0,25}(دفعت|حولت))|تحويل|احجز الان|بسعر رمزي|عرض خاص)/, /(عربون|مقدم) .{0,20}(لحجز|للحجز|لتثبيت الحجز)/,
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
      re: [/(عفوا|اسف|اسفه|المعذره|سامحني).{0,25}(رقم غلط|الرقم خطا|رقم خطا|الرقم الغلط|ارسلت لرقم خطا|مو انت)/, /^(.{0,25}[ ،,!.])?(هل )?(انت|انتي|معي) (الاستاذ|الاستاذه|استاذ|السيد|السيده|الدكتور|الدكتوره) (\S+ ){0,2}\S+ ?[?؟]\s*$/,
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
           /(\baccident\b|hospital|jail|arrested|stuck|stranded).{0,40}(send|need|money|wire|transfer)/] },

    { id: "overpayment", weight: 4, advice: "overpay",
      reason: "يدّعي أنه حوّل لك مبلغًا زائدًا بالخطأ ويطلب إرجاعه",
      re: [/(حولت|ارسلت|دفعت) (لك |لكم )?(مبلغ|زياده|اكثر|زياده عن).{0,40}(بالخطا|بالغلط|غلط|رجعه|رجع|اعد|ارجع)/,
           /(حولت|ارسلت|دفعت|نزلت) (لك|لكم)? ?.{0,25}(غلط|بالغلط|بالخطا|خطا).{0,40}(رجع|ارجع|اعد|رد|رجعها|رجعه)/,
           /(sent|paid|transferred) (you )?(too much|extra|more than).{0,40}(refund|return|send back)|overpaid/, /(sent|paid|transferred) you (?!.{0,20}\b(code|otp|pin|digits|photo|picture|file|message|e-?mail|link|document|number)\b).{0,25}by (mistake|accident).{0,40}(return|send (it )?back|refund)/] },

    { id: "chat-redirect", weight: 2, advice: "chat",
      reason: "يطلب منك الانتقال إلى واتساب أو تيليجرام مع شخص مجهول — المحتالون يهربون من القنوات الرسمية",
      re: [/wa\.me\/|api\.whatsapp\.com\/send|chat\.whatsapp\.com\/|(^|[^a-z])t\.me\/|telegram\.me\//,
           /(تواصل|تواصلوا|راسل|راسلني|راسلنا|كلم|كلمني|كلمنا|اضفني|ضيفني) ?(معنا|معي|معانا|معايا|وياي|ويايا|ويانا)? ?(على|عبر|في|ب|ع|عال|فال|بال)? ?(الواتساب|واتساب|الواتس|واتس|تيليجرام|تلغرام|التلغرام|التيليجرام|التليجرام)/,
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

    // Fake support of an app you use: "WhatsApp security team", then your account or six digits
    { id: "app-support", weight: 4, advice: "account",
      reason: "يدّعي أنه فريق دعم أو أمان واتساب أو تطبيق آخر — هذه التطبيقات لا تراسلك لتطلب رمزًا أو تهدد بإغلاق حسابك",
      re: [/(فريق|دعم|الدعم|امان|اداره|مركز|موظف) .{0,15}(واتساب|الواتساب|واتس اب|انستقرام|انستغرام|الانستقرام|سناب شات|سناب|تيليجرام|فيسبوك|تيك توك).{0,110}(حسابك|حسابكم|الرمز|الكود|ارقام|خانات|الارقام)/,
           /\b(whatsapp|instagram|facebook|telegram|snapchat|tiktok) (support|security|team|help ?(desk|center|centre)|service|admin)\b.{0,110}\b(banned?|suspended|deleted|deactivated|blocked|reply|digits|verify your)\b/,
           /(واٹس ?ایپ) (سپورٹ|ٹیم).{0,80}(اکاؤنٹ|کوڈ)/, /(व्हाट्सएप|व्हाट्सऐप) (सपोर्ट|टीम).{0,80}(अकाउंट|कोड)/, /হোয়াটসঅ্যাপ (সাপোর্ট|টিম).{0,80}(অ্যাকাউন্ট|কোড)/] },

    // Easy daily money from a phone or from home, to someone who did not ask
    { id: "gambling", weight: 3, advice: "gambling",
      reason: "دعوة إلى كازينو أو مراهنات عبر رابط أو محادثة من مجهول — قد يأخذ الموقع إيداعك وبيانات حسابك ولا يدفع لك شيئًا",
      re: [/(كازينو|مراهنات|رهان|سلوتس|روليت|جاكبوت).{0,90}(سجل|ايداع|بونص|مكافاه|اربح|رابط|https?:|واتس|تيليج|تلجرام)/,
           /\b(online |live )?(casino|sportsbook|sports betting|slot games?|online slots?)\b.{0,90}\b(bonus|free spins?|deposit|sign ?up|register|join|cash ?(in|out)|jackpot|win)\b.{0,90}(https?:|www\.|\w\.[a-z]{2,8}\b|whatsapp|telegram)/] },

    { id: "easy-income", weight: 3, advice: "job",
      reason: "يعد بدخل يومي سهل من الهاتف أو البيت — عروض العمل الحقيقية لا تعد بمبلغ يومي دون خبرة أو مقابلة",
      re: [/(\d+ ?(ريال|ريالا|درهم|درهما|دينار|دينارا|جنيه|دولار)|دخل|راتب|ارباح) .{0,15}(يوميا|يومي|في اليوم|باليوم|كل يوم).{0,60}(من جوالك|من هاتفك|من موبايلك|من تلفونك|من البيت|من بيتك|من المنزل|عن بعد|بدون خبره|بلا خبره|خاص|راسلني|تواصل|واتساب)/,
           /(دخل اضافي|من جوالك|من هاتفك|من موبايلك|عن بعد|للعمل من البيت|بدون خبره).{0,60}(\d+ ?(ريال|ريالا|درهم|درهما|دينار|دينارا|جنيه|دولار)) ?(يوميا|في اليوم|باليوم|كل يوم)/,
           /((\d+ ?(aed|omr|sar|qar|kwd|bhd|usd|dhs|dollars?|dirhams?|riyals?|rials?|dinars?))|((aed|omr|sar|qar|usd|dhs|\$|£|€) ?\d+)) ?(daily|(a|per|every|each) day).{0,80}\b(from (your )?(phone|home|mobile)|no experience|reviewing|rating|liking|dm me|text me|message me|telegram|whatsapp)\b/,
           /\b(side income|extra income|easy (money|income)|work from (your )?(phone|home))\b.{0,80}\d+.{0,20}\b(daily|(a|per|every|each) day)\b/,
           /گھر بیٹھے.{0,40}(کما|آمدن|پیسے)|(روزانہ|یومیہ).{0,25}(کمائیں|کماؤ|کما سکتے|آمدن)/, /घर बैठे.{0,40}(कमा|पैसे)|(रोज|रोजाना|प्रतिदिन|हर दिन).{0,25}(कमाएं|कमाओ|कमाइए|कमा सकते|कमाई)/,
           /ঘরে বসে.{0,40}(আয়|ইনকাম|উপার্জন)|(প্রতিদিন|দৈনিক).{0,25}(আয় কর|ইনকাম|উপার্জন)/, /\b(kumita|kikita|kita)\b.{0,40}\b(araw-?araw|kada araw|bawat araw|nasa bahay|sa bahay)\b|\b(araw-?araw|kada araw)\b.{0,20}\b(kikita|kumita)\b/] },

    // A debt you do not know about, with court or police
    { id: "debt-threat", weight: 4, advice: "gov",
      reason: "يطالبك بدين ويهدد بالمحكمة أو الشرطة لتدفع فورًا — اسأل الجهة نفسها عبر رقمها الرسمي قبل أي دفع",
      re: [/(مدين|مديونيه|المديونيه|ديون|متاخرات|مستحقات متاخره|دين) .{0,90}(الادعاء|للادعاء|المحكمه|للمحكمه|محكمه|للقضاء|اجراء قانوني|اجراءات قانونيه|الاجراءات القانونيه|امر قبض|للتنفيذ|منع سفر|منعك من السفر)/,
           /\b(you owe|outstanding (debt|balance|amount)|unpaid (debt|balance|loan)|final notice|collections? agency|debt collect\w+)\b.{0,110}\b(legal action|court|arrest(ed)?|sue|warrant|police|lawsuit|travel ban)\b/,
           /(قرض|واجب الادا|بقایا).{0,80}(قانونی کارروائی|عدالت|گرفتار)/, /(बकाया|कर्ज|लोन).{0,80}(कानूनी कार्रवाई|कोर्ट|गिरफ्तार)/, /(বকেয়া|ঋণ|লোন).{0,80}(আইনি ব্যবস্থা|আদালত|গ্রেপ্তার|গ্রেফতার)/, /\b(utang|balanse)\b.{0,80}\b(kakasuhan|korte|huhulihin|legal action|demanda)\b/] },

    // "Your address is wrong, fill it in": the page then asks for a card
    { id: "parcel-address", weight: 3, advice: "parcel",
      reason: "يقول إن عنوانك خاطئ أو ناقص ويطلب إكماله — افتح تطبيق شركة الشحن بنفسك وتحقق من رقم الشحنة، لا من الرسالة",
      re: [/\b(address|zip ?code|post ?code|postal code|house number|street number)\b.{0,50}\b(incorrect|wrong|incomplete|missing|unclear|invalid|not clear|does(n't| not) match|error)\b.{0,140}(https?:|\bfill\b|\bupdate\b|\bconfirm\b|\bcorrect it\b|\bonline\b|\blink\b|\bclick\b|\breply\b)/,
           /\b(incorrect|wrong|incomplete|missing|unclear|invalid|no) (delivery |shipping |house |street )?(address|zip ?code|number|information|details)\b.{0,140}(https?:|\bfill\b|\bupdate\b|\bconfirm\b|\bonline\b|\blink\b|\bclick\b)/,
           /(عنوانك|العنوان|عنوان التوصيل) .{0,12}(خطا|خاطي|ناقص|غير مكتمل|غير صحيح|غير واضح).{0,120}(http|رابط|حدث|تحديث|اكمل|ادخل|اضغط)/,
           /(پتہ|ایڈریس).{0,30}(غلط|نامکمل).{0,100}(لنک|http|اپ ?ڈیٹ|درج)/, /(पता|एड्रेस).{0,30}(गलत|अधूरा|अधूरी).{0,100}(लिंक|http|अपडेट|भरें)/, /(ঠিকানা).{0,30}(ভুল|অসম্পূর্ণ).{0,100}(লিংক|http|আপডেট)/, /\b(address)\b.{0,30}\b(mali|kulang|hindi tama)\b.{0,100}(\blink\b|http|\bi-?update\b|\bbayaran\b)/] },

    // A parcel that is only delivered after a "small fee"
    { id: "parcel-fee", weight: 3, advice: "parcel",
      reason: "يطلب رسومًا لتوصيل شحنة — ادفع فقط من تطبيق شركة الشحن أو موقعها الذي تكتبه بنفسك، لا من رابط الرسالة",
      re: [/\b(parcel|package|shipment|delivery|item)\b.{0,90}\b(unpaid|outstanding|pending|shipping|small|redelivery|release|handling) (fee|charge|payment|postage|duty)s?\b|\b(pay|fee of|charge of|settle)\b.{0,40}\b(parcel|package|shipment|redelivery)\b/] },

    // Tax or government money waiting for you behind a link
    { id: "tax-refund", weight: 3, advice: "gov",
      reason: "يعد باسترداد ضريبة أو مبلغ حكومي — ادخل موقع الجهة الرسمي بنفسك وتأكد، ولا تستخدم رابط الرسالة",
      re: [/\b(tax|gst|vat|irs|hmrc|ato|council tax|income tax|stimulus|vehicle tax)\b.{0,60}\b(refund|rebate|remittance|return|repayment)\b|\b(refund|rebate|repayment)\b.{0,40}\b(tax|irs|hmrc|revenue)\b/,
           /\beligible (to|for)\b.{0,40}\b(refund|rebate|grant|payment|compensation|relief)\b.{0,90}(https?:|www\.|\bclick\b|\blink\b|\bapply\b|\bcall\b)/,
           /(استرداد|استرجاع) .{0,12}(ضريبه|الضريبه|ضريبي)/] },

    // "Here is the login and password of an account full of USDT": you are meant to log in and pay a "fee" to withdraw
    { id: "wallet-bait", weight: 5, advice: "wallet",
      reason: "يعطيك حسابًا جاهزًا فيه عملات رقمية وكلمة مروره — طُعم معروف: تدخل الموقع فيطلب منك «رسومًا» للسحب ولا يوجد أي رصيد",
      re: [/(password|passcode|pass ?word|كلمه المرور|الرقم السري) ?[:،,]? ?.{0,90}\b(usdt|btc|eth|bitcoin)\b|\b(usdt|btc|eth|bitcoin|usdtrust)\b.{0,140}(password|passcode|login (with|details)|كلمه المرور|رصيد)/] },

    // A visa that nobody can guarantee
    { id: "visa-offer", weight: 3, advice: "fee",
      reason: "يعد بتأشيرة مضمونة أو بلا شروط — لا أحد يستطيع ضمان تأشيرة، والسفارات لا تبيعها عبر الرسائل",
      re: [/(فيزا|تاشيره|فيز|تاشيرات) .{0,40}(مضمونه|مضمون|بدون شروط|بلا شروط|بدون مقابله|100 ?%)/, /(نضمن|ضمان) .{0,15}(الفيزا|فيزا|التاشيره|تاشيره)/,
           /\bguaranteed\b.{0,30}\bvisa\b|\bvisa\b.{0,30}\b(guaranteed|without (ielts|interview|documents)|no (ielts|interview))\b/,
           /(ویزا|ویزہ).{0,30}(گارنٹی|بغیر انٹرویو|100 ?%)|گارنٹی.{0,20}ویزا/, /वीजा.{0,30}(गारंटी|बिना इंटरव्यू|100 ?%)|गारंटी.{0,20}वीजा/, /ভিসা.{0,30}(গ্যারান্টি|নিশ্চিত|100 ?%)|(গ্যারান্টি|নিশ্চিত).{0,20}ভিসা/, /\b(garantisado|siguradong?)\b.{0,20}\bvisa\b|\bvisa\b.{0,20}\bgarantisado\b/] },

    { id: "generic-greeting", weight: 1, advice: "general",
      reason: "تحية عامة بلا اسمك — الجهات الحقيقية تعرف اسمك",
      re: [/(عزيزي|عزيزتي) (العميل|العميله|المشترك|المستخدم)/, /عميلنا العزيز/, /dear (customer|user|client|member|sir\/madam)/, /(محترم|معزز) (صارف|کسٹمر|گاہک)/, /प्रिय (ग्राहक|उपभोक्ता|यूजर)/, /প্রিয় (গ্রাহক|ব্যবহারকারী)/, /\bmahal na (customer|kliyente|suki)\b/] }
  ];

  // ------------------------------------------------------------------
  // The same signs in Urdu, Hindi, Bengali and Filipino, and wordings missed in Arabic and English.
  // Each list is added to the rule with that id, so the reason and the advice stay the same.
  // \b does not work outside Latin letters; "(?:(?!نہ |مت ).)" means "with no 'not' in between".
  // ------------------------------------------------------------------
  /** @type {Record<string, RegExp[]>} */
  var MORE = {
    "code-by-mistake": [
      /غلطی سے.{0,40}(کوڈ|او ?ٹی ?پی)|(کوڈ|او ?ٹی ?پی).{0,40}غلطی سے/,
      /(गलती|भूल) से.{0,40}(कोड|ओ ?टी ?पी|otp)|(कोड|ओ ?टी ?पी|otp).{0,40}(गलती|भूल) से/,
      /(ভুল করে|ভুলে|ভুলবশত).{0,40}(কোড|ওটিপি|otp)|(কোড|ওটিপি|otp).{0,40}(ভুল করে|ভুলে|ভুলবশত)/,
      /\b(nagkamali|namali|mali|maling)\b.{0,50}\b(code|otp)\b|\b(code|otp)\b.{0,50}\b(nagkamali|namali|maling)\b/,
      /(6|ست|سته) ?(ارقام|خانات).{0,40}(بالخطا|غلط|بالغلط)|(بالخطا|غلط|بالغلط).{0,40}(6|ست|سته) ?(ارقام|خانات)/],
    "otp": [
      /(او ?ٹی ?پی|کوڈ|پاس ?ورڈ|پن کوڈ|پن نمبر|خفیہ نمبر)(?:(?!نہ |مت ).){0,40}(بتائیں|بتائیے|بتا دیں|بتا دو|بتاؤ|بھیجیں|بھیجیے|بھیج دیں|بھیج دو|بھیجو|شیئر کریں|شیئر کر دیں|شیئر کرو|فراہم کریں|درج کریں|دے دیں|دے دو)/,
      /(ओ ?टी ?पी|कोड|पासवर्ड|पिन नंबर|यूपीआई पिन|सीवीवी)(?:(?!न |ना |मत |नहीं ).){0,40}(बताएं|बताइए|बताइये|बताओ|बता दो|बता दें|बता दीजिए|भेजें|भेजिए|भेजो|भेज दो|भेज दें|भेज दीजिए|शेयर करें|शेयर करो|शेयर कर दें|साझा करें|दर्ज करें|दे दो|दे दीजिए)/,
      /(ওটিপি|কোড|পাসওয়ার্ড|পিন নম্বর|পিন নাম্বার|পিন)(?:(?! না).){0,35}(বলুন|বলেন|বলো|পাঠান|পাঠাও|পাঠিয়ে দিন|পাঠিয়ে দাও|শেয়ার করুন|শেয়ার করো|জানান|জানাও|দিয়ে দিন|[^\d ] দিন(?!ের|ে| পর| বৈধ))/,
      /\b(ibigay|ibigay mo|ipadala|isend|i-send|pakibigay|pakisend|pakisabi|sabihin|ibahagi|ishare|i-share|ilagay|bigay)\b.{0,30}\b(otp|code|pin|mpin|password)\b/,
      /(ارسل|ارسلي|ارسله|ترسل|ترسله|اكد|اكدت|اعطني|عطني|اعطنا|زودنا).{0,30}(الارقام السته|الست ارقام|(6|ست|سته) ?(ارقام|خانات))/,
      /(الارقام السته|الست ارقام|(6|ست|سته) ?(ارقام|خانات)).{0,40}(ارسل|ارسله|ارسلها|ترسله|ترسلها|عطني|اعطني)/,
      /\b(reply|send|share|give|tell|text|forward|confirm)\b.{0,25}\b(6|six|4|four)[- ]?digits?\b|\b(6|six)[- ]digits? (code|number).{0,30}\b(reply|send|share|give|tell|forward)\b/],
    "card": [
      /کارڈ (نمبر|کا نمبر|کی تفصیلات|کی معلومات|کے پیچھے)|سی وی وی/,
      /कार्ड (नंबर|का नंबर|की जानकारी|की डिटेल|डिटेल|के पीछे)|सीवीवी/,
      /কার্ড নম্বর|কার্ড নাম্বার|কার্ডের (তথ্য|পেছনে|পিছনে|নম্বর|নাম্বার)|সিভিভি/,
      /\b(numero|number|numbers)\b.{0,15}\b(sa likod ng|ng) (iyong )?(card|atm)|likod ng (iyong )?(card|atm)/],
    "suspended": [
      /آپ (کا|کی|کے).{0,30}(اکاؤنٹ|کھاتہ|کارڈ|سم|والیٹ|واٹس ?ایپ|ایزی ?پیسہ|جاز ?کیش).{0,30}(بند|بلاک|معطل|منجمد)/,
      /आपक(ा|ी|े).{0,30}(खाता|खाते|अकाउंट|कार्ड|सिम|एटीएम|वॉलेट|व्हाट्सएप|नंबर).{0,30}(बंद|ब्लॉक|निलंबित|फ्रीज|सस्पेंड)|(खाता|अकाउंट|सिम|कार्ड) (बंद|ब्लॉक) (हो जाए|कर दिया जाए|होने वाल)/,
      /আপনার.{0,30}(অ্যাকাউন্ট|একাউন্ট|কার্ড|সিম|বিকাশ|নগদ|রকেট|হোয়াটসঅ্যাপ).{0,30}(বন্ধ|ব্লক|স্থগিত|লক)/,
      /\b(account|card|gcash|maya|sim|atm)\b.{0,25}\b(ma-?block|na-?block|mabablock|ma-?lock|na-?lock|masususpinde|nasuspinde|na-?suspend|ma-?suspend|isasara|ma-?deactivate|made-?deactivate)\b|\b(na-?block|ma-?block|na-?lock|na-?suspend|isasara) (na )?(po )?ang .{0,20}\b(account|card|gcash|maya|sim|atm)\b/],
    "update-data": [
      /(کے وائی سی|kyc|بائیو ?میٹرک).{0,40}(اپ ?ڈیٹ|تصدیق|مکمل|ختم)|(تفصیلات|معلومات|اکاؤنٹ) (کی )?(اپ ?ڈیٹ|تصدیق) (کریں|کرائیں|کروائیں)/,
      /(केवाईसी|के वाई सी|kyc|पैन कार्ड|पैन|आधार).{0,40}(अपडेट|अधूर|लिंक करें|सत्यापि|सत्यापन|एक्सपायर|समाप्त)/,
      /(কেওয়াইসি|kyc|এনআইডি|তথ্য).{0,30}(আপডেট|হালনাগাদ|যাচাই) (কর|না কর)/,
      /\b(i-?update|i-?verify|paki-?update|paki-?verify)\b.{0,25}\b(account|kyc|impormasyon|detalye|gcash|details)\b/,
      /\bkyc\b.{0,30}(expired|incomplete|pending|update)|update (your )?(kyc|pan)\b/],
    "urgency": [
      /(فوری طور|آج ہی|24 گھنٹ|ورنہ )/, /(तुरंत|आज ही|24 घंटे|वरना |नहीं तो )/, /(এখনই|আজই|24 ঘণ্টা|24 ঘন্টা|না হলে|নইলে|অন্যথায়)/, /\b(ngayon na|agad-?agad|sa loob ng 24|kung hindi ay|ngayon din)\b/],
    "parcel": [/پارسل/, /पार्सल/, /পার্সেল/, /\b(padala|parcel) mo\b/],
    "customs-hold": [
      /(پارسل|گفٹ|تحفہ|سامان).{0,40}کسٹم|کسٹم.{0,40}(پارسل|گفٹ|تحفہ)/, /(पार्सल|गिफ्ट|तोहफा|उपहार|सामान).{0,40}कस्टम|कस्टम.{0,40}(पार्सल|गिफ्ट)/,
      /(পার্সেল|গিফট|উপহার).{0,40}কাস্টম|কাস্টম.{0,40}(পার্সেল|গিফট|উপহার)/, /\b(regalo|padala|kahon|parcel (mo|niyo|ninyo))\b.{0,40}\bcustoms\b|\b(naka-?hold|naipit|na-?hold)\b.{0,40}\bcustoms\b/,
      /(هديه|هديتك|هديتج|هدايا|صندوق|ذهب|الطرد).{0,60}(الجمارك|جمارك|الجمرك).{0,40}(تدفع|ادفع|دفع|تطلب|تبي|يطلبون|رسوم)|(هديه|هديتك|هدايا|صندوق|ذهب).{0,60}(تدفع|تدفعين|تدفعي|ادفعي|ادفع|دفع).{0,20}(الجمارك|جمارك|الجمرك)/,
      /\b(gift|gifts|gold|jewel\w*|box)\b.{0,80}\bcustoms\b.{0,60}\b(pay|fee|charge|release|clear)|\b(gift|gold|box)\b.{0,80}\bpay\b.{0,25}\bcustoms\b/],
    "prize": [
      /(مبارک ہو|آپ نے|آپ کا نمبر|آپ کو).{0,60}(جیت|انعام|لاٹری|قرعہ|لکی ڈرا)/, /(बधाई|मुबारक|आपने|आपका नंबर|आपको).{0,60}(जीत|इनाम|लॉटरी|लकी ड्रॉ|लकी ड्रा|केबीसी)/,
      /(অভিনন্দন|আপনি|আপনার নম্বর|আপনার নাম্বার).{0,60}(লটারি|জিতেছেন|পুরস্কার|লাকি ড্র|বিজয়ী)/, /\bnanalo (ka|po kayo|kayo) (ng|sa|po)\b|\bnapili ang (iyong )?(number|numero)|\b(makuha|kunin|i-?claim) (ang )?(iyong )?premyo\b/],
    "fine": [
      /(جرمانہ|گرفتاری|گرفتار|وارنٹ|مقدمہ|ایف آئی آر|چالان)/, /(गिरफ्तार|वारंट|जुर्माना|चालान|एफआईआर|मुकदमा)/, /(মামলা|জরিমানা|গ্রেপ্তার|গ্রেফতার|ওয়ারেন্ট)/, /\b(warrant|multa|huhulihin|makukulong|aarestuhin|kasong|demanda)\b/],
    "official-video-call": [
      /(ویڈیو کال).{0,60}(پولیس|افسر|تفتیش|ایف آئی اے|عدالت)|(پولیس|افسر|ایف آئی اے|عدالت).{0,60}ویڈیو کال/, /(वीडियो कॉल).{0,60}(पुलिस|सीबीआई|अधिकारी|जांच|कोर्ट)|(पुलिस|सीबीआई|अधिकारी|कोर्ट).{0,60}वीडियो कॉल|डिजिटल अरेस्ट/,
      /ভিডিও কল.{0,60}(পুলিশ|অফিসার|তদন্ত|আদালত)|(পুলিশ|অফিসার|তদন্ত|আদালত).{0,60}ভিডিও কল/, /\b(nbi|pulis|pnp|imbestigador)\b.{0,60}\bvideo ?call\b|\bvideo ?call\b.{0,60}\b(nbi|pulis|pnp)\b|digital arrest/,
      /(الشرطه|شرطه|المقدم|الرايد|النقيب|الملازم|الضابط|ضابط|المحقق|التحقيقات|المباحث|النيابه).{0,80}(افتح|شغل|افتحي|شغلي|خل) .{0,8}(الكاميرا|الكامره|كاميرا|كاميرتك)|(افتح|شغل|افتحي|شغلي) .{0,8}(الكاميرا|الكامره|كاميرتك).{0,80}(الشرطه|شرطه|الضابط|التحقيقات|هويتك)/,
      /\b(officer|police|cyber ?crime|investigator|detective|customs|court)\b.{0,90}\b(turn on|open|switch on|keep) (your |the )?camera\b|\b(turn on|open|switch on) your camera\b.{0,90}\b(officer|police|identity|investigation)\b/],
    "invest": [
      /(پیسہ|پیسے|رقم|سرمایہ).{0,20}(ڈبل|دگن|دوگن|دو گنا)|(گارنٹی|یقینی|ضمانت).{0,20}منافع|منافع.{0,15}(گارنٹی|یقینی)/, /(पैसा|पैसे|रकम|निवेश).{0,20}(दोगुना|दुगना|दुगुना|डबल)|गारंटी.{0,20}(मुनाफा|रिटर्न|लाभ)|(मुनाफा|रिटर्न).{0,15}गारंटी/,
      /(টাকা|বিনিয়োগ).{0,20}(দ্বিগুণ|ডাবল)|(নিশ্চিত|গ্যারান্টি).{0,15}(লাভ|মুনাফা)/, /\b(dodoble|dodoblehin|doblehin|madodoble|doble)\b.{0,20}\b(pera|puhunan|investment|kita)\b|\b(garantisado|garantisadong|siguradong|sigurado)\b.{0,15}\b(kita|tubo)\b|\b(kita|tubo) .{0,10}garantisado/],
    "new-number": [
      /(میرا|یہ) نیا (موبائل )?نمبر|میرا نمبر (بدل|تبدیل)/, /(मेरा|यह|ये) नया (मोबाइल )?नंबर|मेरा नंबर बदल/, /(আমার|এটা|এটি) নতুন (নম্বর|নাম্বার)|(নম্বর|নাম্বার) বদলে/, /\bbago(ng)? (kong |ko na |ko )?(number|numero)\b|\bnagpalit ako ng (number|numero|sim)\b/,
      /my (phone|mobile) (died|is dead|fell|is lost|broke).{0,60}(this number|new number|text me|message me here)/],
    "money": [
      /(\d|ہزار|لاکھ|پیسے|روپے).{0,20}(بھیج دو|بھیج دیں|بھیج دینا|بھیجو|بھیجیں|ٹرانسفر کر(یں|و|دو| دو| دیں)|ادھار (دو|دے|دیں))(?![ء-يںڑ])/, /(\d|हजार|लाख|रुपये|रुपए|पैसे).{0,20}(भेज दो|भेज दें|भेज दीजिए|भेज देना|भेजो|भेजें|ट्रांसफर कर (दो|दें)|ट्रांसफर करो|उधार (दो|दे))/,
      /(\d|হাজার|টাকা).{0,20}(পাঠাও|পাঠান|পাঠিয়ে দাও|পাঠিয়ে দিন|ধার (দাও|দিন|দাও))/, /\b(padalhan|pahiram|pautang|pautangin|mag-?send ka|magpadala ka|pa-?gcash)\b.{0,30}(\d{3,}|\bpera\b|\bgcash\b)/,
      /(تسلفني|تسلفيني|سلفني|سلفيني|تقرضني|حول لي|حولي لي|تحول لي).{0,15}\d+|\b(lend|loan) me\b.{0,20}\d+/],
    "emergency-relative": [
      /(محفظتي|شنطتي|جوازي|فلوسي|بطاقتي).{0,40}(تسلفني|تسلفيني|سلفني|تقرضني|حول لي|حولي لي|تحول لي|ترسل لي|ارسل لي)|(ضاعت|انسرقت|انسرق|سرقت|سرقوا) .{0,12}(محفظتي|شنطتي|فلوسي).{0,60}(تسلفني|سلفني|حول|تحول|ارسل|محتاج)/,
      /\b(lost|stole|stolen|robbed)\b.{0,40}\b(wallet|purse|bag|passport|cards?)\b.{0,60}\b(lend|borrow|send me|transfer|wire)\b|\b(wallet|purse|bag|passport)\b.{0,25}\b(lost|stolen|robbed)\b.{0,60}\b(lend|borrow|send me|transfer|wire)\b/],
    "loan": [
      /(قرض|قرضہ|قرضے|لون).{0,30}(منظور|فوری|بغیر (ضمانت|گارنٹی))/, /(लोन|ऋण|कर्ज).{0,30}(मंजूर|अप्रूव|स्वीकृत|तुरंत|बिना (गारंटी|दस्तावेज|कागज))/, /(লোন|ঋণ).{0,30}(অনুমোদ|তাৎক্ষণিক|জামানত ছাড়া|মঞ্জুর)/,
      /\b(aprubado|approved)\b.{0,15}\bloan\b|\bloan\b.{0,20}\b(aprubado|approved na)\b|\bpautang\b.{0,30}\b(mabilis|walang (collateral|kolateral|requirements))\b/, /your loan (of .{0,25})?(is|has been) approved/],
    "upfront-fee": [
      /(پروسیسنگ|پراسیسنگ|رجسٹریشن|ایڈوانس) فیس|پہلے.{0,30}(فیس|روپے|پیسے).{0,20}(جمع|ادا|بھیج)/, /(प्रोसेसिंग|रजिस्ट्रेशन|पंजीकरण|एडवांस) (फीस|शुल्क)|पहले.{0,30}(फीस|शुल्क|रुपये|रुपए).{0,20}(जमा|भेज|भरें|अदा)/,
      /(প্রসেসিং|রেজিস্ট্রেশন|নিবন্ধন|অগ্রিম) ফি|(আগে|প্রথমে).{0,30}(ফি|টাকা).{0,20}(জমা|পাঠান|পরিশোধ)/, /\b(bayaran|magbayad|bayad)\b.{0,15}\bmuna\b.{0,30}\b(fee|\d{3,})|\bprocessing fee na \d/,
      /\b(pay|send|transfer)\b.{0,30}\b(insurance|tax|fee|deposit)\b.{0,15}\b(first|upfront|in advance)\b|\b(pay|send|transfer)\b.{0,30}\b(insurance|tax)\b.{0,20}\bto (receive|get|release|claim)\b/,
      /(ادفع|حول|سدد).{0,30}(تامين|التامين|ضريبه|رسوم).{0,25}(تستلم|لتستلم|لاستلام|عشان تستلم|قبل)/],
    "job": [/(نوکری|ملازمت).{0,30}(گھر بیٹھے|آن لائن|بغیر تجربہ)/, /(नौकरी|जॉब|काम).{0,30}(घर बैठे|ऑनलाइन|बिना अनुभव)/, /(চাকরি|কাজ).{0,30}(ঘরে বসে|অনলাইন|অভিজ্ঞতা ছাড়া)/, /\b(trabaho|raket|sideline)\b.{0,40}\b(online|sa bahay|walang experience)\b/],
    "chat-redirect": [
      /(واٹس ?ایپ|ٹیلی ?گرام) (پر|پہ) (رابطہ|میسج|پیغام|جوائن)/, /(व्हाट्सएप|व्हाट्सऐप|वॉट्सऐप|वाट्सएप|टेलीग्राम|whatsapp|telegram) (पर|में) (संपर्क|मैसेज|मेसेज|जुड़|ज्वाइन)/,
      /(হোয়াটসঅ্যাপে|হোয়াটসঅ্যাপ|হোয়াটসএপে|টেলিগ্রামে|whatsapp এ|whatsapp-এ) (যোগাযোগ|মেসেজ|যোগ)/, /\b(mag-?message|mag-?chat|mag-?pm|i-?message|kontakin|makipag-?ugnayan|sumali)\b.{0,20}\b(whatsapp|telegram|viber)\b/],
    "subsidy": [/(بینظیر|بے نظیر|احساس پروگرام|bisp|8171).{0,60}(روپے|رقم|امداد|رابطہ|کال)/, /(पीएम|प्रधानमंत्री|सरकारी) .{0,30}(योजना|सब्सिडी).{0,60}(लिंक|क्लिक|कॉल|रुपये)/, /\b(ayuda|dswd|4ps)\b.{0,60}\b(link|i-?click|claim|makuha|mag-?register)\b/, /(সরকারি|প্রধানমন্ত্রীর?) .{0,30}(অনুদান|ভাতা).{0,60}(লিংক|ক্লিক|কল|টাকা)/],
    "utility": [/بجلی.{0,40}(کاٹ دی|کٹ جائے|منقطع)/, /बिजली.{0,40}(काट दी|काट दिया|कट जाए|कनेक्शन काट)/, /বিদ্যুৎ.{0,40}(বিচ্ছিন্ন|কেটে দেওয়া)/, /\b(puputulin|mapuputol|maputulan)\b.{0,30}\b(kuryente|tubig|linya|internet)\b/],
    "inheritance": [
      /(جندي|ضابط|طبيب|جنرال|عسكري).{0,50}(سوريا|اليمن|افغانستان|العراق|الامم المتحده|الجيش الامريكي|امريكي).{0,90}(صندوق|اموال|دولار|دولارات|ذهب)/,
      /(ارمله|زوجه وزير|زوجه رييس|ابنه وزير|ابن وزير|محامي المرحوم).{0,90}(مليون|ملايين|حسابك)|(مليون|ملايين).{0,50}(الي حسابك|لحسابك|في حسابك|تاخذ|وخذ|وتاخذ|لك نسبه)/,
      /\b(us army|army (doctor|nurse|general|officer)|soldier in|military (doctor|base)|peacekeep\w*|widow|late husband)\b.{0,110}\b(box|million|gold|funds|consignment|trunk)\b/,
      /\bmillion\b.{0,70}\b(help me (move|transfer|receive)|you (will |can )?(keep|get|take) \d+|into your account)\b/],
    "callback": [
      /(خصم|تجديد|اشتراكك|الاشتراك|اشتراك).{0,70}(للالغاء|لالغاء|لايقاف|اذا لم تطلب|لم تقم).{0,25}(اتصل|كلمنا|تواصل)|(خصم|تجديد|اشتراكك).{0,60}(اتصل|كلمنا).{0,30}\d{5,}.{0,15}(للالغاء|لالغاء|لايقاف)/,
      /\b(subscription|renewed|renewal|auto-?renew|membership|charged)\b.{0,90}\b(to cancel|cancel it|cancel now|if you did(n'?t| not)|not you\?)\b.{0,30}\bcall\b/],
    "deposit-first": [
      /(ايفون|جالكسي|سامسونج|بلايستيشن|بلايستيشن|ماك ?بوك|ايباد|ps ?[56]|iphone).{0,60}(عربون|العربون|مقدم)|(حول|ارسل|ادفع) (لي )?(العربون|عربون) .{0,10}(الحين|الان|اليوم|و)/,
      /\b(iphone|ps ?[56]|playstation|macbook|ipad|samsung|galaxy|laptop)\b.{0,70}\b(pay|send|transfer|small|only|need) .{0,12}deposit\b/],
    "device-link": [
      /(امسح|امسحي|مسح|بمسح).{0,20}(رمز|الرمز|كود|الكود|الباركود|باركود|qr).{0,70}(حساب|تفعيل|توثيق|تاكيد) .{0,12}(واتساب|الواتساب|تيليجرام|واتس)/,
      /\bscan\b.{0,25}\b(qr|code|barcode)\b.{0,60}\b(your )?(whatsapp|telegram)\b.{0,20}\b(account|active|verif\w+|expir\w+|banned)\b/,
      /(स्कैन|scan).{0,40}(व्हाट्सएप|whatsapp).{0,20}(अकाउंट|खाता|वेरिफाई)/, /(اسکین).{0,40}(واٹس ?ایپ).{0,20}(اکاؤنٹ|تصدیق)|(واٹس ?ایپ) (اکاؤنٹ).{0,40}اسکین/, /(স্ক্যান).{0,40}(হোয়াটসঅ্যাপ)|(হোয়াটসঅ্যাপ) অ্যাকাউন্ট.{0,40}স্ক্যান/, /\bi-?scan\b.{0,30}\b(qr|code)\b.{0,50}\bwhatsapp\b/],
    "photo-bait": [
      /(رساله|رسالة) صوتيه.{0,60}(بنك|البنك|المصرف|https?:|اضغط|استمع)/, /\bvoice ?(mail|message)\b.{0,60}(\bbank\b|https?:|\bclick\b)/]
  };
  // ------------------------------------------------------------------
  // Wordings learned from public collections of real scam texts (see docs/measuring.md): English as it is
  // written in South Asia and the Gulf, Urdu and Hindi typed in Latin letters, Filipino mixed with English.
  // ------------------------------------------------------------------
  /** @type {Record<string, RegExp[]>} */
  var REAL = {
    "points-expiry": [/\b(reward |card |bonus |loyalty )?points?\b.{0,60}\b(expir\w*|convert|redeem|encash|cash)\b.{0,90}(https?:|www\.|\bclick\b|\blink\b|\bcall\b|\btoday\b)/],
    "login-alert": [/\b(new|unknown|unrecogni[sz]ed|unusual|suspicious) (device|payee|log-?in|sign-?in|sign in|activity|transaction)\b.{0,130}(https?:|\bvisit\b|\bclick\b|\bverify\b|\bconfirm\b)/, /\b(placed|put) (a |an )?(temporary )?(hold|restriction|limit)s? on\b/],
    "tx-confirm": [/\b(if (this|it|that) (was|is) ?(n[o']t|not) (you|done by you)|if you did ?(n[o']t|not) (make|request|authori[sz]e|recogni[sz]e|attempt|set)|was(n't| not) you|not you)\b.{0,60}(https?:|\bvisit\b|\bclick\b|\blink\b|\bcancel (at|via|here)\b)/],
    "otp": [
      // "The numbers that reached you", with no word for "code"
      /(زودنا|زودني|عطني|عطنا|اعطني|اعطنا|قول لي|قولي لي|قل لي|قولي|ارسل|ارسلي|ارسل لي|اقرا لي|خبرني|ابعت|ابعتلي|هات|دزلي|املي علي).{0,14}(الارقام|رقم (التاكيد|التحقق|التفعيل)) (اللي|الي|التي|الذي|يلي) .{0,8}(وصلك|وصلتك|وصلت لك|جاك|جتك|جاتك|اجاك|اجتك|يوصلك|توصلك|تصلك|يصلك|ستصلك|بتوصلك|بيوصلك|يجيك|تجيك)/,
      /(قول لي|قولي|قل لي|عطني|اعطني|ارسل|زودنا|خبرني).{0,8}الرقم (اللي|الي|الذي|يلي) .{0,8}(وصلك|جاك|اجاك|يوصلك|يصلك|يجيك) .{0,10}(رساله|الرساله|sms|واتساب)/,
      /\b(send|give|tell|read|share|forward)\b.{0,14}\b(the|those|that)\b.{0,8}\b(numbers?|digits)\b.{0,14}\b(you|u) (just |have |will |are about to )?(got|gotten|get|received?)\b/,
      /\b(code|otp|pin|mpin|password)\b(?:(?! na | mat | nahi | not ).){0,60}\b(bata ?dein|bata ?den|bata ?do|batayen|batao|bhejein|bhejen|bhejo|bhej ?dein|bhej ?do|forward karein|reply karein|share karein|share karo)\b/],
    "code-by-mistake": [/\b(code|otp|digits)\b.{0,60}\b(by mistake|galti se)\b|\bgalti se\b.{0,40}\b(code|otp)\b/],
    "suspended": [
      /(تم|سيتم|سوف يتم|قم ب|لقد تم) ?(تم )?(حظر|ايقاف|اغلاق|تعليق|تجميد|الغاء) .{0,12}(بطاقه|بطاقات|الصراف|الصرافات|صراف|الصرافه|حسابك|الحساب البنكي)/,
      /\b(your|ur)\b.{0,45}\b(will be|has been|have been|is|was|be|been|gets?|today) (temporarily |permanently |now |today )?(block(ed)?|suspend(ed)?|lock(ed)?|disabled|deactivated?|restricted|terminated|limited|frozen|closed)\b/,
      /\bwe (will|have|are going to) (temporarily )?(suspend(ed)?|block(ed)?|lock(ed)?|restrict(ed)?|clos(e|ed)|limit(ed)?|disabled?) (your|the|ur)\b/,
      /\b(a\/c|account|card|net ?banking|sim|wallet|upi)\b.{0,25}\b(will be|has been|is|be|get) (block(ed)?|suspend(ed)?|hold|deactivated?|disabled|clos(e|ed))\b/,
      /\b(avoid|prevent) .{0,30}\b(suspension|block(ing|ed|age)?|deactivation|disconnection|account (closure|suspension)|termination)\b/,
      /\b(aap|ap|apka|aapka|apki|aapki|your)\b.{0,40}\b(account|sim|card|number|jazz ?cash|easy ?paisa|wallet)\b.{0,30}\b(band|block)\b.{0,14}\b(ho|kar|hua|kiya|jaye|jaega|jayega)\b/, /\bna-?freeze\b/],
    "update-data": [
      /\b(kyc|e-?kyc|pan( ?card)?|aadha?a?r|documents?)\b.{0,35}\b(pending|expired?|suspend(ed)?|block(ed)?|hold|incomplete|not updated?|submit|verif\w+)\b|\b(update|submit|link|verify|complete)\b.{0,20}\b(kyc|pan( ?card| number)?|aadha?a?r)\b/,
      /\b(update|verify|confirm|validate|restore|re-?activate|unlock|review|authenticate)\b.{0,18}\b(your|ur|the)\b.{0,18}\b(account|a\/c|identity|information|details|profile|billing|payment|wallet|records?|card|membership|bank)\b.{0,90}(https?:|www\.|\blink\b|\bclick\b|\bcall\b|\bvisit\b)/,
      /(https?:|www\.|\bclick\b|\bvisit\b|\blog ?in\b).{0,70}\b(update|verify|confirm|validate|restore|re-?activate|unlock)\b.{0,12}\b(your|ur|the)\b.{0,18}\b(account|a\/c|identity|information|details|profile|billing|payment|wallet|card|membership|bank)\b/,
      /\b(tasdeeq|biometric|bvs)\b.{0,60}\b(karwa\w*|krwa\w*|krain|karen|karein|baki|website|link)\b/,
      /(تحديث|لتحديث|للتحديث|تنشيط|لتنشيط|تفعيل) .{0,20}(بطاقه|بطاقتك|البطاقه|الصراف|حسابك|الحساب).{0,60}(اتصل|فاتصل|الرقم|رابط|http)/],
    "callback": [
      /(حظر|اغلاق|ايقاف|تعليق|لا تملك التحديث).{0,120}(اتصل|فاتصل|الاتصال|اتصأل|اتصال).{0,15}(هذا الرقم|بهذا|هذه الرقم|هذا رقم|الرقم|بنا|هنا|الان|\d{7,})/,
      /(تحديث|بطاقه|الصراف).{0,30}(اتصل|فاتصل) ?ب?(هذا الرقم|هذا رقم|بهذا الرقم)/],
    "prize": [
      /\b(you|u|your|ur|number|mobile|sim|no)\b.{0,30}\b(won|winner|win(s)?|been selected|selected for)\b.{0,70}(\d{3,}|\bprize|\bcrore|\blakh|\bcash|\bcar\b|\bclaim|\breward|\bgift|\bvoucher)/,
      /\b(claim|collect|receive|get) (your|ur|the)\b.{0,25}\b(prize|reward|bonus|winnings?|gift|voucher|cash|free)\b|\b(1st|first|2nd|grand) prize\b.{0,40}\d/,
      /\b(congratulations|congrats)\b.{0,80}(\d[\d,]{3,12}|\bprize|\bpremyo|\bcrore|\blakh|\bvoucher|\breward|\bgift|\blucky)/,
      /\b(inaam|inam|lottery|lotery|lucky draw|qurand\w+|jeeto|jeto pakistan|kbc|crorepati|jeeta|jeeti|jeete)\b.{0,120}\b(lakh|lac|cash|bike|rabta|call|whatsapp|claim|hasil|wasool|nikla|nekla|gaadi|car)\b/,
      /\b(nag-?claim ka|pinili|napili|napiling|nanalo|panalo ka|manalo)\b.{0,80}(₱|\bphp\b|\bpremyo\b|\braffle\b|\bpcso\b|\bcash\b|\d[\d,]{3,12})|\bcash prize ka\b/,
      /(ईनाम|इनाम|लॉटरी).{0,40}(लाख|गाड़ी|गाड़ी|कॉल|call|व्हाट्सएप)/, /(حصلت|حصلتم|كسبت|ربحت) .{0,10}(علي )?(جايزه|مبلغ) .{0,40}(\d{3,}|الف|ريال|سوق|ماركت|سحب)/],
    "subsidy": [/\b(bisp|benazir|benazeer|benazer|ehsaas|ahsas|ehsas|hasas|8171|kafalat|rashan)\b.{0,140}\b(raqam|rs|call|rabta|cnic|hasil|register|rajistar|send|rupay|rupee|rupees|fund|whatsapp|imdad|emdad)\b/,
      /(प्रधान ?मंत्री|पीएम|pm|जनधन).{0,40}(योजना|लोन).{0,60}(आधार|ब्याज|call|कॉल|लिंक)/],
    "loan": [
      /\b(loan|credit limit|cash credit|personal credit)\b.{0,60}\b(approved|disburse\w*|instant\w*|pre-?approved|without (documents|cibil|collateral|guarantor)|no collateral|is ready|minutes)\b|\b(approved|instant|no collateral)\b.{0,30}\b(loan|cash loan)\b/,
      /(आधार ?कार्ड|आधार).{0,20}(से )?लोन|लोन.{0,20}ब्याज/, /بغیر کسی ضمانت.{0,60}قرض|قرض.{0,40}بغیر/],
    "upfront-fee": [
      /\b(pay|send|deposit|transfer)\b.{0,12}(rs\.? ?|php ?|inr ?|pkr ?|usd ?|aed ?|omr ?|₱|₹|\$)?\d[\d,]{2,12}.{0,45}\b(to confirm|to claim|to activate|for (the |your )?(medical|processing|file|registration|training|verification|visa)|security deposit|deposit)\b/,
      /\b(fee|charges?|tax|deposit)\b.{0,15}\d{3,}.{0,25}\b(bhej\w*|jama kar\w*|ada kar\w*)\b|\b\d{3,} (ka load|jama karwa(yen|ein| ?dein| ?do))\b/,
      /\b(training materials|verification charge|starter kit|redelivery fee|release charge)\b/],
    "overpayment": [/\bgalti se\b.{0,70}(\bload\b|\bpaise\b|\braqam\b|\brupay\b|\d{3,}).{0,70}\b(wapis|wapas|return)\b(?! kar (doon|dunga|dungi|du))/, /غلطی سے.{0,60}(\d{3,}|روپے|رقم).{0,60}واپس/,
      /गलती से.{0,60}(\d{3,}|रुपये|पैसे).{0,60}(वापस|लौटा)/, /ভুল করে.{0,60}(\d{3,}|টাকা).{0,60}ফেরত/],
    "invest": [
      /\b(invest|turn|deposit)\b.{0,14}(rs\.? ?|php ?|usd ?|aed ?|omr ?|₱|₹|\$)?\d[\d,]{2,12}.{0,40}\b(get|earn|into|receive|make|return)\b.{0,14}\d|\bfixed daily returns?\b|\bdaily returns?\b.{0,30}\d/,
      /\b(multi ?bagger|sure ?shot|intraday target|upper circuit)\b/, /\b(jama karo|invest kar\w*|lagayen|lagao|lagain)\b.{0,60}\b(munafa|profit|double)\b/, /روپے لگائیں.{0,60}منافع/, /\b(dodoble|lalago)\b.{0,20}\b(ipon|pera)\b|\b(maghulog|mag-?invest)\b.{0,60}\b(returns?|kita|tubo)\b/],
    "easy-income": [
      /\b(earn|make|salary|pay|get|kamao|kamaye\w*|kamain)\b.{0,14}(rs\.? ?|php ?|usd ?|aed ?|omr ?|rm ?|₱|₹|\$|£)?\d[\d,]{2,12}.{0,20}\b(daily|(per|a|each|every) day|\/ ?day|rozana|roz)\b/,
      /(rs\.? ?|php ?|usd ?|aed ?|rm ?|₱|₹|\$|£)?\d[\d,]{2,12} ?-? ?.{0,14}\b(daily|(per|a|each) day|\/ ?day)\b.{0,90}\b(work from home|part[- ]?time|online|whatsapp|telegram|job|no experience|message your)\b|\b(work from home|part[- ]?time|online job|job)\b.{0,90}\d[\d,]{2,12}.{0,14}\b(daily|(per|a|each) day|\/ ?day)\b/],
    "new-number": [/\b(hi|hey|hello) (mum|mom|mummy|mama|dad|daddy|papa)\b.{0,140}\b(new number|my phone|broke\w*|dropped|temporary|text me|message me|whatsapp)\b/, /\b(temporary|new) number\b.{0,60}\b(send|transfer|pay|lend)\b/],
    "wrong-number": [
      /\b(got|found|saw) your (number|contact|profile|cv|resume)\b.{0,120}\b(friends?|chat|whatsapp|telegram|know (you|each other)|add me|link|job)\b/,
      /\b(my name is|i am|i'm)\b.{0,60}\b(nice to meet you|where are you from|can we be friends|want to be friends|get to know (you|each other)|looking for (a )?(serious|long[- ]?term|someone))\b|\blooking for (a )?serious relationship\b/],
    "utility": [/\b(electricity|power|light|gas) (power |connection |supply |bill )?.{0,50}\b(will be|is going to be) (disconnected?|cut|off)\b(?!.{0,60}\b(maintenance|upgrade|works?)\b)|\bprevious month bill\b.{0,40}\bnot (updated?|paid)\b/],
    "subscription": [/\b(netflix|prime video|spotify|icloud|apple id|paypal|disney\+?)\b.{0,90}\b(failed|declined|suspend\w*|expired?|on hold|update your|problem with|failed to pay)\b/],
    "blackmail": [/\b(overdue|unpaid|not pay(ing)?)\b.{0,80}\b(contacts?|family|friends|photos?)\b.{0,30}\b(informed|shared|sent|published|told)\b/, /\bipapakalat\b|\bikakalat\b/],
    "fine": [/\b(fia|fbr|nab)\b.{0,100}\b(case|fine|jurmana|band karwane|notice|cnic)\b/, /\b(jurmana|jurmane)\b/],
    "parcel": [/\b(your|the|ur) (order|item|package|goods)\b.{0,50}\b(could not|unable|failed|returned|waiting|pending|on hold|held|missed)\b|\b(unable|failed|attempted|tried) to deliver\b|\breturn(ed)? to (the )?sender\b/],
    "generic-greeting": [/عزي?ز ?ي? ?(ال)?عم?يل|عزيزي كوستومر/, /\bdear (cust\w*|consumer|cardholder|\w{2,8} user|sbi|card holder|costmer)\b/, /\bmuaziz (customer|sarif|sarfeen)\b/]
  };
  // ------------------------------------------------------------------
  // Arabic wordings: Gulf and Egyptian dialect, and real reported texts (docs/measuring.md). The examples in the tests are
  // our own. Requests turned round («لا ترسل», «ما عطيته») are handled in src/engine.js.
  // ------------------------------------------------------------------
  /** @type {Record<string, RegExp[]>} */
  var ARABIC = {
    "code-by-mistake": [
      // "A code reached your phone by mistake, read it to me"
      /(كود|رمز)[ ،,:!].{0,24}(بالغلط|بالخطا|غلط|راح لرقمك|وصلك).{0,60}(ترسله|ترسلها|ارسله|ارسليه|تعطيني|تعطينا|تعطين|تقراه|تقرا|اياه|عطني)|(ترسله|ارسله|ارسليه|تعطيني|تعطين|تقراه) .{0,40}(كود|رمز).{0,24}(بالغلط|بالخطا)/],
    "otp": [
      /(هات|وهات|عطني|زود الموظف|تزويد الموظف|ارسل للموظف) .{0,10}(الرمز|رمز|الكود|كود)(?! ?(الخصم|خصم|القسيمه|الدعوه|الواي ?فاي|واي ?فاي|الباب|باب|المنتج|wifi))/, /(رقم|كود|رمز) وصلك (الحين|الان|توه|دلوقتي).{0,40}(ارسليه|ارسله|عطني|هاته)/,
      /(الرد|رد|ردي) .{0,24}(بكلمه (السر|المرور)|بالرمز|بالرقم السري)/, /(ارسال|ادخل|وادخل|وشارك|وارسل) (اسم المستخدم|كلمه السر|كلمه المرور)/, /(رقم الجوال|الرقم) والكود.{0,40}(عادي|للتحقق|بس)/,
      // A code that is coming, and "give it to me": «بيجيك رمز، اعطني إياه», «راح يوصلك كود قوله لي»
      /(بيجيك|يجيك|راح يجيك|بيوصلك|يوصلك|راح يوصلك|وصلك|جاك|بنرسل لك|برسل لك|راح لرقمك|هيجيلك|هيوصلك)[ ،,:!].{0,20}(رمز|كود|code|رقم|ارقام|مسج فيه ارقام).{0,50}(?:^|[^ء-ي])(اعطني|اعطيني|عطني|عطيني|اعطنا|عطنا|تعطيني|تعطينا|قوله لي|قوليه لي|قولهولي|ارسله|ارسليه|ارسلها|ارسل لي|ارسلي لي|هاته|هاتيه|اقراه|اقراها|اقرا لي|صوره وارسله)/,
      /(?:^|[^ء-ي])(ابي|ابيك|ابغي|ابغا|هات|هاتي|ترسل لي|يرسل لي|ترسلين لي|توصلني|تعطينا|تعطيني|اعطينا|نحتاج|احتاج|اقرا لي|اقرالي|تقرا لي|وارسل لي|وارسلي لي|محتاج|محتاجه)[ ،,:!].{0,12}(الرمز|رمز|الكود|كود|الاكواد|الـ? ?code|الرقم اللي جاك|الرقم اللي وصلك|الرساله اللي توصلك|الرساله اللي جتك)(?![^،.]{0,8} ?(الواي ?فاي|واي ?فاي|باب|الباب|قفل|القفل|الخصم|خصم|العماره|المبني|الشقه|المنتج|القسيمه|الطلب))/,
      // "send the code to this number", also as a noun: «يرجى إرسال الرمز إلى 05…»
      /(ارسال|بارسال|ارسل|ارسلي|ارسلوا) (الرمز|الكود|هذا الرمز|هذا الكود)[ ،,:!].{0,14}(الي|علي)[ ،,:!].{0,8}(\+?\d{4,14}|هذا الرقم|الرقم هذا)|(رمز|كود).{0,70}(ارساله|ارسله|ارسلها) (الي|علي)[ ،,:!].{0,8}(\+?\d{4,14}|هذا الرقم|الرقم هذا)/,
      /(ارسال|ارسل|ارسلوا|زودنا ب).{0,6}(كود|رمز|الكود|الرمز)[ ،,:!].{0,14}(الذي|اللي|الي) (وصلك|يصلك|جاك|سيصلك)/,
      // Passwords and user names
      /(?:^|[^ء-ي])(عطني|عطنا|اعطني|ابي|ابغي|صور لي|ارسل لي|ابعث لي|دز لي|زودني|زودنا|نحتاج|احتاج|اكتب لي|برقم الحساب)[ ،,:!].{0,30}(كلمه المرور|كلمه مرور|كلمه السر|كلمه سر|اسم المستخدم|رقم سري|الرقم السري|باسورد|الباسورد)(?! ?(حق|مال|ديال|تبع|بتاع|بتاعه)? ?(ال)?(واي ?فاي|wifi|راوتر|شبكه|نت|انترنت|مودم))/],
    "card": [
      /(ارسل|ارسلي|عطني|زودنا ب|زودني ب) ?(رقم )?(حسابك|حسابك البنكي)( البنكي)? (بسرعه|الان|الحين|فورا|لتستلم|عشان)/,
      /(?:^|[^ء-ي])(عطني|عطنا|اعطني|ابي|ابغي|صور لي|صوري لي|ارسل لي|ارسلي لي|ترسل|اكتب لي|ترسلين|ارسل|ارسلي|ابعث لي|دز لي|زودني|نحتاج|احتاج|كم)[ ،,:!].{0,20}(صوره البطاقه من|صوره البطاقه|صوره بطاقتك|صوره بطاقه|ارقام بطاقتك|بيانات بطاقه|بيانات بطاقتك|بيانات البطاقه|رقم بطاقتك|رقم البطاقه|الرقم المكتوب (ورا|خلف)|الارقام (اللي )?(ورا|خلف))/,
      /(ادخل|ادخال|وادخل)[ ،,:!].{0,12}(تفاصيل|بيانات|معلومات) (بطاقتك|البطاقه)/],
    "id-update": [/(?:^|[^ء-ي])(صور لي|صوري لي|ارسل|ارسلي|ارسل لي|عطني|تاكيد)[ ،,:!].{0,10}(هويتك|صوره هويتك|صوره (ال)?جواز(ك)?|بيانات الهويه|الهويه من الجهتين|بيانات هويتك)/],
    "suspended": [/(حسابك|حسابكم|بطاقتك|شريحتك|خطك|خدماتك|خدماتي)[ ،,:!].{0,20}(بيتوقف|بينقفل|بتنقطع|بينقطع|راح ينقفل|راح يتوقف|بتوقف|ينوقف|بتنقفل|بينحذف|موقوف|موقوفه|محظور|محظوره)(?! (لسه|من زمان))/, /(الصراف|الصرافات|صراف) (الالي)? ?.{0,14}(محظور|محظوره|موقوف|وقف)/,
      /(تعليق|تجميد|لتجنب التجميد)[ ،,:!].{0,12}(الصرافات|الصراف)/],
    "update-data": [/(تحديث|لتحديث|نحدث) (بيانات )?(حسابكم|حسابك|شريحتك|بياناتكم|بيانات الاتصال|بيانات حسابكم).{0,90}(https?:|الرابط|رابط|عبر الرد|كلمه المرور|رقم الهويه)/, /تجديد (مصرف|بنك) .{2,20}(تواصل|اتصل)/],
    "invest": [
      /(استثمر|ادفع|حط|ضع)[ ،,:!].{0,14}\d[\d,]{1,9}.{0,24}(واربح|واحصل|وخذ|تاخذ|ترجع لك|تصير|وتربح|ويرجع لك).{0,18}(\d|الضعف|ضعف|اضعاف)/,
      /(ربح|ربحك|عائد|عايد|ارباح|ارباحه|اضافي بنسبه)[ ،,:!].{0,16}(شهري|يومي|يوميه|شهريه|ثابت|اسبوعي).{0,14}\d{1,3} ?[%٪]|\d{1,3} ?[%٪] .{0,24}(ثابت|شهري|يومي|مدي الحياه|مضمون)/,
      /(الارباح|ارباحه|ارباحك)[ ،,:!].{0,16}(مضمونه|وصلت \d|يوميه)/, /(يزود|زود|تزود) راس (ماله|مالك).{0,40}\d/, /(تطلع|يطلع|بيطلع) (ضعفها|ضعفه|الضعف)/],
    "easy-income": [
      /(راتب|دخل) اضافي .{0,26}(بدون ترك|سجل|ابدا الان|عبر النت|من جوالك)|(اضافي|حقق)[ ،,:!].{0,22}(بدون )?ترك (عملك|وظيفتك)/,
      /(تبي|تريد|تحب|حابب|حاب|عايز)[ ،,:!].{0,8}(تربح|تكسب|دخل)[ ،,:!].{0,20}(من البيت|من جوالك|يومي|بسهوله)/, /(اشتغل|شغل)[ ،,:!].{0,40}(تعيد نشر|لايك|لايكات|متابعه|مشاركه|ترويج).{0,60}\d/, /(عموله|تاخذ)[ ،,:!].{0,12}\d+ ?[%٪]? ?.{0,14}(عن كل واحد|عن كل شخص|لكل شخص|خلال ساعه)/],
    "recruitment-fee": [
      /(وظيفه|توظيفك|قبولك|عضويه|العضويه|شغل مضمون|كعميل متخفي|مدخل بيانات).{0,110}(ادفع|تدفع|تحويل|تحول|رسوم|تشتري|اشترك|ب|بمبلغ) ?.{0,14}\d{2,}.{0,24}(تفعيل|رسوم|جهاز|عضويه|العضويه|لحجز|ريال|جنيه|درهم)(?!.{0,8}(راتب|شهري))/,
      /(قبولك|وظيفه).{0,60}(رقم حسابك).{0,40}(رمز|كود)/],
    "money": [
      /(?:^|[^ء-ي])(ارسل|حول|ارسلي|حولي|ارسلوا|حولوا)[ ،,].{0,10}\d[\d,]{1,8} ?(ريال|درهم|دينار|جنيه|sar|sr)?.{0,24}(الي|علي) .{0,14}(iban|ايبان|الايبان|0\d{2,3}[\d \-\u2011*]{6,}|حسابه|حساب(?!ك|ي))|(التحويل|تحويل) (لل|ل ?ال|الي ال|الي) ?iban/,
      /(?:^|[^ء-ي])(حول|حولي|حوليهم|حولها|حوله|تحول|تحولين|تحول لي|ترسل لي|ارسل لي|سلفني|ادفع عني|حط لي رصيد|اشحن لي)[ ،,:!].{0,24}\d[\d,]{1,8}/, /(ابي|محتاج|محتاجه|بحتاج|نحتاج)[ ،,:!].{0,14}\d[\d,]{1,8} ?(ريال|درهم|جنيه|دينار|الف)?.{0,60}(حول|حولها|حوليهم|حولوا|ارسل|هذا الحساب|هالحساب|الايبان|المحفظه|ارجع|برجع)/,
      /(حولها|حولوا|تحويل|التحويل|يحول|تتحول|حوليهم)[ ،,:!].{0,16}(علي|الي|ل) ?.{0,10}(حساب اختي|حساب صديقي|حساب المشرف|المحفظه|محفظه|هالحساب|هذا الحساب|هالايبان|الايبان|فودافون كاش|انستاباي|رقم 0?\d{7,})/],
    "emergency-relative": [
      // Someone close, a reason they cannot talk, and money
      /(اخوك|اختك|ولدك|بنتك|خالك|عمك|ابنك|صديقك|يمه|يبه|ماما|بابا|خالتي|خالتو|عمي|خوي|اخوي|يا ولد|بنات)[ ،,:!].{0,60}(انسرق|انسرقت|انقفل|خربان|ضاع|ضاعت|انكسر|مسافر|تعبانه|تعبان|بالمستشفي|للمستشفي|مشكله|ظرف|وقف|وقفت|رقم صاحبي|رقم اختي).{0,90}(حول|حولي|حوليهم|حولها|تحول|ارسل|ابي|ادفع عني|محتاج|محتاجه) ?.{0,20}\d/,
      /(المحطه|البنزين|بنزين|البانزين|علقت|عطل في السياره|عطل بالسياره|محفظه|محفظتي).{0,60}(حول|ارسل|محتاج|بحتاج|تحول)[ ،,].{0,24}\d|(محتاج|بحتاج|حول)[ ،,].{0,20}\d.{0,60}(المحطه|البنزين|الوقود)/,
      /(محفظتي|شنطتي|فلوسي) (ضاعت|انسرقت).{0,60}\d/, /(ما اقدر اكلمك|ما اقدر ارد|مش قادر(ه)? (اكلمك|اتكلم)|لا تتصل|ولا تتصل|لا تكلم (ابوي|احد)|بدون ما تقول لاحد|ماتقول لاحد).{0,90}(حول|بطاقات|اكواد|\d{3,})|\d{3,}.{0,110}(ما اقدر (اكلمك|ارد)|مش قادر(ه)? (اكلمك|اتكلم)|لا تتصل|ولا تتصل|لا تكلم (ابوي|احد))/,
      /(ابنك|ولدك|اخوك)[ ،,:!].{0,16}(موجود عندنا|عندنا في|محجوز|موقوف).{0,90}(\d|حول|تتحول|محتاجين|الاف|مبلغ)/],
    "gift-card": [/(بطاقه|بطاقات|كروت|كرت)[ ،,:!].{0,4}(قوقل|جوجل|قوقل بلاي|ابل|ايتونز|امازون|ستيم|بلايستيشن).{0,40}(ارسل|وارسل|الاكواد|الكود|صوره|صور)/],
    "charity": [/(كسوه|ايتام|للايتام|ارمله|عمليه جراحيه|حمله|صدقه|محتاجين).{0,90}(علي حساب|هالايبان|الايبان|حساب المشرف|حسابي|حولوا|تحولين|التحويل|الحساب في الخاص)/],
    "deposit-first": [
      /(?:^|[^ء-ي])(احجز|احجزها|احجزي|تحجز|نصف المبلغ|الدفعه الاولي|بمقدم|عربون|بعربون|العربون).{0,60}(\d[\d,]{2,8}|فودافون كاش|انستاباي|هذا الحساب|هالحساب|رسوم الشحن|اوراق النقل).{0,40}(https?:|فودافون|المحفظه|الحساب|0\d{8,}|اليوم|واتساب|والباقي عند)/, /(لازم تحول|حول)[ ،,:!].{0,10}(نصف المبلغ|الدفعه الاولي|المقدم)/,
      /رسوم .{0,20}(تحرير الحواله|نقل الملكيه|تفعيل الجائزه|تفعيل العضويه|الحفر|التوصيل \d)/],
    "overpayment": [/(حولت|حولتلك|دفعت)[ ،,:!].{0,46}(سكرين|اسكرين|الاشعار|اشعار|الايصال|عن طريق خدمه ضمان).{0,80}(بسرعه|مستعجل|انزل|هات|تدفع رسوم|سلم)/],
    "prize": [/(الجائزه|جائزتك|الجوائز|لاستلام جائز).{0,40}(زودني|بيانات|بياناتك|رسوم|سجل|علي الرقم|تواصل|ادخل)|(زودني|زودنا|ارسل).{0,40}(الجائزه|جائزتك)|رقمك (كسب|من ضمن|فاز|ضمن).{0,40}(فائز|سياره|عربيه|جايز|جائز|ارقام)/, /(البنك|بنك|المصرف)[ ،,:!].{0,8}(يهدي|يقدم لك|يهديك).{0,30}\d/, /(نقاط|رصيد نقاط).{0,80}(جائزتك|لتحصيل)/, /(جوائز|جائزه) سحب/, /(افتح حساب|تطبيق|التطبيق) .{0,30}(وحقق|حقق|واربح|اربح) .{0,10}\d.{0,20}سجل/],
    "debt-threat": [/(لديك|لك|عليك|ضدك) (دعوي|دعوه|قضيه|قضايا|شكوي)( قضائيه)?( مرفوعه)?.{0,40}(قيدت|برقم|رقم|مراجعه|التفاصيل|رابط|https?:)/, /(لمنع|لتجنب|تفاديا)[ ،,:!].{0,8}(الحجز|حجز)[ ،,:!].{0,14}(الراتب|المركبه).{0,40}https?:|يوجب مضاعفه .{0,20}(الغرامه|المخالفه).{0,80}(محكمه|الحجز)/, /(رقمك|اسمك|هويتك)[ ،,:!].{0,14}(مستخدم|موجود|متورط|وارد|مذكور)[ ،,:!].{0,6}(في|ب) ?(قضيه|جريمه|بلاغ|شبكه)/],
    "fine": [/(عندك|لديك|عليك) مخالف(ه|ات)[ ،,:!].{0,30}(تسددها|سددها|ادفع|بتحويل)/],
    "parcel": [/(طردك|شحنتك|شحنتكم|طلبك|منتجاتكم|الطلب حقك)[ ،,:!].{0,40}(مشكله|عنوان|العنوان|محجوز|محجوزه|متوقف|متوقفه|فقد|رسوم)|(توصيل|شحن) (شحنتك|طلبك|طردك)/],
    "parcel-address": [/(شحنتك|شحنتكم|طردك|طلبك|الطلب حقك|الشحنه).{0,120}(تحديث|تحدث|حدث|اكمل|اكمال|تاكيد|تصحيح|صحح|مشكله|خطا|بسبب|نقص|ناقص|ادخال)[ ،,:!].{0,14}(عنوان|العنوان|عنوانك|بياناتك|موقعك|الرمز البريدي).{0,110}(الرابط|رابط|https?:|التحديث|لاعاده)|(شحنتك|طردك|طلبك|الشحنه).{0,120}(عنوان|العنوان|عنوانك)[ ،,:!].{0,12}(غير|ناقص|خطا|ناقصه).{0,110}(الرابط|رابط|https?:|التحديث|لاعاده)/],
    "parcel-fee": [/(طرد|شحن|شحنتك|طلبك|توصيل|الطلب حقك).{0,90}(رسوم غير مدفوعه|دفع تكاليف|يرجي دفع|تدفع ريال|رسوم تخزين|دفع مبلغ|اكمال الدفع|تكاليف الشحن)/],
    "remote-access": [/(نزل|حمل|ثبت) (التطبيق|البرنامج|هالتطبيق) (اللي|الي)[ ،,:!].{0,20}(ارسله|بارسله|برسله|ارسلته)/],
    "share-chain": [/(ارسل|ابعث)[ ،,:!].{0,14}(هذه الرساله|هالرساله)[ ،,:!].{0,8}(ل ?\d+|لعشر|لعشره|لكل)[ ،,:!].{0,10}(اشخاص|جروب|قروب|اصحاب|ناس)?.{0,20}(واربح|وتربح|تحصل|وتحصل)/],
    "blackmail": [/صورك .{0,16}(هتتبعت|بتنتشر|هتتنشر|بترسل|راح ترسل|توصل).{0,40}(جهات|اهلك|اصحابك|الكل|عندك)/],
    "callback": [/(الصراف|صراف|بطاقتك|حسابك).{0,40}(محظور|موقوف|ايقاف).{0,20}(اتصل|تصل|فاتصل|الاتصال)/]
  };

  // ------------------------------------------------------------------
  // Urdu, Hindi, Bengali and Filipino as people write them: in their own letters, in Latin letters, and mixed. Learned from
  // public collections (docs/measuring.md); the examples in the tests are our own.
  // (?:(?!na |mat |…).) steps over the words in between but stops at a negation: "share na karein" is a warning.
  // ------------------------------------------------------------------
  /** @type {Record<string, RegExp[]>} */
  var WORLD = {
    "gambling": [
      // Filipino: a game word with a link before or after it
      /(casi\/?no|\bsl[o0]ts?\b|\bspins?\b|jackpot|sabong|\bjili\b|\bbingo\w*|\b\w{0,8}\dbet\b|\b[a-z]{1,9}bet\d*\.[a-z]{2,6}|\bbet\d{2,}|\b(tumaya|taya|pagtaya|maglaro|laro|paglalaro|manlalaro)\b|pulang sobre|red envelope|(unang|welcome|libreng|first|\d ?%) ?(deposito?|deposit)( money| bonus)?|deposit bonus|\d ?% ?(daily |unlimited )?rebate).{0,170}(https?:|www\.|\w\.(com|net|tv|eu|de|ph|xyz|bid|life|top|uk|cc|vip|club|fun|app|site|online|store|zone|info|org|me|la|ly|vg|fm|contact|quest|win|bet|game|games|live|pw|in|co|ca|cx|za|us)\b|\bfb\b|messenger|\bmsngr\b|\bcs\b)/,
      /(https?:|www\.|\w\.(com|net|tv|eu|de|ph|xyz|bid|life|top|uk|cc|vip|club|fun|app|site|online|store|zone|info|la|ly|contact|quest|win|bet|live)\b).{0,170}(casi\/?no|\bsl[o0]ts?\b|\bspins?\b|jackpot|sabong|\b(tumaya|taya|maglaro|laro|paglalaro)\b|pulang sobre|red envelope|libreng (deposito|pera|deposit)|deposit bonus|walang hulog)/,
      /\b(magpa?rehistro|magrehistro|mag-?sign ?up|mag-?register|mag-?log-?in|magdeposito|sumali|i-?claim|i-?double|tangkilikin)\b.{0,110}(\bbon[u0]s(es)?\b|panlaro|deposito|\bgames?\b).{0,110}(https?:|www\.|\w\.[a-z]{2,10}(\/|\b))/, /\b(100|50|200)% ?(welcome |deposit |first deposit )?bonus\b.{0,120}(\w\.[a-z]{2,10}(\/|\b))|\b(tumataya|bet)\b.{0,50}\b(nanalo|nananalo|wins?|panalo)\b/,
      // Bengali, in both letters
      /(ক্যাসিনো|কাসিনো|বাজি |বাজি,|বেটিং|casino|\bbaji\b|\bbetting\b|\bbet\b).{0,60}(ধরুন|ধরে|করুন|জিত|dhorun|dhoro|korun|jitun|jitte|jite|shuru)/, /(ক্রিকেট|ফুটবল|আইপিএল|বিপিএল|ipl|bpl|cricket|football).{0,40}(বাজি|বেট|\bbet\b|\bbaji\b|betting)/,
      // Hindi and Urdu
      /(कैसीनो|कसीनो|सट्टा|सट्टेबाजी|तीन पत्ती|रम्मी|रमी |जुआ|\brummy\b|teen ?patti|\bsatta\b|\bjua\b|جوا |کیسینو|سٹہ).{0,90}(जीत|बोनस|खेल|जुड़|डाउनलोड|रजिस्टर|लिंक|bonus|jeet|khel|download|join|https?:|جیت|بونس)/],
    "prize": [
      /(lucky|ভাগ্যবান|binamulyer|বিনামূল্যের?|free).{0,60}(customer|গ্রাহক|puroshkar|purushkar|পুরস্কার|subscription|সাবস্ক্রিপশন).{0,90}(কল|call|click|ক্লিক|claim|দাবি|dabi|jogajog)/,
      // "You get 777 free", with a link
      /\b(libre(ng)?|makakuha|makakakuha|makatanggap|makakatanggap|kumuha|kunin|bigyan ka|bigyan kita|padalhan ka|nailagay na|na-?credit na)\b.{0,40}(₱|php|\bp)? ?\d[\d,]{1,11}k? ?(p|php|pesos?|m|milyong?)?\b.{0,90}(https?:|www\.|\w\.(com|net|tv|eu|de|xyz|bid|life|top|uk|cc|vip|club|fun|site|store|zone|info|org|me|la|contact|quest|loan)\b)/,
      /\b(lucky (draw )?winner|maswerte(ng)?|masuwerte(ng)?|swerte|raffle ticket|premyo|voucher mo)\b.{0,90}\b(i-?claim|claim na|kunin|makuha|click|i-?activate|activate mo|tax|fee|magpadala|pindutin)\b/,
      /\b(aap|apka|aapka|aapke|apke|ap|tumhara|apko|aapko)\b.{0,60}\b(jeet[ae]?|jeeta|jeeti|inaa?m|lottery|lucky draw|laptop|voucher)\b.{0,80}\b(claim|hasil|fee|tax|charges|delivery|rabta|call|deposit|bheje?\w*|nikla|agaya)\b/, /\b(winner|jeet|inaa?m|lottery|kbc|jeeto pakistan|zam ?zam)\b.{0,90}\b(rabta|raabta|call|whatsapp|fee|tax|deposit)\b/,
      /(انعام|جیت|واؤچر|لاٹری|قرعہ|لکی ڈرا).{0,80}(فیس|ٹیکس|چارجز|رابطہ|کال|لنک|کلیم)/, /(विजेता|इनाम|पुरस्कार|लॉटरी|लकी|गिफ्ट).{0,70}(संपर्क|कॉल|क्लिक|लिंक|तैयार|पात्र|दावा|क्लेम)/, /(मुफ्त|फ्री).{0,30}(टिकट|गिफ्ट|उपहार|रिचार्ज).{0,40}(संपर्क|कॉल|क्लिक|जीत)/,
      /(জিতেছেন|জিতেছে|জিতুন|জেতার|পুরস্কার|লটারি|উইনার).{0,80}(কল |কল:|call|ক্লিক|click|লিংক|link|visit|সংগ্রহ|collect|claim|win)/, /\b(prize|laptop|smartphone|gift card|gift|bike|car)\b.{0,40}(জিতেছেন|জিতেছে|জিতুন|জেতার|পেতে).{0,60}(কল|call|ক্লিক|click|collect|win)?/, /\b(jitechen|jitechhen|jitun|nirbachito)\b.{0,90}\b(call|kol|click|klik|link|korun)\b/],
    "easy-income": [
      /\b(kumita|kikita|kita ka|kinikita|earn ka|extra kita|regular na kita)\b.{0,60}(\d|araw-?araw|per day|bawat (araw|buwan)|sumali|whatsapp|telegram|kontakin|internet|cellphone)/, /\b(turuan (kita|ka)|sekreto(ng)?|sekritong)\b.{0,60}\b(kumita|pera)\b|\b(kumita|pera)\b.{0,60}\bturuan (kita|ka)\b/,
      /\b(ghar (se|baithe|bethe|bethay|baithay|betha)|part ?time|online)\b.{0,70}\b(kama\w*|earn|kamai)\b.{0,60}/, /\b(daily|roz|rozana|mahine|har mahine|monthly|din)\b.{0,24}\d[\d,]{2,11}.{0,30}\b(kama\w*|earn|munafa)\b|\b(kama\w*|earn)\b.{0,40}\b(youtube|like|typing|whatsapp|telegram)\b/,
      /(گھر بیٹھے|روزانہ|آن لائن).{0,50}(کمائیں|کما سکتے|آمدنی|منافع)/, /(घर बैठे|घर से|रोजाना|दैनिक|हर दिन|प्रतिदिन|ऑनलाइन|हर महीने).{0,60}(कमाए|कमाएं|कमा सकते|कमाई|पैसे कमा|बोनस कमा)|(पैसा|पैसे|लाखों) कमा(ने|एं|ए).{0,60}(मौका|लिंक|क्लिक|मार्ग)|बोनस (पाएं|कमाएं)/,
      /(ঘরে বসে|বাড়িতে বসে|প্রতিদিন|দৈনিক|অনলাইনে|online-এ|online এ).{0,80}(ইনকাম|আয় |income|উপার্জন|টাকা পাবেন)/, /(ইনকাম|income|টাইপিং|ফর্ম ফিলাপ|এড ফি).{0,90}(ইনবক্স|যোগাযোগ|ক্লিক|click|https?:|join|contact|টাকা)/, /\b(ghore|ghor e|bari te|barite) (boshe|bose)\b.{0,80}\b(kaj|income|taka|earn|incom)\b|\b(protidin|daily|din)\b.{0,40}\b(taka|bdt|tk)\b.{0,30}\bincome\b/],
    "invest": [
      /\b(mag-?invest|invest|puhunan|capital|deposit)\b.{0,50}\d.{0,40}\b(kumita|kikita|kita|tubo|balik|doble|maging)\b/, /\bpamumuhunan\b.{0,60}\b(whatsapp|telegram|sumali|program)/, /\b(libre\w*|free)\b.{0,20}\d+.{0,14}\b(capital|investment|puhunan)\b/,
      /\binvest\w*\b.{0,70}\b(munafa|profit|return|kama\w*|double|monthly|mahana|har (mahine|hafte))\b/, /\d+ ?% ?.{0,24}\b(munafa|profit|return|kama\w*)\b|\bguaranteed? munafa\b|\b(investment|trading) (group|scheme|plan)\b.{0,90}(\d|join)/,
      /(سرمایہ کاری|لگائیں|لگاؤ).{0,60}(منافع|کمائیں|ریٹرن|کروڑ پتی|حاصل)|\d+ ?% ?.{0,14}(منافع|ریٹرن)|روزانہ بچائیں.{0,40}کروڑ/, /(इन्वेस्ट|निवेश|लगाएं|लगाइए|लगाओ).{0,50}\d.{0,40}(पाए|पाएं|पाईए|मिलेंगे|कमाए|वापस|मुनाफा|रिटर्न)|\d.{0,16}(इन्वेस्ट|निवेश).{0,40}\d/,
      /\d.{0,14}(বিনিয়োগ|ইনভেস্ট|invest\w*|biniyog).{0,40}\d.{0,30}(পান|অর্জন|পাবেন|pan\b|paben|orjon|জিত)/, /(সঞ্চয়|savings|টাকা|taka).{0,14}(দ্বিগুণ|double|ডাবল|digun)/],
    "otp": [
      /\b(otp|code|mpin|m-?pin|pin( code)?|password)\b(?:(?!\b(na|mat|nahi|nahin|never|mana|kisi|kabhi|not)\b)[^.\n]){0,40}\b(bata\w*|btao|btain|btayen|dijiye|dain|dein|dedo|de do|send k[ar]\w*|share kar\w*|bhej(?!n)\w*|forward kar\w*)\b/, /\b(wo|woh|jo|aaya|aya) .{0,24}\b(code|otp|digits?)\b.{0,20}\b(bata\w*|bhej\w*|dijiye|de do|dein|dedo)\b/,
      /(او ٹی پی|او ٹی پی|کوڈ|ایم پن|پن کوڈ|پاس ورڈ|otp|pin)(?:(?!(نہ |مت |کسی))[^۔\n]){0,40}(بتائیں|بتا دیں|شیئر کریں|بھیجیں|بھیج دیں|جمع کروائیں|درج کریں)/, /(ओटीपी|otp|कोड|पिन|पासवर्ड)(?:(?!(न |ना |मत |नहीं|किसी))[^।\n]){0,40}(बताएं|बताए|बताइए|भेजें|दर्ज करें|डालें|शेयर करें|साझा करें)/,
      /(ওটিপি|otp|পিন|pin|কোড|code|পাসওয়ার্ড|password)(?:(?!(না |কাউকে|নয়|never|\bna\b|kauke))[^।\n]){0,40}(পাঠান|বলুন|জানান|প্রদান|শেয়ার করুন|provide|pathan|\bdin\b|bolun|korte hobe|update korun)/, /(ওটিপি|otp|পিন|pin|কোড|code|পাসওয়ার্ড|password)[^\d।\n]{0,14}দিন(?=[ ।]|$)/, /\b(i-?reply|pakireply|reply|ipadala|i-?send|pakisend|ibigay|sabihin)\b.{0,30}\b(code|otp|mpin|pin)\b/],
    "card": [/\b(atm|debit|credit)? ?card\b.{0,20}\b(ka|ki|ke) (photo|number|details)\b.{0,30}\b(bhej\w*|do|dein|dijiye|send)\b/, /\b(picture|litrato|larawan|photo)\b.{0,14}\b(valid id|id mo|card)\b/, /(اکاؤنٹ|کارڈ) (کی )?(تفصیلات|نمبر).{0,24}(بتائیں|بھیجیں|فراہم|جمع)/, /\bbank details?\b.{0,40}\b(bhej\w*|dein|enter|send|fill|daalein)\b/, /بینک (کی )?تفصیلات.{0,30}(درج|بھیج|دیں)/, /(কার্ডের|কার্ড) (ডিটেইল|তথ্য|নম্বর).{0,30}(দিন|পাঠান|বলুন)/],
    "suspended": [
      /(سم|نمبر|اکاؤنٹ).{0,40}(غیر فعال|کلون|بند).{0,60}\d.{0,40}(ادا|بھیج|جمع|فیس)/, /\b(pta|nadra|dirbs|sim|fbr)\b.{0,130}\b(pay|bhej\w*|share|jama|details)\b.{0,40}\b(warna|wrna|bachay\w*|network|band|block)\b|\bband ho ja\w*\b.{0,50}\b(rs|rupa?[yi]\w*)\b.{0,20}\bbhej\w*/,
      /\b(verification|limit|wallet|card|number\w*)\b.{0,60}\b(mismatch|exceed|expire|block)\b.{0,110}(\bsend korun\b|\bcall kore\b|\bpathan\b|\bkorun\b)/,
      /\b(account|acount|acc|accnt|card|sim|wallet|number)\b.{0,40}\b(block|band|bnd|suspend|freeze|expire|hold|inactive|deactivate|lock|hack)\b.{0,90}\b(warna|wrna|verify|tasdeeq|tasdeek|taseeq|call|rabta|raabta|sms|link|details|click|bachay\w*|update|password)\b/, /\b(turant|foran|abhi|zaroori|jaldi)\b.{0,40}\bverify\b.{0,30}\b(warna|wrna|nahi to)\b/,
      /(اکاؤنٹ|کارڈ|سم|نمبر).{0,60}(بلاک|بند|معطل|فلیگ|فلैग|متاثر|ٹرانسفر ہو).{0,80}(تصدیق|رابطہ|لنک|کال|بھیج|جمع|کلک)/, /(खाता|अकाउंट|कार्ड|सिम|नंबर|आधार).{0,60}(बंद|ब्लॉक|सस्पेंड|लॉक|निलंबित|धोखाधड़ी).{0,80}(कॉल|संपर्क|क्लिक|वेरीफाई|वेरिफाई|सत्यापि|लिंक|दर्ज)/,
      /(অ্যাকাউন্ট|একাউন্ট|account|কার্ড|card|সিম|sim).{0,34}(সমস্যা|ত্রুটি|error|problem|issue|shomoshya|shomossha|somossa|truti|ব্লক|block|স্থগিত|suspend|বন্ধ(?! থাকবে)|freeze|bondho(?! thakbe)|unusual|suspicious|duplicate).{0,90}(কল|call|ক্লিক|click|লগইন|login|visit|যাচাই|verify|kol |https?:|www|yogajog|jogajog)/,
      /\b(account|line|card|sim|gcash|number)\b.{0,50}\b(naka-?hold|na-?lock|na-?block|mawawala\w*|mapapaso|mag-?e?expire|naka-?lock|hold)\b/],
    "update-data": [
      /(bank|ব্যাংক|ব্যাংক) ?(account )?(থেকে|theke).{0,50}(জরুরি|urgent|বার্তা|message|নোটিশ).{0,50}(কল|call)/, /(update|আপডেট|verify|যাচাই|ভেরিফাই|পরিবর্তন|change|reset|সম্পূর্ণ|বৃদ্ধি|সুরক্ষা|increase|bridhi|নবায়ন|nobayon)\S* ?(করতে|korte|করুন|korun|করার জন্য).{0,40}(কল|call|kol |ক্লিক|click|klik|https?:|\[)/,
      /\b(i-?retry|i-?confirm|i-?secure|i-?renew|i-?reactivate|i-?activate|i-?verify|i-?update)\b.{0,60}(https?:|\w\.(com|net|ph|top|xyz|cc|online|ml|tk|info|site)\b|\bdito\b)/, /\bcompliance\b.{0,60}\b(update|submit)\b/],
    "overpayment": [
      /\b(galti|ghalti|galt?i|ghalat|galat|ghlti)\b.{0,90}\b(bhej\w*|send|transfer|load|aa gay\w*|chal\w* gay\w*|ho gay\w*)\b.{0,90}\b(wapis|wapas|wapsi|return|refund|accept)\b(?! kar (d[ou]\w*n|doon|dung\w*|deng\w*))/, /\b(bhej|bheja|transfer|send)\b ?(diya|diye|di|dia|kiya|kiye|kar diya|hai|hain)?.{0,70}\b(wapis|wapas)\b(?! kar (d[ou]\w*n|doon|dung\w*|deng\w*)) ?(kar\w*|bhej\w*|do|dein|send)\b/,
      /(غلطی سے|غلط نمبر).{0,90}(واپس|لوٹا)/, /\b(wrong send|na-?wrong send|nagkamali|by mistake|naipadala|napadala)\b.{0,90}\b(pa-?return|pakibalik|paki-?send|ibalik|pabalik|pa-?send back|isauli|balik)\b/, /(ভুলবশত|ভুল করে|ভুলে|bhule|bhul kore|vule).{0,90}(ফেরত|রিফান্ড|ferot|refund|পাঠান)/],
    "emergency-relative": [
      /\b(hospital|hosp|haspatal|accident|jail|thana|police|bail|operation|ilaj|wallet kho|wallet gum|stuck|phone (toot|kharab|kho)|new number|naya no|naya number|nayi? number|naye number|purana (no|number))\b.{0,120}\b(bhej\w*|transfer\w*|send|chahiye|chahie|chaiye|easyload|gpay|phonepe|paytm|krdo|kar do|karde?in|udhaa?r)\b/,
      /\b\d[\d,]{2,11}k?\b.{0,60}\b(chahiye|chaiye|bhej\w*|transfer)\b.{0,90}\b(hospital|accident|jail|police|bail|operation|emergency|stuck)\b/, /\b(ammi|abbu|papa|mummy|beta|bhai|dost|cousin|padosi)\b.{0,70}\b(naye?|new|kharab|toot|emergency|hospital)\b.{0,90}(\d{3,}|\bpaise\b)/,
      /(نئے نمبر|نیا نمبر|نئے فون|نیا فون|فون ٹوٹ|فون خراب|ہسپتال|حادثہ|ایمرجنسی|دوا لینی|جیل).{0,60}\d[\d,]{0,11}.{0,40}(بھیج|ٹرانسفر|چاہیے|چاہیئے|ادھار)|(بیٹا|امی|ابو|بھائی|کزن).{0,60}\d[\d,]{0,11}.{0,24}(بھیج|چاہیے)/, /(अस्पताल|हॉस्पिटल|एक्सीडेंट|दुर्घटना|इमरजेंसी|नया नंबर|जेल).{0,90}(\d|पैसे|रुपये|रुपए).{0,40}(भेज|चाहिए|ट्रांसफर)/,
      /(হাসপাতাল|এক্সিডেন্ট|দুর্ঘটনা|নতুন নম্বর|নতুন নাম্বার|hospital|accident|notun number).{0,90}(\d|টাকা|taka).{0,40}(পাঠান|পাঠাও|লাগবে|দরকার|pathan|pathao|lagbe|dorkar)/, /\b(emergency|naospital|ospital|hospital|naaksidente|aksidente|nawala|nasira)\b.{0,100}\b(pa-?load|pahiram|need|padala|padalhan|i-?gcash|gcash|send|bayaran ko)\b/],
    "recruitment-fee": [
      /\b(job|jobs|naukri|nokri|bharti|visa|cv|staff|salary|sal|kaam|vacancy|training|uniform|joining|form filling|course|workers?|ground staff|chahiye)\b.{0,130}(\b(fees?|deposit|charges|security|advance|registration|kit)\b.{0,24}\d|\d[\d,]{2,11}.{0,24}\b(fees?|deposit|charges|security|advance|bhej\w*|joining|jama)\b)/, /\bjoining (amount|fees?)\b.{0,30}\d/,
      /(نوکری|ملازمت|ویزا|ٹریننگ|بھرتی|سعودی|قطر|دبئی).{0,110}(فیس|چارجز|رجسٹریشن).{0,24}\d|\d[\d,]{0,11} ?(روپے)? ?(میں|سے) رجسٹریشن/, /(नौकरी|जॉब|काम|भर्ती|वीजा).{0,110}(फीस|शुल्क|डिपॉजिट|जमा|रजिस्ट्रेशन|पेमेंट).{0,24}\d|इनीशियल फ/, /(চাকরি|জব|job|কাজ).{0,110}(ফি|জমা|fee|deposit|একাউন্ট ক).{0,24}\d|\d+ ?টাকা এড ফি/, /\b(bayad|magbayad|bayaran|pa-?deposit|registration fee|training fee|processing fee)\b.{0,40}\d.{0,60}\b(trabaho|job|hired|hiring|start|orientation)\b/],
    "upfront-fee": [
      /\b(tax|fees?|charges|delivery|penalty|insurance)\b.{0,24}\d[\d,]{2,11}.{0,30}\b(bhej\w*|pay|deposit|jama|ada|deni|transfer|se bachay\w*)\b|\d[\d,]{1,11}.{0,16}\b(verification |activation |processing |delivery |material |registration |claim )(fee|charges)\b/, /(ایکٹیویشن|ایجنسی|رجسٹریشن|ڈلیوری|ڈیلیوری|پروسیسنگ|پراسیسنگ|ٹریننگ|ویزا|انشورنس|کلیم|تصدیق|میٹریل) ?(فیس|چارجز).{0,12}\d|(فیس|ٹیکس|چارجز).{0,14}(\d[\d,]{0,11}.{0,8})?(ادا کریں|جمع کر(یں|ائیں|وائیں)|بھیج|ارسال)|\d[\d,]{0,11}.{0,14}(فیس|ٹیکس) (ادا کریں|جمع|بھیج|ارسال)/,
      /\bmagpadala ng\b.{0,14}\d[\d,]{0,11}.{0,30}\b(tax|fee|bayad)\b|\bmaglagay (lamang )?ng\b.{0,8}\d+.{0,40}\bclaim\b|\bsend fee\b/, /\b(return|legal notice|penalty)\b.{0,70}\d.{0,40}\b(bhej\w*|pay)\b|\d[\d,]{2,11}.{0,30}\bbhej\w*\b.{0,40}\bwarna\b/],
    "loan": [/(লোন|loan|ঋণ).{0,40}(approval|approved|অনুমোদ|সুবিধা|shubidha|ডাউন পেমেন্ট ছাড়া|down payment)|(ডাউন পেমেন্ট|down payment|credit check|ক্রেডিট চেক).{0,14}(ছাড়াই|charai|without|ছাড়া)/, /\bpre-?approved ka\b|\b(limit|credit) .{0,20}approve ho gay\w*/, /(लोन|ऋण) .{0,14}(लें|पाएं|मिलेगा).{0,20}|\d+ ?% ?(ब्याज|byaj)/],
    "charity": [/\b(zakat|zakaat|sadqa|sadaqah|atiyat|donation|chanda|qurbani|fund ?raiser)\b.{0,70}\b(bhej\w*|account|number|jama|easypaisa|jazzcash)\b/, /(عطیات|زکوٰۃ|زکوۃ|زکات|صدقہ|چندہ|فنڈ ریزر).{0,70}(بھیج|دیں|جمع کرا|اکاؤنٹ نمبر)/],
    "id-update": [/\b(cnic|aadhaa?r|nid|pan card)\b.{0,40}\b(share kar\w*|bhej\w*|send k[ao]r\w*|pathan|dein)\b/, /(আধার|এনআইডি|nid).{0,24}(পাঠান|দিন |pathan)/],
    "subsidy": [/(b\/?i\/?s\/?p|b\.i\.s\.p|bisp|benazir|ehsaa?s|ahsas|awas yojana|laptop scheme|pm youth)\b.{0,110}\b(rs|rupa?[yi]\w*|manzoor|manzur|receive|resive|rabta|whatsapp|call|charges|bank details|paise)\b/, /(covid|corona|করোনা|সরকারি|shorkari|relief|ভাতা|অনুদান).{0,90}(taka|টাকা|tk).{0,90}(jogajog|যোগাযোগ|contact|call|কল|number)/, /(انصافی امداد|احساس امداد|8171).{0,70}(منظور|کال|امداد)/, /\b(financial assistance|pangkabuhayan|ayuda)\b.{0,80}\b(i-?verify|i-?claim|kunin|makuha)\b/],
    "fine": [/\b(challan|penalty|legal notice|fir darj|case register|warrant)\b.{0,80}\b(jama|pay|bhej\w*|call|link|online|deni)\b/, /\b(tax violation|warrant of arrest)\b/],
    "utility": [
      /\b(bijl[iy]|electricity|power|light|meter|gas)\b.{0,90}\b(kat|kaat|cut|disconnect|band)\b.{0,24}\b(ho|di|jaye\w*|jayeg\w*|kar|raha|connection)\b/, /(বিদ্যুৎ|গ্যাস|electricity|gas|bidyut).{0,70}(বিল|বিচ্ছিন্ন|কেটে|সংযোগ|bill|disconnect|shongjog).{0,90}(কল|call|kol )/, /(बिजली|electricity).{0,60}(बिल|bill|बकाया).{0,80}(तुरंत|नहीं तो|वरना|बंद|कॉल|लॉगिन)/],
    "tx-confirm": [
      /(জমা হয়েছে|joma hoyeche|joma hoyechhe|withdrawal detect|পেমেন্ট অস্বাভাবিক).{0,90}(কল|call|kol |dial|যাচাই|cancel)/, /\b(shopping|transaction|debit|kharidari)\b.{0,80}\bagar\b.{0,50}\b(nahi|nahin)\b.{0,60}\b(form|link)\b/, /(خریداری|ٹرانزیکشن|شاپنگ).{0,80}اگر.{0,30}نہیں.{0,50}(فارم|لنک|کال|رابطہ)/, /\botp \d{4,8}\b.{0,16}\b(se confirm|enter|daalein|dalein|dalo)\b/],
    "wrong-number": [/\b(meet tayo|chat me|profile pic|single girl|make (male )?friends)\b.{0,60}(\w\.[a-z]{2,6}\b|chat|whatsapp)/]
  };
  RULES.forEach(function (r) { r.re = r.re.concat(MORE[r.id] || [], REAL[r.id] || [], ARABIC[r.id] || [], WORLD[r.id] || []); });

  // Patterns can be written with any Arabic spelling (ئ ة أ ى ک ی ...): they are
  // folded here exactly like the message, so both always match.
  function normalizeArabicLetters(src) { return foldWithMap(src, true).text; }
  RULES.forEach(function (r) {
    r.re = r.re.map(function (re) { return new RegExp(normalizeArabicLetters(re.source), re.flags); });
  });

  // The "otp" patterns that ask for a code; the others only mention one ("OTP", "verification code")
  K.OTP_ASKS = RULES.filter(function (r) { return r.id === "otp"; })[0].re.filter(function (re, i) { return i > 1 && !/^verification code/.test(re.source); });

  K.RULES = RULES; K.normalizeArabicLetters = normalizeArabicLetters;
});
