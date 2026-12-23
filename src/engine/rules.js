/*
 * Kashif engine, part 2 of 7: The scam patterns (RULES). To add a pattern, see CONTRIBUTING.md.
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
      re: [/(رمز|كود) (ال)?(تحقق|تفعيل|تاكيد|مرور|سري)/, /الرقم السري|الرمز السري|\botp\b|\bpin\b|\bcvv\b/,
           /(^|[\s،,.!؟:"«(])(ارسل|ارسلي|ارسله|عطني|اعطني|ادخل|اكتب|شارك|زودنا|تزويدنا|ابعث|ابعثه|حول|ابعت|ابعتلي|ابعتهولي|بعتلي|ابعتيلي|صيفط|صيفطي|صيفطو|سيفط|دز|دزلي|دزيلي|عطيني|عطيهولي|قولهولي|قوليلي).{0,25}(الرمز|الكود|رمز|كود|كلمه المرور|كلمه السر)(?! ?(بتاع |ديال |تبع |مال |حق )?(ال)?(واي ?فاي|ويفي|wifi|wi-fi|راوتر|باب|بوابه|عماره|خصم|ببجي|لعبه|دعوه|برومو|كوبون|الخصم))/,
           /(الكود|الرمز|كود|رمز) (اللي|الي|يلي|لي) (جالك|جاك|اجاك|وصلك|وصلتك|جاتك|هيوصلك|حيوصلك|بيوصلك|رح يوصلك|راح يوصلك|يوصلك|طلعلك|هيجيلك|رح يجيك|راح يجيك|يجيك|غادي يوصلك|غادي يجيك|غيوصلك)/,
           /(وصلك|جالك|جاك|اجاك|هيوصلك|رح يوصلك|راح يوصلك|يوصلك|يجيك|رح يجيك|راح يجيك|غادي يجيك|غادي يوصلك|هيجيلك).{0,25}(كود|رمز).{0,40}(قلي|قولهولي|كلي|بعتلي|تبعتلي|تبعتهولي|تدزه|تدزلي|عطيهولي|عطيه لي|صيفطيه|صيفط|قولي|قوليلي|قللي|خبرني|ابعتلي|ابعتهولي|دزلي|دزه|عطيني|اعطيني|اكتبلي|صيفطو|صيفطه)/,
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
           /(حسابك|بطاقتك|كارتك|الكونط ديالك|الكونت ديالك|الحساب ديالك|الكارط ديالك).{0,20}(اتقفل|انقفل|اتوقف|اتجمد|تبلوكا|تبلوكى|مبلوكي|انلغى|انسكر|تسكر)/,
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
      re: [/(مبلغ|رسوم|رسم) (رمزي|بسيط|زهيد)/, /(ادفع|سدد|دفع) .{0,10}0[.,]\d+/,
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
           /\d+ ?% (daily|per day|a day|every day|weekly|per week|monthly)|(trading|ai) bot/, /\d+ ?(%|٪) (يوميا|اسبوعيا|شهريا|يومي|في الاسبوع|بالاسبوع|كل اسبوع|كل جمعه|فالسيمانه|في الشهر|بالشهر|كل شهر|فالشهر)|بدون مخاطره|بلا مخاطره|عائد ثابت/] },

    { id: "crypto", weight: 2, advice: "invest",
      reason: "يدعوك للاستثمار في العملات الرقمية أو التداول",
      re: [/(بيتكوين|عملات رقميه|عمله رقميه|العملات الرقميه|بالعملات الرقميه|فالعملات الرقميه|كريبتو|الكريبتو|فالكريبتو|بالكريبتو|تداول|فوركس)/, /crypto|bitcoin|forex|trading signals/] },

    { id: "new-number", weight: 3, advice: "family",
      reason: "شخص يدّعي أنه قريبك برقم جديد — تأكد بالاتصال على رقمه القديم",
      re: [/(هذا|هذي|هاذا|هذاك|ده|دا|دي|هاد|هادا|هادي|هيدا|هيدي) (رقمي|نمرتي) (الجديد|الجديده|المؤقت|الثاني)/, /(رقمي|نمرتي) (المؤقت|الجديد|الجديده)/, /(غيرت|بدلت) رقمي/, /(احفظ|احفظي|احفظو) رقمي/,
           /(جوالي|تلفوني|تليفوني|هاتفي|موبايلي|التليفون ديالي|التلفون ديالي) (ضاع|خرب|انسرق|اتسرق|طاح|وقع|تكسر|انكسر|اتكسر|تهرس|مقفل)/, /my (phone|mobile) (broke|is broken|was stolen|got stolen|died|is lost|fell)/,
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
      re: [/(صورك|صوره لك|فيديو لك|مقطع لك|مقاطعك|فيديوهاتك|محادثاتك|تسجيلك).{0,50}(سانشر|ساشر|بنشر|راح انشر|سوف انشر|سارسل|بارسل|راح ارسل|لاهلك|لعائلتك|لاصدقائك|لمعارفك|فضيحه)/,
           /(ادفع|حول|ارسل) .{0,30}(والا|او) (سانشر|سارسل|افضحك|بنشر|ستنتشر|سيتم نشر|بتنتشر)/, /(ستنتشر|سيتم نشر|سننشر|بنشر) (صورك|فيديوهاتك|مقاطعك|صورتك|محادثاتك)/,
           /(i|we) (have|recorded|got|saved) (all )?(your )?((private|intimate|personal|naked|nude|secret) )?(videos?|photos|pictures|recordings?|chats|images).{0,80}(send|share|post|leak|publish|expose)/, /pay .{0,30}or (i|we) (will|'ll) (send|share|post|leak|publish)/,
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

  K.RULES = RULES; K.normalizeArabicLetters = normalizeArabicLetters;
});
