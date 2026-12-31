/*
 * كاشف — نصوص الواجهة بكل اللغات
 * Kashif interface text in every language.
 *
 * Arabic reasons and advice come from engine.js. Other languages translate
 * them here by id. A missing text falls back to English, then Arabic.
 * {real}, {fake}, {host}, {tld}, {word}, {brand} are filled in by the app.
 *
 * Translations other than Arabic need review by native speakers — see CONTRIBUTING.md.
 */
(function (root) {
  "use strict";

  var I18N = {};

  // ------------------------------------------------------------------ Arabic
  I18N.ar = {
    name: "العربية", dir: "rtl",
    ui: {
      title: "كاشف — افحص رسائل الاحتيال",
      h1a: "وصلتك رسالة مشبوهة؟", h1b: "افحصها قبل أن تضغط.",
      lead: "الصق الرسالة أو ارفع صورتها أو صوّر رمز QR، وستعرف خلال ثانية هل تحمل علامات احتيال، ولماذا، وماذا تفعل.",
      privacy: "الفحص يتم على جهازك، ولا تُرسل رسالتك لأي مكان",
      label: "الرسالة المشبوهة", placeholder: "الصق نص الرسالة هنا…",
      check: "افحص الرسالة", paste: "لصق", shot: "صورة الشاشة", qr: "رمز QR",
      examplesLabel: "جرّب مثالًا:", ex: ["بطاقة موقوفة", "شحنة معلقة", "رمز بالخطأ", "رسالة عادية"],
      empty: "الصق الرسالة أولًا.", pasteEmpty: "الحافظة فارغة.",
      pasteDenied: "المتصفح لم يسمح باللصق التلقائي. اضغط مطولًا في المربع واختر لصق.",
      ocrPrep: "جاري تجهيز قارئ الصور… (أول مرة فقط قد تأخذ دقيقة)", ocrLoad: "جاري تحميل قارئ الصور…",
      ocrRead: "جاري قراءة الصورة…", ocrNone: "لم نجد نصًا واضحًا في الصورة. جرّب نسخ الرسالة ولصقها.",
      ocrDone: "قرأنا النص من الصورة. راجعه إن لزم، والنتيجة بالأسفل.",
      ocrFail: "تعذّرت قراءة الصورة هنا. انسخ نص الرسالة والصقه في المربع.",
      qrReading: "جاري قراءة رمز QR…", qrNone: "لم نجد رمز QR واضحًا في الصورة. صوّره من قريب وبإضاءة جيدة.",
      qrFail: "تعذّرت قراءة رمز QR هنا.", qrFound: "محتوى الرمز:",
      copied: "نُسخ التحذير. الصقه في قروب العائلة.", copyManual: "حدّد النص وانسخه يدويًا.",
      why: "لماذا؟", todo: "ماذا أفعل؟", whyMore: "علامات أخرى",
      metaDesc: "افحص رسائل SMS وواتساب المشبوهة مجانًا: الصق الرسالة أو صورتها أو رمز QR واعرف هل هي احتيال ولماذا وماذا تفعل. يعمل على جهازك ولا يرسل رسالتك لأي مكان.",
      phoneOnly: "هذا الرقم من {country}. يعرف كاشف بلد الرقم، لكنه لا يعرف صاحبه. لا تتصل إلا بالأرقام المكتوبة على بطاقتك أو في تطبيق بنكك أو في موقع رسمي.", reportBtn: "بلّغ عن هذه الرسالة", reportIntro: "هذا بلاغك. الأسماء والرموز والأرقام مخفية، والروابط لا تُفتح. راجعه واحذف أي شيء شخصي آخر قبل إرساله.", reportCopy: "انسخ البلاغ", reportMail: "أرسله بالبريد", reportWa: "أرسله في واتساب", reportGh: "بلّغ في GitHub", reportCopied: "تم النسخ. يمكنك لصقه في بريد أو رسالة أو بلاغ على GitHub.", alertsTitle: "جديد هذا الشهر", alertsNote: "أنواع احتيال تعلّم كاشف كشفها مؤخرًا.", alertsGuide: "اقرأ الدليل", chatNote: "تم فحص المحادثة كاملة: {n} رسائل من {k} أشخاص.",
      clickedQ: "ضغطت الرابط أو رددت عليها؟ هذا ما تفعله", clickedAsk: "ماذا حدث؟", caseLink: "فتحت الرابط فقط", caseCard: "أدخلت بيانات بطاقتي أو كلمة مرور", caseCode: "أرسلت رمز تحقق", caseMoney: "حوّلت مالًا", caseApp: "ثبّت تطبيقًا أو شاركت شاشتي", cases: {"link": ["أغلق الصفحة ولا تكتب فيها أي شيء.", "إن نُزّل ملف، احذفه دون أن تفتحه.", "إن لم تُدخل أي بيانات فالأغلب أنك بخير. راقب رسائل بنكك لبضعة أيام."], "card": ["اتصل ببنكك الآن على الرقم المكتوب على بطاقتك أو في تطبيقه الرسمي، واطلب إيقاف البطاقة وأي تحويلات.", "غيّر كلمة مرور الخدمات المصرفية، وأي حساب آخر يستخدم كلمة المرور نفسها.", "راجع عملياتك الأخيرة، ثم بلّغ عن الاحتيال (الأرقام في الأسفل)."], "code": ["إن كان رمز واتساب: افتح واتساب وسجّل رقمك من جديد لتستعيد حسابك، ثم فعّل التحقق بخطوتين من الإعدادات ← الحساب.", "أخبر عائلتك وأصدقاءك ألا يردوا على أي رسالة من حسابك تطلب مالًا.", "إن كان رمزًا من البنك: اتصل ببنكك الآن على الرقم المكتوب على بطاقتك."], "money": ["اتصل ببنكك فورًا واطلب إيقاف التحويل أو استرجاعه. كلما اتصلت أسرع زادت الفرصة.", "بلّغ الشرطة (الأرقام في الأسفل) ومعك إيصال التحويل ورقم المحتال والرسائل.", "تجاهل أي شخص يعرض استرجاع مالك مقابل رسوم، فهذا احتيال ثانٍ."], "app": ["افصل الإنترنت (وضع الطيران) وأوقف أي مشاركة للشاشة.", "احذف التطبيق من الإعدادات ← التطبيقات، ثم اتصل ببنكك من جوال آخر.", "غيّر كلمات المرور من جهاز آخر. وإن لم تكن متأكدًا من سلامة الجوال، احفظ صورك وأعد ضبطه."]}, clickedKeep: "احتفظ بالرسائل وصور الشاشة، فهي تساعد بنكك والشرطة.", hotTitle: "أين تبلّغ", hotlines: ["عُمان: شرطة عُمان السلطانية 80077444 (مجاني)", "الإمارات: شرطة دبي 901 أو منصة ecrime.ae، وفي أبوظبي خدمة «أمان» من شرطة أبوظبي، وفي باقي الإمارات خدمة الجرائم الإلكترونية في تطبيق وزارة الداخلية (MOI UAE)", "السعودية: بنكك أولًا، ثم بلاغ في أبشر أو تطبيق «كلنا أمن» أو مركز الشرطة. وأعد إرسال رسالة الاحتيال إلى 330330 لإيقاف رقم المرسل.", "قطر: الخط الساخن للجرائم الإلكترونية بوزارة الداخلية 66815757، أو تطبيق «مطراش»", "البحرين: الإدارة العامة لمكافحة الفساد والأمن الاقتصادي والإلكتروني 992", "الكويت: إدارة الجرائم الإلكترونية بوزارة الداخلية عبر واتساب 97283939", "في أي بلد آخر: خط الاحتيال في بنكك، ثم الشرطة المحلية"], shareKashif: "شارك كاشف", sendFamily: "أرسله لعائلتك", shareText: "أفحص الرسائل المشبوهة بكاشف قبل أن أضغط أي رابط. مجاني، ورسالتك لا تخرج من جوالك.", familyText: "أستخدم كاشف لأفحص الرسائل المشبوهة قبل أن أضغط أي رابط. مجاني، والرسائل لا تخرج من الجوال.\n\nأندرويد: افتح الرابط، اضغط «ثبّت التطبيق»، ثم اضغط مطولًا على أي رسالة ← مشاركة ← كاشف.\nآيفون: افتح الرابط في سفاري والصق أي رسالة لفحصها.\n\n{url}", tipShare: "في المرة القادمة لا داعي للنسخ: شارك الرسالة مباشرة مع كاشف.", fastTitle: "أسرع: افحص مباشرة من واتساب", fastBtn: "كيف؟", fastAndroid1: "اضغط «ثبّت التطبيق» أعلى هذه الصفحة مرة واحدة (أو القائمة ⋮ ← «إضافة إلى الشاشة الرئيسية»).", fastAndroid2: "في واتساب أو الرسائل، اضغط مطولًا على الرسالة ← مشاركة ← كاشف، وتظهر النتيجة فورًا.", fastIos1: "أضف اختصار «افحص بكاشف» مرة واحدة، ويستغرق نحو دقيقتين.", fastIos2: "ثم اضغط مطولًا على أي رسالة ← مشاركة ← «افحص بكاشف».", ocrStep: "الخطوة {n} من 3", ocrCheck: "فحص النص…", ocrCancel: "إلغاء", ocrCancelled: "تم الإيقاف. لم تُقرأ الصورة.", firstStep: "أول خطوة:", checkedWith: "فُحصت بكاشف", linksLabel: "الروابط في الرسالة", realLabel: "الموقع الحقيقي",
      noReasons: "لم نجد في الرسالة روابط مريبة أو طلبات بيانات أو أساليب ضغط معروفة.",
      warnWa: "حذّر عائلتك في واتساب", warnCopy: "انسخ التحذير",
      note: "كاشف يبحث عن علامات الاحتيال المعروفة، ولا يستطيع ضمان أن أي رسالة آمنة. إن شككت، تواصل مع الجهة من رقمها أو تطبيقها الرسمي.",
      howTitle: "ما الذي يكشفه؟",
      how: [["الروابط الخادعة", "يكشف الموقع الحقيقي المختبئ خلف الرابط، والروابط المختصرة والمقلّدة."],
            ["طلبات البيانات", "رمز التحقق، وكلمة المرور، وبيانات البطاقة."],
            ["أساليب الضغط", "المهل القصيرة، والتهديد بالإيقاف، والجوائز والغرامات."],
            ["رموز QR", "يخبرك أين سيأخذك الرمز قبل أن تفتحه."]],
      installSum: "ثبّته على جوالك ليصير مثل التطبيق",
      installAndroid: "أندرويد: افتح القائمة ⋮ في Chrome ثم \"إضافة إلى الشاشة الرئيسية\". بعدها تقدر تضغط مطولًا على أي رسالة ← مشاركة ← كاشف.",
      installIphone: "آيفون: افتح الموقع في Safari ← زر المشاركة ← \"إضافة إلى الشاشة الرئيسية\".",
      privSum: "هل يقرأ أحد رسائلي؟",
      privBody: "لا. الفحص كله يتم داخل متصفحك، حتى قراءة الصور ورموز QR، والصفحة لا تستطيع الاتصال إلا بموقع كاشف نفسه. لا يخرج شيء من جهازك إلا ما تختار مشاركته: زر «حذّر عائلتك في واتساب» يفتح واتساب بمقتطف قصير من الرسالة، بعد حذف الروابط وإخفاء الأرقام والأسماء. الكود مفتوح المصدر، ويقدر أي شخص أن يتحقق من ذلك.",
      footerFree: "كاشف — مجاني ومفتوح المصدر (رخصة MIT)", footerCode: "الكود على GitHub", footerReport: "أبلغ عن نمط احتيال جديد",
      langLabel: "اللغة"
    },
    levels: {
      danger: ["احتيال على الأغلب", "لا تضغط أي رابط ولا ترسل أي رمز أو بيانات."],
      suspicious: ["رسالة مشبوهة", "فيها علامات تدعو للحذر. تأكد من المرسل قبل أي خطوة."],
      unclear: ["لم نجد علامات احتيال واضحة", "هذا لا يعني أنها آمنة. إن طلبت منك مالًا أو بيانات، تأكد أولًا."]
    },
    warn: { intro: "تنبيه: وصلتني رسالة احتيال تقول:", dont: "لا تضغطوا أي رابط فيها ولا ترسلوا أي رمز.",
            site: "افحصوا أي رسالة مشبوهة مجانًا هنا:", removed: "[رابط محذوف]" },
    examples: [
      "عزيزي العميل، تم إيقاف بطاقتك البنكية. لتفعيلها خلال 24 ساعة اضغط هنا: bit.ly/3xYz",
      "شحنتك معلقة بسبب عنوان غير مكتمل. ادفع رسوم إعادة التوصيل 0.250 ر.ع عبر الرابط: https://omanpost.com.secure-pay.top/pay",
      "مرحبا، أرسلت لك رمز من 6 أرقام بالخطأ، ممكن ترسله لي؟",
      "السلام عليكم، العشاء الليلة عند بيت عمي الساعة 8"
    ]
  };

  // ------------------------------------------------------------------ English
  I18N.en = {
    name: "English", dir: "ltr",
    ui: {
      title: "Kashif — check scam messages",
      h1a: "Got a suspicious message?", h1b: "Check it before you tap.",
      lead: "Paste the message, upload a screenshot or photograph a QR code. In a second you'll know if it shows scam signs, why, and what to do.",
      privacy: "Checked on your device. Your message is never sent anywhere",
      label: "Suspicious message", placeholder: "Paste the message here…",
      check: "Check message", paste: "Paste", shot: "Screenshot", qr: "QR code",
      examplesLabel: "Try an example:", ex: ["Card blocked", "Parcel on hold", "Code by mistake", "Normal message"],
      empty: "Paste the message first.", pasteEmpty: "The clipboard is empty.",
      pasteDenied: "Your browser didn't allow pasting. Press and hold in the box and choose Paste.",
      ocrPrep: "Preparing the image reader… (the first time can take a minute)", ocrLoad: "Loading the image reader…",
      ocrRead: "Reading the image…", ocrNone: "No clear text found in the image. Try copying and pasting the message.",
      ocrDone: "Text read from the image. Check it if needed; the result is below.",
      ocrFail: "Couldn't read the image here. Copy the message text and paste it in the box.",
      qrReading: "Reading the QR code…", qrNone: "No clear QR code found. Take the photo closer and in good light.",
      qrFail: "Couldn't read the QR code here.", qrFound: "The code contains:",
      copied: "Warning copied. Paste it in your family group.", copyManual: "Select the text and copy it.",
      why: "Why?", todo: "What should I do?", whyMore: "Other signs",
      metaDesc: "Check suspicious SMS and WhatsApp messages for free: paste the message, a screenshot or a QR code and see whether it's a scam, why, and what to do. It runs on your phone and never sends your message anywhere.",
      phoneOnly: "This number is from {country}. Kashif can tell which country a number is from, but not who owns it. Only call numbers from your card, your bank's app or an official website.", reportBtn: "Report this message", reportIntro: "This is your report. Names, codes and numbers are already hidden, and links can't be tapped. Check it, and delete anything else personal before you send it.", reportCopy: "Copy the report", reportMail: "Send by email", reportWa: "Send on WhatsApp", reportGh: "Report on GitHub", reportCopied: "Copied. You can paste it into an email, a message or a GitHub report.", alertsTitle: "New this month", alertsNote: "Scam types Kashif learned to spot recently.", alertsGuide: "Read the guide", chatNote: "Checked as a whole conversation: {n} messages from {k} people.",
      clickedQ: "Already tapped the link or replied? Here's what to do", clickedAsk: "What happened?", caseLink: "I only opened the link", caseCard: "I entered my card details or a password", caseCode: "I sent a verification code", caseMoney: "I sent money", caseApp: "I installed an app or shared my screen", cases: {"link": ["Close the page and don't type anything into it.", "If a file downloaded, delete it without opening it.", "If you didn't enter anything, you are most likely fine. Watch your bank messages for a few days."], "card": ["Call your bank now on the number on your card or in its official app, and ask them to block the card and stop any transfers.", "Change your online-banking password, and any other account that uses the same password.", "Check your recent transactions, then report the scam (numbers below)."], "code": ["If it was a WhatsApp code: open WhatsApp and register your number again to get your account back, then turn on two-step verification in Settings → Account.", "Tell your family and friends not to answer messages from your account that ask for money.", "If it was a bank code: call your bank now on the number on your card."], "money": ["Call your bank right away and ask them to stop or recall the transfer. The sooner you call, the better the chance.", "Report it to the police (numbers below) with the transfer receipt, the scammer's number and the messages.", "Ignore anyone who offers to get your money back for a fee: that is a second scam."], "app": ["Turn off the internet (flight mode) and end any screen sharing.", "Uninstall the app in Settings → Apps, then call your bank from another phone.", "Change your passwords from a different device. If you're not sure the phone is clean, back up your photos and reset it."]}, clickedKeep: "Keep the messages and screenshots: they help your bank and the police.", hotTitle: "Where to report", hotlines: ["Oman: Royal Oman Police, 80077444 (free)", "UAE: Dubai Police 901 or ecrime.ae; Abu Dhabi Police: the Aman service; other emirates: the eCrimes service in the MOI UAE app", "Saudi Arabia: your bank first, then a police report (Absher, the Kollona Amn app or a police station). Forward the scam text to 330330 to block the sender.", "Qatar: Ministry of Interior cybercrime hotline 66815757, or the Metrash app", "Bahrain: Anti-Corruption and Economic and Electronic Security, 992", "Kuwait: Ministry of Interior cybercrime WhatsApp 97283939", "Elsewhere: your bank's fraud line, then your local police"], shareKashif: "Share Kashif", sendFamily: "Send to family", shareText: "I check suspicious messages with Kashif before I tap any link. It's free, and your message never leaves your phone.", familyText: "I use Kashif to check suspicious messages before tapping any link. It's free, and messages never leave your phone.\n\nAndroid: open the link, tap “Install app”, then press and hold any message → Share → Kashif.\niPhone: open the link in Safari and paste any message to check it.\n\n{url}", tipShare: "Next time, skip copying: share the message straight to Kashif.", fastTitle: "Faster: check straight from WhatsApp", fastBtn: "Show me how", fastAndroid1: "Tap “Install app” at the top of this page once (or ⋮ menu → “Add to Home screen”).", fastAndroid2: "In WhatsApp or Messages, press and hold the message → Share → Kashif. The result appears straight away.", fastIos1: "Add the “Check with Kashif” shortcut once. It takes about two minutes.", fastIos2: "Then press and hold any message → Share → “Check with Kashif”.", ocrStep: "Step {n} of 3", ocrCheck: "Checking the text…", ocrCancel: "Cancel", ocrCancelled: "Stopped. The image was not read.", firstStep: "First step:", checkedWith: "Checked with Kashif", linksLabel: "Links in the message", realLabel: "Real site",
      noReasons: "We found no suspicious links, requests for data or known pressure tactics.",
      warnWa: "Warn your family on WhatsApp", warnCopy: "Copy the warning",
      note: "Kashif looks for known scam signs and cannot guarantee that a message is safe. If in doubt, contact the organisation through its official number or app.",
      howTitle: "What does it detect?",
      how: [["Deceptive links", "Reveals the real site hidden behind a link, plus short and look-alike links."],
            ["Requests for data", "Verification codes, passwords and card details."],
            ["Pressure tactics", "Short deadlines, threats to block you, prizes and fines."],
            ["QR codes", "Tells you where a code leads before you open it."]],
      installSum: "Install it on your phone like an app",
      installAndroid: "Android: open the ⋮ menu in Chrome, then \"Add to Home screen\". Then press and hold any message → Share → Kashif.",
      installIphone: "iPhone: open the site in Safari → Share button → \"Add to Home Screen\".",
      privSum: "Does anyone read my messages?",
      privBody: "No. Everything is checked inside your browser, including images and QR codes, and the page can only connect to Kashif's own site. Nothing leaves your phone unless you choose to share it: “Warn your family on WhatsApp” opens WhatsApp with a short excerpt, with links removed and numbers and names hidden. The code is open source, so anyone can verify this.",
      footerFree: "Kashif — free and open source (MIT licence)", footerCode: "Code on GitHub", footerReport: "Report a new scam",
      langLabel: "Language"
    },
    levels: {
      danger: ["Most likely a scam", "Don't tap any link and don't send any code or details."],
      suspicious: ["Suspicious message", "It has warning signs. Verify the sender before doing anything."],
      unclear: ["No clear scam signs found", "That doesn't mean it's safe. If it asks for money or details, verify first."]
    },
    reasons: {
      "code-by-mistake": "Claims to have sent you a code by mistake and asks for it back — a known trick to steal WhatsApp accounts",
      "otp": "Asks for a verification code or password — no real organisation asks for these by message",
      "card": "Asks for your bank card details",
      "suspended": "Scares you with a blocked account or card so you act fast",
      "update-data": "Asks you to update your details or confirm your identity through a link",
      "urgency": "Rushes you with a short deadline so you don't think",
      "parcel": "Talks about a parcel on hold — one of the most common scams",
      "prize": "Says you won a prize you never entered",
      "fine": "Mentions a fine, violation or court case and asks you to pay through a link",
      "small-fee": "Asks for a very small amount — the real goal is your card details",
      "refund": "Promises a refund or compensation",
      "job": "Easy job with high daily pay — common in scams",
      "like-earn": "Promises money for likes, follows or simple tasks — the well-known task scam",
      "invest": "Promises guaranteed profits or quick investment returns",
      "crypto": "Invites you to invest in crypto or trading",
      "new-number": "Someone claims to be a relative with a new number — call their old number to check",
      "money": "Asks you to transfer money quickly",
      "gift-card": "Asks for gift cards or top-up cards — they can't be recovered once sent",
      "secrecy": "Asks you to keep it secret",
      "click": "Pushes you to tap a link",
      "generic-greeting": "Generic greeting without your name — real organisations know your name",
      "link-with-ask": "A link together with a request for data or money — the most dangerous combination",
      "relative-money": "A new number claiming to be a relative and asking for money — call their old number first",
      "real-code": "Looks like a normal verification code. If you didn't request it, someone may be trying to get into your account — never share it",
      "qr-dest": "This code opens «{real}» — make sure it belongs to whoever put up the code",
      "qr-dest-none": "This code doesn't contain a link",
      "link-short": "Short link ({host}) hides the real site",
      "link-ip": "The link is a number instead of a site name — real organisations don't use these",
      "link-punycode": "The site name uses disguised letters that look like other letters",
      "link-tld": "The site ending (.{tld}) is often used in scams",
      "link-bait": "The site name includes words like «{word}» to look official",
      "link-hyphens": "The site name has many hyphens, common in fake sites",
      "link-deep": "The site name is long with many parts to hide the real name",
      "link-http": "The link is not encrypted (http)",
      "link-at": "The link contains @ which hides the real site",
      "link-disguise": "The link starts with «{fake}» to look official, but the real site is «{real}»",
      "link-brand": "The site «{real}» imitates the name «{brand}» by adding other words"
    },
    advice: {
      "no-click": "Don't tap any link in the message and don't reply.",
      "official": "If it claims to be from a known organisation, contact them through their app or official number, not the message.",
      "otp-never": "Never send any code you receive to anyone, even a friend or relative.",
      "otp-2fa": "Turn on two-step verification in WhatsApp: Settings → Account → Two-step verification.",
      "card-never": "Never enter your card details in a link that came by message.",
      "bank-nolink": "Banks don't ask you to update details or reactivate through a link in a message.",
      "bank-call": "If you're worried, call your bank on the number on the back of your card.",
      "parcel-official": "Track your parcel on the courier's own website or app, not through the link.",
      "prize-nofee": "No real prize asks you to pay a fee or give card details to collect it.",
      "gov-official": "Pay fines and government fees only through official apps and websites.",
      "job-nopay": "A real job never asks you to pay or deposit money to start.",
      "invest-none": "There is no real investment with guaranteed profits. Don't transfer any money.",
      "family-call": "Call your relative on their old, known number before sending any money.",
      "qr-sticker": "Check that the QR code isn't a sticker placed over the original one, and that the site belongs to that organisation.",
      "qr-nopay": "Don't pay or enter details on a site opened from a QR code in a public place unless you're sure it's the official site.",
      "after-click": "If you tapped the link or entered details: call your bank now to block the card, and change your passwords."
    },
    warn: { intro: "Warning: I received a scam message that says:", dont: "Don't tap any link in it and don't send any code.",
            site: "Check any suspicious message for free here:", removed: "[link removed]" },
    examples: [
      "Dear customer, your bank card has been suspended. Reactivate it within 24 hours: bit.ly/3xYz",
      "Oman Post: your parcel is on hold. Pay the 0.250 OMR redelivery fee: https://omanpost.com.secure-pay.top/pay",
      "Hi, I sent you a 6-digit code by mistake, can you send it back to me?",
      "Dinner tonight at 8 at my uncle's house"
    ]
  };

  // ------------------------------------------------------------------ Urdu
  I18N.ur = {
    name: "اردو", dir: "rtl",
    ui: {
      title: "کاشف — فراڈ پیغامات چیک کریں",
      h1a: "مشکوک پیغام آیا ہے؟", h1b: "کلک کرنے سے پہلے چیک کریں۔",
      lead: "پیغام پیسٹ کریں، اسکرین شاٹ اپلوڈ کریں یا QR کوڈ کی تصویر لیں۔ ایک سیکنڈ میں پتہ چل جائے گا کہ اس میں فراڈ کی نشانیاں ہیں یا نہیں، کیوں، اور کیا کرنا ہے۔",
      privacy: "جانچ آپ کے فون پر ہوتی ہے، آپ کا پیغام کہیں نہیں بھیجا جاتا",
      label: "مشکوک پیغام", placeholder: "پیغام یہاں پیسٹ کریں…",
      check: "پیغام چیک کریں", paste: "پیسٹ", shot: "اسکرین شاٹ", qr: "QR کوڈ",
      examplesLabel: "مثال آزمائیں:", ex: ["کارڈ بند", "پارسل رکا ہوا", "غلطی سے کوڈ", "عام پیغام"],
      empty: "پہلے پیغام پیسٹ کریں۔", pasteEmpty: "کلپ بورڈ خالی ہے۔",
      pasteDenied: "براؤزر نے پیسٹ کی اجازت نہیں دی۔ خانے میں دیر تک دبائیں اور پیسٹ چنیں۔",
      ocrPrep: "تصویر پڑھنے والا تیار ہو رہا ہے… (پہلی بار ایک منٹ لگ سکتا ہے)", ocrLoad: "تصویر پڑھنے والا لوڈ ہو رہا ہے…",
      ocrRead: "تصویر پڑھی جا رہی ہے…", ocrNone: "تصویر میں واضح متن نہیں ملا۔ پیغام کاپی کر کے پیسٹ کریں۔",
      ocrDone: "تصویر سے متن پڑھ لیا گیا۔ ضرورت ہو تو دیکھ لیں، نتیجہ نیچے ہے۔",
      ocrFail: "یہاں تصویر نہیں پڑھی جا سکی۔ پیغام کا متن کاپی کر کے پیسٹ کریں۔",
      qrReading: "QR کوڈ پڑھا جا رہا ہے…", qrNone: "واضح QR کوڈ نہیں ملا۔ قریب سے اور اچھی روشنی میں تصویر لیں۔",
      qrFail: "یہاں QR کوڈ نہیں پڑھا جا سکا۔", qrFound: "کوڈ میں یہ ہے:",
      copied: "وارننگ کاپی ہو گئی۔ فیملی گروپ میں پیسٹ کریں۔", copyManual: "متن منتخب کر کے کاپی کریں۔",
      why: "کیوں؟", todo: "مجھے کیا کرنا چاہیے؟", whyMore: "دیگر علامات",
      metaDesc: "مشکوک SMS اور واٹس ایپ پیغامات مفت چیک کریں: پیغام، اسکرین شاٹ یا QR کوڈ ڈالیں اور جانیں کہ یہ فراڈ ہے یا نہیں، کیوں، اور کیا کرنا ہے۔ یہ آپ کے فون پر چلتا ہے اور آپ کا پیغام کہیں نہیں بھیجتا۔",
      phoneOnly: "یہ نمبر {country} کا ہے۔ کاشف نمبر کا ملک بتا سکتا ہے، مالک نہیں۔ صرف وہی نمبر ملائیں جو آپ کے کارڈ، بینک کی ایپ یا سرکاری ویب سائٹ پر ہوں۔", reportBtn: "اس پیغام کی رپورٹ کریں", reportIntro: "یہ آپ کی رپورٹ ہے۔ نام، کوڈ اور نمبر پہلے ہی چھپا دیے گئے ہیں اور لنک کھل نہیں سکتے۔ بھیجنے سے پہلے اسے دیکھیں اور کوئی اور ذاتی چیز ہٹا دیں۔", reportCopy: "رپورٹ کاپی کریں", reportMail: "ای میل سے بھیجیں", reportWa: "واٹس ایپ پر بھیجیں", reportGh: "GitHub پر رپورٹ کریں", reportCopied: "کاپی ہو گئی۔ اسے ای میل، پیغام یا GitHub رپورٹ میں چسپاں کر سکتے ہیں۔", alertsTitle: "اس مہینے نیا", alertsNote: "فراڈ کی وہ قسمیں جنہیں کاشف نے حال ہی میں پہچاننا سیکھا۔", alertsGuide: "گائیڈ پڑھیں", chatNote: "پوری گفتگو چیک کی گئی: {k} لوگوں کے {n} پیغامات۔",
      clickedQ: "لنک کھول لیا یا جواب دے دیا؟ اب یہ کریں", clickedAsk: "کیا ہوا؟", caseLink: "میں نے صرف لنک کھولا", caseCard: "میں نے کارڈ کی تفصیلات یا پاس ورڈ ڈال دیا", caseCode: "میں نے تصدیقی کوڈ بھیج دیا", caseMoney: "میں نے پیسے بھیج دیے", caseApp: "میں نے کوئی ایپ انسٹال کی یا اسکرین شیئر کی", cases: {"link": ["صفحہ بند کر دیں اور اس میں کچھ نہ لکھیں۔", "اگر کوئی فائل ڈاؤن لوڈ ہوئی ہے تو اسے کھولے بغیر ڈیلیٹ کر دیں۔", "اگر آپ نے کچھ نہیں ڈالا تو زیادہ امکان ہے کہ آپ محفوظ ہیں۔ چند دن اپنے بینک کے پیغامات پر نظر رکھیں۔"], "card": ["ابھی اپنے کارڈ پر لکھے نمبر یا بینک کی سرکاری ایپ سے بینک کو کال کریں، اور کارڈ اور ہر ٹرانسفر بند کرنے کا کہیں۔", "آن لائن بینکنگ کا پاس ورڈ بدلیں، اور ہر وہ اکاؤنٹ بھی جس میں یہی پاس ورڈ ہے۔", "حالیہ لین دین چیک کریں، پھر دھوکہ دہی کی رپورٹ کریں (نمبر نیچے ہیں)۔"], "code": ["اگر واٹس ایپ کا کوڈ تھا: واٹس ایپ کھولیں اور اپنا نمبر دوبارہ رجسٹر کر کے اکاؤنٹ واپس لیں، پھر Settings ← Account میں دو مرحلہ تصدیق آن کریں۔", "گھر والوں اور دوستوں کو بتائیں کہ آپ کے اکاؤنٹ سے پیسے مانگنے والے پیغام کا جواب نہ دیں۔", "اگر بینک کا کوڈ تھا: ابھی کارڈ پر لکھے نمبر پر بینک کو کال کریں۔"], "money": ["فوراً بینک کو کال کریں اور ٹرانسفر روکنے یا واپس لینے کا کہیں۔ جتنی جلدی کال کریں، اتنا بہتر موقع۔", "پولیس کو رپورٹ کریں (نمبر نیچے ہیں)، ساتھ ٹرانسفر کی رسید، دھوکہ باز کا نمبر اور پیغامات رکھیں۔", "جو فیس لے کر پیسے واپس دلانے کی پیشکش کرے اسے نظر انداز کریں: یہ دوسرا فراڈ ہے۔"], "app": ["انٹرنیٹ بند کریں (فلائٹ موڈ) اور اسکرین شیئرنگ ختم کریں۔", "Settings ← Apps سے ایپ ان انسٹال کریں، پھر کسی دوسرے فون سے بینک کو کال کریں۔", "دوسرے آلے سے اپنے پاس ورڈ بدلیں۔ اگر یقین نہ ہو کہ فون محفوظ ہے تو تصاویر کا بیک اپ لے کر فون ری سیٹ کریں۔"]}, clickedKeep: "پیغامات اور اسکرین شاٹس سنبھال کر رکھیں: یہ بینک اور پولیس کی مدد کرتے ہیں۔", hotTitle: "کہاں رپورٹ کریں", hotlines: ["عمان: رائل عمان پولیس 80077444 (مفت)", "متحدہ عرب امارات: دبئی پولیس 901 یا ecrime.ae؛ ابوظہبی پولیس: Aman سروس؛ دیگر امارات: MOI UAE ایپ میں eCrimes سروس", "سعودی عرب: پہلے اپنا بینک، پھر پولیس رپورٹ (ابشر، Kollona Amn ایپ یا پولیس اسٹیشن)۔ بھیجنے والے کو بلاک کروانے کے لیے فراڈ کا پیغام 330330 پر فارورڈ کریں۔", "قطر: وزارت داخلہ کی سائبر کرائم ہاٹ لائن 66815757، یا Metrash ایپ", "بحرین: انسداد بدعنوانی اور اقتصادی و الیکٹرانک سیکیورٹی 992", "کویت: وزارت داخلہ سائبر کرائم واٹس ایپ 97283939", "کہیں اور: اپنے بینک کی فراڈ لائن، پھر مقامی پولیس"], shareKashif: "کاشف شیئر کریں", sendFamily: "فیملی کو بھیجیں", shareText: "میں کوئی بھی لنک دبانے سے پہلے مشکوک پیغامات کاشف سے چیک کرتا ہوں۔ یہ مفت ہے، اور پیغام آپ کے فون سے باہر نہیں جاتا۔", familyText: "میں لنک دبانے سے پہلے مشکوک پیغامات کاشف سے چیک کرتا ہوں۔ یہ مفت ہے، اور پیغامات فون سے باہر نہیں جاتے۔\n\nاینڈرائیڈ: لنک کھولیں، «ایپ انسٹال کریں» دبائیں، پھر کسی بھی پیغام کو دبا کر رکھیں ← Share ← Kashif۔\nآئی فون: لنک Safari میں کھولیں اور کوئی بھی پیغام چسپاں کر کے چیک کریں۔\n\n{url}", tipShare: "اگلی بار کاپی کرنے کی ضرورت نہیں: پیغام سیدھا کاشف کو شیئر کریں۔", fastTitle: "زیادہ تیز: سیدھا واٹس ایپ سے چیک کریں", fastBtn: "طریقہ دکھائیں", fastAndroid1: "اس صفحے کے اوپر «ایپ انسٹال کریں» ایک بار دبائیں (یا ⋮ مینو ← «Add to Home screen»)۔", fastAndroid2: "واٹس ایپ یا میسجز میں پیغام کو دبا کر رکھیں ← Share ← Kashif۔ نتیجہ فوراً آ جاتا ہے۔", fastIos1: "«Check with Kashif» شارٹ کٹ ایک بار شامل کریں۔ اس میں تقریباً دو منٹ لگتے ہیں۔", fastIos2: "پھر کسی بھی پیغام کو دبا کر رکھیں ← Share ← «Check with Kashif»۔", ocrStep: "مرحلہ {n} از 3", ocrCheck: "متن چیک ہو رہا ہے…", ocrCancel: "منسوخ کریں", ocrCancelled: "روک دیا گیا۔ تصویر نہیں پڑھی گئی۔", firstStep: "پہلا قدم:", checkedWith: "کاشف سے جانچا گیا", linksLabel: "پیغام میں لنکس", realLabel: "اصل ویب سائٹ",
      noReasons: "ہمیں مشکوک لنک، معلومات کی درخواست یا دباؤ کے معروف طریقے نہیں ملے۔",
      warnWa: "واٹس ایپ پر فیملی کو خبردار کریں", warnCopy: "وارننگ کاپی کریں",
      note: "کاشف فراڈ کی معروف نشانیاں ڈھونڈتا ہے اور یہ ضمانت نہیں دے سکتا کہ کوئی پیغام محفوظ ہے۔ شک ہو تو ادارے سے اس کے سرکاری نمبر یا ایپ کے ذریعے رابطہ کریں۔",
      howTitle: "یہ کیا پکڑتا ہے؟",
      how: [["دھوکے والے لنک", "لنک کے پیچھے چھپی اصل ویب سائٹ، مختصر اور نقلی لنک۔"],
            ["معلومات کی درخواست", "تصدیقی کوڈ، پاس ورڈ اور کارڈ کی تفصیلات۔"],
            ["دباؤ کے طریقے", "کم وقت کی مہلت، اکاؤنٹ بند کرنے کی دھمکی، انعام اور جرمانے۔"],
            ["QR کوڈ", "کھولنے سے پہلے بتاتا ہے کہ کوڈ کہاں لے جائے گا۔"]],
      installSum: "اسے فون پر ایپ کی طرح انسٹال کریں",
      installAndroid: "اینڈرائیڈ: Chrome میں ⋮ مینو کھولیں، پھر \"Add to Home screen\"۔ اس کے بعد کسی بھی پیغام کو دیر تک دبائیں ← شیئر ← کاشف۔",
      installIphone: "آئی فون: Safari میں سائٹ کھولیں ← شیئر بٹن ← \"Add to Home Screen\"۔",
      privSum: "کیا کوئی میرے پیغامات پڑھتا ہے؟",
      privBody: "نہیں۔ سب کچھ آپ کے براؤزر میں چیک ہوتا ہے، تصویریں اور QR کوڈ بھی، اور یہ صفحہ صرف کاشف کی اپنی ویب سائٹ سے جڑ سکتا ہے۔ آپ کے فون سے کچھ باہر نہیں جاتا جب تک آپ خود شیئر نہ کریں: «واٹس ایپ پر فیملی کو خبردار کریں» واٹس ایپ میں پیغام کا ایک مختصر حصہ کھولتا ہے، جس میں لنک ہٹا دیے جاتے ہیں اور نمبر اور نام چھپا دیے جاتے ہیں۔ کوڈ اوپن سورس ہے، کوئی بھی اس کی تصدیق کر سکتا ہے۔",
      footerFree: "کاشف — مفت اور اوپن سورس (MIT لائسنس)", footerCode: "GitHub پر کوڈ", footerReport: "نئے فراڈ کی اطلاع دیں",
      langLabel: "زبان"
    },
    levels: {
      danger: ["غالباً فراڈ ہے", "کسی لنک پر کلک نہ کریں اور کوئی کوڈ یا معلومات نہ بھیجیں۔"],
      suspicious: ["مشکوک پیغام", "اس میں خطرے کی نشانیاں ہیں۔ کچھ بھی کرنے سے پہلے بھیجنے والے کی تصدیق کریں۔"],
      unclear: ["فراڈ کی واضح نشانیاں نہیں ملیں", "اس کا مطلب یہ نہیں کہ یہ محفوظ ہے۔ اگر پیسے یا معلومات مانگے تو پہلے تصدیق کریں۔"]
    },
    reasons: {
      "code-by-mistake": "دعویٰ کرتا ہے کہ غلطی سے کوڈ بھیج دیا اور واپس مانگتا ہے — واٹس ایپ اکاؤنٹ چرانے کی معروف چال",
      "otp": "تصدیقی کوڈ یا پاس ورڈ مانگتا ہے — کوئی اصلی ادارہ پیغام میں یہ نہیں مانگتا",
      "card": "آپ کے بینک کارڈ کی تفصیلات مانگتا ہے",
      "suspended": "اکاؤنٹ یا کارڈ بند ہونے کا ڈر دکھاتا ہے تاکہ آپ جلدی کریں",
      "update-data": "لنک کے ذریعے معلومات اپڈیٹ کرنے یا شناخت کی تصدیق کا کہتا ہے",
      "urgency": "کم وقت دے کر جلدی کرواتا ہے تاکہ آپ سوچ نہ سکیں",
      "parcel": "رکے ہوئے پارسل کی بات کرتا ہے — سب سے عام فراڈ میں سے ایک",
      "prize": "ایسے انعام کی خبر دیتا ہے جس میں آپ نے حصہ ہی نہیں لیا",
      "fine": "جرمانے، خلاف ورزی یا مقدمے کا ذکر کر کے لنک سے ادائیگی مانگتا ہے",
      "small-fee": "بہت چھوٹی رقم مانگتا ہے — اصل مقصد آپ کے کارڈ کی تفصیلات ہیں",
      "refund": "رقم واپسی یا معاوضے کا وعدہ کرتا ہے",
      "job": "آسان کام اور زیادہ روزانہ آمدنی — فراڈ میں عام",
      "like-earn": "لائک، فالو یا آسان کاموں کے بدلے پیسوں کا وعدہ — مشہور ٹاسک فراڈ",
      "invest": "یقینی منافع یا جلد سرمایہ کاری کے فائدے کا وعدہ کرتا ہے",
      "crypto": "کرپٹو یا ٹریڈنگ میں سرمایہ کاری کی دعوت دیتا ہے",
      "new-number": "کوئی نئے نمبر سے رشتہ دار ہونے کا دعویٰ کرتا ہے — تصدیق کے لیے پرانے نمبر پر کال کریں",
      "money": "جلدی پیسے بھیجنے کا کہتا ہے",
      "gift-card": "گفٹ کارڈ یا ری چارج کارڈ مانگتا ہے — بھیجنے کے بعد واپس نہیں ملتے",
      "secrecy": "بات راز رکھنے کا کہتا ہے",
      "click": "لنک پر کلک کرنے پر زور دیتا ہے",
      "generic-greeting": "آپ کے نام کے بغیر عام سلام — اصلی ادارے آپ کا نام جانتے ہیں",
      "link-with-ask": "لنک کے ساتھ معلومات یا پیسوں کی درخواست — سب سے خطرناک ملاپ",
      "relative-money": "نیا نمبر، رشتہ دار ہونے کا دعویٰ اور پیسوں کی مانگ — پہلے پرانے نمبر پر کال کریں",
      "real-code": "عام تصدیقی کوڈ لگتا ہے۔ اگر آپ نے نہیں مانگا تو شاید کوئی آپ کے اکاؤنٹ میں گھسنے کی کوشش کر رہا ہے — کسی کو نہ دیں",
      "qr-dest": "یہ کوڈ «{real}» کھولتا ہے — یقین کر لیں کہ یہ اسی ادارے کی ہے جس نے کوڈ لگایا",
      "qr-dest-none": "اس کوڈ میں کوئی لنک نہیں",
      "link-short": "مختصر لنک ({host}) اصل ویب سائٹ چھپاتا ہے",
      "link-ip": "لنک میں ویب سائٹ کے نام کی جگہ نمبر ہے — اصلی ادارے ایسا نہیں کرتے",
      "link-punycode": "ویب سائٹ کے نام میں ایسے حروف ہیں جو دوسرے حروف جیسے دکھتے ہیں",
      "link-tld": "ویب سائٹ کا آخری حصہ (.{tld}) فراڈ میں زیادہ استعمال ہوتا ہے",
      "link-bait": "ویب سائٹ کے نام میں «{word}» جیسے الفاظ ہیں تاکہ سرکاری لگے",
      "link-hyphens": "ویب سائٹ کے نام میں بہت سے ڈیش ہیں، جو نقلی سائٹس میں عام ہے",
      "link-deep": "ویب سائٹ کا نام لمبا اور کئی حصوں میں ہے تاکہ اصل نام چھپ جائے",
      "link-http": "لنک محفوظ نہیں (http)",
      "link-at": "لنک میں @ ہے جو اصل ویب سائٹ چھپاتا ہے",
      "link-disguise": "لنک «{fake}» سے شروع ہوتا ہے تاکہ سرکاری لگے، لیکن اصل ویب سائٹ «{real}» ہے",
      "link-brand": "ویب سائٹ «{real}» دوسرے الفاظ جوڑ کر «{brand}» کے نام کی نقل کرتی ہے"
    },
    advice: {
      "no-click": "پیغام میں کسی لنک پر کلک نہ کریں اور جواب نہ دیں۔",
      "official": "اگر کسی معروف ادارے کا ہونے کا دعویٰ ہو تو اس کی ایپ یا سرکاری نمبر سے رابطہ کریں، پیغام سے نہیں۔",
      "otp-never": "آنے والا کوئی بھی کوڈ کسی کو نہ بھیجیں، چاہے دوست یا رشتہ دار ہو۔",
      "otp-2fa": "واٹس ایپ میں دو مرحلہ تصدیق آن کریں: سیٹنگز ← اکاؤنٹ ← ٹو اسٹیپ ویریفیکیشن۔",
      "card-never": "پیغام میں آئے کسی لنک پر اپنے کارڈ کی تفصیلات نہ لکھیں۔",
      "bank-nolink": "بینک پیغام کے لنک سے معلومات اپڈیٹ یا اکاؤنٹ دوبارہ چالو کرنے کا نہیں کہتے۔",
      "bank-call": "فکر ہو تو کارڈ کے پیچھے لکھے نمبر پر بینک کو کال کریں۔",
      "parcel-official": "پارسل کو کورئیر کمپنی کی اپنی ویب سائٹ یا ایپ سے ٹریک کریں، لنک سے نہیں۔",
      "prize-nofee": "کوئی اصلی انعام وصول کرنے کے لیے فیس یا کارڈ کی تفصیلات نہیں مانگتا۔",
      "gov-official": "جرمانے اور سرکاری فیس صرف سرکاری ایپس اور ویب سائٹس سے ادا کریں۔",
      "job-nopay": "اصلی نوکری شروع کرنے کے لیے کبھی پیسے جمع کرانے کا نہیں کہتی۔",
      "invest-none": "یقینی منافع والی کوئی اصلی سرمایہ کاری نہیں ہوتی۔ کوئی رقم نہ بھیجیں۔",
      "family-call": "پیسے بھیجنے سے پہلے رشتہ دار کو اس کے پرانے معروف نمبر پر کال کریں۔",
      "qr-sticker": "دیکھ لیں کہ QR کوڈ اصل کوڈ کے اوپر چپکایا گیا اسٹیکر نہ ہو، اور ویب سائٹ اسی ادارے کی ہو۔",
      "qr-nopay": "عوامی جگہ کے QR کوڈ سے کھلی سائٹ پر ادائیگی یا معلومات نہ دیں، جب تک یقین نہ ہو کہ یہ سرکاری سائٹ ہے۔",
      "after-click": "اگر لنک کھولا یا معلومات دے دیں: فوراً بینک کو کال کر کے کارڈ بند کروائیں اور پاس ورڈ بدلیں۔"
    },
    warn: { intro: "خبردار: مجھے ایک فراڈ پیغام آیا ہے جس میں لکھا ہے:", dont: "اس کے کسی لنک پر کلک نہ کریں اور کوئی کوڈ نہ بھیجیں۔",
            site: "کوئی بھی مشکوک پیغام یہاں مفت چیک کریں:", removed: "[لنک ہٹا دیا گیا]" }
  };

  // ------------------------------------------------------------------ Hindi
  I18N.hi = {
    name: "हिन्दी", dir: "ltr",
    ui: {
      title: "काशिफ़ — धोखाधड़ी वाले मैसेज जाँचें",
      h1a: "कोई संदिग्ध मैसेज आया है?", h1b: "क्लिक करने से पहले जाँचें।",
      lead: "मैसेज पेस्ट करें, स्क्रीनशॉट अपलोड करें या QR कोड की फोटो लें। एक सेकंड में पता चलेगा कि इसमें धोखाधड़ी के संकेत हैं या नहीं, क्यों, और क्या करना है।",
      privacy: "जाँच आपके फ़ोन पर होती है, आपका मैसेज कहीं नहीं भेजा जाता",
      label: "संदिग्ध मैसेज", placeholder: "मैसेज यहाँ पेस्ट करें…",
      check: "मैसेज जाँचें", paste: "पेस्ट", shot: "स्क्रीनशॉट", qr: "QR कोड",
      examplesLabel: "उदाहरण आज़माएँ:", ex: ["कार्ड बंद", "पार्सल रुका", "गलती से कोड", "सामान्य मैसेज"],
      empty: "पहले मैसेज पेस्ट करें।", pasteEmpty: "क्लिपबोर्ड खाली है।",
      pasteDenied: "ब्राउज़र ने पेस्ट की अनुमति नहीं दी। बॉक्स में देर तक दबाएँ और पेस्ट चुनें।",
      ocrPrep: "इमेज रीडर तैयार हो रहा है… (पहली बार एक मिनट लग सकता है)", ocrLoad: "इमेज रीडर लोड हो रहा है…",
      ocrRead: "इमेज पढ़ी जा रही है…", ocrNone: "इमेज में साफ़ टेक्स्ट नहीं मिला। मैसेज कॉपी करके पेस्ट करें।",
      ocrDone: "इमेज से टेक्स्ट पढ़ लिया। ज़रूरत हो तो देख लें, नतीजा नीचे है।",
      ocrFail: "यहाँ इमेज नहीं पढ़ी जा सकी। मैसेज का टेक्स्ट कॉपी करके पेस्ट करें।",
      qrReading: "QR कोड पढ़ा जा रहा है…", qrNone: "साफ़ QR कोड नहीं मिला। पास से और अच्छी रोशनी में फोटो लें।",
      qrFail: "यहाँ QR कोड नहीं पढ़ा जा सका।", qrFound: "कोड में यह है:",
      copied: "चेतावनी कॉपी हो गई। फैमिली ग्रुप में पेस्ट करें।", copyManual: "टेक्स्ट चुनकर कॉपी करें।",
      why: "क्यों?", todo: "मुझे क्या करना चाहिए?", whyMore: "अन्य संकेत",
      metaDesc: "संदिग्ध SMS और WhatsApp मैसेज मुफ़्त में जाँचें: मैसेज, स्क्रीनशॉट या QR कोड डालें और जानें कि यह ठगी है या नहीं, क्यों, और क्या करें। यह आपके फ़ोन पर चलता है और आपका मैसेज कहीं नहीं भेजता।",
      phoneOnly: "यह नंबर {country} का है। काशिफ़ यह बता सकता है कि नंबर किस देश का है, पर यह नहीं कि वह किसका है। सिर्फ़ वही नंबर मिलाएँ जो आपके कार्ड, बैंक के ऐप या आधिकारिक वेबसाइट पर हों।", reportBtn: "इस मैसेज की रिपोर्ट करें", reportIntro: "यह आपकी रिपोर्ट है। नाम, कोड और नंबर पहले से छिपे हैं और लिंक खुल नहीं सकते। भेजने से पहले इसे देखें और कोई और निजी चीज़ हटा दें।", reportCopy: "रिपोर्ट कॉपी करें", reportMail: "ईमेल से भेजें", reportWa: "WhatsApp पर भेजें", reportGh: "GitHub पर रिपोर्ट करें", reportCopied: "कॉपी हो गया। इसे ईमेल, मैसेज या GitHub रिपोर्ट में पेस्ट कर सकते हैं।", alertsTitle: "इस महीने नया", alertsNote: "ठगी के वे तरीके जिन्हें काशिफ़ ने हाल ही में पहचानना सीखा।", alertsGuide: "गाइड पढ़ें", chatNote: "पूरी बातचीत जाँची गई: {k} लोगों के {n} मैसेज।",
      clickedQ: "लिंक खोल लिया या जवाब दे दिया? अब यह करें", clickedAsk: "क्या हुआ?", caseLink: "मैंने सिर्फ़ लिंक खोला", caseCard: "मैंने कार्ड की जानकारी या पासवर्ड डाल दिया", caseCode: "मैंने वेरिफ़िकेशन कोड भेज दिया", caseMoney: "मैंने पैसे भेज दिए", caseApp: "मैंने कोई ऐप इंस्टॉल किया या स्क्रीन शेयर की", cases: {"link": ["पेज बंद करें और उसमें कुछ भी न लिखें।", "अगर कोई फ़ाइल डाउनलोड हुई है, तो उसे खोले बिना डिलीट करें।", "अगर आपने कुछ नहीं डाला, तो शायद कोई नुकसान नहीं हुआ। कुछ दिन बैंक के मैसेज पर नज़र रखें।"], "card": ["अभी अपने कार्ड पर लिखे नंबर या बैंक के आधिकारिक ऐप से बैंक को कॉल करें, और कार्ड ब्लॉक करने व सभी ट्रांसफ़र रोकने को कहें।", "ऑनलाइन बैंकिंग का पासवर्ड बदलें, और हर वह अकाउंट भी जिसमें यही पासवर्ड है।", "हाल के लेन-देन देखें, फिर धोखाधड़ी की रिपोर्ट करें (नंबर नीचे हैं)।"], "code": ["अगर WhatsApp का कोड था: WhatsApp खोलें और अपना नंबर फिर से रजिस्टर करके अकाउंट वापस लें, फिर Settings → Account में टू-स्टेप वेरिफ़िकेशन चालू करें।", "परिवार और दोस्तों को बताएँ कि आपके अकाउंट से पैसे माँगने वाले मैसेज का जवाब न दें।", "अगर बैंक का कोड था: अभी कार्ड पर लिखे नंबर पर बैंक को कॉल करें।"], "money": ["तुरंत बैंक को कॉल करें और ट्रांसफ़र रोकने या वापस लेने को कहें। जितनी जल्दी कॉल करेंगे, पैसे बचने की उम्मीद उतनी ज़्यादा होगी।", "पुलिस को रिपोर्ट करें (नंबर नीचे हैं), साथ में ट्रांसफ़र की रसीद, ठग का नंबर और मैसेज रखें।", "जो फ़ीस लेकर पैसे वापस दिलाने की पेशकश करे, उसे अनदेखा करें: यह दूसरी ठगी है।"], "app": ["इंटरनेट बंद करें (फ़्लाइट मोड) और स्क्रीन शेयरिंग रोकें।", "Settings → Apps से ऐप अनइंस्टॉल करें, फिर किसी दूसरे फ़ोन से बैंक को कॉल करें।", "दूसरे डिवाइस से पासवर्ड बदलें। अगर फ़ोन के सुरक्षित होने पर शक हो, तो फ़ोटो का बैकअप लेकर फ़ोन रीसेट करें।"]}, clickedKeep: "मैसेज और स्क्रीनशॉट संभालकर रखें: ये बैंक और पुलिस की मदद करते हैं।", hotTitle: "कहाँ रिपोर्ट करें", hotlines: ["ओमान: रॉयल ओमान पुलिस 80077444 (मुफ़्त)", "यूएई: दुबई पुलिस 901 या ecrime.ae; अबू धाबी पुलिस: Aman सेवा; बाकी अमीरात: MOI UAE ऐप में eCrimes सेवा", "सऊदी अरब: पहले अपना बैंक, फिर पुलिस रिपोर्ट (Absher, Kollona Amn ऐप या पुलिस स्टेशन)। भेजने वाले को ब्लॉक कराने के लिए ठगी का मैसेज 330330 पर फ़ॉरवर्ड करें।", "क़तर: गृह मंत्रालय की साइबर क्राइम हॉटलाइन 66815757, या Metrash ऐप", "बहरीन: एंटी-करप्शन और आर्थिक व इलेक्ट्रॉनिक सुरक्षा 992", "कुवैत: गृह मंत्रालय साइबर क्राइम WhatsApp 97283939", "बाकी जगहों पर: पहले अपने बैंक की फ़्रॉड हेल्पलाइन, फिर स्थानीय पुलिस"], shareKashif: "काशिफ़ शेयर करें", sendFamily: "परिवार को भेजें", shareText: "कोई संदिग्ध मैसेज आए, तो लिंक दबाने से पहले उसे काशिफ़ से जाँच लें। यह मुफ़्त है, और आपका मैसेज फ़ोन से बाहर नहीं जाता।", familyText: "कोई संदिग्ध मैसेज आए, तो लिंक दबाने से पहले उसे काशिफ़ से जाँच लें। यह मुफ़्त है, और मैसेज फ़ोन से बाहर नहीं जाते।\n\nAndroid: लिंक खोलें, «ऐप इंस्टॉल करें» दबाएँ, फिर किसी भी मैसेज को दबाकर रखें → Share → Kashif।\niPhone: लिंक Safari में खोलें और कोई भी मैसेज पेस्ट करके जाँचें।\n\n{url}", tipShare: "अगली बार कॉपी करने की ज़रूरत नहीं: मैसेज सीधे काशिफ़ को शेयर करें।", fastTitle: "और तेज़: सीधे WhatsApp से जाँचें", fastBtn: "तरीका दिखाएँ", fastAndroid1: "इस पेज के ऊपर «ऐप इंस्टॉल करें» एक बार दबाएँ (या ⋮ मेन्यू → «Add to Home screen»)।", fastAndroid2: "WhatsApp या Messages में मैसेज को दबाकर रखें → Share → Kashif। नतीजा तुरंत दिखता है।", fastIos1: "«Check with Kashif» शॉर्टकट एक बार जोड़ें। इसमें लगभग दो मिनट लगते हैं।", fastIos2: "फिर किसी भी मैसेज को दबाकर रखें → Share → «Check with Kashif»।", ocrStep: "चरण {n} / 3", ocrCheck: "टेक्स्ट जाँचा जा रहा है…", ocrCancel: "रद्द करें", ocrCancelled: "रोक दिया गया। इमेज नहीं पढ़ी गई।", firstStep: "पहला कदम:", checkedWith: "काशिफ़ से जाँचा गया", linksLabel: "मैसेज में लिंक", realLabel: "असली वेबसाइट",
      noReasons: "हमें कोई संदिग्ध लिंक, जानकारी की माँग या दबाव के जाने-पहचाने तरीके नहीं मिले।",
      warnWa: "WhatsApp पर परिवार को सावधान करें", warnCopy: "चेतावनी कॉपी करें",
      note: "काशिफ़ धोखाधड़ी के जाने-पहचाने संकेत ढूँढता है और यह गारंटी नहीं दे सकता कि कोई मैसेज सुरक्षित है। शक हो तो संस्था से उसके आधिकारिक नंबर या ऐप से संपर्क करें।",
      howTitle: "यह क्या पकड़ता है?",
      how: [["धोखे वाले लिंक", "लिंक के पीछे छिपी असली वेबसाइट दिखाता है, और छोटे व नकली लिंक भी पकड़ता है।"],
            ["जानकारी की माँग", "वेरिफ़िकेशन कोड, पासवर्ड और कार्ड की जानकारी।"],
            ["दबाव के तरीके", "कम समय की मोहलत, अकाउंट बंद करने की धमकी, इनाम और जुर्माने।"],
            ["QR कोड", "खोलने से पहले बताता है कि कोड कहाँ ले जाएगा।"]],
      installSum: "इसे फ़ोन पर ऐप की तरह इंस्टॉल करें",
      installAndroid: "Android: Chrome में ⋮ मेन्यू खोलें, फिर \"Add to Home screen\"। उसके बाद किसी भी मैसेज को देर तक दबाएँ → शेयर → काशिफ़।",
      installIphone: "iPhone: Safari में साइट खोलें → शेयर बटन → \"Add to Home Screen\"।",
      privSum: "क्या कोई मेरे मैसेज पढ़ता है?",
      privBody: "नहीं। सब कुछ आपके ब्राउज़र में जाँचा जाता है, इमेज और QR कोड भी, और यह पेज सिर्फ़ काशिफ़ की अपनी साइट से जुड़ सकता है। आपके फ़ोन से कुछ भी बाहर नहीं जाता, जब तक आप ख़ुद शेयर न करें: «WhatsApp पर परिवार को सावधान करें» दबाने पर WhatsApp खुलता है, जिसमें मैसेज का सिर्फ़ एक छोटा हिस्सा लिखा होता है; उसमें से लिंक हटा दिए जाते हैं और नंबर व नाम छिपा दिए जाते हैं। कोड ओपन सोर्स है, इसलिए कोई भी इसे ख़ुद जाँच सकता है।",
      footerFree: "काशिफ़ — मुफ़्त और ओपन सोर्स (MIT लाइसेंस)", footerCode: "GitHub पर कोड", footerReport: "नई धोखाधड़ी की रिपोर्ट करें",
      langLabel: "भाषा"
    },
    levels: {
      danger: ["धोखाधड़ी होने की बहुत ज़्यादा आशंका", "किसी लिंक पर क्लिक न करें और कोई कोड या जानकारी न भेजें।"],
      suspicious: ["संदिग्ध मैसेज", "इसमें खतरे के संकेत हैं। कुछ भी करने से पहले भेजने वाले की पुष्टि करें।"],
      unclear: ["धोखाधड़ी के साफ़ संकेत नहीं मिले", "इसका मतलब यह नहीं कि यह सुरक्षित है। पैसे या जानकारी माँगे तो पहले पुष्टि करें।"]
    },
    reasons: {
      "code-by-mistake": "दावा करता है कि गलती से कोड भेज दिया और वापस माँगता है — WhatsApp अकाउंट चुराने की जानी-पहचानी चाल",
      "otp": "वेरिफ़िकेशन कोड या पासवर्ड माँगता है — कोई असली संस्था मैसेज में यह नहीं माँगती",
      "card": "आपके बैंक कार्ड की जानकारी माँगता है",
      "suspended": "अकाउंट या कार्ड बंद होने का डर दिखाता है ताकि आप जल्दी करें",
      "update-data": "लिंक से जानकारी अपडेट करने या पहचान की पुष्टि करने को कहता है",
      "urgency": "कम समय देकर जल्दबाज़ी कराता है ताकि आप सोच न सकें",
      "parcel": "रुके हुए पार्सल की बात करता है — यह ठगी के सबसे आम तरीकों में से एक है",
      "prize": "ऐसा इनाम जीतने की बात कहता है जिसके लिए आपने हिस्सा ही नहीं लिया",
      "fine": "जुर्माने, उल्लंघन या केस का ज़िक्र करके लिंक से भुगतान माँगता है",
      "small-fee": "बहुत छोटी रकम माँगता है — असली मकसद आपके कार्ड की जानकारी है",
      "refund": "रिफ़ंड या मुआवज़े का वादा करता है",
      "job": "आसान काम और रोज़ की मोटी कमाई का लालच — धोखाधड़ी में आम",
      "like-earn": "लाइक, फ़ॉलो या आसान कामों के बदले पैसे का वादा — यह जानी-पहचानी «टास्क» वाली ठगी है",
      "invest": "पक्के मुनाफ़े या निवेश पर जल्दी कमाई का वादा करता है",
      "crypto": "क्रिप्टो या ट्रेडिंग में निवेश का न्योता देता है",
      "new-number": "कोई नए नंबर से रिश्तेदार होने का दावा करता है — पुष्टि के लिए पुराने नंबर पर कॉल करें",
      "money": "जल्दी पैसे भेजने को कहता है",
      "gift-card": "गिफ़्ट कार्ड या रिचार्ज कार्ड माँगता है — भेजने के बाद वापस नहीं मिलते",
      "secrecy": "बात किसी को न बताने को कहता है",
      "click": "लिंक पर क्लिक करने के लिए ज़ोर देता है",
      "generic-greeting": "मैसेज में आपका नाम नहीं, सिर्फ़ आम संबोधन है — असली संस्थाएँ आपका नाम जानती हैं",
      "link-with-ask": "लिंक भी है और जानकारी या पैसे की माँग भी — दोनों साथ हों तो सबसे ज़्यादा ख़तरा होता है",
      "relative-money": "नया नंबर, रिश्तेदार होने का दावा और पैसे की माँग — पहले पुराने नंबर पर कॉल करें",
      "real-code": "सामान्य वेरिफ़िकेशन कोड लगता है। अगर आपने नहीं माँगा तो शायद कोई आपके अकाउंट में घुसने की कोशिश कर रहा है — किसी को न दें",
      "qr-dest": "यह कोड «{real}» खोलता है — पक्का करें कि यह साइट उसी की है जिसने कोड लगाया है",
      "qr-dest-none": "इस कोड में कोई लिंक नहीं है",
      "link-short": "छोटा लिंक ({host}) असली वेबसाइट छिपाता है",
      "link-ip": "लिंक में वेबसाइट के नाम की जगह नंबर है — असली संस्थाएँ ऐसा नहीं करतीं",
      "link-punycode": "वेबसाइट के नाम में ऐसे अक्षर हैं जो दूसरे अक्षरों जैसे दिखते हैं",
      "link-tld": "वेबसाइट का आख़िरी हिस्सा (.{tld}) धोखाधड़ी में ज़्यादा इस्तेमाल होता है",
      "link-bait": "वेबसाइट के नाम में «{word}» जैसे शब्द हैं ताकि आधिकारिक लगे",
      "link-hyphens": "वेबसाइट के नाम में कई डैश हैं, जो नकली साइटों में आम है",
      "link-deep": "वेबसाइट का नाम लंबा और कई हिस्सों में है ताकि असली नाम छिप जाए",
      "link-http": "लिंक सुरक्षित नहीं है (http)",
      "link-at": "लिंक में @ है जो असली वेबसाइट छिपाता है",
      "link-disguise": "लिंक «{fake}» से शुरू होता है ताकि आधिकारिक लगे, लेकिन असली वेबसाइट «{real}» है",
      "link-brand": "वेबसाइट «{real}» दूसरे शब्द जोड़कर «{brand}» के नाम की नकल करती है"
    },
    advice: {
      "no-click": "मैसेज में किसी लिंक पर क्लिक न करें और जवाब न दें।",
      "official": "अगर किसी जानी-मानी संस्था का होने का दावा हो, तो उसके ऐप या आधिकारिक नंबर से संपर्क करें, मैसेज से नहीं।",
      "otp-never": "आने वाला कोई भी कोड किसी को न भेजें, चाहे दोस्त या रिश्तेदार हो।",
      "otp-2fa": "WhatsApp में टू-स्टेप वेरिफ़िकेशन चालू करें: सेटिंग्स → अकाउंट → टू-स्टेप वेरिफ़िकेशन।",
      "card-never": "मैसेज में आए किसी लिंक पर अपने कार्ड की जानकारी न डालें।",
      "bank-nolink": "बैंक मैसेज के लिंक से जानकारी अपडेट करने या अकाउंट फिर से चालू करने को नहीं कहते।",
      "bank-call": "चिंता हो तो कार्ड के पीछे लिखे नंबर पर बैंक को कॉल करें।",
      "parcel-official": "पार्सल को कूरियर कंपनी की अपनी वेबसाइट या ऐप से ट्रैक करें, लिंक से नहीं।",
      "prize-nofee": "असली इनाम देने के लिए कोई फ़ीस या कार्ड की जानकारी नहीं माँगता।",
      "gov-official": "जुर्माने और सरकारी फ़ीस सिर्फ़ आधिकारिक ऐप और वेबसाइट से भरें।",
      "job-nopay": "असली नौकरी में काम शुरू करने के लिए कभी पैसे नहीं माँगे जाते।",
      "invest-none": "पक्के मुनाफ़े वाला कोई असली निवेश नहीं होता। कोई रकम न भेजें।",
      "family-call": "पैसे भेजने से पहले रिश्तेदार को उसके पुराने जाने-पहचाने नंबर पर कॉल करें।",
      "qr-sticker": "देख लें कि QR कोड असली कोड के ऊपर चिपकाया गया स्टिकर न हो, और वेबसाइट उसी संस्था की हो।",
      "qr-nopay": "सार्वजनिक जगह के QR कोड से खुली साइट पर भुगतान या जानकारी न दें, जब तक पक्का न हो कि यह आधिकारिक साइट है।",
      "after-click": "अगर लिंक खोला या जानकारी दे दी: तुरंत बैंक को कॉल करके कार्ड बंद करवाएँ और पासवर्ड बदलें।"
    },
    warn: { intro: "सावधान: मुझे एक धोखाधड़ी वाला मैसेज आया है जिसमें लिखा है:", dont: "इसके किसी लिंक पर क्लिक न करें और कोई कोड न भेजें।",
            site: "कोई भी संदिग्ध मैसेज यहाँ मुफ़्त जाँचें:", removed: "[लिंक हटाया गया]" }
  };

  // ------------------------------------------------------------------ Filipino
  I18N.tl = {
    name: "Filipino", dir: "ltr",
    ui: {
      title: "Kashif — suriin ang scam na mensahe",
      h1a: "May kahina-hinalang mensahe ka ba?", h1b: "Suriin muna bago mag-click.",
      lead: "I-paste ang mensahe, mag-upload ng screenshot o kunan ng litrato ang QR code. Sa isang segundo, malalaman mo kung may palatandaan ito ng scam, bakit, at ano ang gagawin.",
      privacy: "Sinusuri sa phone mo. Hindi ipinapadala kahit saan ang mensahe mo",
      label: "Kahina-hinalang mensahe", placeholder: "I-paste dito ang mensahe…",
      check: "Suriin ang mensahe", paste: "I-paste", shot: "Screenshot", qr: "QR code",
      examplesLabel: "Subukan ang halimbawa:", ex: ["Naka-block na card", "Naka-hold na parcel", "Code na nagkamali", "Normal na mensahe"],
      empty: "I-paste muna ang mensahe.", pasteEmpty: "Walang laman ang clipboard.",
      pasteDenied: "Hindi pinayagan ng browser ang pag-paste. Pindutin nang matagal ang kahon at piliin ang Paste.",
      ocrPrep: "Inihahanda ang image reader… (sa unang beses, maaaring umabot ng isang minuto)", ocrLoad: "Nilo-load ang image reader…",
      ocrRead: "Binabasa ang larawan…", ocrNone: "Walang malinaw na teksto sa larawan. Subukang kopyahin at i-paste ang mensahe.",
      ocrDone: "Nabasa ang teksto mula sa larawan. Tingnan kung kailangan; nasa ibaba ang resulta.",
      ocrFail: "Hindi mabasa ang larawan dito. Kopyahin ang teksto ng mensahe at i-paste sa kahon.",
      qrReading: "Binabasa ang QR code…", qrNone: "Walang malinaw na QR code. Kunan nang mas malapit at sa maliwanag na lugar.",
      qrFail: "Hindi mabasa ang QR code dito.", qrFound: "Laman ng code:",
      copied: "Nakopya ang babala. I-paste sa family group.", copyManual: "Piliin ang teksto at kopyahin.",
      why: "Bakit?", todo: "Ano ang dapat kong gawin?", whyMore: "Iba pang palatandaan",
      metaDesc: "Suriin nang libre ang kahina-hinalang SMS at WhatsApp: i-paste ang mensahe, screenshot o QR code at alamin kung scam ito, bakit, at ano ang gagawin. Tumatakbo ito sa phone mo at hindi ipinapadala kahit saan ang mensahe mo.",
      phoneOnly: "Ang numerong ito ay mula sa {country}. Natutukoy ng Kashif ang bansa ng numero, pero hindi kung kanino ito. Tawagan lang ang mga numerong nasa card mo, sa app ng bangko mo o sa opisyal na website.", reportBtn: "I-report ang mensaheng ito", reportIntro: "Ito ang report mo. Nakatago na ang mga pangalan, code at numero, at hindi mapipindot ang mga link. Suriin ito at burahin ang iba pang personal bago ipadala.", reportCopy: "Kopyahin ang report", reportMail: "Ipadala sa email", reportWa: "Ipadala sa WhatsApp", reportGh: "Mag-report sa GitHub", reportCopied: "Nakopya. Puwede mo itong i-paste sa email, mensahe o report sa GitHub.", alertsTitle: "Bago ngayong buwan", alertsNote: "Mga uri ng scam na kamakailan lang natutunang makita ng Kashif.", alertsGuide: "Basahin ang gabay", chatNote: "Sinuri bilang buong usapan: {n} mensahe mula sa {k} tao.",
      clickedQ: "Napindot mo na ang link o nakasagot ka na? Ito ang gagawin", clickedAsk: "Ano ang nangyari?", caseLink: "Binuksan ko lang ang link", caseCard: "Inilagay ko ang detalye ng card ko o isang password", caseCode: "Nagpadala ako ng verification code", caseMoney: "Nagpadala ako ng pera", caseApp: "Nag-install ako ng app o nag-share ng screen", cases: {"link": ["Isara ang page at huwag mag-type ng kahit ano roon.", "Kung may na-download na file, burahin ito nang hindi binubuksan.", "Kung wala kang inilagay, malamang ligtas ka. Bantayan ang mga mensahe ng bangko mo sa loob ng ilang araw."], "card": ["Tawagan agad ang bangko mo sa numerong nasa card o sa opisyal na app nito, at ipa-block ang card at ipahinto ang anumang transfer.", "Palitan ang password ng online banking, at ng iba pang account na may parehong password.", "Tingnan ang mga huling transaksyon, saka i-report ang scam (nasa ibaba ang mga numero)."], "code": ["Kung WhatsApp code: buksan ang WhatsApp at i-register muli ang numero mo para makuha ang account, saka i-on ang two-step verification sa Settings → Account.", "Sabihan ang pamilya at mga kaibigan na huwag sagutin ang mga mensahe mula sa account mo na humihingi ng pera.", "Kung code ng bangko: tawagan agad ang bangko sa numerong nasa card mo."], "money": ["Tawagan agad ang bangko at hilinging ihinto o bawiin ang transfer. Mas maaga, mas malaki ang tsansa.", "I-report sa pulis (nasa ibaba ang mga numero) dala ang resibo ng transfer, numero ng scammer at mga mensahe.", "Huwag pansinin ang sinumang nag-aalok na ibalik ang pera mo kapalit ng bayad: pangalawang scam iyon."], "app": ["Patayin ang internet (flight mode) at itigil ang anumang screen sharing.", "I-uninstall ang app sa Settings → Apps, saka tawagan ang bangko gamit ang ibang phone.", "Palitan ang mga password gamit ang ibang device. Kung hindi ka sigurado na malinis ang phone, i-back up ang mga larawan at i-reset ito."]}, clickedKeep: "Itago ang mga mensahe at screenshot: makakatulong ito sa bangko at sa pulis.", hotTitle: "Saan magre-report", hotlines: ["Oman: Royal Oman Police, 80077444 (libre)", "UAE: Dubai Police 901 o ecrime.ae; Abu Dhabi Police: ang Aman service; ibang emirate: eCrimes sa MOI UAE app", "Saudi Arabia: unahin ang bangko mo, saka mag-report sa pulis (Absher, Kollona Amn app o police station). I-forward ang scam text sa 330330 para ma-block ang nagpadala.", "Qatar: cybercrime hotline ng Ministry of Interior 66815757, o ang Metrash app", "Bahrain: Anti-Corruption and Economic and Electronic Security, 992", "Kuwait: cybercrime WhatsApp ng Ministry of Interior 97283939", "Sa ibang lugar: fraud line ng bangko mo, saka ang lokal na pulis"], shareKashif: "I-share ang Kashif", sendFamily: "Ipadala sa pamilya", shareText: "Sinusuri ko sa Kashif ang mga kahina-hinalang mensahe bago ko pindutin ang kahit anong link. Libre ito, at hindi lumalabas sa phone mo ang mensahe.", familyText: "Ginagamit ko ang Kashif para suriin ang mga kahina-hinalang mensahe bago pindutin ang anumang link. Libre ito, at hindi lumalabas sa phone ang mga mensahe.\n\nAndroid: buksan ang link, pindutin ang “I-install ang app”, saka pindutin nang matagal ang anumang mensahe → Share → Kashif.\niPhone: buksan ang link sa Safari at i-paste ang anumang mensahe para suriin.\n\n{url}", tipShare: "Sa susunod, hindi na kailangang kopyahin: i-share ang mensahe diretso sa Kashif.", fastTitle: "Mas mabilis: suriin diretso mula sa WhatsApp", fastBtn: "Ipakita kung paano", fastAndroid1: "Pindutin minsan ang “I-install ang app” sa itaas ng page na ito (o ⋮ menu → “Add to Home screen”).", fastAndroid2: "Sa WhatsApp o Messages, pindutin nang matagal ang mensahe → Share → Kashif. Lalabas agad ang resulta.", fastIos1: "Idagdag minsan ang shortcut na “Check with Kashif”. Mga dalawang minuto lang.", fastIos2: "Pagkatapos, pindutin nang matagal ang anumang mensahe → Share → “Check with Kashif”.", ocrStep: "Hakbang {n} ng 3", ocrCheck: "Sinusuri ang teksto…", ocrCancel: "Kanselahin", ocrCancelled: "Itinigil. Hindi nabasa ang larawan.", firstStep: "Unang hakbang:", checkedWith: "Sinuri gamit ang Kashif", linksLabel: "Mga link sa mensahe", realLabel: "Tunay na site",
      noReasons: "Wala kaming nakitang kahina-hinalang link, paghingi ng impormasyon o kilalang paraan ng pamimilit.",
      warnWa: "Babalaan ang pamilya sa WhatsApp", warnCopy: "Kopyahin ang babala",
      note: "Hinahanap ng Kashif ang mga kilalang palatandaan ng scam at hindi nito magagarantiya na ligtas ang isang mensahe. Kung may duda, kontakin ang organisasyon sa opisyal nitong numero o app.",
      howTitle: "Ano ang natutukoy nito?",
      how: [["Mapanlinlang na link", "Ipinapakita ang tunay na site sa likod ng link, pati maikli at gayang link."],
            ["Paghingi ng impormasyon", "Verification code, password at detalye ng card."],
            ["Pamimilit", "Maikling deadline, banta ng pag-block, premyo at multa."],
            ["QR code", "Sinasabi kung saan ka dadalhin ng code bago mo buksan."]],
      installSum: "I-install sa phone na parang app",
      installAndroid: "Android: buksan ang ⋮ menu sa Chrome, saka \"Add to Home screen\". Pagkatapos, pindutin nang matagal ang anumang mensahe → Share → Kashif.",
      installIphone: "iPhone: buksan ang site sa Safari → Share button → \"Add to Home Screen\".",
      privSum: "May nagbabasa ba ng mga mensahe ko?",
      privBody: "Wala. Lahat ay sinusuri sa loob ng browser mo, pati mga larawan at QR code, at sa sariling site lang ng Kashif puwedeng kumonekta ang page. Walang lumalabas sa phone mo maliban sa piliin mong i-share: binubuksan ng “Babalaan ang pamilya sa WhatsApp” ang WhatsApp na may maikling bahagi ng mensahe, tanggal ang mga link at nakatago ang mga numero at pangalan. Open source ang code kaya kahit sino ay puwedeng mag-verify.",
      footerFree: "Kashif — libre at open source (MIT licence)", footerCode: "Code sa GitHub", footerReport: "I-report ang bagong scam",
      langLabel: "Wika"
    },
    levels: {
      danger: ["Malamang scam ito", "Huwag mag-click ng anumang link at huwag magpadala ng code o detalye."],
      suspicious: ["Kahina-hinalang mensahe", "May mga babalang palatandaan. Tiyakin muna ang nagpadala bago kumilos."],
      unclear: ["Walang malinaw na palatandaan ng scam", "Hindi ibig sabihin na ligtas ito. Kung humihingi ng pera o detalye, tiyakin muna."]
    },
    reasons: {
      "code-by-mistake": "Sinasabing nagpadala ng code nang hindi sinasadya at hinihingi ito pabalik — kilalang paraan para nakawin ang WhatsApp account",
      "otp": "Humihingi ng verification code o password — walang tunay na organisasyon ang humihingi nito sa mensahe",
      "card": "Humihingi ng detalye ng bank card mo",
      "suspended": "Tinatakot ka na mabo-block ang account o card para magmadali ka",
      "update-data": "Pinapa-update ang detalye mo o pinapakumpirma ang pagkakakilanlan sa isang link",
      "urgency": "Minamadali ka sa maikling deadline para hindi ka makapag-isip",
      "parcel": "Tungkol sa naka-hold na parcel — isa sa pinakakaraniwang scam",
      "prize": "Sinasabing nanalo ka sa premyong hindi mo sinalihan",
      "fine": "Binabanggit ang multa, paglabag o kaso at pinapabayad sa link",
      "small-fee": "Napakaliit na halaga ang hinihingi — ang tunay na pakay ay ang detalye ng card mo",
      "refund": "Nangangako ng refund o kompensasyon",
      "job": "Madaling trabaho na may mataas na arawang kita — karaniwan sa scam",
      "like-earn": "Nangangako ng pera kapalit ng like, follow o simpleng task — kilalang task scam",
      "invest": "Nangangako ng siguradong kita o mabilis na balik ng puhunan",
      "crypto": "Inaanyayahan kang mag-invest sa crypto o trading",
      "new-number": "May nagpapanggap na kamag-anak gamit ang bagong numero — tawagan ang dati niyang numero para matiyak",
      "money": "Pinapadala ka agad ng pera",
      "gift-card": "Humihingi ng gift card o load card — hindi na maibabalik kapag naipadala",
      "secrecy": "Pinapalihim sa iyo",
      "click": "Pinipilit kang mag-click ng link",
      "generic-greeting": "Pangkalahatang bati na walang pangalan mo — alam ng tunay na organisasyon ang pangalan mo",
      "link-with-ask": "Link kasama ang paghingi ng detalye o pera — ang pinakamapanganib na kombinasyon",
      "relative-money": "Bagong numero, nagpapanggap na kamag-anak at humihingi ng pera — tawagan muna ang dati niyang numero",
      "real-code": "Mukhang normal na verification code. Kung hindi mo ito hiniling, may sumusubok na pumasok sa account mo — huwag itong ibigay kaninuman",
      "qr-dest": "Binubuksan ng code na ito ang «{real}» — tiyaking pag-aari ito ng naglagay ng code",
      "qr-dest-none": "Walang link ang code na ito",
      "link-short": "Itinatago ng maikling link ({host}) ang tunay na site",
      "link-ip": "Numero ang link sa halip na pangalan ng site — hindi ito ginagamit ng tunay na organisasyon",
      "link-punycode": "May mga nakatagong titik sa pangalan ng site na kamukha ng ibang titik",
      "link-tld": "Madalas gamitin sa scam ang dulong (.{tld}) ng site",
      "link-bait": "May mga salitang tulad ng «{word}» sa pangalan ng site para magmukhang opisyal",
      "link-hyphens": "Maraming gitling ang pangalan ng site, karaniwan sa pekeng site",
      "link-deep": "Mahaba at maraming bahagi ang pangalan ng site para itago ang tunay na pangalan",
      "link-http": "Hindi naka-encrypt ang link (http)",
      "link-at": "May @ ang link na nagtatago ng tunay na site",
      "link-disguise": "Nagsisimula ang link sa «{fake}» para magmukhang opisyal, pero ang tunay na site ay «{real}»",
      "link-brand": "Ginagaya ng site na «{real}» ang pangalang «{brand}» sa pagdagdag ng ibang salita"
    },
    advice: {
      "no-click": "Huwag mag-click ng anumang link sa mensahe at huwag sumagot.",
      "official": "Kung nagsasabing galing sa kilalang organisasyon, kontakin sila sa kanilang app o opisyal na numero, hindi sa mensahe.",
      "otp-never": "Huwag kailanman ipadala sa iba ang code na natanggap mo, kahit kaibigan o kamag-anak.",
      "otp-2fa": "I-on ang two-step verification sa WhatsApp: Settings → Account → Two-step verification.",
      "card-never": "Huwag ilagay ang detalye ng card mo sa link na dumating sa mensahe.",
      "bank-nolink": "Hindi nagpapa-update ng detalye o nagpapa-reactivate ang bangko sa link sa mensahe.",
      "bank-call": "Kung nag-aalala ka, tawagan ang bangko sa numerong nasa likod ng card mo.",
      "parcel-official": "I-track ang parcel sa sariling website o app ng courier, hindi sa link.",
      "prize-nofee": "Walang tunay na premyo ang naniningil ng bayad o humihingi ng detalye ng card para makuha ito.",
      "gov-official": "Magbayad ng multa at bayarin sa gobyerno sa opisyal na app at website lamang.",
      "job-nopay": "Ang tunay na trabaho ay hindi kailanman nagpapabayad o nagpapadeposito para makapagsimula.",
      "invest-none": "Walang tunay na investment na may siguradong kita. Huwag magpadala ng pera.",
      "family-call": "Tawagan ang kamag-anak sa dati at kilalang numero bago magpadala ng pera.",
      "qr-sticker": "Tiyaking hindi sticker na idinikit sa ibabaw ng orihinal ang QR code, at pag-aari ng organisasyong iyon ang site.",
      "qr-nopay": "Huwag magbayad o maglagay ng detalye sa site na binuksan mula sa QR code sa pampublikong lugar maliban kung sigurado kang opisyal ito.",
      "after-click": "Kung na-click mo ang link o naglagay ng detalye: tawagan agad ang bangko para i-block ang card, at palitan ang mga password."
    },
    warn: { intro: "Babala: Nakatanggap ako ng scam na mensahe na nagsasabing:", dont: "Huwag i-click ang anumang link dito at huwag magpadala ng code.",
            site: "Libreng suriin ang kahina-hinalang mensahe dito:", removed: "[tinanggal ang link]" }
  };

  // ------------------------------------------------------------------ Bengali
  I18N.bn = {
    name: "বাংলা", dir: "ltr",
    ui: {
      title: "কাশিফ — প্রতারণার মেসেজ যাচাই করুন",
      h1a: "সন্দেহজনক মেসেজ এসেছে?", h1b: "ক্লিক করার আগে যাচাই করুন।",
      lead: "মেসেজ পেস্ট করুন, স্ক্রিনশট আপলোড করুন বা QR কোডের ছবি তুলুন। এক সেকেন্ডে জানবেন এতে প্রতারণার লক্ষণ আছে কি না, কেন, এবং কী করতে হবে।",
      privacy: "যাচাই আপনার ফোনেই হয়, আপনার মেসেজ কোথাও পাঠানো হয় না",
      label: "সন্দেহজনক মেসেজ", placeholder: "মেসেজটি এখানে পেস্ট করুন…",
      check: "মেসেজ যাচাই করুন", paste: "পেস্ট", shot: "স্ক্রিনশট", qr: "QR কোড",
      examplesLabel: "উদাহরণ দিয়ে দেখুন:", ex: ["কার্ড বন্ধ", "পার্সেল আটকে আছে", "ভুলে পাঠানো কোড", "সাধারণ মেসেজ"],
      empty: "আগে মেসেজ পেস্ট করুন।", pasteEmpty: "ক্লিপবোর্ড খালি।",
      pasteDenied: "ব্রাউজার পেস্টের অনুমতি দেয়নি। বক্সে চেপে ধরে পেস্ট বেছে নিন।",
      ocrPrep: "ছবি পড়ার টুল চালু হচ্ছে… (প্রথমবার এক মিনিট পর্যন্ত লাগতে পারে)", ocrLoad: "ছবি পড়ার টুল লোড হচ্ছে…",
      ocrRead: "ছবি পড়া হচ্ছে…", ocrNone: "ছবিতে পরিষ্কার লেখা পাওয়া যায়নি। মেসেজটি কপি করে পেস্ট করুন।",
      ocrDone: "ছবি থেকে লেখা পড়া হয়েছে। দরকার হলে দেখে নিন, ফলাফল নিচে।",
      ocrFail: "এখানে ছবি পড়া যায়নি। মেসেজের লেখা কপি করে পেস্ট করুন।",
      qrReading: "QR কোড পড়া হচ্ছে…", qrNone: "পরিষ্কার QR কোড পাওয়া যায়নি। কাছ থেকে ভালো আলোতে ছবি তুলুন।",
      qrFail: "এখানে QR কোড পড়া যায়নি।", qrFound: "কোডে আছে:",
      copied: "সতর্কবার্তা কপি হয়েছে। পরিবারের গ্রুপে পেস্ট করুন।", copyManual: "লেখাটি সিলেক্ট করে নিজে কপি করুন।",
      why: "কেন?", todo: "আমার কী করা উচিত?", whyMore: "অন্যান্য লক্ষণ",
      metaDesc: "সন্দেহজনক SMS ও WhatsApp মেসেজ বিনামূল্যে যাচাই করুন: মেসেজ, স্ক্রিনশট বা QR কোড দিন এবং জানুন এটি প্রতারণা কি না, কেন, আর কী করবেন। এটি আপনার ফোনেই চলে, আপনার মেসেজ কোথাও পাঠায় না।",
      phoneOnly: "এই নম্বরটি {country}-এর। কাশিফ নম্বরের দেশ বলতে পারে, মালিক নয়। শুধু আপনার কার্ড, ব্যাংকের অ্যাপ বা অফিসিয়াল ওয়েবসাইটে থাকা নম্বরেই ফোন করুন।", reportBtn: "এই মেসেজটি রিপোর্ট করুন", reportIntro: "এটি আপনার রিপোর্ট। নাম, কোড ও নম্বর আগেই লুকানো, আর লিংক খোলা যাবে না। পাঠানোর আগে দেখে নিন এবং অন্য কোনো ব্যক্তিগত তথ্য মুছে দিন।", reportCopy: "রিপোর্ট কপি করুন", reportMail: "ইমেইলে পাঠান", reportWa: "WhatsApp-এ পাঠান", reportGh: "GitHub-এ রিপোর্ট করুন", reportCopied: "কপি হয়েছে। এটি ইমেইল, মেসেজ বা GitHub রিপোর্টে পেস্ট করতে পারেন।", alertsTitle: "এই মাসে নতুন", alertsNote: "যেসব প্রতারণা কাশিফ সম্প্রতি চিনতে শিখেছে।", alertsGuide: "গাইড পড়ুন", chatNote: "পুরো কথোপকথন যাচাই করা হয়েছে: {k} জনের {n}টি মেসেজ।",
      clickedQ: "লিংক খুলে ফেলেছেন বা উত্তর দিয়েছেন? এখন যা করবেন", clickedAsk: "কী হয়েছে?", caseLink: "আমি শুধু লিংকটি খুলেছি", caseCard: "আমি কার্ডের তথ্য বা পাসওয়ার্ড দিয়েছি", caseCode: "আমি ভেরিফিকেশন কোড পাঠিয়েছি", caseMoney: "আমি টাকা পাঠিয়েছি", caseApp: "আমি একটি অ্যাপ ইনস্টল করেছি বা স্ক্রিন শেয়ার করেছি", cases: {"link": ["পেজটি বন্ধ করুন এবং সেখানে কিছু লিখবেন না।", "কোনো ফাইল ডাউনলোড হলে না খুলেই মুছে ফেলুন।", "কিছু না দিয়ে থাকলে সম্ভবত আপনি নিরাপদ। কয়েক দিন ব্যাংকের মেসেজের দিকে খেয়াল রাখুন।"], "card": ["এখনই কার্ডে লেখা নম্বরে বা ব্যাংকের অফিসিয়াল অ্যাপ থেকে ব্যাংকে ফোন করুন, কার্ড ও সব ট্রান্সফার বন্ধ করতে বলুন।", "অনলাইন ব্যাংকিংয়ের পাসওয়ার্ড বদলান, এবং একই পাসওয়ার্ড থাকা অন্য সব অ্যাকাউন্টেরও।", "সাম্প্রতিক লেনদেন দেখুন, তারপর প্রতারণার রিপোর্ট করুন (নম্বর নিচে)।"], "code": ["WhatsApp-এর কোড হলে: WhatsApp খুলে আবার নম্বর রেজিস্টার করে অ্যাকাউন্ট ফিরিয়ে নিন, তারপর Settings → Account-এ টু-স্টেপ ভেরিফিকেশন চালু করুন।", "পরিবার ও বন্ধুদের বলুন আপনার অ্যাকাউন্ট থেকে টাকা চাওয়া মেসেজের উত্তর না দিতে।", "ব্যাংকের কোড হলে: এখনই কার্ডে লেখা নম্বরে ব্যাংকে ফোন করুন।"], "money": ["সঙ্গে সঙ্গে ব্যাংকে ফোন করে ট্রান্সফার থামাতে বা ফেরত আনতে বলুন। যত দ্রুত ফোন করবেন, সুযোগ তত বেশি।", "পুলিশে রিপোর্ট করুন (নম্বর নিচে), সঙ্গে ট্রান্সফারের রসিদ, প্রতারকের নম্বর ও মেসেজ রাখুন।", "কেউ ফি নিয়ে টাকা ফেরত এনে দেওয়ার কথা বললে পাত্তা দেবেন না: ওটা আরেকটা প্রতারণা।"], "app": ["ইন্টারনেট বন্ধ করুন (ফ্লাইট মোড) এবং স্ক্রিন শেয়ারিং বন্ধ করুন।", "Settings → Apps থেকে অ্যাপটি আনইনস্টল করুন, তারপর অন্য ফোন থেকে ব্যাংকে ফোন করুন।", "অন্য ডিভাইস থেকে পাসওয়ার্ড বদলান। ফোন নিরাপদ কিনা নিশ্চিত না হলে ছবির ব্যাকআপ নিয়ে ফোন রিসেট করুন।"]}, clickedKeep: "মেসেজ ও স্ক্রিনশট রেখে দিন: এগুলো ব্যাংক ও পুলিশকে সাহায্য করে।", hotTitle: "কোথায় রিপোর্ট করবেন", hotlines: ["ওমান: রয়্যাল ওমান পুলিশ 80077444 (বিনামূল্যে)", "সংযুক্ত আরব আমিরাত: দুবাই পুলিশ 901 বা ecrime.ae; আবুধাবি পুলিশ: Aman সেবা; অন্য আমিরাত: MOI UAE অ্যাপে eCrimes সেবা", "সৌদি আরব: আগে আপনার ব্যাংক, তারপর পুলিশে রিপোর্ট (Absher, Kollona Amn অ্যাপ বা থানা)। প্রেরককে ব্লক করাতে প্রতারণার মেসেজটি 330330-এ ফরওয়ার্ড করুন।", "কাতার: স্বরাষ্ট্র মন্ত্রণালয়ের সাইবার ক্রাইম হটলাইন 66815757, বা Metrash অ্যাপ", "বাহরাইন: দুর্নীতি দমন এবং অর্থনৈতিক ও ইলেকট্রনিক নিরাপত্তা বিভাগ, 992", "কুয়েত: স্বরাষ্ট্র মন্ত্রণালয়ের সাইবার ক্রাইম WhatsApp 97283939", "অন্য কোথাও: আপনার ব্যাংকের ফ্রড লাইন, তারপর স্থানীয় পুলিশ"], shareKashif: "কাশিফ শেয়ার করুন", sendFamily: "পরিবারকে পাঠান", shareText: "কোনো লিংকে চাপার আগে আমি সন্দেহজনক মেসেজ কাশিফ দিয়ে যাচাই করি। এটি বিনামূল্যে, আর মেসেজ ফোনের বাইরে যায় না।", familyText: "লিংকে চাপার আগে আমি সন্দেহজনক মেসেজ কাশিফ দিয়ে যাচাই করি। এটি বিনামূল্যে, আর মেসেজ ফোনের বাইরে যায় না।\n\nAndroid: লিংকটি খুলুন, «অ্যাপ ইনস্টল করুন» চাপুন, তারপর যেকোনো মেসেজ চেপে ধরুন → Share → Kashif।\niPhone: লিংকটি Safari-তে খুলুন এবং যেকোনো মেসেজ পেস্ট করে যাচাই করুন।\n\n{url}", tipShare: "পরের বার কপি করার দরকার নেই: মেসেজটি সরাসরি কাশিফে শেয়ার করুন।", fastTitle: "আরও দ্রুত: সরাসরি WhatsApp থেকে যাচাই করুন", fastBtn: "কীভাবে করবেন, দেখুন", fastAndroid1: "এই পেজের উপরে «অ্যাপ ইনস্টল করুন» একবার চাপুন (বা ⋮ মেনু → «Add to Home screen»)।", fastAndroid2: "WhatsApp বা Messages-এ মেসেজটি চেপে ধরুন → Share → Kashif। ফলাফল সঙ্গে সঙ্গে দেখাবে।", fastIos1: "«Check with Kashif» শর্টকাটটি একবার যোগ করুন। প্রায় দুই মিনিট লাগে।", fastIos2: "তারপর যেকোনো মেসেজ চেপে ধরুন → Share → «Check with Kashif»।", ocrStep: "ধাপ {n} / ৩", ocrCheck: "লেখা যাচাই হচ্ছে…", ocrCancel: "বাতিল করুন", ocrCancelled: "থামানো হয়েছে। ছবিটি পড়া হয়নি।", firstStep: "প্রথমে যা করবেন:", checkedWith: "কাশিফ দিয়ে যাচাই করা হয়েছে", linksLabel: "মেসেজের লিংক", realLabel: "আসল ওয়েবসাইট",
      noReasons: "সন্দেহজনক লিংক, তথ্য চাওয়া বা চাপ দেওয়ার পরিচিত কৌশল পাওয়া যায়নি।",
      warnWa: "হোয়াটসঅ্যাপে পরিবারকে সতর্ক করুন", warnCopy: "সতর্কবার্তা কপি করুন",
      note: "কাশিফ প্রতারণার পরিচিত লক্ষণ খোঁজে, কোনো মেসেজ নিরাপদ কি না তার নিশ্চয়তা দিতে পারে না। সন্দেহ হলে প্রতিষ্ঠানের অফিসিয়াল নম্বর বা অ্যাপে যোগাযোগ করুন।",
      howTitle: "কাশিফ কী কী ধরতে পারে?",
      how: [["প্রতারণামূলক লিংক", "লিংকের পেছনে লুকানো আসল ওয়েবসাইট, ছোট ও নকল লিংক।"],
            ["তথ্য চাওয়া", "ভেরিফিকেশন কোড, পাসওয়ার্ড ও কার্ডের তথ্য।"],
            ["চাপ দেওয়ার কৌশল", "সময় বেঁধে দেওয়া, অ্যাকাউন্ট বন্ধের হুমকি, পুরস্কার ও জরিমানা।"],
            ["QR কোড", "খোলার আগেই বলে দেয় কোডটি কোথায় নিয়ে যাবে।"]],
      installSum: "ফোনে অ্যাপের মতো ইনস্টল করুন",
      installAndroid: "অ্যান্ড্রয়েড: Chrome-এ ⋮ মেনু খুলুন, তারপর \"Add to Home screen\"। এরপর যেকোনো মেসেজ চেপে ধরুন → শেয়ার → কাশিফ।",
      installIphone: "আইফোন: Safari-তে সাইটটি খুলুন → শেয়ার বাটন → \"Add to Home Screen\"।",
      privSum: "কেউ কি আমার মেসেজ পড়ে?",
      privBody: "না। সবকিছু আপনার ব্রাউজারেই যাচাই হয়, ছবি ও QR কোডও, আর এই পেজ শুধু কাশিফের নিজের সাইটের সাথেই যুক্ত হতে পারে। আপনি নিজে শেয়ার না করলে আপনার ফোন থেকে কিছুই বাইরে যায় না: «হোয়াটসঅ্যাপে পরিবারকে সতর্ক করুন» WhatsApp-এ মেসেজের একটি ছোট অংশ খোলে, যেখানে লিংক মুছে ফেলা হয় আর নম্বর ও নাম লুকানো থাকে। কোডটি ওপেন সোর্স, যে কেউ যাচাই করতে পারে।",
      footerFree: "কাশিফ — বিনামূল্যে ও ওপেন সোর্স (MIT লাইসেন্স)", footerCode: "GitHub-এ কোড", footerReport: "নতুন প্রতারণা রিপোর্ট করুন",
      langLabel: "ভাষা"
    },
    levels: {
      danger: ["সম্ভবত প্রতারণা", "কোনো লিংকে ক্লিক করবেন না এবং কোনো কোড বা তথ্য পাঠাবেন না।"],
      suspicious: ["সন্দেহজনক মেসেজ", "এতে সতর্কতার লক্ষণ আছে। কিছু করার আগে প্রেরককে যাচাই করুন।"],
      unclear: ["প্রতারণার স্পষ্ট লক্ষণ পাওয়া যায়নি", "এর মানে এই নয় যে এটি নিরাপদ। টাকা বা তথ্য চাইলে আগে যাচাই করুন।"]
    },
    reasons: {
      "code-by-mistake": "দাবি করে ভুলে কোড পাঠিয়েছে এবং ফেরত চায় — হোয়াটসঅ্যাপ অ্যাকাউন্ট চুরির পরিচিত কৌশল",
      "otp": "ভেরিফিকেশন কোড বা পাসওয়ার্ড চায় — কোনো আসল প্রতিষ্ঠান মেসেজে এগুলো চায় না",
      "card": "আপনার ব্যাংক কার্ডের তথ্য চায়",
      "suspended": "অ্যাকাউন্ট বা কার্ড বন্ধের ভয় দেখায় যাতে আপনি তাড়াহুড়ো করেন",
      "update-data": "লিংকের মাধ্যমে তথ্য আপডেট বা পরিচয় নিশ্চিত করতে বলে",
      "urgency": "অল্প সময় দিয়ে তাড়া দেয় যাতে আপনি ভাবতে না পারেন",
      "parcel": "আটকে থাকা পার্সেলের কথা বলে — সবচেয়ে প্রচলিত প্রতারণার একটি",
      "prize": "এমন পুরস্কারের খবর দেয় যাতে আপনি অংশই নেননি",
      "fine": "জরিমানা, লঙ্ঘন বা মামলার কথা বলে লিংকে টাকা দিতে বলে",
      "small-fee": "খুব সামান্য টাকা চায় — আসল উদ্দেশ্য আপনার কার্ডের তথ্য",
      "refund": "টাকা ফেরত বা ক্ষতিপূরণের প্রতিশ্রুতি দেয়",
      "job": "সহজ কাজে বেশি দৈনিক আয় — প্রতারণায় প্রচলিত",
      "like-earn": "লাইক, ফলো বা সহজ কাজের বিনিময়ে টাকার প্রতিশ্রুতি — পরিচিত টাস্ক প্রতারণা",
      "invest": "নিশ্চিত লাভ বা অল্প দিনে বেশি লাভের প্রতিশ্রুতি দেয়",
      "crypto": "ক্রিপ্টো বা ট্রেডিংয়ে বিনিয়োগের আমন্ত্রণ জানায়",
      "new-number": "নতুন নম্বর থেকে কেউ আত্মীয় দাবি করছে — যাচাই করতে পুরোনো নম্বরে ফোন করুন",
      "money": "দ্রুত টাকা পাঠাতে বলে",
      "gift-card": "গিফট কার্ড বা রিচার্জ কার্ড চায় — পাঠানোর পর ফেরত পাওয়া যায় না",
      "secrecy": "বিষয়টি গোপন রাখতে বলে",
      "click": "লিংকে ক্লিক করতে চাপ দেয়",
      "generic-greeting": "আপনার নাম না লিখে সাধারণভাবে সম্বোধন করে — আসল প্রতিষ্ঠান আপনার নাম জানে",
      "link-with-ask": "লিংকের সঙ্গে তথ্য বা টাকাও চাইছে — এই দুটো একসাথে থাকা সবচেয়ে বিপজ্জনক",
      "relative-money": "নতুন নম্বর, আত্মীয় দাবি এবং টাকা চাওয়া — আগে পুরোনো নম্বরে ফোন করুন",
      "real-code": "সাধারণ ভেরিফিকেশন কোড মনে হচ্ছে। আপনি নিজে কোড না চেয়ে থাকলে হয়তো কেউ আপনার অ্যাকাউন্টে ঢোকার চেষ্টা করছে — কোডটি কাউকে দেবেন না",
      "qr-dest": "এই কোড «{real}» খোলে — দেখে নিন সাইটটি আসলেই তাদের কি না, যারা কোডটি লাগিয়েছে",
      "qr-dest-none": "এই কোডে কোনো লিংক নেই",
      "link-short": "ছোট লিংক ({host}) আসল ওয়েবসাইট লুকিয়ে রাখে",
      "link-ip": "লিংকে ওয়েবসাইটের নামের বদলে নম্বর — আসল প্রতিষ্ঠান এমন করে না",
      "link-punycode": "ওয়েবসাইটের নামে এমন অক্ষর আছে যা অন্য অক্ষরের মতো দেখায়",
      "link-tld": "ওয়েবসাইটের শেষের অংশ (.{tld}) প্রতারকরা বেশি ব্যবহার করে",
      "link-bait": "ওয়েবসাইটের নামে «{word}»-এর মতো শব্দ আছে যাতে অফিসিয়াল মনে হয়",
      "link-hyphens": "ওয়েবসাইটের নামে অনেক হাইফেন, যা নকল সাইটে প্রচলিত",
      "link-deep": "ওয়েবসাইটের নাম লম্বা ও অনেক অংশে ভাগ করা, যাতে আসল নাম লুকানো যায়",
      "link-http": "লিংকটি সুরক্ষিত নয় (http)",
      "link-at": "লিংকে @ আছে যা আসল ওয়েবসাইট লুকায়",
      "link-disguise": "লিংকটি «{fake}» দিয়ে শুরু যাতে অফিসিয়াল মনে হয়, কিন্তু আসল ওয়েবসাইট «{real}»",
      "link-brand": "«{real}» সাইটটি «{brand}» নামের সাথে বাড়তি শব্দ জুড়ে আসল সাইট সাজার চেষ্টা করছে"
    },
    advice: {
      "no-click": "মেসেজের কোনো লিংকে ক্লিক করবেন না এবং উত্তর দেবেন না।",
      "official": "পরিচিত প্রতিষ্ঠানের দাবি করলে তাদের অ্যাপ বা অফিসিয়াল নম্বরে যোগাযোগ করুন, মেসেজ থেকে নয়।",
      "otp-never": "আপনার ফোনে আসা কোনো কোড কাউকে দেবেন না, বন্ধু বা আত্মীয় হলেও না।",
      "otp-2fa": "হোয়াটসঅ্যাপে টু-স্টেপ ভেরিফিকেশন চালু করুন: সেটিংস → অ্যাকাউন্ট → টু-স্টেপ ভেরিফিকেশন।",
      "card-never": "মেসেজে আসা কোনো লিংকে কার্ডের তথ্য দেবেন না।",
      "bank-nolink": "ব্যাংক কখনো মেসেজের লিংক দিয়ে তথ্য আপডেট করতে বা অ্যাকাউন্ট চালু করতে বলে না।",
      "bank-call": "চিন্তা হলে কার্ডের পেছনের নম্বরে ব্যাংকে ফোন করুন।",
      "parcel-official": "কুরিয়ার কোম্পানির নিজস্ব ওয়েবসাইট বা অ্যাপে পার্সেল ট্র্যাক করুন, লিংক থেকে নয়।",
      "prize-nofee": "কোনো আসল পুরস্কার নিতে ফি বা কার্ডের তথ্য লাগে না।",
      "gov-official": "জরিমানা ও সরকারি ফি শুধু অফিসিয়াল অ্যাপ ও ওয়েবসাইটে দিন।",
      "job-nopay": "আসল চাকরিতে যোগ দিতে কখনো টাকা দিতে হয় না।",
      "invest-none": "নিশ্চিত লাভের কোনো আসল বিনিয়োগ নেই। কোনো টাকা পাঠাবেন না।",
      "family-call": "টাকা পাঠানোর আগে আত্মীয়ের পুরোনো পরিচিত নম্বরে ফোন করুন।",
      "qr-sticker": "দেখে নিন QR কোডটি আসল কোডের ওপর লাগানো স্টিকার কি না, এবং ওয়েবসাইটটি ওই প্রতিষ্ঠানেরই কি না।",
      "qr-nopay": "রাস্তাঘাট, দোকান বা পার্কিংয়ে লাগানো QR কোড থেকে খোলা সাইটে টাকা বা তথ্য দেবেন না, যদি না নিশ্চিত হন এটি অফিসিয়াল সাইট।",
      "after-click": "লিংকে ক্লিক বা তথ্য দিয়ে থাকলে: এখনই ব্যাংকে ফোন করে কার্ড বন্ধ করুন এবং পাসওয়ার্ড বদলান।"
    },
    warn: { intro: "সাবধান! আমার কাছে একটা প্রতারণার মেসেজ এসেছে, তাতে লেখা:", dont: "এর কোনো লিংকে ক্লিক করবেন না এবং কোনো কোড পাঠাবেন না।",
            site: "যেকোনো সন্দেহজনক মেসেজ এখানে বিনামূল্যে যাচাই করুন:", removed: "[লিংক সরানো হয়েছে]" }
  };

  // ------------------------------------------------------------------ v0.3: new scam families
  var ADD = {
    en: {
      reasons: {
        "warning-about-scam": "Looks like a warning about a scam, not a scam itself",
        "reply-y": "Asks you to reply with a letter or number, or copy the link into your browser, to activate it — a trick to get past your phone's link protection",
        "apk": "Asks you to download an app or file from a link instead of the official store — it can steal your messages and bank accounts",
        "remote-access": "Asks you to install a remote-control app — it gives the scammer control of your phone and banking apps",
        "seed-phrase": "Asks for your wallet recovery phrase or to connect your crypto wallet — whoever has it can take everything",
        "fund-recovery": "Offers to recover money you lost to a scam — a second scam that targets victims",
        "blackmail": "Threatens to share photos or videos unless you pay — this is blackmail, and paying doesn't stop it",
        "is-this-you": "Asks \"is this you in the video?\" with a link — a trick to steal social media accounts",
        "account-delete": "Threatens to delete your social media account over a \"violation\" and asks you to appeal through a link",
        "tech-support": "Claims your device is infected or blocked and asks you to call or pay — fake tech support",
        "points-expiry": "Says your reward points are expiring and asks you to redeem them through a link — widespread in the name of banks and telecoms",
        "toll": "Demands unpaid road or toll fees — one of the most common scam texts",
        "fine-discount": "Offers a discount on traffic fines through a link — police in Oman and the UAE have warned about this",
        "utility": "Threatens to cut your electricity, water or service and asks you to pay through a link",
        "telecom-line": "Threatens to suspend your number or SIM and asks you to verify it through a link",
        "subscription": "Claims your subscription payment failed and asks you to update your card through a link",
        "storage-full": "Claims your storage is full and your photos will be deleted",
        "login-alert": "A suspicious login alert asking you to confirm through a link — check inside the app itself",
        "tx-confirm": "Asks you to cancel or confirm a transaction through a link or reply — a real bank asks you to call its official number",
        "upfront-fee": "Asks for an upfront fee before you get money, a prize, a loan or a job",
        "loan": "Offers an instant loan or debt clearance with no conditions — often ends with an upfront fee",
        "inheritance": "Announces an inheritance or a huge sum from abroad — one of the oldest scams",
        "charity": "Asks for a donation to a personal account or unofficial link — online begging that rises in Ramadan",
        "travel-deal": "A cheap Hajj, Umrah or travel offer with payment in advance — Dubai Police have warned about this",
        "rental": "A rental listing at a tempting price asking for a deposit before viewing or a contract",
        "maid-agency": "A domestic worker or driver \"available immediately\" in exchange for an advance transfer",
        "too-cheap": "A price far below the market — a common trap of fake shops and accounts",
        "gold": "Gold or bullion at a tempting price in exchange for an advance transfer",
        "recruitment-fee": "A job or work-visa offer that asks for a fee — real employers don't charge recruitment fees",
        "scholarship": "A scholarship that asks for a fee or transfer",
        "subsidy": "Promises a government grant or subsidy through a link — governments don't pay benefits this way",
        "id-update": "Asks you to update your ID or residency details through a link",
        "card-offer": "Offers a card upgrade or an exclusive credit card in exchange for your details",
        "survey-gift": "Free gifts or tickets for a company \"anniversary\" in exchange for a survey — repeated in the names of airlines and supermarkets",
        "share-chain": "Asks you to share the message in several groups to get a prize — a trick to spread the scam",
        "greeting-link": "A holiday greeting that asks you to open a link or type your name — it may steal your account",
        "wrong-number": "A \"wrong number\" or friendly message from a stranger — a common start of investment and romance scams",
        "chat-escalation": "The chat started as a wrong number or a hello from a stranger (message {from}) and moved to money or investing (message {to}) — a common path of a long scam",
        "invest-group": "Invites you to a tips group or investment \"expert\" on WhatsApp or Telegram",
        "shares": "Promotes buying shares of big companies through an unknown broker — Aramco and market regulators have warned about this",
        "emergency-relative": "Claims a relative is in an accident or trouble and needs money urgently",
        "overpayment": "Claims they sent you extra money by mistake and asks you to return it"
      },
      advice: {
        "apk-store": "Never install an app from a link in a message. Download apps only from the official store.",
        "apk-installed": "If you already installed it: turn off the internet, delete the app and call your bank now.",
        "remote-never": "Never install remote-control apps at anyone's request, and don't share your screen during a call.",
        "wallet-phrase": "Never type your recovery phrase or connect your wallet to a site that came through a link.",
        "recovery-scam": "No one recovers stolen money for an upfront fee. Contact only the police and your bank.",
        "blackmail-nopay": "Don't pay or negotiate; paying usually leads to more demands, not fewer.",
        "blackmail-report": "Keep the messages as evidence, stop contact and report to the police. Asking for help is the right thing to do.",
        "account-official": "Open the app itself to check any alert about your account, and never log in from a link in a message.",
        "tech-ignore": "Close the page and don't call any number on it; police and companies don't block your device through a web page.",
        "fee-upfront": "Anyone asking for an upfront fee before giving you money, a prize, a loan or a job is most likely a scammer.",
        "loan-licensed": "Deal only with licensed banks and lenders, and never pay upfront fees by transfer or link.",
        "charity-licensed": "Donate only through licensed charities and their official channels, not personal accounts.",
        "booking-verify": "Don't pay a deposit before confirming the advertiser is licensed, with a contract or official receipt.",
        "greeting-link": "Real greetings don't need a link or your name. Don't open the link.",
        "wrong-noreply": "Don't reply to \"wrong number\" messages from strangers; a reply confirms your number is active. Block the number.",
        "overpay-check": "Check your balance in your bank's own app, and never return money based on a message or a receipt image."
      },
      ui: {
        unclearTitle: "Important: no signs found does not mean safe",
        unclearBody: "Kashif only knows scam types that have been reported before, and scammers invent new ones every day. Before you act on this message, ask yourself:",
        unclearQs: ["Was I expecting this message?", "Does it ask for money, a code or my details?", "Does it rush or scare me?"],
        unclearEnd: "If the answer to any of these is yes, don't act until you verify with the sender directly through their official number or app."
      }
    },

    ur: {
      reasons: {
        "warning-about-scam": "یہ فراڈ سے خبردار کرنے والا پیغام لگتا ہے، خود فراڈ نہیں",
        "reply-y": "لنک فعال کرنے کے لیے کسی حرف یا نمبر سے جواب دینے یا لنک براؤزر میں کاپی کرنے کا کہتا ہے — فون کی حفاظت سے بچنے کی چال",
        "apk": "آفیشل اسٹور کے بجائے لنک سے ایپ یا فائل ڈاؤن لوڈ کرنے کا کہتا ہے — یہ آپ کے پیغامات اور بینک اکاؤنٹ چرا سکتی ہے",
        "remote-access": "ریموٹ کنٹرول ایپ انسٹال کرنے کا کہتا ہے — اس سے فراڈ کرنے والا آپ کے فون اور بینک ایپس پر قابو پا لیتا ہے",
        "seed-phrase": "والیٹ کا ریکوری فریز مانگتا ہے یا والیٹ جوڑنے کا کہتا ہے — جس کے پاس یہ ہو وہ سب کچھ لے سکتا ہے",
        "fund-recovery": "فراڈ میں گئی رقم واپس دلانے کی پیشکش — متاثرین کو نشانہ بنانے والا دوسرا فراڈ",
        "blackmail": "پیسے نہ دینے پر تصاویر یا ویڈیوز پھیلانے کی دھمکی — یہ بلیک میلنگ ہے، پیسے دینے سے یہ نہیں رکتی",
        "is-this-you": "لنک کے ساتھ پوچھتا ہے \"کیا ویڈیو میں آپ ہیں؟\" — سوشل میڈیا اکاؤنٹ چرانے کی چال",
        "account-delete": "\"خلاف ورزی\" کی وجہ سے سوشل میڈیا اکاؤنٹ حذف کرنے کی دھمکی دے کر لنک سے اپیل کا کہتا ہے",
        "tech-support": "دعویٰ کرتا ہے کہ آپ کا آلہ متاثر یا بلاک ہے اور کال یا ادائیگی کا کہتا ہے — جعلی ٹیک سپورٹ",
        "points-expiry": "کہتا ہے کہ ریوارڈ پوائنٹس ختم ہونے والے ہیں اور لنک سے حاصل کرنے کا کہتا ہے — بینکوں اور ٹیلی کام کے نام پر عام",
        "toll": "غیر ادا شدہ ٹول یا سڑک کی فیس مانگتا ہے — سب سے عام فراڈ پیغامات میں سے ایک",
        "fine-discount": "لنک کے ذریعے ٹریفک جرمانوں پر رعایت کی پیشکش — عمان اور امارات کی پولیس اس سے خبردار کر چکی ہے",
        "utility": "بجلی، پانی یا سروس کاٹنے کی دھمکی دے کر لنک سے ادائیگی کا کہتا ہے",
        "telecom-line": "نمبر یا سم بند کرنے کی دھمکی دے کر لنک سے تصدیق کا کہتا ہے",
        "subscription": "دعویٰ کرتا ہے کہ سبسکرپشن کی ادائیگی ناکام ہوئی اور لنک سے کارڈ اپڈیٹ کرنے کا کہتا ہے",
        "storage-full": "دعویٰ کرتا ہے کہ اسٹوریج بھر گئی ہے اور آپ کی تصاویر حذف ہو جائیں گی",
        "login-alert": "مشکوک لاگ ان کا الرٹ اور لنک سے تصدیق کا مطالبہ — ایپ کے اندر ہی چیک کریں",
        "tx-confirm": "لنک یا جواب کے ذریعے لین دین منسوخ یا تصدیق کرنے کا کہتا ہے — اصلی بینک اپنے سرکاری نمبر پر کال کرنے کو کہتا ہے",
        "upfront-fee": "رقم، انعام، قرض یا نوکری ملنے سے پہلے پیشگی فیس مانگتا ہے",
        "loan": "بغیر شرائط فوری قرض یا قرض ختم کرنے کی پیشکش — اکثر پیشگی فیس پر ختم ہوتی ہے",
        "inheritance": "وراثت یا بیرون ملک سے بڑی رقم کی خبر — سب سے پرانے فراڈ میں سے ایک",
        "charity": "ذاتی اکاؤنٹ یا غیر سرکاری لنک پر چندہ مانگتا ہے — رمضان میں بڑھنے والی آن لائن بھیک",
        "travel-deal": "پیشگی ادائیگی کے ساتھ سستا حج، عمرہ یا سفری پیکج — دبئی پولیس اس سے خبردار کر چکی ہے",
        "rental": "پرکشش قیمت پر کرائے کا اشتہار جو دیکھنے یا معاہدے سے پہلے ایڈوانس مانگتا ہے",
        "maid-agency": "پیشگی رقم کے بدلے \"فوراً دستیاب\" گھریلو ملازمہ یا ڈرائیور",
        "too-cheap": "مارکیٹ سے بہت کم قیمت — جعلی دکانوں اور اکاؤنٹس کا عام جال",
        "gold": "پیشگی رقم کے بدلے پرکشش قیمت پر سونا یا بسکٹ",
        "recruitment-fee": "نوکری یا ورک ویزا کی پیشکش جو فیس مانگتی ہے — اصلی ادارے بھرتی کی فیس نہیں لیتے",
        "scholarship": "اسکالرشپ جو فیس یا رقم منتقل کرنے کا کہتی ہے",
        "subsidy": "لنک کے ذریعے سرکاری امداد یا گرانٹ کا وعدہ — حکومتیں اس طرح امداد نہیں دیتیں",
        "id-update": "لنک کے ذریعے شناختی کارڈ یا اقامہ کی معلومات اپڈیٹ کرنے کا کہتا ہے",
        "card-offer": "آپ کی معلومات کے بدلے کارڈ اپگریڈ یا خصوصی کریڈٹ کارڈ کی پیشکش",
        "survey-gift": "کمپنی کی \"سالگرہ\" پر سروے کے بدلے مفت تحائف یا ٹکٹ — ایئر لائنز اور سپر مارکیٹوں کے نام پر بار بار",
        "share-chain": "انعام کے لیے پیغام کئی گروپوں میں بھیجنے کا کہتا ہے — فراڈ پھیلانے کی چال",
        "greeting-link": "تہوار کی مبارکباد جو لنک کھولنے یا نام لکھنے کا کہتی ہے — یہ اکاؤنٹ چرا سکتی ہے",
        "wrong-number": "کسی اجنبی کا \"غلط نمبر\" یا دوستانہ پیغام — سرمایہ کاری اور رومانوی فراڈ کا عام آغاز",
        "chat-escalation": "گفتگو غلط نمبر یا کسی اجنبی کے سلام سے شروع ہوئی (پیغام {from}) اور پھر پیسوں یا سرمایہ کاری تک پہنچ گئی (پیغام {to}) — یہ لمبے فراڈ کا عام راستہ ہے",
        "invest-group": "واٹس ایپ یا ٹیلی گرام پر ٹپس گروپ یا سرمایہ کاری \"ماہر\" کی دعوت",
        "shares": "نامعلوم بروکر کے ذریعے بڑی کمپنیوں کے شیئرز خریدنے کی ترغیب — آرامکو اور مارکیٹ ریگولیٹرز خبردار کر چکے ہیں",
        "emergency-relative": "دعویٰ کہ رشتہ دار حادثے یا مشکل میں ہے اور فوری پیسے چاہییں",
        "overpayment": "دعویٰ کہ غلطی سے زیادہ رقم بھیج دی اور واپس مانگتا ہے"
      },
      advice: {
        "apk-store": "پیغام کے لنک سے کبھی ایپ انسٹال نہ کریں۔ ایپس صرف آفیشل اسٹور سے ڈاؤن لوڈ کریں۔",
        "apk-installed": "اگر انسٹال کر لی ہے: انٹرنیٹ بند کریں، ایپ حذف کریں اور فوراً بینک کو کال کریں۔",
        "remote-never": "کسی کے کہنے پر ریموٹ کنٹرول ایپ انسٹال نہ کریں، اور کال کے دوران اسکرین شیئر نہ کریں۔",
        "wallet-phrase": "لنک سے آئی کسی سائٹ پر ریکوری فریز نہ لکھیں اور والیٹ نہ جوڑیں۔",
        "recovery-scam": "کوئی بھی پیشگی فیس لے کر چوری شدہ رقم واپس نہیں دلاتا۔ صرف پولیس اور بینک سے رابطہ کریں۔",
        "blackmail-nopay": "نہ پیسے دیں نہ بات چیت کریں؛ پیسے دینے سے عموماً مطالبے بڑھتے ہیں۔",
        "blackmail-report": "پیغامات ثبوت کے طور پر رکھیں، رابطہ ختم کریں اور پولیس کو اطلاع دیں۔ مدد مانگنا درست قدم ہے۔",
        "account-official": "اکاؤنٹ کے کسی بھی الرٹ کو ایپ کے اندر ہی چیک کریں، اور پیغام کے لنک سے کبھی لاگ ان نہ کریں۔",
        "tech-ignore": "صفحہ بند کریں اور اس پر لکھے کسی نمبر پر کال نہ کریں؛ پولیس اور کمپنیاں ویب صفحے سے آپ کا آلہ بلاک نہیں کرتیں۔",
        "fee-upfront": "جو بھی رقم، انعام، قرض یا نوکری دینے سے پہلے فیس مانگے، وہ غالباً فراڈ ہے۔",
        "loan-licensed": "صرف لائسنس یافتہ بینکوں اور اداروں سے معاملہ کریں، اور ٹرانسفر یا لنک سے پیشگی فیس نہ دیں۔",
        "charity-licensed": "صرف لائسنس یافتہ خیراتی اداروں اور ان کے سرکاری ذرائع سے چندہ دیں، ذاتی اکاؤنٹس میں نہیں۔",
        "booking-verify": "اشتہار دینے والے کے لائسنس یافتہ ہونے اور معاہدے یا سرکاری رسید کی تصدیق سے پہلے ایڈوانس نہ دیں۔",
        "greeting-link": "اصلی مبارکباد کو لنک یا آپ کے نام کی ضرورت نہیں۔ لنک نہ کھولیں۔",
        "wrong-noreply": "اجنبیوں کے \"غلط نمبر\" والے پیغامات کا جواب نہ دیں؛ جواب سے تصدیق ہوتی ہے کہ نمبر فعال ہے۔ نمبر بلاک کریں۔",
        "overpay-check": "اپنا بیلنس بینک کی اپنی ایپ میں چیک کریں، اور کسی پیغام یا رسید کی تصویر پر رقم واپس نہ کریں۔"
      },
      ui: {
        unclearTitle: "اہم: نشانیاں نہ ملنے کا مطلب محفوظ ہونا نہیں",
        unclearBody: "کاشف صرف پہلے سے رپورٹ شدہ فراڈ پہچانتا ہے، اور فراڈ کرنے والے روز نئے طریقے بناتے ہیں۔ اس پیغام پر عمل سے پہلے خود سے پوچھیں:",
        unclearQs: ["کیا مجھے اس پیغام کا انتظار تھا؟", "کیا یہ پیسے، کوڈ یا میری معلومات مانگتا ہے؟", "کیا یہ مجھے جلدی کرواتا یا ڈراتا ہے؟"],
        unclearEnd: "اگر کسی کا جواب ہاں ہے تو بھیجنے والے سے اس کے سرکاری نمبر یا ایپ کے ذریعے براہ راست تصدیق کیے بغیر کچھ نہ کریں۔"
      }
    },

    hi: {
      reasons: {
        "warning-about-scam": "यह धोखाधड़ी से सावधान करने वाला मैसेज लगता है, ख़ुद धोखाधड़ी नहीं",
        "reply-y": "लिंक चालू करने के लिए किसी अक्षर या नंबर से जवाब देने या लिंक ब्राउज़र में कॉपी करने को कहता है — फ़ोन की सुरक्षा से बचने की चाल",
        "apk": "आधिकारिक स्टोर के बजाय लिंक से ऐप या फ़ाइल डाउनलोड करने को कहता है — इससे आपके मैसेज और बैंक खाते की जानकारी चोरी हो सकती है",
        "remote-access": "रिमोट कंट्रोल ऐप इंस्टॉल करने को कहता है — इससे धोखेबाज़ आपके फ़ोन और बैंक ऐप पर कब्ज़ा कर लेता है",
        "seed-phrase": "वॉलेट का रिकवरी फ़्रेज़ माँगता है या वॉलेट जोड़ने को कहता है — जिसके पास यह हो वह सब ले सकता है",
        "fund-recovery": "धोखाधड़ी में गए पैसे वापस दिलाने का प्रस्ताव — पीड़ितों को निशाना बनाने वाली दूसरी धोखाधड़ी",
        "blackmail": "पैसे न देने पर फ़ोटो या वीडियो फैलाने की धमकी — यह ब्लैकमेल है, पैसे देने से यह नहीं रुकता",
        "is-this-you": "लिंक के साथ पूछता है \"क्या वीडियो में आप हैं?\" — सोशल मीडिया अकाउंट चुराने की चाल",
        "account-delete": "\"उल्लंघन\" के नाम पर सोशल मीडिया अकाउंट हटाने की धमकी देकर लिंक से अपील करने को कहता है",
        "tech-support": "कहता है कि आपके फ़ोन या कंप्यूटर में वायरस है या वह ब्लॉक हो गया है, और कॉल करने या पैसे देने को कहता है — नकली टेक सपोर्ट",
        "points-expiry": "कहता है कि रिवॉर्ड पॉइंट ख़त्म होने वाले हैं और लिंक से भुनाने को कहता है — बैंकों और मोबाइल कंपनियों के नाम पर यह ठगी आम है",
        "toll": "बकाया टोल या सड़क शुल्क माँगता है — ठगी के सबसे आम मैसेज में से एक",
        "fine-discount": "लिंक से ट्रैफ़िक जुर्माने पर छूट का प्रस्ताव — ओमान और UAE की पुलिस इससे सावधान कर चुकी है",
        "utility": "बिजली, पानी या सेवा काटने की धमकी देकर लिंक से पैसे भरने को कहता है",
        "telecom-line": "नंबर या सिम बंद करने की धमकी देकर लिंक से वेरिफ़ाई करने को कहता है",
        "subscription": "दावा करता है कि सब्सक्रिप्शन का पेमेंट नहीं हो पाया और लिंक से कार्ड अपडेट करने को कहता है",
        "storage-full": "दावा करता है कि स्टोरेज भर गया है और आपकी फ़ोटो हट जाएँगी",
        "login-alert": "संदिग्ध लॉगिन अलर्ट के साथ लिंक से पुष्टि की माँग — ऐप के अंदर ही जाँचें",
        "tx-confirm": "लिंक खोलकर या जवाब देकर लेन-देन रद्द करने या उसकी पुष्टि करने को कहता है — असली बैंक अपने आधिकारिक नंबर पर कॉल करने को कहता है",
        "upfront-fee": "पैसा, इनाम, लोन या नौकरी देने से पहले एडवांस फ़ीस माँगता है",
        "loan": "बिना शर्त तुरंत लोन देने या कर्ज़ चुकता कराने का प्रस्ताव — फिर अक्सर पहले फ़ीस जमा करने को कहा जाता है",
        "inheritance": "विरासत या विदेश से बड़ी रकम मिलने की ख़बर — ठगी के सबसे पुराने तरीकों में से एक",
        "charity": "निजी खाते या ग़ैर-आधिकारिक लिंक पर दान माँगता है — ऑनलाइन भीख माँगने का यह तरीका रमज़ान में बढ़ जाता है",
        "travel-deal": "पहले पैसे लेकर सस्ता हज, उमरा या यात्रा पैकेज देने की बात — दुबई पुलिस इससे सावधान कर चुकी है",
        "rental": "लुभावनी कीमत पर किराये का विज्ञापन, जो जगह दिखाने या कॉन्ट्रैक्ट करने से पहले एडवांस माँगता है",
        "maid-agency": "एडवांस पैसे के बदले \"तुरंत उपलब्ध\" घरेलू कामगार या ड्राइवर",
        "too-cheap": "बाज़ार से बहुत कम कीमत — नकली दुकानों और खातों का आम जाल",
        "gold": "एडवांस पैसे के बदले लुभावनी कीमत पर सोना या सोने के बिस्कुट",
        "recruitment-fee": "नौकरी या वर्क वीज़ा का प्रस्ताव जो फ़ीस माँगता है — असली कंपनियाँ नौकरी देने के लिए पैसे नहीं लेतीं",
        "scholarship": "ऐसी स्कॉलरशिप जिसके लिए फ़ीस या पैसे भेजने को कहा जाता है",
        "subsidy": "लिंक से सरकारी अनुदान या सब्सिडी का वादा — सरकारें इस तरह लाभ नहीं देतीं",
        "id-update": "लिंक से पहचान पत्र या रेज़िडेंसी की जानकारी अपडेट करने को कहता है",
        "card-offer": "आपकी जानकारी के बदले कार्ड अपग्रेड या ख़ास क्रेडिट कार्ड का प्रस्ताव",
        "survey-gift": "कंपनी की \"सालगिरह\" पर सर्वे के बदले मुफ़्त उपहार या टिकट — एयरलाइंस और सुपरमार्केट के नाम पर बार-बार",
        "share-chain": "इनाम के लिए मैसेज कई ग्रुप में भेजने को कहता है — धोखाधड़ी फैलाने की चाल",
        "greeting-link": "त्योहार की बधाई जो लिंक खोलने या नाम लिखने को कहती है — यह अकाउंट चुरा सकती है",
        "wrong-number": "किसी अजनबी का \"ग़लत नंबर\" या दोस्ताना मैसेज — निवेश और रोमांस धोखाधड़ी की आम शुरुआत",
        "chat-escalation": "बातचीत ग़लत नंबर या किसी अजनबी के हेलो से शुरू हुई (मैसेज {from}) और फिर पैसे या निवेश पर आ गई (मैसेज {to}) — यह लंबी ठगी का आम तरीका है",
        "invest-group": "WhatsApp या Telegram पर टिप्स ग्रुप या निवेश \"विशेषज्ञ\" का न्योता",
        "shares": "अनजान ब्रोकर से बड़ी कंपनियों के शेयर ख़रीदने का प्रचार — अरामको और बाज़ार नियामक सावधान कर चुके हैं",
        "emergency-relative": "दावा कि रिश्तेदार दुर्घटना या मुसीबत में है और तुरंत पैसे चाहिए",
        "overpayment": "दावा कि ग़लती से ज़्यादा रकम भेज दी और वापस माँगता है"
      },
      advice: {
        "apk-store": "मैसेज के लिंक से कभी ऐप इंस्टॉल न करें। ऐप सिर्फ़ आधिकारिक स्टोर से डाउनलोड करें।",
        "apk-installed": "अगर इंस्टॉल कर लिया है: इंटरनेट बंद करें, ऐप हटाएँ और तुरंत बैंक को कॉल करें।",
        "remote-never": "किसी के कहने पर रिमोट कंट्रोल ऐप इंस्टॉल न करें, और कॉल के दौरान स्क्रीन शेयर न करें।",
        "wallet-phrase": "लिंक से आई किसी साइट पर रिकवरी फ़्रेज़ न लिखें और वॉलेट न जोड़ें।",
        "recovery-scam": "कोई भी एडवांस फ़ीस लेकर चोरी का पैसा वापस नहीं दिलाता। सिर्फ़ पुलिस और अपने बैंक से संपर्क करें।",
        "blackmail-nopay": "न पैसे दें न मोलभाव करें; पैसे देने से आमतौर पर माँगें बढ़ती हैं।",
        "blackmail-report": "मैसेज सबूत के तौर पर रखें, संपर्क बंद करें और पुलिस को बताएँ। मदद माँगना सही क़दम है।",
        "account-official": "अकाउंट के किसी भी अलर्ट को ऐप के अंदर ही जाँचें, और मैसेज के लिंक से कभी लॉगिन न करें।",
        "tech-ignore": "पेज बंद करें और उस पर दिए किसी नंबर पर कॉल न करें; पुलिस और कंपनियाँ वेब पेज से आपका डिवाइस ब्लॉक नहीं करतीं।",
        "fee-upfront": "जो भी पैसा, इनाम, लोन या नौकरी देने से पहले फ़ीस माँगे, उसके ठग होने की बहुत ज़्यादा आशंका है।",
        "loan-licensed": "सिर्फ़ लाइसेंस प्राप्त बैंकों और संस्थाओं से लेन-देन करें, और ट्रांसफ़र या लिंक से एडवांस फ़ीस न दें।",
        "charity-licensed": "सिर्फ़ लाइसेंस प्राप्त चैरिटी और उनके आधिकारिक माध्यमों से दान दें, निजी खातों में नहीं।",
        "booking-verify": "एडवांस देने से पहले पक्का करें कि विज्ञापन देने वाले के पास लाइसेंस है, और कॉन्ट्रैक्ट या आधिकारिक रसीद लें।",
        "greeting-link": "असली बधाई को लिंक या आपके नाम की ज़रूरत नहीं। लिंक न खोलें।",
        "wrong-noreply": "अजनबियों के \"ग़लत नंबर\" वाले मैसेज का जवाब न दें; जवाब से पता चलता है कि नंबर चालू है। नंबर ब्लॉक करें।",
        "overpay-check": "अपना बैलेंस बैंक के अपने ऐप में जाँचें, और सिर्फ़ मैसेज या रसीद की फ़ोटो देखकर कभी पैसे वापस न करें।"
      },
      ui: {
        unclearTitle: "ज़रूरी: संकेत न मिलने का मतलब सुरक्षित होना नहीं",
        unclearBody: "काशिफ़ सिर्फ़ पहले से रिपोर्ट हुई धोखाधड़ी पहचानता है, और धोखेबाज़ रोज़ नए तरीक़े बनाते हैं। इस मैसेज पर कुछ करने से पहले ख़ुद से पूछें:",
        unclearQs: ["क्या मुझे इस मैसेज की उम्मीद थी?", "क्या यह पैसे, कोड या मेरी जानकारी माँगता है?", "क्या यह मुझे जल्दबाज़ी कराता या डराता है?"],
        unclearEnd: "अगर किसी का जवाब हाँ है, तो भेजने वाले से उसके आधिकारिक नंबर या ऐप के ज़रिए सीधे पुष्टि किए बिना कुछ न करें।"
      }
    },

    tl: {
      reasons: {
        "warning-about-scam": "Mukhang babala ito tungkol sa scam, hindi mismong scam",
        "reply-y": "Pinapasagot ka ng titik o numero, o pinapakopya ang link sa browser para ma-activate — paraan para malusutan ang proteksyon ng phone",
        "apk": "Pinapa-download ang app o file mula sa link imbes na sa opisyal na store — maaari nitong nakawin ang mga mensahe at bank account mo",
        "remote-access": "Pinapa-install ang remote-control app — nakokontrol ng scammer ang phone at banking app mo",
        "seed-phrase": "Hinihingi ang recovery phrase ng wallet o pinapakonekta ang wallet — kung sino ang may hawak nito ay makukuha ang lahat",
        "fund-recovery": "Nag-aalok na bawiin ang perang nawala sa scam — ikalawang scam na tumatarget sa mga biktima",
        "blackmail": "Nagbabantang ikakalat ang mga litrato o video kapag hindi ka nagbayad — blackmail ito, at hindi ito natitigil sa pagbabayad",
        "is-this-you": "Nagtatanong ng \"ikaw ba ito sa video?\" kasama ang link — paraan para nakawin ang social media account",
        "account-delete": "Nagbabantang buburahin ang social media account mo dahil sa \"paglabag\" at pinapa-apela sa link",
        "tech-support": "Sinasabing may virus o naka-block ang device mo at pinapatawag o pinapabayad ka — pekeng tech support",
        "points-expiry": "Sinasabing mag-e-expire ang reward points mo at pinapa-redeem sa link — laganap sa pangalan ng bangko at telco",
        "toll": "Naniningil ng hindi nabayarang toll o bayad sa kalsada — isa sa pinakakaraniwang scam text",
        "fine-discount": "Nag-aalok ng diskwento sa multa sa trapiko sa link — nagbabala na rito ang pulisya ng Oman at UAE",
        "utility": "Nagbabantang puputulin ang kuryente, tubig o serbisyo at pinapabayad sa link",
        "telecom-line": "Nagbabantang ibo-block ang numero o SIM mo at pinapa-verify sa link",
        "subscription": "Sinasabing pumalya ang bayad sa subscription at pinapa-update ang card mo sa link",
        "storage-full": "Sinasabing puno na ang storage at mabubura ang mga litrato mo",
        "login-alert": "Kahina-hinalang login alert na pinapakumpirma sa link — tingnan sa loob mismo ng app",
        "tx-confirm": "Pinapa-cancel o pinapakumpirma ang transaksyon sa link o reply — ang tunay na bangko ay pinatatawag ka sa opisyal na numero nito",
        "upfront-fee": "Humihingi ng paunang bayad bago ka makatanggap ng pera, premyo, loan o trabaho",
        "loan": "Nag-aalok ng instant loan o pagbura ng utang nang walang kondisyon — madalas nauuwi sa paunang bayad",
        "inheritance": "Nagbabalita ng mana o malaking halaga mula sa ibang bansa — isa sa pinakamatandang scam",
        "charity": "Humihingi ng donasyon sa personal na account o di-opisyal na link — online na pamamalimos na dumarami tuwing Ramadan",
        "travel-deal": "Murang Hajj, Umrah o travel package na may paunang bayad — nagbabala na rito ang Dubai Police",
        "rental": "Paupahang may kaakit-akit na presyo na humihingi ng deposito bago makita o magkaroon ng kontrata",
        "maid-agency": "Kasambahay o driver na \"available agad\" kapalit ng paunang padala",
        "too-cheap": "Presyong mas mababa nang husto sa merkado — karaniwang bitag ng pekeng tindahan at account",
        "gold": "Ginto o gold bar sa kaakit-akit na presyo kapalit ng paunang padala",
        "recruitment-fee": "Alok na trabaho o work visa na naniningil — ang tunay na employer ay hindi naniningil ng recruitment fee",
        "scholarship": "Scholarship na humihingi ng bayad o padala",
        "subsidy": "Nangangako ng ayuda o grant ng gobyerno sa link — hindi ganito nagbibigay ng benepisyo ang gobyerno",
        "id-update": "Pinapa-update ang detalye ng ID o residency mo sa link",
        "card-offer": "Nag-aalok ng card upgrade o eksklusibong credit card kapalit ng detalye mo",
        "survey-gift": "Libreng regalo o ticket para sa \"anibersaryo\" ng kumpanya kapalit ng survey — paulit-ulit sa pangalan ng airline at supermarket",
        "share-chain": "Pinapa-share ang mensahe sa maraming group para makuha ang premyo — paraan para ikalat ang scam",
        "greeting-link": "Pagbati sa okasyon na pinabubuksan ang link o pinasusulat ang pangalan mo — maaaring nakawin ang account mo",
        "wrong-number": "\"Wrong number\" o palakaibigang mensahe mula sa estranghero — karaniwang simula ng investment at romance scam",
        "chat-escalation": "Nagsimula ang usapan sa wrong number o pagbati ng isang estranghero (mensahe {from}) at napunta sa pera o pamumuhunan (mensahe {to}) — karaniwang daan ng mahabang scam",
        "invest-group": "Iniimbitahan ka sa tips group o investment \"expert\" sa WhatsApp o Telegram",
        "shares": "Hinihikayat kang bumili ng shares ng malalaking kumpanya sa di-kilalang broker — nagbabala na rito ang Aramco at mga regulator",
        "emergency-relative": "Sinasabing naaksidente o nagkaproblema ang kamag-anak mo at kailangan agad ng pera",
        "overpayment": "Sinasabing napadalhan ka ng sobrang pera nang hindi sinasadya at pinababalik ito"
      },
      advice: {
        "apk-store": "Huwag mag-install ng app mula sa link sa mensahe. Mag-download lamang sa opisyal na store.",
        "apk-installed": "Kung na-install mo na: patayin ang internet, burahin ang app at tawagan agad ang bangko.",
        "remote-never": "Huwag mag-install ng remote-control app dahil lang may nag-utos, at huwag i-share ang screen habang may tawag.",
        "wallet-phrase": "Huwag isulat ang recovery phrase o ikonekta ang wallet sa site na galing sa link.",
        "recovery-scam": "Walang nagbabawi ng ninakaw na pera kapalit ng paunang bayad. Ang pulisya at bangko mo lang ang kontakin.",
        "blackmail-nopay": "Huwag magbayad o makipagtawaran; kadalasan lalo pang dumarami ang hinihingi.",
        "blackmail-report": "Itabi ang mga mensahe bilang ebidensya, putulin ang ugnayan at i-report sa pulisya. Tama ang humingi ng tulong.",
        "account-official": "Buksan ang app mismo para tingnan ang anumang alert sa account mo, at huwag mag-login mula sa link sa mensahe.",
        "tech-ignore": "Isara ang page at huwag tawagan ang anumang numero rito; hindi bina-block ng pulisya o kumpanya ang device mo sa isang web page.",
        "fee-upfront": "Sinumang naniningil ng paunang bayad bago ka bigyan ng pera, premyo, loan o trabaho ay malamang scammer.",
        "loan-licensed": "Makipag-transaksyon lamang sa lisensyadong bangko at lender, at huwag magbayad ng paunang bayad sa padala o link.",
        "charity-licensed": "Mag-donate lamang sa lisensyadong charity at opisyal nilang channel, hindi sa personal na account.",
        "booking-verify": "Huwag magbayad ng deposito hangga't hindi natitiyak na lisensyado ang nag-aalok, may kontrata o opisyal na resibo.",
        "greeting-link": "Hindi kailangan ng tunay na pagbati ang link o pangalan mo. Huwag buksan ang link.",
        "wrong-noreply": "Huwag sumagot sa \"wrong number\" na mensahe ng estranghero; kinukumpirma ng sagot na aktibo ang numero mo. I-block ang numero.",
        "overpay-check": "Tingnan ang balance sa sariling app ng bangko mo, at huwag magbalik ng pera dahil lang sa mensahe o larawan ng resibo."
      },
      ui: {
        unclearTitle: "Mahalaga: kahit walang nakitang palatandaan, hindi ibig sabihing ligtas",
        unclearBody: "Ang alam lang ng Kashif ay mga scam na naiulat na dati, at araw-araw may bagong paraan ang mga scammer. Bago kumilos sa mensaheng ito, tanungin ang sarili:",
        unclearQs: ["Inaasahan ko ba ang mensaheng ito?", "Humihingi ba ito ng pera, code o detalye ko?", "Minamadali o tinatakot ba ako nito?"],
        unclearEnd: "Kung oo ang sagot sa alinman, huwag kumilos hangga't hindi nakukumpirma nang direkta sa nagpadala sa opisyal nilang numero o app."
      }
    },

    bn: {
      reasons: {
        "warning-about-scam": "এটি প্রতারণা নিয়ে সতর্কবার্তা মনে হচ্ছে, নিজে প্রতারণা নয়",
        "reply-y": "লিংক চালু করতে কোনো অক্ষর বা নম্বর দিয়ে উত্তর দিতে বা লিংক ব্রাউজারে কপি করতে বলে — ফোনের সুরক্ষা এড়ানোর কৌশল",
        "apk": "অফিসিয়াল স্টোরের বদলে লিংক থেকে অ্যাপ বা ফাইল ডাউনলোড করতে বলে — এটি আপনার মেসেজ ও ব্যাংক অ্যাকাউন্ট চুরি করতে পারে",
        "remote-access": "রিমোট কন্ট্রোল অ্যাপ ইনস্টল করতে বলে — এতে প্রতারক আপনার ফোন ও ব্যাংকিং অ্যাপের নিয়ন্ত্রণ পায়",
        "seed-phrase": "ওয়ালেটের রিকভারি ফ্রেজ চায় বা ওয়ালেট যুক্ত করতে বলে — যার কাছে এটি থাকে সে সব নিয়ে যেতে পারে",
        "fund-recovery": "প্রতারণায় হারানো টাকা ফেরত দেওয়ার প্রস্তাব — ভুক্তভোগীদের লক্ষ্য করে দ্বিতীয় প্রতারণা",
        "blackmail": "টাকা না দিলে ছবি বা ভিডিও ছড়ানোর হুমকি — এটি ব্ল্যাকমেইল, টাকা দিলে তা থামে না",
        "is-this-you": "লিংকসহ জিজ্ঞেস করে \"ভিডিওতে কি আপনি?\" — সোশ্যাল মিডিয়া অ্যাকাউন্ট চুরির কৌশল",
        "account-delete": "\"লঙ্ঘনের\" অজুহাতে সোশ্যাল মিডিয়া অ্যাকাউন্ট মুছে ফেলার হুমকি দিয়ে লিংকে আপিল করতে বলে",
        "tech-support": "দাবি করে আপনার ডিভাইসে ভাইরাস আছে বা সেটি ব্লক হয়ে গেছে, তারপর ফোন করতে বা টাকা দিতে বলে — ভুয়া টেক সাপোর্ট",
        "points-expiry": "বলে রিওয়ার্ড পয়েন্টের মেয়াদ শেষ হচ্ছে এবং লিংকে রিডিম করতে বলে — ব্যাংক ও মোবাইল অপারেটরের নামে খুব চলে",
        "toll": "বকেয়া টোল বা রোড ফি দিতে বলে — সবচেয়ে প্রচলিত প্রতারণার মেসেজগুলোর একটি",
        "fine-discount": "লিংকে ট্রাফিক জরিমানায় ছাড়ের প্রস্তাব — ওমান ও আমিরাতের পুলিশ এ বিষয়ে সতর্ক করেছে",
        "utility": "বিদ্যুৎ, পানি বা সেবা বন্ধের হুমকি দিয়ে লিংকে টাকা দিতে বলে",
        "telecom-line": "নম্বর বা সিম বন্ধের হুমকি দিয়ে লিংকে যাচাই করতে বলে",
        "subscription": "দাবি করে সাবস্ক্রিপশনের পেমেন্ট ব্যর্থ হয়েছে এবং লিংকে কার্ড আপডেট করতে বলে",
        "storage-full": "দাবি করে স্টোরেজ ভরে গেছে এবং আপনার ছবি মুছে যাবে",
        "login-alert": "সন্দেহজনক লগইন সতর্কবার্তা ও লিংকে নিশ্চিত করার অনুরোধ — অ্যাপের ভেতরেই যাচাই করুন",
        "tx-confirm": "লিংক বা উত্তরের মাধ্যমে লেনদেন বাতিল বা নিশ্চিত করতে বলে — আসল ব্যাংক তার অফিসিয়াল নম্বরে ফোন করতে বলে",
        "upfront-fee": "টাকা, পুরস্কার, ঋণ বা চাকরি পাওয়ার আগে অগ্রিম ফি চায়",
        "loan": "শর্ত ছাড়া তাৎক্ষণিক ঋণ বা দেনা পরিশোধের প্রস্তাব — প্রায়ই অগ্রিম ফিতে গিয়ে শেষ হয়",
        "inheritance": "উত্তরাধিকার বা বিদেশ থেকে বিশাল অঙ্কের খবর — সবচেয়ে পুরোনো প্রতারণাগুলোর একটি",
        "charity": "ব্যক্তিগত অ্যাকাউন্ট বা অনানুষ্ঠানিক লিংকে দান চায় — রমজানে এমন অনলাইন সাহায্য চাওয়া বেড়ে যায়",
        "travel-deal": "অগ্রিম টাকাসহ সস্তা হজ, উমরাহ বা ভ্রমণ প্যাকেজ — দুবাই পুলিশ এ বিষয়ে সতর্ক করেছে",
        "rental": "লোভনীয় দামে ভাড়ার বিজ্ঞাপন যা দেখার বা চুক্তির আগে অগ্রিম চায়",
        "maid-agency": "অগ্রিম টাকার বিনিময়ে \"এখনই পাওয়া যাবে\" গৃহকর্মী বা চালক",
        "too-cheap": "বাজারের চেয়ে অনেক কম দাম — ভুয়া দোকান ও অ্যাকাউন্টের প্রচলিত ফাঁদ",
        "gold": "অগ্রিম টাকার বিনিময়ে লোভনীয় দামে সোনা বা বার",
        "recruitment-fee": "ফি চাওয়া চাকরি বা ওয়ার্ক ভিসার প্রস্তাব — আসল নিয়োগকর্তা নিয়োগ ফি নেয় না",
        "scholarship": "ফি বা টাকা পাঠাতে বলা বৃত্তি",
        "subsidy": "লিংকে সরকারি অনুদান বা ভর্তুকির প্রতিশ্রুতি — সরকার এভাবে সুবিধা দেয় না",
        "id-update": "লিংকে পরিচয়পত্র বা রেসিডেন্সির তথ্য আপডেট করতে বলে",
        "card-offer": "আপনার তথ্যের বিনিময়ে কার্ড আপগ্রেড বা বিশেষ ক্রেডিট কার্ডের প্রস্তাব",
        "survey-gift": "কোম্পানির \"বার্ষিকী\" উপলক্ষে সার্ভের বিনিময়ে বিনামূল্যে উপহার বা টিকিট — এয়ারলাইন ও সুপারমার্কেটের নামে বারবার",
        "share-chain": "পুরস্কারের জন্য মেসেজটি কয়েকটি গ্রুপে পাঠাতে বলে — প্রতারণা ছড়ানোর কৌশল",
        "greeting-link": "উৎসবের শুভেচ্ছা যা লিংক খুলতে বা নাম লিখতে বলে — এটি অ্যাকাউন্ট চুরি করতে পারে",
        "wrong-number": "অপরিচিত কারও \"ভুল নম্বর\" বা বন্ধুত্বপূর্ণ মেসেজ — বিনিয়োগ ও রোমান্স প্রতারণার প্রচলিত শুরু",
        "chat-escalation": "কথোপকথন ভুল নম্বর বা অপরিচিত কারও হ্যালো দিয়ে শুরু হয়ে (মেসেজ {from}) টাকা বা বিনিয়োগে গিয়েছে (মেসেজ {to}) — এটি দীর্ঘ প্রতারণার সাধারণ পথ",
        "invest-group": "হোয়াটসঅ্যাপ বা টেলিগ্রামে টিপস গ্রুপ বা বিনিয়োগ \"বিশেষজ্ঞের\" আমন্ত্রণ",
        "shares": "অজানা ব্রোকারের মাধ্যমে বড় কোম্পানির শেয়ার কেনার প্রচার — আরামকো ও বাজার নিয়ন্ত্রকরা সতর্ক করেছে",
        "emergency-relative": "দাবি করে আত্মীয় দুর্ঘটনা বা বিপদে আছে এবং জরুরি টাকা লাগবে",
        "overpayment": "দাবি করে ভুলে বেশি টাকা পাঠিয়েছে এবং ফেরত চায়"
      },
      advice: {
        "apk-store": "মেসেজের লিংক থেকে কখনো অ্যাপ ইনস্টল করবেন না। শুধু অফিসিয়াল স্টোর থেকে ডাউনলোড করুন।",
        "apk-installed": "ইনস্টল করে থাকলে: ইন্টারনেট বন্ধ করুন, অ্যাপ মুছুন এবং এখনই ব্যাংকে ফোন করুন।",
        "remote-never": "কারও কথায় রিমোট কন্ট্রোল অ্যাপ ইনস্টল করবেন না, এবং কলের সময় স্ক্রিন শেয়ার করবেন না।",
        "wallet-phrase": "লিংক থেকে আসা কোনো সাইটে রিকভারি ফ্রেজ লিখবেন না বা ওয়ালেট যুক্ত করবেন না।",
        "recovery-scam": "অগ্রিম ফির বিনিময়ে কেউ চুরি যাওয়া টাকা ফেরত আনে না। শুধু পুলিশ ও আপনার ব্যাংকে যোগাযোগ করুন।",
        "blackmail-nopay": "টাকা দেবেন না, দরকষাকষিও করবেন না; টাকা দিলে সাধারণত দাবি বাড়ে।",
        "blackmail-report": "মেসেজগুলো প্রমাণ হিসেবে রাখুন, যোগাযোগ বন্ধ করুন এবং পুলিশকে জানান। সাহায্য চাওয়াই সঠিক পদক্ষেপ।",
        "account-official": "অ্যাকাউন্টের যেকোনো সতর্কবার্তা অ্যাপের ভেতরেই যাচাই করুন, এবং মেসেজের লিংক থেকে কখনো লগইন করবেন না।",
        "tech-ignore": "পেজটি বন্ধ করুন এবং সেখানকার কোনো নম্বরে ফোন করবেন না; পুলিশ বা কোম্পানি ওয়েব পেজ দিয়ে আপনার ডিভাইস ব্লক করে না।",
        "fee-upfront": "টাকা, পুরস্কার, ঋণ বা চাকরি দেওয়ার আগে যে ফি চায়, সে সম্ভবত প্রতারক।",
        "loan-licensed": "শুধু লাইসেন্সপ্রাপ্ত ব্যাংক ও প্রতিষ্ঠানের সঙ্গে লেনদেন করুন, এবং ট্রান্সফার বা লিংকে অগ্রিম ফি দেবেন না।",
        "charity-licensed": "শুধু লাইসেন্সপ্রাপ্ত দাতব্য সংস্থা ও তাদের অফিসিয়াল মাধ্যমে দান করুন, ব্যক্তিগত অ্যাকাউন্টে নয়।",
        "booking-verify": "বিজ্ঞাপনদাতা লাইসেন্সপ্রাপ্ত কি না এবং চুক্তি বা অফিসিয়াল রসিদ নিশ্চিত না হয়ে অগ্রিম দেবেন না।",
        "greeting-link": "আসল শুভেচ্ছার জন্য লিংক বা আপনার নাম লাগে না। লিংক খুলবেন না।",
        "wrong-noreply": "অপরিচিতদের \"ভুল নম্বর\" মেসেজের উত্তর দেবেন না; উত্তর দিলে বোঝা যায় নম্বরটি চালু। নম্বরটি ব্লক করুন।",
        "overpay-check": "ব্যাংকের নিজস্ব অ্যাপে ব্যালেন্স দেখুন, এবং মেসেজ বা রসিদের ছবির ভিত্তিতে টাকা ফেরত দেবেন না।"
      },
      ui: {
        unclearTitle: "জরুরি কথা: কোনো লক্ষণ না পাওয়া মানেই মেসেজটি নিরাপদ নয়",
        unclearBody: "কাশিফ শুধু আগে রিপোর্ট হওয়া প্রতারণা চেনে, আর প্রতারকরা প্রতিদিন নতুন কৌশল বানায়। এই মেসেজে কিছু করার আগে নিজেকে জিজ্ঞেস করুন:",
        unclearQs: ["আমি কি এই মেসেজের অপেক্ষায় ছিলাম?", "এটি কি টাকা, কোড বা আমার তথ্য চায়?", "এটি কি আমাকে তাড়া দেয় বা ভয় দেখায়?"],
        unclearEnd: "কোনোটির উত্তর হ্যাঁ হলে, প্রেরকের অফিসিয়াল নম্বর বা অ্যাপে সরাসরি যাচাই না করে কিছু করবেন না।"
      }
    }
  };
  Object.keys(ADD).forEach(function (lang) {
    Object.assign(I18N[lang].reasons, ADD[lang].reasons);
    Object.assign(I18N[lang].advice, ADD[lang].advice);
    Object.assign(I18N[lang].ui, ADD[lang].ui);
  });

  // Arabic text for the "no signs found" warning (reasons and advice come from engine.js)
  Object.assign(I18N.ar.ui, {
    unclearTitle: "تنبيه مهم: عدم اكتشاف علامات احتيال لا يعني أن الرسالة آمنة",
    unclearBody: "كاشف يعرف فقط أنواع الاحتيال التي سبق الإبلاغ عنها، والمحتالون يخترعون أساليب جديدة كل يوم. قبل أن تتصرف بناءً على هذه الرسالة، اسأل نفسك:",
    unclearQs: ["هل كنت أنتظر هذه الرسالة؟", "هل تطلب مالًا أو رمزًا أو بياناتي؟", "هل تستعجلني أو تخوّفني؟"],
    unclearEnd: "إذا كانت الإجابة \"نعم\" عن أي سؤال، فلا تتصرف قبل أن تتأكد من المرسل مباشرة عبر رقمه أو تطبيقه الرسمي."
  });


  // ------------------------------------------------------------------ v0.4
  var ADD4 = {
 "ar": {
  "ui": {
   "msgLabel": "الأجزاء التي أثارت الشك في رسالتك",
   "wrongBtn": "النتيجة غير صحيحة؟",
   "wrongBody": "نتيجة كاشف: {verdict}\n\nالصق الرسالة هنا بعد حذف أي اسم أو رقم هاتف أو رقم حساب:\n\n\nلماذا تعتقد أن النتيجة غير صحيحة؟\n"
  }
 },
 "en": {
  "reasons": {
   "link-official": "The link goes to «{real}», the known official site. That does not make the message safe; check the rest of it",
   "link-lookalike": "The site name «{real}» imitates «{brand}» and is not its official site",
   "link-mixed-script": "«{word}» hides letters from another alphabet that look like English letters — a trick to copy a known site name",
   "link-chat": "The link ({host}) opens a chat with an unknown number or account, not an official website",
   "chat-redirect": "Asks you to move to WhatsApp or Telegram with an unknown person — scammers avoid official channels",
   "callback": "Claims an order or charge you didn't make and asks you to call a number in the message — the caller will ask for your details or install an app on your phone",
   "chat-with-offer": "An offer of money, a prize or a job together with a request to talk on WhatsApp or Telegram — a known scam pattern"
  },
  "advice": {
   "chat-unknown": "Don't move to WhatsApp or Telegram with someone you don't know; real organisations use their official channels.",
   "callback-official": "Don't call the number in the message. Call the number on your card or in the official app."
  },
  "ui": {
   "msgLabel": "The parts of your message that raised concern",
   "wrongBtn": "Is this result wrong?",
   "wrongBody": "Kashif result: {verdict}\n\nPaste the message here after deleting any names, phone numbers and account numbers:\n\n\nWhy do you think the result is wrong?\n"
  }
 },
 "ur": {
  "reasons": {
   "link-official": "لنک «{real}» پر جاتا ہے جو معروف سرکاری ویب سائٹ ہے۔ اس سے پیغام محفوظ نہیں ہو جاتا؛ باقی پیغام بھی دیکھیں",
   "link-lookalike": "ویب سائٹ «{real}» نام «{brand}» کی نقل ہے اور اس کی سرکاری سائٹ نہیں",
   "link-mixed-script": "«{word}» میں دوسری زبان کے ایسے حروف چھپے ہیں جو انگریزی جیسے دکھتے ہیں — معروف سائٹ کی نقل کی چال",
   "link-chat": "لنک ({host}) کسی نامعلوم نمبر یا اکاؤنٹ سے چیٹ کھولتا ہے، سرکاری ویب سائٹ نہیں",
   "chat-redirect": "کسی نامعلوم شخص کے ساتھ واٹس ایپ یا ٹیلی گرام پر جانے کا کہتا ہے — فراڈ کرنے والے سرکاری ذرائع سے بچتے ہیں",
   "callback": "ایسے آرڈر یا چارج کا دعویٰ جو آپ نے نہیں کیا اور پیغام میں دیے نمبر پر کال کا کہتا ہے — کال پر آپ کی معلومات مانگی جائیں گی یا فون میں ایپ ڈلوائی جائے گی",
   "chat-with-offer": "رقم، انعام یا نوکری کی پیشکش کے ساتھ واٹس ایپ یا ٹیلی گرام پر بات کرنے کا کہنا — فراڈ کا معروف طریقہ"
  },
  "advice": {
   "chat-unknown": "کسی انجان کے ساتھ واٹس ایپ یا ٹیلی گرام پر نہ جائیں؛ اصلی ادارے اپنے سرکاری ذرائع استعمال کرتے ہیں۔",
   "callback-official": "پیغام میں دیے نمبر پر کال نہ کریں۔ کارڈ پر لکھے نمبر یا سرکاری ایپ سے رابطہ کریں۔"
  },
  "ui": {
   "msgLabel": "آپ کے پیغام کے وہ حصے جن پر شک ہوا",
   "wrongBtn": "کیا نتیجہ غلط ہے؟",
   "wrongBody": "کاشف کا نتیجہ: {verdict}\n\nنام، فون نمبر اور اکاؤنٹ نمبر ہٹا کر پیغام یہاں پیسٹ کریں:\n\n\nآپ کے خیال میں نتیجہ غلط کیوں ہے؟\n"
  }
 },
 "hi": {
  "reasons": {
   "link-official": "लिंक «{real}» पर जाता है, जो जानी-मानी आधिकारिक साइट है। इससे मैसेज सुरक्षित नहीं हो जाता; बाकी मैसेज भी जाँचें",
   "link-lookalike": "वेबसाइट का नाम «{real}» असल में «{brand}» की नकल है, और यह उसकी आधिकारिक साइट नहीं है",
   "link-mixed-script": "«{word}» में दूसरी वर्णमाला के ऐसे अक्षर छिपे हैं जो अंग्रेज़ी जैसे दिखते हैं — जानी-मानी साइट की नकल की चाल",
   "link-chat": "लिंक ({host}) किसी अनजान नंबर या अकाउंट से चैट खोलता है, आधिकारिक वेबसाइट नहीं",
   "chat-redirect": "किसी अनजान व्यक्ति के साथ WhatsApp या Telegram पर जाने को कहता है — धोखेबाज़ आधिकारिक माध्यमों से बचते हैं",
   "callback": "ऐसे ऑर्डर या शुल्क का दावा जो आपने नहीं किया और मैसेज के नंबर पर कॉल करने को कहता है — कॉल पर आपकी जानकारी माँगी जाएगी या फ़ोन में ऐप डलवाया जाएगा",
   "chat-with-offer": "पैसे, इनाम या नौकरी के प्रस्ताव के साथ WhatsApp या Telegram पर बात करने को कहना — धोखाधड़ी का जाना-पहचाना तरीक़ा"
  },
  "advice": {
   "chat-unknown": "किसी अनजान के साथ WhatsApp या Telegram पर न जाएँ; असली संस्थाएँ अपने आधिकारिक माध्यम इस्तेमाल करती हैं।",
   "callback-official": "मैसेज में दिए नंबर पर कॉल न करें। कार्ड पर लिखे नंबर या आधिकारिक ऐप से संपर्क करें।"
  },
  "ui": {
   "msgLabel": "आपके मैसेज के वे हिस्से जिन पर शक हुआ",
   "wrongBtn": "क्या नतीजा ग़लत है?",
   "wrongBody": "काशिफ़ का नतीजा: {verdict}\n\nनाम, फ़ोन नंबर और खाता नंबर हटाकर मैसेज यहाँ पेस्ट करें:\n\n\nआपको नतीजा ग़लत क्यों लगता है?\n"
  }
 },
 "tl": {
  "reasons": {
   "link-official": "Papunta ang link sa «{real}», ang kilalang opisyal na site. Hindi nito ginagawang ligtas ang mensahe; tingnan pa rin ang iba pang bahagi",
   "link-lookalike": "Ginagaya ng site na «{real}» ang «{brand}» at hindi ito ang opisyal nitong site",
   "link-mixed-script": "May nakatagong titik mula sa ibang alpabeto ang «{word}» na kamukha ng Ingles — paraan para gayahin ang kilalang site",
   "link-chat": "Nagbubukas ang link ({host}) ng chat sa di-kilalang numero o account, hindi opisyal na website",
   "chat-redirect": "Pinapalipat ka sa WhatsApp o Telegram kasama ang di-kilalang tao — iniiwasan ng scammer ang opisyal na channel",
   "callback": "Sinasabing may order o singil na hindi mo ginawa at pinatatawagan ang numero sa mensahe — hihingin ng tatawagan mo ang detalye mo o magpapa-install ng app",
   "chat-with-offer": "Alok na pera, premyo o trabaho kasabay ng pag-uusap sa WhatsApp o Telegram — kilalang paraan ng scam"
  },
  "advice": {
   "chat-unknown": "Huwag lumipat sa WhatsApp o Telegram kasama ang di-kilala; opisyal na channel ang gamit ng tunay na organisasyon.",
   "callback-official": "Huwag tawagan ang numero sa mensahe. Tawagan ang numero sa card mo o sa opisyal na app."
  },
  "ui": {
   "msgLabel": "Mga bahagi ng mensahe mo na nagdulot ng hinala",
   "wrongBtn": "Mali ba ang resulta?",
   "wrongBody": "Resulta ng Kashif: {verdict}\n\nI-paste dito ang mensahe matapos burahin ang mga pangalan, numero ng telepono at account:\n\n\nBakit sa tingin mo mali ang resulta?\n"
  }
 },
 "bn": {
  "reasons": {
   "link-official": "লিংকটি «{real}»-এ যায়, যা পরিচিত অফিসিয়াল সাইট। এতে মেসেজটি নিরাপদ হয়ে যায় না; বাকি অংশও দেখুন",
   "link-lookalike": "ওয়েবসাইট «{real}» নাম «{brand}»-এর নকল এবং এটি তার অফিসিয়াল সাইট নয়",
   "link-mixed-script": "«{word}»-এ অন্য বর্ণমালার এমন অক্ষর লুকানো যা ইংরেজির মতো দেখায় — পরিচিত সাইটের নকলের কৌশল",
   "link-chat": "লিংকটি ({host}) অজানা নম্বর বা অ্যাকাউন্টের সঙ্গে চ্যাট খোলে, অফিসিয়াল ওয়েবসাইট নয়",
   "chat-redirect": "অজানা ব্যক্তির সঙ্গে হোয়াটসঅ্যাপ বা টেলিগ্রামে যেতে বলে — প্রতারকরা অফিসিয়াল মাধ্যম এড়িয়ে চলে",
   "callback": "আপনি করেননি এমন অর্ডার বা চার্জের দাবি করে মেসেজের নম্বরে ফোন করতে বলে — ফোনে আপনার তথ্য চাওয়া হবে বা ফোনে অ্যাপ বসানো হবে",
   "chat-with-offer": "টাকা, পুরস্কার বা চাকরির প্রস্তাবের সঙ্গে হোয়াটসঅ্যাপ বা টেলিগ্রামে কথা বলতে বলা — প্রতারণার পরিচিত কৌশল"
  },
  "advice": {
   "chat-unknown": "অপরিচিত কারও সঙ্গে হোয়াটসঅ্যাপ বা টেলিগ্রামে যাবেন না; আসল প্রতিষ্ঠান তাদের অফিসিয়াল মাধ্যম ব্যবহার করে।",
   "callback-official": "মেসেজের নম্বরে ফোন করবেন না। কার্ডে লেখা নম্বর বা অফিসিয়াল অ্যাপে যোগাযোগ করুন।"
  },
  "ui": {
   "msgLabel": "আপনার মেসেজের যে অংশগুলো সন্দেহ জাগিয়েছে",
   "wrongBtn": "ফলাফল কি ভুল?",
   "wrongBody": "কাশিফের ফলাফল: {verdict}\n\nনাম, ফোন নম্বর ও অ্যাকাউন্ট নম্বর মুছে মেসেজটি এখানে পেস্ট করুন:\n\n\nআপনার মতে ফলাফল কেন ভুল?\n"
  }
 }
};
  Object.keys(ADD4).forEach(function (lang) {
    ["reasons", "advice", "ui"].forEach(function (k) {
      if (ADD4[lang][k]) { I18N[lang][k] = I18N[lang][k] || {}; Object.assign(I18N[lang][k], ADD4[lang][k]); }
    });
  });


  // ------------------------------------------------------------------ v0.5: phones
  var ADD5 = {
 "ar": {
  "installBtn": "ثبّت التطبيق",
  "iosSum": "آيفون: افحص من قائمة المشاركة ومن سيري",
  "iosSteps": [
   "افتح تطبيق «الاختصارات» واضغط +، وسمِّ الاختصار «افحص بكاشف».",
   "من زر (i) فعّل «إظهار في ورقة المشاركة»، واختر النص فقط، و«إذا لم يكن هناك إدخال: الحصول على الحافظة».",
   "أضف إجراء «ترميز URL» (URL Encode) لمدخل الاختصار.",
   "أضف إجراء «نص»: https://jssrom.github.io/kashif/#text= ثم النص المرمّز، ثم إجراء «فتح عناوين URL»."
  ],
  "iosSiri": "بعدها: اضغط مطولًا على أي رسالة ← مشاركة ← «افحص بكاشف». أو انسخ الرسالة وقل: «يا سيري، افحص بكاشف». الرسالة تبقى في جوالك، فهي توضع بعد علامة # في الرابط، وهذا الجزء لا يُرسل إلى أي خادم.",
  "iosAddBtn": "أضف اختصار كاشف",
  "tipIos": "في الآيفون: فعّل «تصفية المرسلين غير المعروفين» من إعدادات «الرسائل»، واضغط «الإبلاغ عن رسالة مزعجة» أسفل أي رسالة احتيال.",
  "tipAndroid": "في أندرويد: في تطبيق «رسائل Google» اضغط مطولًا على المحادثة ثم «حظر» و«الإبلاغ عن رسالة غير مرغوب فيها»، وتأكد أن «Google Play Protect» مفعّل من متجر Play."
 },
 "en": {
  "installBtn": "Install app",
  "iosSum": "iPhone: check from the Share menu and with Siri",
  "iosSteps": [
   "Open the Shortcuts app, tap + and name the shortcut “Check with Kashif”.",
   "In (i), turn on “Show in Share Sheet”, accept Text only, and set “If there’s no input: Get Clipboard”.",
   "Add the action “URL Encode” for the Shortcut Input.",
   "Add a “Text” action: https://jssrom.github.io/kashif/#text= followed by the encoded text, then “Open URLs”."
  ],
  "iosSiri": "Then press and hold any message → Share → “Check with Kashif”. Or copy the message and say “Hey Siri, Check with Kashif”. The message stays on your phone: it goes after the # in the link, and that part is never sent to any server.",
  "iosAddBtn": "Add the Kashif shortcut",
  "tipIos": "On iPhone: turn on “Filter Unknown Senders” in Messages settings, and tap “Report Junk” under any scam message.",
  "tipAndroid": "On Android: in Google Messages, press and hold the conversation, then “Block” and “Report spam”, and make sure Google Play Protect is on in the Play Store."
 },
 "ur": {
  "installBtn": "ایپ انسٹال کریں",
  "iosSum": "آئی فون: شیئر مینو اور سیری سے چیک کریں",
  "iosSteps": [
   "Shortcuts ایپ کھولیں، + دبائیں اور نام «Check with Kashif» رکھیں۔",
   "(i) میں «Show in Share Sheet» آن کریں، صرف Text منتخب کریں، اور «If there’s no input: Get Clipboard» رکھیں۔",
   "Shortcut Input کے لیے «URL Encode» ایکشن شامل کریں۔",
   "«Text» ایکشن: https://jssrom.github.io/kashif/#text= اور اس کے بعد انکوڈ شدہ متن، پھر «Open URLs»۔"
  ],
  "iosSiri": "پھر کسی بھی پیغام کو دیر تک دبائیں ← شیئر ← «Check with Kashif»۔ یا پیغام کاپی کر کے کہیں «Hey Siri, Check with Kashif»۔ پیغام آپ کے فون میں رہتا ہے: یہ لنک میں # کے بعد جاتا ہے، اور یہ حصہ کسی سرور کو نہیں بھیجا جاتا۔",
  "iosAddBtn": "کاشف شارٹ کٹ شامل کریں",
  "tipIos": "آئی فون پر: Messages کی سیٹنگز میں «Filter Unknown Senders» آن کریں، اور فراڈ پیغام کے نیچے «Report Junk» دبائیں۔",
  "tipAndroid": "اینڈرائیڈ پر: Google Messages میں گفتگو کو دیر تک دبائیں، پھر «Block» اور «Report spam»، اور Play Store میں Google Play Protect آن رکھیں۔"
 },
 "hi": {
  "installBtn": "ऐप इंस्टॉल करें",
  "iosSum": "iPhone: शेयर मेन्यू और Siri से जाँचें",
  "iosSteps": [
   "Shortcuts ऐप खोलें, + दबाएँ और नाम «Check with Kashif» रखें।",
   "(i) में «Show in Share Sheet» चालू करें, सिर्फ़ Text चुनें, और «If there’s no input: Get Clipboard» रखें।",
   "Shortcut Input के लिए «URL Encode» एक्शन जोड़ें।",
   "«Text» एक्शन: https://jssrom.github.io/kashif/#text= और उसके बाद एन्कोड किया टेक्स्ट, फिर «Open URLs»।"
  ],
  "iosSiri": "फिर किसी भी मैसेज को देर तक दबाएँ → शेयर → «Check with Kashif»। या मैसेज कॉपी करके कहें «Hey Siri, Check with Kashif»। मैसेज आपके फ़ोन में ही रहता है: यह लिंक में # के बाद जाता है, और यह हिस्सा किसी सर्वर को नहीं भेजा जाता।",
  "iosAddBtn": "काशिफ़ शॉर्टकट जोड़ें",
  "tipIos": "iPhone पर: Messages की सेटिंग्स में «Filter Unknown Senders» चालू करें, और धोखाधड़ी वाले मैसेज के नीचे «Report Junk» दबाएँ।",
  "tipAndroid": "Android पर: Google Messages में बातचीत को देर तक दबाएँ, फिर «Block» और «Report spam», और Play Store में Google Play Protect चालू रखें।"
 },
 "tl": {
  "installBtn": "I-install ang app",
  "iosSum": "iPhone: suriin mula sa Share menu at gamit si Siri",
  "iosSteps": [
   "Buksan ang Shortcuts app, pindutin ang + at pangalanang “Check with Kashif”.",
   "Sa (i), i-on ang “Show in Share Sheet”, Text lang ang tanggapin, at itakda ang “If there’s no input: Get Clipboard”.",
   "Idagdag ang action na “URL Encode” para sa Shortcut Input.",
   "Magdagdag ng “Text” action: https://jssrom.github.io/kashif/#text= kasunod ang encoded na teksto, saka “Open URLs”."
  ],
  "iosSiri": "Pagkatapos, pindutin nang matagal ang anumang mensahe → Share → “Check with Kashif”. O kopyahin ang mensahe at sabihing “Hey Siri, Check with Kashif”. Nananatili sa phone mo ang mensahe: inilalagay ito pagkatapos ng # sa link, at hindi ipinapadala ang bahaging iyon sa anumang server.",
  "iosAddBtn": "Idagdag ang Kashif shortcut",
  "tipIos": "Sa iPhone: i-on ang “Filter Unknown Senders” sa settings ng Messages, at pindutin ang “Report Junk” sa ilalim ng scam na mensahe.",
  "tipAndroid": "Sa Android: sa Google Messages, pindutin nang matagal ang usapan, saka “Block” at “Report spam”, at tiyaking naka-on ang Google Play Protect sa Play Store."
 },
 "bn": {
  "installBtn": "অ্যাপ ইনস্টল করুন",
  "iosSum": "আইফোন: শেয়ার মেনু ও সিরি থেকে যাচাই করুন",
  "iosSteps": [
   "Shortcuts অ্যাপ খুলুন, + চাপুন এবং নাম দিন «Check with Kashif»।",
   "(i)-এ «Show in Share Sheet» চালু করুন, শুধু Text নিন, এবং «If there’s no input: Get Clipboard» রাখুন।",
   "Shortcut Input-এর জন্য «URL Encode» অ্যাকশন যোগ করুন।",
   "«Text» অ্যাকশন: https://jssrom.github.io/kashif/#text= তারপর এনকোড করা লেখা, তারপর «Open URLs»।"
  ],
  "iosSiri": "তারপর যেকোনো মেসেজ চেপে ধরুন → Share → «Check with Kashif»। অথবা মেসেজ কপি করে বলুন «Hey Siri, Check with Kashif»। মেসেজটি আপনার ফোনেই থাকে: এটি লিংকে #-এর পরে যায়, আর সেই অংশ কোনো সার্ভারে পাঠানো হয় না।",
  "iosAddBtn": "কাশিফ শর্টকাট যোগ করুন",
  "tipIos": "আইফোনে: Messages সেটিংসে «Filter Unknown Senders» চালু করুন, আর প্রতারণার মেসেজের নিচে «Report Junk» চাপুন।",
  "tipAndroid": "অ্যান্ড্রয়েডে: Google Messages-এ কথোপকথন চেপে ধরে «Block» ও «Report spam» চাপুন, আর Play Store-এ Google Play Protect চালু রাখুন।"
 }
};
  Object.keys(ADD5).forEach(function (lang) { Object.assign(I18N[lang].ui, ADD5[lang]); });

  // v0.6: very long messages are checked up to a limit
  var ADD6 = {
    ar: { truncated: "الرسالة طويلة جدًا، فحصنا أول {n} حرف فقط. الصق الجزء المشكوك فيه وحده لفحص أدق." },
    en: { truncated: "This message is very long; only the first {n} characters were checked. Paste just the suspicious part for a closer check." },
    ur: { truncated: "یہ پیغام بہت لمبا ہے؛ صرف پہلے {n} حروف جانچے گئے۔ بہتر جانچ کے لیے صرف مشکوک حصہ پیسٹ کریں۔" },
    hi: { truncated: "यह संदेश बहुत लंबा है; केवल पहले {n} अक्षर जाँचे गए। बेहतर जाँच के लिए सिर्फ़ संदिग्ध हिस्सा पेस्ट करें।" },
    tl: { truncated: "Napakahaba ng mensaheng ito; ang unang {n} character lang ang nasuri. I-paste lang ang kahina-hinalang bahagi para mas masuri." },
    bn: { truncated: "মেসেজটি অনেক লম্বা, তাই শুধু প্রথম {n}টি অক্ষর যাচাই করা হয়েছে। ভালো ফলের জন্য শুধু সন্দেহজনক অংশটুকু পেস্ট করুন।" }
  };
  Object.keys(ADD6).forEach(function (lang) { Object.assign(I18N[lang].ui, ADD6[lang]); });

  // v0.8: scam types warned about in 2026
  var ADD8 = {
   "en": {
    "reasons": {
     "photo-bait": "Says it found your photo or a video of you and sends a link — a known lure to steal WhatsApp accounts",
     "device-link": "Asks you to enter a linking code or scan a code to link a device to your account — this is how scammers get into WhatsApp and read your messages",
     "flight-refund": "Mentions a cancelled flight or a refund — handle this only in the airline's app; scammers exploited cancellations during the airspace closures",
     "evacuation": "Offers “evacuation” or a “safe exit” for a fee or registration — fake sites like this appeared during the regional crisis",
     "insurance": "Offers insurance at a very low price or a big discount — Oman police warned about fake insurance accounts on Instagram",
     "official-video-call": "Claims the police or an official body will question or verify you by video call — police don't work this way; Oman police warned about it",
     "customs-hold": "Says your parcel is held at customs and asks for a fee or a classification — Abu Dhabi Customs warned about a message like this",
     "event-tickets": "Sells tickets to a big event as “guaranteed” or “last chance” — thousands of fake World Cup ticket sites were found",
     "card-pickup": "Asks you to cut up your card or hand it to a courier — banks never send anyone to collect your card",
     "id-app-approve": "Asks you to approve a request in your digital ID app or pick a number in it — approving gives the scammer access in your name",
     "dm-details": "Asks you to send your booking or card details in a private message — airlines don't handle refunds this way, and fake support accounts have done exactly this"
    },
    "advice": {
     "device-code": "Don't enter any linking code or scan a QR code because a message asked you to. Check linked devices in WhatsApp: Settings → Linked devices.",
     "travel-official": "Handle cancellations and refunds only in the airline's own app or website, and don't send booking details to an account in private messages.",
     "insurance-licensed": "Buy insurance directly from the company or a licensed broker, and check the policy before you pay.",
     "officialcall-hangup": "Police and official bodies don't question you over a video call or ask for a code or card details. Hang up and call the official number.",
     "tickets-official": "Buy tickets only from the event's official platform; don't pay for a screenshot or a ticket offered in a message.",
     "cardpickup-never": "Your bank never sends anyone to collect your card or asks you to cut it up. Call the number on the back of your card.",
     "idapp-own": "Never approve a request in your ID app that you didn't start yourself, even if someone asks you to."
    }
   },
   "ur": {
    "reasons": {
     "photo-bait": "کہتا ہے کہ آپ کی تصویر یا ویڈیو ملی ہے اور لنک بھیجتا ہے — واٹس ایپ اکاؤنٹ چرانے کا مشہور جال",
     "device-link": "لنک کوڈ درج کرنے یا اکاؤنٹ سے ڈیوائس جوڑنے کے لیے کوڈ اسکین کرنے کو کہتا ہے — اسی طرح دھوکے باز واٹس ایپ میں داخل ہو کر پیغامات پڑھتے ہیں",
     "flight-refund": "منسوخ پرواز یا رقم واپسی کا ذکر — یہ صرف ایئرلائن کی ایپ سے کریں؛ فضائی حدود بند ہونے کے دوران دھوکے بازوں نے اس سے فائدہ اٹھایا",
     "evacuation": "فیس یا رجسٹریشن کے بدلے «انخلا» یا «محفوظ راستہ» پیش کرتا ہے — علاقائی بحران میں ایسی جعلی سائٹس سامنے آئیں",
     "insurance": "بہت کم قیمت یا بڑی رعایت پر انشورنس پیش کرتا ہے — عمان پولیس نے انسٹاگرام پر جعلی انشورنس اکاؤنٹس سے خبردار کیا",
     "official-video-call": "دعویٰ کرتا ہے کہ پولیس یا سرکاری ادارہ ویڈیو کال پر آپ سے تفتیش یا تصدیق کرے گا — پولیس ایسا نہیں کرتی؛ عمان پولیس نے اس سے خبردار کیا",
     "customs-hold": "کہتا ہے کہ آپ کا پارسل کسٹمز میں روکا گیا ہے اور فیس یا درجہ بندی مانگتا ہے — ابوظہبی کسٹمز نے ایسے پیغام سے خبردار کیا",
     "event-tickets": "بڑے ایونٹ کے ٹکٹ «یقینی» یا «آخری موقع» کہہ کر بیچتا ہے — ورلڈ کپ ٹکٹوں کی ہزاروں جعلی سائٹس ملیں",
     "card-pickup": "کارڈ کاٹنے یا کوریئر کو دینے کو کہتا ہے — بینک کبھی کارڈ لینے کسی کو نہیں بھیجتے",
     "id-app-approve": "ڈیجیٹل شناختی ایپ میں درخواست منظور کرنے یا نمبر چننے کو کہتا ہے — منظوری دینے سے دھوکے باز کو آپ کے نام پر رسائی مل جاتی ہے",
     "dm-details": "نجی پیغام میں بکنگ یا کارڈ کی تفصیلات بھیجنے کو کہتا ہے — ایئرلائنز اس طرح رقم واپس نہیں کرتیں، اور جعلی سپورٹ اکاؤنٹس یہی کرتے رہے ہیں"
    },
    "advice": {
     "device-code": "کسی پیغام کے کہنے پر لنک کوڈ درج نہ کریں نہ QR کوڈ اسکین کریں۔ واٹس ایپ میں جڑی ڈیوائسز چیک کریں: Settings ← Linked devices۔",
     "travel-official": "منسوخی اور رقم واپسی صرف ایئرلائن کی اپنی ایپ یا ویب سائٹ سے کریں، اور نجی پیغامات میں بکنگ کی تفصیلات نہ بھیجیں۔",
     "insurance-licensed": "انشورنس براہِ راست کمپنی یا لائسنس یافتہ بروکر سے خریدیں، اور ادائیگی سے پہلے پالیسی کی تصدیق کریں۔",
     "officialcall-hangup": "پولیس اور سرکاری ادارے ویڈیو کال پر تفتیش نہیں کرتے نہ کوڈ یا کارڈ کی تفصیلات مانگتے ہیں۔ کال بند کریں اور سرکاری نمبر پر رابطہ کریں۔",
     "tickets-official": "ٹکٹ صرف ایونٹ کے سرکاری پلیٹ فارم سے خریدیں؛ اسکرین شاٹ یا پیغام میں پیش کردہ ٹکٹ کے لیے ادائیگی نہ کریں۔",
     "cardpickup-never": "بینک کبھی آپ کا کارڈ لینے کسی کو نہیں بھیجتا نہ اسے کاٹنے کو کہتا ہے۔ کارڈ کی پشت پر لکھے نمبر پر کال کریں۔",
     "idapp-own": "شناختی ایپ میں کوئی ایسی درخواست منظور نہ کریں جو آپ نے خود شروع نہ کی ہو، چاہے کوئی کہے۔"
    }
   },
   "hi": {
    "reasons": {
     "photo-bait": "कहता है कि आपकी फ़ोटो या वीडियो मिली है और लिंक भेजता है — WhatsApp अकाउंट चुराने का जाना-माना जाल",
     "device-link": "लिंकिंग कोड डालने या अकाउंट से डिवाइस जोड़ने के लिए कोड स्कैन करने को कहता है — ऐसे ही ठग WhatsApp में घुसकर आपके मैसेज पढ़ते हैं",
     "flight-refund": "रद्द फ़्लाइट या रिफ़ंड का ज़िक्र — यह केवल एयरलाइन के ऐप से करें; हवाई क्षेत्र बंद होने के दौरान ठगों ने इसका फ़ायदा उठाया",
     "evacuation": "फ़ीस या रजिस्ट्रेशन के बदले «निकासी» या «सुरक्षित रास्ता» दिलाने का दावा करता है — क्षेत्रीय संकट में ऐसी नकली साइटें दिखीं",
     "insurance": "बहुत कम कीमत या भारी छूट पर बीमा देता है — ओमान पुलिस ने इंस्टाग्राम पर नकली बीमा खातों से सावधान किया",
     "official-video-call": "दावा करता है कि पुलिस या सरकारी संस्था वीडियो कॉल पर आपसे पूछताछ करेगी या आपकी पहचान जाँचेगी — पुलिस ऐसा नहीं करती; ओमान पुलिस ने इससे सावधान किया",
     "customs-hold": "कहता है कि आपका पार्सल कस्टम में रुका है और फ़ीस भरने या सामान का प्रकार बताने को कहता है — अबू धाबी कस्टम ने ऐसे मैसेज से सावधान किया",
     "event-tickets": "बड़े इवेंट के टिकट «पक्के» या «आख़िरी मौका» कहकर बेचता है — वर्ल्ड कप टिकटों की हज़ारों नकली साइटें मिलीं",
     "card-pickup": "कार्ड काटने या कूरियर को देने को कहता है — बैंक कभी कार्ड लेने किसी को नहीं भेजते",
     "id-app-approve": "डिजिटल आईडी ऐप में अनुरोध मंज़ूर करने या नंबर चुनने को कहता है — मंज़ूरी देने से ठग आपके नाम से लॉगिन कर सकता है",
     "dm-details": "प्राइवेट मैसेज में बुकिंग या कार्ड की जानकारी भेजने को कहता है — एयरलाइंस रिफ़ंड ऐसे नहीं करतीं, और नकली सपोर्ट अकाउंट यही करते रहे हैं"
    },
    "advice": {
     "device-code": "किसी मैसेज के कहने पर लिंकिंग कोड न डालें और QR कोड स्कैन न करें। WhatsApp में जुड़े डिवाइस देखें: Settings → Linked devices।",
     "travel-official": "टिकट रद्द करने और रिफ़ंड का काम सिर्फ़ एयरलाइन के अपने ऐप या वेबसाइट से करें, और बुकिंग की जानकारी किसी अकाउंट को प्राइवेट मैसेज में न भेजें।",
     "insurance-licensed": "बीमा सीधे कंपनी या लाइसेंस प्राप्त ब्रोकर से खरीदें, और भुगतान से पहले पॉलिसी जाँचें।",
     "officialcall-hangup": "पुलिस और सरकारी संस्थाएँ वीडियो कॉल पर पूछताछ नहीं करतीं, न कोड या कार्ड की जानकारी माँगती हैं। कॉल काटें और आधिकारिक नंबर पर संपर्क करें।",
     "tickets-official": "टिकट केवल इवेंट के आधिकारिक प्लेटफ़ॉर्म से खरीदें; स्क्रीनशॉट या मैसेज में दिए टिकट के लिए भुगतान न करें।",
     "cardpickup-never": "बैंक कभी आपका कार्ड लेने किसी को नहीं भेजता और न उसे काटने को कहता है। कार्ड के पीछे लिखे नंबर पर कॉल करें।",
     "idapp-own": "आईडी ऐप में ऐसा कोई अनुरोध मंज़ूर न करें जो आपने ख़ुद शुरू न किया हो, चाहे कोई भी कहे।"
    }
   },
   "tl": {
    "reasons": {
     "photo-bait": "Sinasabing nakita ang litrato o video mo at nagpapadala ng link — kilalang pain para nakawin ang WhatsApp account",
     "device-link": "Pinapalagay ka ng linking code o pinapa-scan ng code para i-link ang device sa account mo — ganito nakakapasok ang scammer sa WhatsApp at nababasa ang mga mensahe mo",
     "flight-refund": "Binabanggit ang kanseladong flight o refund — sa app lang ng airline ito asikasuhin; sinamantala ito ng mga scammer noong sarado ang himpapawid",
     "evacuation": "Nag-aalok ng “evacuation” o “ligtas na paglabas” kapalit ng bayad o pagpaparehistro — lumabas ang mga pekeng site na ganito sa krisis sa rehiyon",
     "insurance": "Nag-aalok ng insurance sa napakababang presyo o malaking diskwento — nagbabala ang pulisya ng Oman tungkol sa pekeng insurance account sa Instagram",
     "official-video-call": "Sinasabing iimbestigahan o beberipikahin ka ng pulis o ahensya sa video call — hindi ganito ang pulisya; nagbabala rito ang pulisya ng Oman",
     "customs-hold": "Sinasabing naka-hold sa customs ang parcel mo at humihingi ng bayad o klasipikasyon — nagbabala ang Abu Dhabi Customs sa ganitong mensahe",
     "event-tickets": "Nagbebenta ng tiket sa malaking event na “garantisado” o “huling pagkakataon” — libu-libong pekeng site ng tiket sa World Cup ang natagpuan",
     "card-pickup": "Pinapagupit ang card mo o pinapaabot sa courier — hindi nagpapadala ang bangko ng kukuha ng card mo",
     "id-app-approve": "Pinapa-approve ang request sa digital ID app o pinapapili ng numero doon — ang pag-approve ay nagbibigay sa scammer ng access sa pangalan mo",
     "dm-details": "Pinapadala ang booking o card details sa private message — hindi ganito nagre-refund ang airline, at ganito mismo ang ginawa ng mga pekeng support account"
    },
    "advice": {
     "device-code": "Huwag maglagay ng linking code o mag-scan ng QR code dahil lang sa isang mensahe. Tingnan ang linked devices sa WhatsApp: Settings → Linked devices.",
     "travel-official": "Asikasuhin ang kanselasyon at refund sa sariling app o website lang ng airline, at huwag ipadala ang booking details sa account sa private message.",
     "insurance-licensed": "Bumili ng insurance direkta sa kompanya o sa lisensyadong broker, at tingnan ang polisiya bago magbayad.",
     "officialcall-hangup": "Hindi nag-iimbestiga ang pulis at mga ahensya sa video call at hindi humihingi ng code o card details. Ibaba ang tawag at tawagan ang opisyal na numero.",
     "tickets-official": "Bumili lang ng tiket sa opisyal na platform ng event; huwag magbayad para sa screenshot o tiket na alok sa mensahe.",
     "cardpickup-never": "Hindi nagpapadala ang bangko ng kukuha ng card mo at hindi ka pinapagupit nito. Tawagan ang numero sa likod ng card.",
     "idapp-own": "Huwag mag-approve ng request sa ID app na hindi ikaw ang nagsimula, kahit may nag-uutos."
    }
   },
   "bn": {
    "reasons": {
     "photo-bait": "বলে আপনার ছবি বা ভিডিও পাওয়া গেছে এবং লিংক পাঠায় — হোয়াটসঅ্যাপ অ্যাকাউন্ট চুরির পরিচিত ফাঁদ",
     "device-link": "লিংকিং কোড দিতে বা অ্যাকাউন্টে ডিভাইস যুক্ত করতে কোড স্ক্যান করতে বলে — এভাবেই প্রতারক হোয়াটসঅ্যাপে ঢুকে আপনার মেসেজ পড়ে",
     "flight-refund": "বাতিল ফ্লাইট বা রিফান্ডের উল্লেখ — এটি শুধু এয়ারলাইনের অ্যাপে করুন; আকাশপথ বন্ধের সময় প্রতারকরা এর সুযোগ নিয়েছে",
     "evacuation": "ফি বা নিবন্ধনের বিনিময়ে «উদ্ধার» বা «নিরাপদ প্রস্থান» দেয় — আঞ্চলিক সংকটে এমন ভুয়া সাইট দেখা গেছে",
     "insurance": "খুব কম দামে বা বড় ছাড়ে বিমা দেয় — ওমান পুলিশ ইনস্টাগ্রামে ভুয়া বিমা অ্যাকাউন্ট নিয়ে সতর্ক করেছে",
     "official-video-call": "দাবি করে পুলিশ বা সরকারি সংস্থা ভিডিও কলে আপনাকে জিজ্ঞাসাবাদ বা যাচাই করবে — পুলিশ এভাবে কাজ করে না; ওমান পুলিশ এ নিয়ে সতর্ক করেছে",
     "customs-hold": "বলে আপনার পার্সেল কাস্টমসে আটকে আছে এবং ফি বা পণ্যের ক্যাটাগরি জানতে চায় — আবুধাবি কাস্টমস এমন মেসেজ নিয়ে সতর্ক করেছে",
     "event-tickets": "বড় ইভেন্টের টিকিট «নিশ্চিত» বা «শেষ সুযোগ» বলে বিক্রি করে — বিশ্বকাপ টিকিটের হাজারো ভুয়া সাইট পাওয়া গেছে",
     "card-pickup": "কার্ড কাটতে বা কুরিয়ারকে দিতে বলে — ব্যাংক কখনো কার্ড নিতে কাউকে পাঠায় না",
     "id-app-approve": "ডিজিটাল আইডি অ্যাপে অনুরোধ অনুমোদন করতে বা নম্বর বাছতে বলে — অনুমোদন দিলে প্রতারক আপনার নামে প্রবেশ পায়",
     "dm-details": "ইনবক্সে বুকিং বা কার্ডের তথ্য পাঠাতে বলে — এয়ারলাইন এভাবে রিফান্ড দেয় না, আর ভুয়া সাপোর্ট অ্যাকাউন্টগুলো ঠিক এটাই করেছে"
    },
    "advice": {
     "device-code": "কারও মেসেজ পেয়ে লিংকিং কোড দেবেন না বা QR কোড স্ক্যান করবেন না। হোয়াটসঅ্যাপে যুক্ত ডিভাইস দেখুন: Settings → Linked devices।",
     "travel-official": "বাতিল ও রিফান্ড শুধু এয়ারলাইনের নিজস্ব অ্যাপ বা ওয়েবসাইটে করুন, এবং ইনবক্সে বুকিংয়ের তথ্য পাঠাবেন না।",
     "insurance-licensed": "সরাসরি কোম্পানি বা লাইসেন্সধারী ব্রোকার থেকে বিমা কিনুন, এবং টাকা দেওয়ার আগে পলিসি যাচাই করুন।",
     "officialcall-hangup": "পুলিশ ও সরকারি সংস্থা ভিডিও কলে জিজ্ঞাসাবাদ করে না, কোড বা কার্ডের তথ্যও চায় না। কল কেটে সরকারি নম্বরে যোগাযোগ করুন।",
     "tickets-official": "শুধু ইভেন্টের অফিসিয়াল প্ল্যাটফর্ম থেকে টিকিট কিনুন; স্ক্রিনশট বা মেসেজে দেওয়া টিকিটের জন্য টাকা দেবেন না।",
     "cardpickup-never": "ব্যাংক কখনো আপনার কার্ড নিতে কাউকে পাঠায় না বা কাটতে বলে না। কার্ডের পেছনের নম্বরে কল করুন।",
     "idapp-own": "আইডি অ্যাপে এমন কোনো অনুরোধ অনুমোদন করবেন না যা আপনি নিজে শুরু করেননি, কেউ বললেও।"
    }
   }
  };
  Object.keys(ADD8).forEach(function (lang) {
    ["reasons", "advice"].forEach(function (k) { Object.assign(I18N[lang][k], ADD8[lang][k]); });
  });

  // v0.10: Gulf police, central bank and regulator warnings, Sep–Dec 2026 (non-Arabic texts need a native speaker's review)
  var ADD10 = {
   "en": {
    "reasons": {
     "safe-account": "Asks you to move your money to a “safe account” — no bank ever asks this; it is the classic fake bank-employee call",
     "mistaken-forward": "Says money was sent to you by mistake and asks you to send it back to another number or account — let your bank reverse it instead",
     "case-abroad": "Claims to be an embassy, consulate or police and says your name is linked to a case, then asks for a transfer — official bodies do not do this",
     "money-mule": "Asks you to receive money in your account and pass it on for a commission — this is money laundering and the account owner is held responsible",
     "bank-change": "Says the bank account details for payment have changed — confirm by calling the supplier on a number you already know",
     "deposit-first": "Asks for a deposit before you see the item, or to someone else's account — a common trick in car, livestock and rental ads",
     "order-link": "Asks you to complete an order or payment through a link — buy only through the shop's own site or app",
     "id-app-login": "Asks you to log in or approve something with your digital ID app through a link or message — government services never ask this way",
     "national-day": "Promises a National Day gift or reward for citizens — these offers are fake and copy the look of official sites",
     "gov-asks-code": "Claims to be a government body and asks for a code, a password or a bank account number — government bodies don't ask for these in a message",
     "staff-asks-code": "Claims to be bank staff or customer service and asks for the code — real staff never ask for it"
    },
    "advice": {
     "safeacct-none": "There is no “safe account” to move your money to. Your bank will never ask you to transfer your money; call it on the number on the back of your card.",
     "mistaken-bank": "If money you don't recognise arrives, don't send it to any number or account. Call your bank so it returns it to the sender itself; sending it on yourself can tie you to money laundering.",
     "embassy-hangup": "Embassies and the police never ask you to transfer money “for verification” or to keep it from your family. Hang up and call them on their official number.",
     "mule-never": "Don't receive other people's money in your account or pass it on for a commission, and never rent out your account. It is money laundering and the account owner pays for it.",
     "bec-call": "Before any payment to a new bank account, call the supplier on a number you already had, not the one in the message."
    }
   },
   "ur": {
    "reasons": {
     "safe-account": "آپ سے رقم ایک «محفوظ اکاؤنٹ» میں منتقل کرنے کو کہتا ہے — کوئی بینک ایسا نہیں کہتا؛ یہ جعلی بینک ملازم کی مشہور کال ہے",
     "mistaken-forward": "کہتا ہے کہ غلطی سے آپ کو رقم بھیجی گئی اور اسے کسی دوسرے نمبر یا اکاؤنٹ پر واپس بھیجنے کو کہتا ہے — یہ کام اپنے بینک کو کرنے دیں",
     "case-abroad": "سفارت خانہ، قونصل خانہ یا پولیس ہونے کا دعویٰ کرتا ہے، کہتا ہے آپ کا نام کسی کیس سے جڑا ہے، پھر رقم مانگتا ہے — سرکاری ادارے ایسا نہیں کرتے",
     "money-mule": "آپ سے اپنے اکاؤنٹ میں رقم وصول کر کے کمیشن پر آگے بھیجنے کو کہتا ہے — یہ منی لانڈرنگ ہے اور اکاؤنٹ کا مالک ذمہ دار ہوتا ہے",
     "bank-change": "کہتا ہے کہ ادائیگی کے بینک اکاؤنٹ کی تفصیل بدل گئی ہے — سپلائر کو اس نمبر پر فون کر کے تصدیق کریں جو آپ کے پاس پہلے سے ہے",
     "deposit-first": "چیز دیکھنے سے پہلے یا کسی اور کے اکاؤنٹ میں بیعانہ مانگتا ہے — گاڑی، مویشی اور کرائے کے اشتہارات میں عام چال",
     "order-link": "لنک کے ذریعے آرڈر یا ادائیگی مکمل کرنے کو کہتا ہے — صرف دکان کی اپنی ویب سائٹ یا ایپ سے خریدیں",
     "id-app-login": "لنک یا پیغام کے ذریعے ڈیجیٹل شناختی ایپ میں لاگ اِن یا منظوری مانگتا ہے — سرکاری خدمات اس طرح نہیں پوچھتیں",
     "national-day": "قومی دن پر شہریوں کے لیے تحفے یا انعام کا وعدہ کرتا ہے — یہ پیشکشیں جعلی ہیں اور سرکاری سائٹس کی نقل کرتی ہیں",
     "gov-asks-code": "سرکاری ادارہ ہونے کا دعویٰ کر کے کوڈ، پاس ورڈ یا بینک اکاؤنٹ نمبر مانگتا ہے — سرکاری ادارے پیغام میں یہ نہیں مانگتے",
     "staff-asks-code": "بینک ملازم یا کسٹمر سروس ہونے کا دعویٰ کر کے کوڈ مانگتا ہے — اصلی ملازم یہ کبھی نہیں مانگتے"
    },
    "advice": {
     "safeacct-none": "کوئی «محفوظ اکاؤنٹ» نہیں ہوتا۔ آپ کا بینک کبھی رقم منتقل کرنے کو نہیں کہے گا؛ کارڈ کے پیچھے لکھے نمبر پر بینک کو فون کریں۔",
     "mistaken-bank": "اگر نامعلوم رقم آئے تو اسے کسی نمبر یا اکاؤنٹ پر نہ بھیجیں۔ اپنے بینک کو فون کریں تاکہ وہ خود بھیجنے والے کو واپس کرے؛ خود آگے بھیجنا آپ کو منی لانڈرنگ میں پھنسا سکتا ہے۔",
     "embassy-hangup": "سفارت خانے اور پولیس «تصدیق» کے لیے رقم یا گھر والوں سے راز رکھنے کو نہیں کہتے۔ کال بند کریں اور ان کے سرکاری نمبر پر فون کریں۔",
     "mule-never": "دوسروں کی رقم اپنے اکاؤنٹ میں نہ لیں، نہ کمیشن پر آگے بھیجیں، اور اپنا اکاؤنٹ کرائے پر نہ دیں۔ یہ منی لانڈرنگ ہے اور اکاؤنٹ کا مالک ذمہ دار ہوتا ہے۔",
     "bec-call": "کسی نئے بینک اکاؤنٹ میں ادائیگی سے پہلے سپلائر کو اس نمبر پر فون کریں جو آپ کے پاس پہلے سے تھا، پیغام والے نمبر پر نہیں۔"
    }
   },
   "hi": {
    "reasons": {
     "safe-account": "आपसे पैसा किसी «सुरक्षित खाते» में भेजने को कहता है — कोई बैंक ऐसा नहीं कहता; यह नकली बैंक कर्मचारी की आम कॉल है",
     "mistaken-forward": "कहता है कि गलती से आपको पैसे भेजे गए और उन्हें किसी दूसरे नंबर या खाते में लौटाने को कहता है — यह काम अपने बैंक से कराएँ",
     "case-abroad": "दूतावास, वाणिज्य दूतावास या पुलिस होने का दावा करता है, कहता है आपका नाम किसी मामले से जुड़ा है, फिर पैसे माँगता है — सरकारी संस्थाएँ ऐसा नहीं करतीं",
     "money-mule": "आपसे अपने खाते में पैसा लेकर कमीशन पर आगे भेजने को कहता है — यह मनी लॉन्ड्रिंग है और खाते का मालिक ज़िम्मेदार होता है",
     "bank-change": "कहता है कि भुगतान के बैंक खाते का विवरण बदल गया है — सप्लायर को उस नंबर पर फ़ोन करके पुष्टि करें जो आपके पास पहले से है",
     "deposit-first": "सामान देखने से पहले या किसी और के खाते में बयाना माँगता है — गाड़ी, पशु और किराये के विज्ञापनों में आम चाल",
     "order-link": "लिंक से ऑर्डर या भुगतान पूरा करने को कहता है — केवल दुकान की अपनी साइट या ऐप से खरीदें",
     "id-app-login": "लिंक या मैसेज के ज़रिए डिजिटल आईडी ऐप में लॉगिन करने या कुछ मंज़ूर करने को कहता है — सरकारी सेवाएँ ऐसा कभी नहीं कहतीं",
     "national-day": "राष्ट्रीय दिवस पर नागरिकों को उपहार या इनाम का वादा करता है — ये ऑफ़र नकली हैं और सरकारी साइटों की नकल करते हैं",
     "gov-asks-code": "सरकारी संस्था होने का दावा करके कोड, पासवर्ड या बैंक खाता नंबर माँगता है — सरकारी संस्थाएँ मैसेज में यह नहीं माँगतीं",
     "staff-asks-code": "बैंक कर्मचारी या कस्टमर सर्विस होने का दावा करके कोड माँगता है — असली कर्मचारी इसे कभी नहीं माँगते"
    },
    "advice": {
     "safeacct-none": "कोई «सुरक्षित खाता» नहीं होता। आपका बैंक कभी पैसे ट्रांसफ़र करने को नहीं कहेगा; कार्ड के पीछे लिखे नंबर पर बैंक को फ़ोन करें।",
     "mistaken-bank": "अगर अनजान पैसा आए तो उसे किसी नंबर या खाते में न भेजें। अपने बैंक को फ़ोन करें ताकि वह खुद भेजने वाले को लौटाए; खुद आगे भेजना आपको मनी लॉन्ड्रिंग में फँसा सकता है।",
     "embassy-hangup": "दूतावास और पुलिस कभी «सत्यापन» के नाम पर पैसे नहीं माँगते, और न ही परिवार से बात छिपाने को कहते हैं। कॉल काटें और उनके आधिकारिक नंबर पर फ़ोन करें।",
     "mule-never": "दूसरों का पैसा अपने खाते में न लें, कमीशन पर आगे न भेजें, और अपना खाता किराये पर न दें। यह मनी लॉन्ड्रिंग है और खाते का मालिक ज़िम्मेदार होता है।",
     "bec-call": "किसी नए बैंक खाते में भुगतान से पहले सप्लायर को उस नंबर पर फ़ोन करें जो आपके पास पहले से था, मैसेज वाले नंबर पर नहीं।"
    }
   },
   "tl": {
    "reasons": {
     "safe-account": "Pinalilipat ang pera mo sa isang “safe account” — walang bangkong humihingi nito; ito ang kilalang tawag ng pekeng empleyado ng bangko",
     "mistaken-forward": "Sinasabing napadalhan ka ng pera nang hindi sinasadya at pinababalik ito sa ibang numero o account — hayaang ang bangko mo ang magbalik nito",
     "case-abroad": "Nagpapanggap na embahada, konsulado o pulis, sinasabing may kaso ang pangalan mo, saka humihingi ng transfer — hindi ito ginagawa ng mga opisyal na ahensya",
     "money-mule": "Pinatatanggap ka ng pera sa account mo at pinapasa ito kapalit ng komisyon — money laundering ito at ang may-ari ng account ang mananagot",
     "bank-change": "Sinasabing nagbago ang bank account para sa bayad — kumpirmahin sa pagtawag sa supplier sa numerong alam mo na",
     "deposit-first": "Humihingi ng deposito bago mo makita ang item, o sa account ng ibang tao — karaniwang modus sa ads ng kotse, hayop at paupahan",
     "order-link": "Pinatatapos ang order o bayad sa pamamagitan ng link — bumili lang sa sariling site o app ng tindahan",
     "id-app-login": "Pinapa-login o pinaaaprubahan ka sa digital ID app mo sa link o mensahe — hindi ganito humingi ang mga serbisyo ng gobyerno",
     "national-day": "Nangangako ng regalo o gantimpala sa National Day para sa mamamayan — peke ang mga alok na ito at ginagaya ang itsura ng opisyal na site",
     "gov-asks-code": "Nagpapanggap na ahensya ng gobyerno at humihingi ng code, password o numero ng bank account — hindi ito hinihingi ng gobyerno sa mensahe",
     "staff-asks-code": "Nagpapanggap na staff ng bangko o customer service at humihingi ng code — hindi ito kailanman hinihingi ng totoong staff"
    },
    "advice": {
     "safeacct-none": "Walang “safe account” na lilipatan ng pera mo. Hindi ka kailanman pagpapadalahin ng bangko mo; tawagan ito sa numero sa likod ng card mo.",
     "mistaken-bank": "Kung may dumating na perang hindi mo kilala, huwag itong ipadala sa anumang numero o account. Tawagan ang bangko mo para sila ang magbalik sa nagpadala; ang pagpapasa mo nito ay maaaring magdawit sa iyo sa money laundering.",
     "embassy-hangup": "Hindi humihingi ang embahada o pulis ng pera “para sa beripikasyon” o ng paglilihim sa pamilya mo. Ibaba ang tawag at tumawag sa opisyal nilang numero.",
     "mule-never": "Huwag tumanggap ng pera ng iba sa account mo o ipasa ito kapalit ng komisyon, at huwag ipaupa ang account mo. Money laundering ito at ang may-ari ng account ang mananagot.",
     "bec-call": "Bago magbayad sa bagong bank account, tawagan ang supplier sa numerong mayroon ka na, hindi sa numero sa mensahe."
    }
   },
   "bn": {
    "reasons": {
     "safe-account": "আপনার টাকা একটি «নিরাপদ অ্যাকাউন্টে» সরাতে বলে — কোনো ব্যাংক এটা বলে না; এটি নকল ব্যাংক কর্মীর পরিচিত কল",
     "mistaken-forward": "বলে ভুল করে আপনাকে টাকা পাঠানো হয়েছে এবং অন্য নম্বর বা অ্যাকাউন্টে ফেরত দিতে বলে — আপনার ব্যাংককেই এটা ফেরত দিতে দিন",
     "case-abroad": "দূতাবাস, কনস্যুলেট বা পুলিশ বলে দাবি করে, বলে আপনার নাম কোনো মামলার সাথে যুক্ত, তারপর টাকা চায় — সরকারি সংস্থা এমন করে না",
     "money-mule": "আপনার অ্যাকাউন্টে টাকা নিয়ে কমিশনের বিনিময়ে আরেকজনকে পাঠাতে বলে — এটি মানি লন্ডারিং এবং অ্যাকাউন্টের মালিক দায়ী হন",
     "bank-change": "বলে পেমেন্টের ব্যাংক অ্যাকাউন্টের তথ্য বদলে গেছে — আগে থেকে জানা নম্বরে সরবরাহকারীকে ফোন করে নিশ্চিত হন",
     "deposit-first": "জিনিস দেখার আগে বা অন্য কারো অ্যাকাউন্টে অগ্রিম চায় — গাড়ি, পশু ও ভাড়ার বিজ্ঞাপনে প্রচলিত কৌশল",
     "order-link": "লিংকের মাধ্যমে অর্ডার বা পেমেন্ট শেষ করতে বলে — শুধু দোকানের নিজের সাইট বা অ্যাপ থেকে কিনুন",
     "id-app-login": "লিংক বা মেসেজের মাধ্যমে ডিজিটাল আইডি অ্যাপে লগইন বা অনুমোদন চায় — সরকারি সেবা এভাবে চায় না",
     "national-day": "জাতীয় দিবসে নাগরিকদের উপহার বা পুরস্কারের প্রতিশ্রুতি দেয় — এসব অফার নকল এবং সরকারি সাইটের মতো দেখায়",
     "gov-asks-code": "সরকারি সংস্থা বলে দাবি করে কোড, পাসওয়ার্ড বা ব্যাংক অ্যাকাউন্ট নম্বর চায় — সরকারি সংস্থা মেসেজে এগুলো চায় না",
     "staff-asks-code": "ব্যাংক কর্মী বা কাস্টমার সার্ভিস বলে দাবি করে কোড চায় — আসল কর্মীরা কখনো এটা চায় না"
    },
    "advice": {
     "safeacct-none": "টাকা সরানোর মতো কোনো «নিরাপদ অ্যাকাউন্ট» নেই। আপনার ব্যাংক কখনো টাকা ট্রান্সফার করতে বলবে না; কার্ডের পেছনের নম্বরে ব্যাংকে ফোন করুন।",
     "mistaken-bank": "অচেনা কারও কাছ থেকে টাকা এলে তা কোনো নম্বর বা অ্যাকাউন্টে পাঠাবেন না। ব্যাংকে ফোন করুন যাতে তারা নিজেরাই প্রেরককে ফেরত দেয়; নিজে পাঠালে আপনি মানি লন্ডারিংয়ে জড়িয়ে যেতে পারেন।",
     "embassy-hangup": "দূতাবাস ও পুলিশ «যাচাইয়ের» জন্য টাকা চায় না, পরিবারের কাছে কিছু গোপন রাখতেও বলে না। কল কেটে দিন এবং তাদের অফিসিয়াল নম্বরে ফোন করুন।",
     "mule-never": "অন্যের টাকা নিজের অ্যাকাউন্টে নেবেন না, কমিশনের বিনিময়ে পাঠাবেন না, এবং অ্যাকাউন্ট ভাড়া দেবেন না। এটি মানি লন্ডারিং এবং অ্যাকাউন্টের মালিক দায়ী হন।",
     "bec-call": "নতুন কোনো ব্যাংক অ্যাকাউন্টে পেমেন্টের আগে সরবরাহকারীকে আগে থেকে জানা নম্বরে ফোন করুন, মেসেজের নম্বরে নয়।"
    }
   }
  };
  Object.keys(ADD10).forEach(function (lang) {
    ["reasons", "advice"].forEach(function (k) { Object.assign(I18N[lang][k], ADD10[lang][k]); });
  });

  // v0.7: shorter results and quicker checking
  var ADD7 = {
    ar: { showAll: "عرض كل الأسباب ({n})", showLess: "عرض أهم الأسباب فقط", again: "افحص رسالة أخرى", autoChecked: "فُحصت الرسالة تلقائيًا بعد اللصق" },
    en: { showAll: "Show all reasons ({n})", showLess: "Show only the main reasons", again: "Check another message", autoChecked: "Checked automatically after pasting" },
    ur: { showAll: "تمام وجوہات دکھائیں ({n})", showLess: "صرف اہم وجوہات دکھائیں", again: "دوسرا پیغام جانچیں", autoChecked: "پیسٹ کرنے کے بعد خودکار جانچ ہو گئی" },
    hi: { showAll: "सभी कारण दिखाएँ ({n})", showLess: "सिर्फ़ मुख्य कारण दिखाएँ", again: "दूसरा मैसेज जाँचें", autoChecked: "पेस्ट करने के बाद अपने आप जाँचा गया" },
    tl: { showAll: "Ipakita ang lahat ng dahilan ({n})", showLess: "Ipakita lang ang pangunahing dahilan", again: "Suriin ang ibang mensahe", autoChecked: "Awtomatikong nasuri pagkatapos i-paste" },
    bn: { showAll: "সব কারণ দেখুন ({n})", showLess: "শুধু মূল কারণগুলো দেখুন", again: "আরেকটি মেসেজ যাচাই করুন", autoChecked: "পেস্ট করতেই নিজে থেকে যাচাই হয়ে গেছে" }
  };
  Object.keys(ADD7).forEach(function (lang) { Object.assign(I18N[lang].ui, ADD7[lang]); });
  // v0.11: new link signs and the long-message note
  var ADD11 = {"en": {"reasons": {"link-userhost": "The link is on «{real}», a site where anyone can make a page — it is not run by the company the message names", "link-obfuscated": "The link is written in a disguised way to get past filters — real websites don't do this", "padded": "The message is padded with repeated words or long blank space to hide its content from checks"}, "truncated": "This message is very long, so its first {n} and last {t} characters were checked. Paste just the suspicious part for a closer check."}, "ur": {"reasons": {"link-userhost": "لنک «{real}» پر ہے، ایسی سائٹ جہاں کوئی بھی صفحہ بنا سکتا ہے — اسے پیغام میں مذکور کمپنی نہیں چلاتی", "link-obfuscated": "لنک کو فلٹر سے بچانے کے لیے چھپا کر لکھا گیا ہے — اصلی ویب سائٹس ایسا نہیں کرتیں", "padded": "پیغام کو دہرائے گئے الفاظ یا لمبی خالی جگہ سے بھرا گیا ہے تاکہ اس کا مواد جانچ سے چھپ جائے"}, "truncated": "یہ پیغام بہت لمبا ہے، اس لیے اس کے پہلے {n} اور آخری {t} حروف جانچے گئے۔ بہتر جانچ کے لیے صرف مشکوک حصہ پیسٹ کریں۔"}, "hi": {"reasons": {"link-userhost": "लिंक «{real}» पर है, जहाँ कोई भी अपना पेज बना सकता है — इसे मैसेज में बताई गई कंपनी नहीं चलाती", "link-obfuscated": "लिंक को तोड़-मरोड़कर लिखा गया है ताकि फ़िल्टर उसे पकड़ न सके — असली वेबसाइटें ऐसा नहीं करतीं", "padded": "मैसेज में बार-बार वही शब्द या बहुत सारी खाली जगह डाली गई है, ताकि जाँच में असली बात छिप जाए"}, "truncated": "यह मैसेज बहुत लंबा है, इसलिए इसके पहले {n} और आख़िरी {t} अक्षर जाँचे गए। बेहतर जाँच के लिए सिर्फ़ संदिग्ध हिस्सा पेस्ट करें।"}, "tl": {"reasons": {"link-userhost": "Nasa «{real}» ang link, isang site kung saan kahit sino ay puwedeng gumawa ng page — hindi ito pinapatakbo ng kompanyang binanggit", "link-obfuscated": "Nakatago ang pagkakasulat ng link para makalusot sa filter — hindi ito ginagawa ng totoong website", "padded": "Pinuno ang mensahe ng paulit-ulit na salita o mahabang blangko para itago ang laman nito sa pagsusuri"}, "truncated": "Napakahaba ng mensahe kaya ang unang {n} at huling {t} character lang ang nasuri. I-paste lang ang kahina-hinalang bahagi para mas masuri."}, "bn": {"reasons": {"link-userhost": "লিংকটি «{real}»-এ, এমন সাইট যেখানে যে কেউ পেজ বানাতে পারে — মেসেজে যে কোম্পানির নাম আছে তারা এটি চালায় না", "link-obfuscated": "ফিল্টার এড়াতে লিংকটি ঘুরিয়ে-পেঁচিয়ে লেখা — আসল ওয়েবসাইট এমন করে না", "padded": "আসল কথা লুকাতে মেসেজটি একই শব্দ বারবার বা লম্বা ফাঁকা জায়গা দিয়ে ভরানো"}, "truncated": "মেসেজটি অনেক লম্বা, তাই শুধু প্রথম {n}টি আর শেষ {t}টি অক্ষর যাচাই করা হয়েছে। আরও ভালোভাবে যাচাই করতে শুধু সন্দেহজনক অংশটুকু পেস্ট করুন।"}};
  Object.keys(ADD11).forEach(function (lang) { Object.assign(I18N[lang].reasons, ADD11[lang].reasons); I18N[lang].ui.truncated = ADD11[lang].truncated; });
  I18N.ar.ui.truncated = "الرسالة طويلة جدًا، ففحصنا أول {n} حرف وآخر {t} حرف منها. الصق الجزء المشكوك فيه وحده لفحص أدق.";

  // v0.12: link from a result to the guide that explains it
  var ADD12 = {"ar": {"guideLink": "اقرأ الدليل: {title}", "guideLinkOther": "اقرأ الدليل: {title}"}, "en": {"guideLink": "Read the guide: {title}", "guideLinkOther": "Read the guide (Arabic): {title}"}, "ur": {"guideLink": "گائیڈ پڑھیں: {title}", "guideLinkOther": "گائیڈ پڑھیں (انگریزی): {title}"}, "hi": {"guideLink": "गाइड पढ़ें: {title}", "guideLinkOther": "गाइड पढ़ें (अंग्रेज़ी): {title}"}, "tl": {"guideLink": "Basahin ang gabay: {title}", "guideLinkOther": "Basahin ang gabay (Ingles): {title}"}, "bn": {"guideLink": "গাইড পড়ুন: {title}", "guideLinkOther": "গাইড পড়ুন (ইংরেজি): {title}"}};
  Object.keys(ADD12).forEach(function (lang) { Object.assign(I18N[lang].ui, ADD12[lang]); });

  // v0.13: phone numbers and QR code types
  var ADD13 = {"ar": {"reasons": {}, "advice": {}, "ui": {"qr_upi": "رمز دفع (UPI)", "qr_merchant": "رمز دفع لتاجر", "qr_crypto": "رمز عملة رقمية", "qr_sms": "رمز رسالة نصية", "qr_wifi": "رمز شبكة واي فاي", "qr_tel": "رمز اتصال", "qr_mail": "رمز بريد إلكتروني", "qr_geo": "رمز موقع على الخريطة", "qr_contact": "بطاقة جهة اتصال", "qrPayee": "المستفيد", "qrAddress": "العنوان", "qrAmount": "المبلغ", "qrNote": "الوصف", "qrNetwork": "اسم الشبكة", "qrNumber": "الرقم", "qrBody": "نص الرسالة", "qrName": "الاسم", "qrCoin": "العملة", "phonesTitle": "أرقام في الرسالة"}}, "en": {"reasons": {"phone-foreign": "The number to call or message is from {country} ({number}), but the message claims to be from a bank or official body — they use local numbers", "phone-call-given": "It asks you to call a number written in the message itself — only call the number on the back of your card or on the official website or app", "qr-pay": "A payment code: scanning it with a payment app sends money from your account. A QR code never receives money — anyone who says “scan to receive” is a scammer", "qr-pay-merchant": "A merchant payment code: scanning it pays from your account — check the merchant's name and the amount in your app before confirming", "qr-crypto": "A crypto code: it sends coins to an unknown address, and the payment cannot be reversed", "qr-sms": "A code that sends a ready-made text to a number — it may be a paid message or sign you up to a service", "qr-wifi": "A code that connects your phone to a Wi-Fi network — only join networks whose owner you know; a fake network can see what you send", "qr-tel": "A code that calls a phone number when scanned — check whose number it is before calling"}, "advice": {"qrpay-never-receive": "Only scan a payment code to pay for something you bought yourself. A QR code never receives money; anyone who says “scan to receive” is a scammer.", "qrpay-check-name": "Before confirming a payment, read the payee's name and the amount in your app, not in the message."}, "ui": {"qr_upi": "Payment code (UPI)", "qr_merchant": "Merchant payment code", "qr_crypto": "Crypto code", "qr_sms": "Text message code", "qr_wifi": "Wi-Fi network code", "qr_tel": "Phone call code", "qr_mail": "E-mail code", "qr_geo": "Map location code", "qr_contact": "Contact card", "qrPayee": "Payee", "qrAddress": "Address", "qrAmount": "Amount", "qrNote": "Note", "qrNetwork": "Network name", "qrNumber": "Number", "qrBody": "Message text", "qrName": "Name", "qrCoin": "Coin", "phonesTitle": "Numbers in the message"}}, "ur": {"reasons": {"phone-foreign": "کال یا پیغام کا نمبر {country} کا ہے ({number})، جبکہ پیغام بینک یا سرکاری ادارے کا ہونے کا دعویٰ کرتا ہے — یہ ادارے مقامی نمبر استعمال کرتے ہیں", "phone-call-given": "پیغام میں لکھے نمبر پر کال کرنے کو کہتا ہے — صرف کارڈ کی پشت یا سرکاری ویب سائٹ/ایپ پر لکھے نمبر پر کال کریں", "qr-pay": "ادائیگی کا کوڈ: ادائیگی ایپ سے اسکین کرنے پر آپ کے اکاؤنٹ سے رقم جاتی ہے۔ QR کوڈ کبھی رقم وصول نہیں کرتا — جو کہے «وصول کرنے کے لیے اسکین کریں» وہ دھوکے باز ہے", "qr-pay-merchant": "دکاندار کو ادائیگی کا کوڈ: اسکین کرنے سے آپ کے اکاؤنٹ سے ادائیگی ہوتی ہے — تصدیق سے پہلے ایپ میں نام اور رقم دیکھیں", "qr-crypto": "کرپٹو کوڈ: نامعلوم پتے پر سکے بھیجتا ہے، اور ادائیگی واپس نہیں ہو سکتی", "qr-sms": "ایسا کوڈ جو کسی نمبر پر تیار پیغام بھیجتا ہے — یہ بامعاوضہ پیغام یا کسی سروس کی رکنیت ہو سکتی ہے", "qr-wifi": "ایسا کوڈ جو فون کو وائی فائی سے جوڑتا ہے — صرف ان نیٹ ورکس سے جڑیں جن کے مالک کو جانتے ہوں؛ جعلی نیٹ ورک آپ کا بھیجا دیکھ سکتا ہے", "qr-tel": "اسکین کرنے پر فون نمبر ملانے والا کوڈ — کال سے پہلے دیکھیں نمبر کس کا ہے"}, "advice": {"qrpay-never-receive": "ادائیگی کا کوڈ صرف اپنی خریدی ہوئی چیز کی ادائیگی کے لیے اسکین کریں۔ QR کوڈ کبھی رقم وصول نہیں کرتا؛ «وصول کرنے کے لیے اسکین کریں» کہنے والا دھوکے باز ہے۔", "qrpay-check-name": "ادائیگی کی تصدیق سے پہلے وصول کنندہ کا نام اور رقم اپنی ایپ میں پڑھیں، پیغام میں نہیں۔"}, "ui": {"qr_upi": "ادائیگی کوڈ (UPI)", "qr_merchant": "دکاندار ادائیگی کوڈ", "qr_crypto": "کرپٹو کوڈ", "qr_sms": "ٹیکسٹ پیغام کوڈ", "qr_wifi": "وائی فائی کوڈ", "qr_tel": "کال کوڈ", "qr_mail": "ای میل کوڈ", "qr_geo": "نقشہ مقام کوڈ", "qr_contact": "رابطہ کارڈ", "qrPayee": "وصول کنندہ", "qrAddress": "پتہ", "qrAmount": "رقم", "qrNote": "تفصیل", "qrNetwork": "نیٹ ورک کا نام", "qrNumber": "نمبر", "qrBody": "پیغام", "qrName": "نام", "qrCoin": "سکہ", "phonesTitle": "پیغام میں نمبر"}}, "hi": {"reasons": {"phone-foreign": "कॉल या मैसेज के लिए दिया गया नंबर {country} का है ({number}), जबकि मैसेज बैंक या सरकारी संस्था का होने का दावा करता है — ऐसी संस्थाएँ स्थानीय नंबर इस्तेमाल करती हैं", "phone-call-given": "मैसेज में लिखे नंबर पर कॉल करने को कहता है — सिर्फ़ कार्ड के पीछे या आधिकारिक वेबसाइट/ऐप पर लिखे नंबर पर कॉल करें", "qr-pay": "पेमेंट कोड: इसे पेमेंट ऐप से स्कैन करने पर आपके खाते से पैसे जाते हैं। QR कोड स्कैन करने से कभी पैसे नहीं मिलते — जो कहे «पैसे पाने के लिए स्कैन करें», वह ठग है", "qr-pay-merchant": "दुकान का पेमेंट कोड: स्कैन करने पर आपके खाते से पैसे जाते हैं — पुष्टि करने से पहले ऐप में दुकानदार का नाम और रकम देखें", "qr-crypto": "क्रिप्टो कोड: यह अनजान पते पर क्रिप्टो भेजता है, और भेजा हुआ पैसा वापस नहीं हो सकता", "qr-sms": "ऐसा कोड जो किसी नंबर पर पहले से लिखा मैसेज भेजता है — इसमें पैसे कट सकते हैं या कोई सर्विस चालू हो सकती है", "qr-wifi": "ऐसा कोड जो फ़ोन को वाई-फ़ाई से जोड़ता है — सिर्फ़ उन नेटवर्क से जुड़ें जिनके मालिक को जानते हों; नकली नेटवर्क वाला देख सकता है कि आप क्या भेज रहे हैं", "qr-tel": "स्कैन करने पर फ़ोन नंबर मिलाने वाला कोड — कॉल करने से पहले देखें कि नंबर किसका है"}, "advice": {"qrpay-never-receive": "पेमेंट कोड सिर्फ़ अपनी ख़रीदी चीज़ के पैसे देने के लिए स्कैन करें। QR कोड स्कैन करने से कभी पैसे नहीं मिलते; जो कहे «पैसे पाने के लिए स्कैन करें», वह ठग है।", "qrpay-check-name": "पेमेंट की पुष्टि करने से पहले पैसे पाने वाले का नाम और रकम अपने ऐप में देखें, मैसेज में नहीं।"}, "ui": {"qr_upi": "पेमेंट कोड (UPI)", "qr_merchant": "दुकान का पेमेंट कोड", "qr_crypto": "क्रिप्टो कोड", "qr_sms": "SMS भेजने वाला कोड", "qr_wifi": "वाई-फ़ाई कोड", "qr_tel": "कॉल लगाने वाला कोड", "qr_mail": "ईमेल भेजने वाला कोड", "qr_geo": "मैप लोकेशन का कोड", "qr_contact": "कॉन्टैक्ट कार्ड", "qrPayee": "पैसे पाने वाला", "qrAddress": "पता", "qrAmount": "रकम", "qrNote": "विवरण", "qrNetwork": "नेटवर्क का नाम", "qrNumber": "नंबर", "qrBody": "मैसेज", "qrName": "नाम", "qrCoin": "कॉइन", "phonesTitle": "मैसेज में नंबर"}}, "tl": {"reasons": {"phone-foreign": "Ang numerong tatawagan o ime-message ay galing sa {country} ({number}), pero sinasabi ng mensahe na galing ito sa bangko o ahensya — lokal na numero ang gamit nila", "phone-call-given": "Pinapatawag ka sa numerong nakasulat sa mensahe mismo — tawagan lang ang numero sa likod ng card o sa opisyal na website o app", "qr-pay": "Payment code: kapag ini-scan sa payment app, may perang lalabas sa account mo. Hindi tumatanggap ng pera ang QR code — scammer ang nagsasabing “i-scan para matanggap”", "qr-pay-merchant": "Payment code ng tindahan: ang pag-scan ay nagbabayad mula sa account mo — tingnan ang pangalan at halaga sa app bago kumpirmahin", "qr-crypto": "Crypto code: nagpapadala ng coins sa hindi kilalang address, at hindi na maibabalik ang bayad", "qr-sms": "Code na nagpapadala ng handang text sa isang numero — maaaring may bayad o mag-subscribe ka sa serbisyo", "qr-wifi": "Code na kumokonekta sa Wi-Fi — kumonekta lang sa network na kilala mo ang may-ari; nakikita ng pekeng network ang ipinapadala mo", "qr-tel": "Code na tumatawag sa numero kapag ini-scan — alamin muna kung kanino ang numero"}, "advice": {"qrpay-never-receive": "Mag-scan lang ng payment code para magbayad sa binili mo mismo. Hindi tumatanggap ng pera ang QR code; scammer ang nagsasabing “i-scan para matanggap”.", "qrpay-check-name": "Bago kumpirmahin ang bayad, basahin ang pangalan ng tatanggap at halaga sa app mo, hindi sa mensahe."}, "ui": {"qr_upi": "Payment code (UPI)", "qr_merchant": "Payment code ng tindahan", "qr_crypto": "Crypto code", "qr_sms": "Text message code", "qr_wifi": "Wi-Fi code", "qr_tel": "Code na tumatawag", "qr_mail": "E-mail code", "qr_geo": "Lokasyon sa mapa", "qr_contact": "Contact card", "qrPayee": "Tatanggap", "qrAddress": "Address", "qrAmount": "Halaga", "qrNote": "Paliwanag", "qrNetwork": "Pangalan ng network", "qrNumber": "Numero", "qrBody": "Mensahe", "qrName": "Pangalan", "qrCoin": "Coin", "phonesTitle": "Mga numero sa mensahe"}}, "bn": {"reasons": {"phone-foreign": "কল বা মেসেজ করার নম্বরটি {country}-এর ({number}), অথচ মেসেজটি নিজেকে ব্যাংক বা সরকারি সংস্থার বলে দাবি করে — এরা দেশের ভেতরের নম্বর ব্যবহার করে", "phone-call-given": "মেসেজে লেখা নম্বরে কল করতে বলে — শুধু কার্ডের পেছনে বা অফিসিয়াল ওয়েবসাইট/অ্যাপে লেখা নম্বরে কল করুন", "qr-pay": "পেমেন্ট কোড: পেমেন্ট অ্যাপে স্ক্যান করলে আপনার অ্যাকাউন্ট থেকে টাকা যায়। QR কোড স্ক্যান করে কখনো টাকা পাওয়া যায় না — যে বলে «টাকা পেতে স্ক্যান করুন» সে প্রতারক", "qr-pay-merchant": "মার্চেন্ট পেমেন্ট কোড: স্ক্যান করলে আপনার অ্যাকাউন্ট থেকে পরিশোধ হয় — নিশ্চিত করার আগে অ্যাপে নাম ও পরিমাণ দেখুন", "qr-crypto": "ক্রিপ্টো কোড: অজানা ঠিকানায় কয়েন পাঠায়, আর পেমেন্ট ফেরত আনা যায় না", "qr-sms": "এমন কোড যা কোনো নম্বরে আগে থেকে লেখা মেসেজ পাঠায় — এতে টাকা কাটতে পারে বা কোনো সার্ভিস চালু হয়ে যেতে পারে", "qr-wifi": "এমন কোড যা ফোনকে ওয়াই-ফাইয়ে যুক্ত করে — শুধু পরিচিত মালিকের নেটওয়ার্কে যুক্ত হন; ভুয়া নেটওয়ার্ক আপনি যা পাঠান তা দেখতে পারে", "qr-tel": "স্ক্যান করলে ফোন নম্বরে কল করে এমন কোড — কল করার আগে দেখুন নম্বরটি কার"}, "advice": {"qrpay-never-receive": "শুধু নিজের কেনা জিনিসের দাম দিতে পেমেন্ট কোড স্ক্যান করুন। QR কোড স্ক্যান করে কখনো টাকা পাওয়া যায় না; «টাকা পেতে স্ক্যান করুন» যে বলে সে প্রতারক।", "qrpay-check-name": "পেমেন্ট নিশ্চিত করার আগে প্রাপকের নাম ও পরিমাণ নিজের অ্যাপে দেখুন, মেসেজে নয়।"}, "ui": {"qr_upi": "পেমেন্ট কোড (UPI)", "qr_merchant": "মার্চেন্ট পেমেন্ট কোড", "qr_crypto": "ক্রিপ্টো কোড", "qr_sms": "SMS পাঠানোর কোড", "qr_wifi": "ওয়াই-ফাই কোড", "qr_tel": "ফোন কল করার কোড", "qr_mail": "ইমেইল পাঠানোর কোড", "qr_geo": "ম্যাপ লোকেশনের কোড", "qr_contact": "কন্টাক্ট কার্ড", "qrPayee": "প্রাপক", "qrAddress": "ঠিকানা", "qrAmount": "পরিমাণ", "qrNote": "নোট", "qrNetwork": "নেটওয়ার্কের নাম", "qrNumber": "নম্বর", "qrBody": "মেসেজের লেখা", "qrName": "নাম", "qrCoin": "কয়েন", "phonesTitle": "মেসেজে থাকা নম্বর"}}};
  Object.keys(ADD13).forEach(function (lang) {
    if (lang !== "ar") { Object.assign(I18N[lang].reasons, ADD13[lang].reasons); Object.assign(I18N[lang].advice, ADD13[lang].advice); }
    Object.assign(I18N[lang].ui, ADD13[lang].ui);
  });

  // v0.14: device-linking codes, unlisted country sites, and an iPhone shortcut that keeps the message out of the browser history
  var ADD14 = {"ar": {"ui": {"imageCut": "الصورة طويلة جدًا، فقرأنا الجزء الأول منها فقط. صوّر الباقي في صورة أخرى.", "qr_device": "رمز ربط جهاز بحسابك", "pasteTap": "اضغط «لصق» لفحص الرسالة التي شاركتها.", "truncated": "الرسالة طويلة جدًا، ففحصنا أول {n} حرف وآخر {t} حرف منها. الصق الجزء المشكوك فيه وحده لفحص أدق.", "iosSteps": ["افتح تطبيق «الاختصارات» واضغط +، وسمِّ الاختصار «افحص بكاشف».", "من زر (i) فعّل «إظهار في ورقة المشاركة»، واختر النص فقط، و«إذا لم يكن هناك إدخال: الحصول على الحافظة».", "أضف إجراء «نسخ إلى الحافظة» (Copy to Clipboard) لمدخل الاختصار.", "أضف إجراء «فتح عناوين URL» واكتب فيه: https://jssrom.github.io/kashif/#paste"], "iosSiri": "بعدها: اضغط مطولًا على أي رسالة ← مشاركة ← «افحص بكاشف»، ثم اضغط «لصق» في الصفحة. أو انسخ الرسالة وقل: «يا سيري، افحص بكاشف». الرسالة تبقى في جوالك ولا تُكتب في الرابط، فلا تُحفظ في سجل المتصفح."}}, "en": {"reasons": {"link-unlisted": "«{real}» carries the name «{brand}», but it isn't on our list of official sites — check it from the company's own app or known website", "qr-device": "This code links a new device to your {app} account: whoever gave it to you could read your messages and control your account — scan it only if it is on your own device's screen"}, "ui": {"imageCut": "The picture is very long, so only its first part was read. Send the rest as another picture.", "qr_device": "Code that links a device to your account", "pasteTap": "Tap “Paste” to check the message you shared.", "iosSteps": ["Open the Shortcuts app, tap + and name the shortcut “Check with Kashif”.", "In (i), turn on “Show in Share Sheet”, accept Text only, and set “If there’s no input: Get Clipboard”.", "Add the action “Copy to Clipboard” for the Shortcut Input.", "Add the action “Open URLs” with: https://jssrom.github.io/kashif/#paste"], "iosSiri": "Then press and hold any message → Share → “Check with Kashif”, and tap “Paste” on the page. Or copy the message and say “Hey Siri, Check with Kashif”. The message stays on your phone and is never written in the link, so it isn’t saved in the browser history."}}, "ur": {"reasons": {"link-unlisted": "«{real}» پر «{brand}» کا نام ہے، لیکن یہ ہماری سرکاری ویب سائٹس کی فہرست میں نہیں — کمپنی کی اپنی ایپ یا معروف ویب سائٹ سے تصدیق کریں", "qr-device": "یہ کوڈ آپ کے {app} اکاؤنٹ سے ایک نیا آلہ جوڑتا ہے: جس نے یہ کوڈ دیا وہ آپ کے پیغامات پڑھ سکتا اور اکاؤنٹ چلا سکتا ہے — صرف تب اسکین کریں جب یہ آپ کے اپنے آلے کی اسکرین پر ہو"}, "ui": {"imageCut": "تصویر بہت لمبی ہے، اس لیے صرف پہلا حصہ پڑھا گیا۔ باقی حصہ دوسری تصویر میں بھیجیں۔", "qr_device": "اکاؤنٹ سے آلہ جوڑنے والا کوڈ", "pasteTap": "شیئر کیا گیا پیغام چیک کرنے کے لیے «پیسٹ» دبائیں۔", "iosSteps": ["Shortcuts ایپ کھولیں، + دبائیں اور نام «Check with Kashif» رکھیں۔", "(i) میں «Show in Share Sheet» آن کریں، صرف Text منتخب کریں، اور «If there’s no input: Get Clipboard» رکھیں۔", "Shortcut Input کے لیے «Copy to Clipboard» ایکشن شامل کریں۔", "«Open URLs» ایکشن شامل کریں اور یہ لکھیں: https://jssrom.github.io/kashif/#paste"], "iosSiri": "پھر کسی بھی پیغام کو دیر تک دبائیں ← شیئر ← «Check with Kashif»، اور صفحے پر «پیسٹ» دبائیں۔ یا پیغام کاپی کر کے کہیں «Hey Siri, Check with Kashif»۔ پیغام آپ کے فون میں رہتا ہے اور لنک میں نہیں لکھا جاتا، اس لیے براؤزر کی ہسٹری میں محفوظ نہیں ہوتا۔"}}, "hi": {"reasons": {"link-unlisted": "«{real}» पर «{brand}» का नाम है, लेकिन यह हमारी आधिकारिक साइटों की सूची में नहीं है — कंपनी के अपने ऐप या जानी-पहचानी वेबसाइट से जाँचें", "qr-device": "यह कोड आपके {app} अकाउंट से एक नया डिवाइस जोड़ता है: कोड देने वाला आपके मैसेज पढ़ सकता है और अकाउंट चला सकता है — इसे तभी स्कैन करें जब यह आपके अपने डिवाइस की स्क्रीन पर हो"}, "ui": {"imageCut": "तस्वीर बहुत लंबी है, इसलिए सिर्फ़ पहला हिस्सा पढ़ा गया। बाकी हिस्सा दूसरी तस्वीर में भेजें।", "qr_device": "अकाउंट से डिवाइस जोड़ने वाला कोड", "pasteTap": "शेयर किया गया मैसेज जाँचने के लिए «पेस्ट» दबाएँ।", "iosSteps": ["Shortcuts ऐप खोलें, + दबाएँ और नाम «Check with Kashif» रखें।", "(i) में «Show in Share Sheet» चालू करें, सिर्फ़ Text चुनें, और «If there’s no input: Get Clipboard» रखें।", "Shortcut Input के लिए «Copy to Clipboard» एक्शन जोड़ें।", "«Open URLs» एक्शन जोड़ें और यह लिखें: https://jssrom.github.io/kashif/#paste"], "iosSiri": "फिर किसी भी मैसेज को देर तक दबाएँ → शेयर → «Check with Kashif», और पेज पर «पेस्ट» दबाएँ। या मैसेज कॉपी करके कहें «Hey Siri, Check with Kashif»। मैसेज आपके फ़ोन में ही रहता है और लिंक में नहीं लिखा जाता, इसलिए ब्राउज़र की हिस्ट्री में सेव नहीं होता।"}}, "tl": {"reasons": {"link-unlisted": "May pangalang «{brand}» ang «{real}», pero wala ito sa listahan namin ng mga opisyal na site — i-check sa mismong app o kilalang website ng kumpanya", "qr-device": "Ikinakabit ng code na ito ang bagong device sa {app} account mo: mababasa ng nagbigay nito ang mga mensahe mo at makokontrol ang account mo — i-scan lang kung nasa screen ito ng sarili mong device"}, "ui": {"imageCut": "Napakahaba ng larawan kaya unang bahagi lang ang nabasa. Ipadala ang natitira sa ibang larawan.", "qr_device": "Code na nagkakabit ng device sa account mo", "pasteTap": "Pindutin ang “I-paste” para suriin ang ibinahagi mong mensahe.", "iosSteps": ["Buksan ang Shortcuts app, pindutin ang + at pangalanang “Check with Kashif”.", "Sa (i), i-on ang “Show in Share Sheet”, Text lang ang tanggapin, at itakda ang “If there’s no input: Get Clipboard”.", "Idagdag ang action na “Copy to Clipboard” para sa Shortcut Input.", "Idagdag ang action na “Open URLs” at ilagay ang: https://jssrom.github.io/kashif/#paste"], "iosSiri": "Pagkatapos, pindutin nang matagal ang anumang mensahe → Share → “Check with Kashif”, saka pindutin ang “I-paste” sa page. O kopyahin ang mensahe at sabihing “Hey Siri, Check with Kashif”. Nananatili sa phone mo ang mensahe at hindi isinusulat sa link, kaya hindi ito nase-save sa history ng browser."}}, "bn": {"reasons": {"link-unlisted": "«{real}»-এ «{brand}» নামটি আছে, কিন্তু এটি আমাদের অফিসিয়াল সাইটের তালিকায় নেই — কোম্পানির নিজস্ব অ্যাপ বা পরিচিত ওয়েবসাইট থেকে যাচাই করুন", "qr-device": "এই কোডটি আপনার {app} অ্যাকাউন্টে একটি নতুন ডিভাইস যুক্ত করে: যে কোডটি দিয়েছে সে আপনার মেসেজ পড়তে ও অ্যাকাউন্ট নিয়ন্ত্রণ করতে পারবে — শুধু আপনার নিজের ডিভাইসের স্ক্রিনে থাকলেই স্ক্যান করুন"}, "ui": {"imageCut": "ছবিটি খুব লম্বা, তাই শুধু প্রথম অংশ পড়া হয়েছে। বাকিটা আরেকটি ছবিতে দিন।", "qr_device": "অ্যাকাউন্টে ডিভাইস যুক্ত করার কোড", "pasteTap": "শেয়ার করা মেসেজটি যাচাই করতে «পেস্ট» চাপুন।", "iosSteps": ["Shortcuts অ্যাপ খুলুন, + চাপুন এবং নাম দিন «Check with Kashif»।", "(i)-এ «Show in Share Sheet» চালু করুন, শুধু Text নিন, এবং «If there’s no input: Get Clipboard» রাখুন।", "Shortcut Input-এর জন্য «Copy to Clipboard» অ্যাকশন যোগ করুন।", "«Open URLs» অ্যাকশন যোগ করে লিখুন: https://jssrom.github.io/kashif/#paste"], "iosSiri": "তারপর যেকোনো মেসেজ চেপে ধরুন → Share → «Check with Kashif», আর পেজে «পেস্ট» চাপুন। অথবা মেসেজ কপি করে বলুন «Hey Siri, Check with Kashif»। মেসেজটি আপনার ফোনেই থাকে এবং লিংকে লেখা হয় না, তাই ব্রাউজারের হিস্ট্রিতে সেভ হয় না।"}}};
  Object.keys(ADD14).forEach(function (lang) {
    if (lang !== "ar") Object.assign(I18N[lang].reasons, ADD14[lang].reasons);
    Object.assign(I18N[lang].ui, ADD14[lang].ui);
  });

  // v0.16: signs learned from real scam messages (Arabic comes from the engine)
  var ADD15 = {
    "en": {"app-support": "It claims to be the support or security team of WhatsApp or another app — these apps don't message you to ask for a code or threaten to close your account", "easy-income": "It promises easy daily income from your phone or home — real job offers don't promise a daily amount with no experience or interview", "debt-threat": "It claims you owe money and threatens court or police so you pay at once — ask the company itself on its official number before paying anything", "visa-offer": "It promises a guaranteed visa or one without requirements — nobody can guarantee a visa, and embassies don't sell them by message", "tax-refund": "It promises a tax refund or government money — open the official site yourself and check; don't use the link in the message", "wallet-bait": "It gives you a ready account full of crypto and its password — a known bait: the site then asks you for “fees” to withdraw, and there is no money", "parcel-address": "It says your address is wrong or incomplete and asks you to fill it in — open the courier's app yourself and check the tracking number, not from the message", "parcel-fee": "It asks for a fee to deliver a parcel — pay only in the courier's app or on the site you type yourself, not from the link in the message"},
    "ur": {"app-support": "یہ واٹس ایپ یا کسی اور ایپ کی سپورٹ یا سکیورٹی ٹیم ہونے کا دعویٰ کرتا ہے — یہ ایپس کوڈ مانگنے یا اکاؤنٹ بند کرنے کی دھمکی کے لیے پیغام نہیں بھیجتیں", "easy-income": "موبائل یا گھر سے روزانہ آسان کمائی کا وعدہ کرتا ہے — اصلی نوکری تجربے یا انٹرویو کے بغیر روزانہ رقم کا وعدہ نہیں کرتی", "debt-threat": "قرض کا دعویٰ کر کے عدالت یا پولیس کی دھمکی دیتا ہے تاکہ آپ فوراً ادائیگی کریں — ادائیگی سے پہلے ادارے کے سرکاری نمبر پر خود پوچھیں", "visa-offer": "گارنٹی والے یا بغیر شرائط ویزے کا وعدہ کرتا ہے — ویزے کی گارنٹی کوئی نہیں دے سکتا، اور سفارت خانے پیغام کے ذریعے ویزا نہیں بیچتے", "tax-refund": "ٹیکس کی واپسی یا سرکاری رقم کا وعدہ کرتا ہے — سرکاری ویب سائٹ خود کھول کر دیکھیں، پیغام کا لنک استعمال نہ کریں", "wallet-bait": "کرپٹو سے بھرا تیار اکاؤنٹ اور اس کا پاس ورڈ دیتا ہے — معروف جال: ویب سائٹ رقم نکالنے کے لیے «فیس» مانگتی ہے اور اصل میں کوئی رقم نہیں ہوتی", "parcel-address": "کہتا ہے آپ کا پتہ غلط یا نامکمل ہے اور اسے پُر کرنے کو کہتا ہے — کوریئر کی ایپ خود کھول کر ٹریکنگ نمبر دیکھیں، پیغام سے نہیں", "parcel-fee": "پارسل پہنچانے کے لیے فیس مانگتا ہے — صرف کوریئر کی ایپ یا خود ٹائپ کی ہوئی ویب سائٹ پر ادائیگی کریں، پیغام کے لنک سے نہیں"},
    "hi": {"app-support": "यह व्हाट्सऐप या किसी और ऐप की सपोर्ट या सुरक्षा टीम होने का दावा करता है — ये ऐप कोड माँगने या अकाउंट बंद करने की धमकी देने के लिए मैसेज नहीं भेजते", "easy-income": "फ़ोन या घर से रोज़ आसान कमाई का वादा करता है — असली नौकरी बिना अनुभव या इंटरव्यू के रोज़ की रकम का वादा नहीं करती", "debt-threat": "कर्ज़ का दावा करके अदालत या पुलिस की धमकी देता है ताकि आप तुरंत पैसे दें — कुछ भी देने से पहले संस्था के आधिकारिक नंबर पर ख़ुद पूछें", "visa-offer": "गारंटी वाले या बिना शर्त वीज़ा का वादा करता है — वीज़ा की गारंटी कोई नहीं दे सकता, और दूतावास मैसेज से वीज़ा नहीं बेचते", "tax-refund": "टैक्स रिफ़ंड या सरकारी पैसे का वादा करता है — आधिकारिक वेबसाइट ख़ुद खोलकर देखें, मैसेज का लिंक इस्तेमाल न करें", "wallet-bait": "क्रिप्टो से भरा तैयार अकाउंट और उसका पासवर्ड देता है — जाना-पहचाना जाल: साइट पैसे निकालने के लिए «फ़ीस» माँगती है और असल में कोई पैसा नहीं होता", "parcel-address": "कहता है कि आपका पता ग़लत या अधूरा है और उसे भरने को कहता है — कूरियर का ऐप ख़ुद खोलकर ट्रैकिंग नंबर देखें, मैसेज से नहीं", "parcel-fee": "पार्सल पहुँचाने के लिए फ़ीस माँगता है — सिर्फ़ कूरियर के ऐप या ख़ुद टाइप की हुई साइट पर भुगतान करें, मैसेज के लिंक से नहीं"},
    "tl": {"app-support": "Nagpapanggap itong support o security team ng WhatsApp o ibang app — hindi nagme-message ang mga app na ito para humingi ng code o magbantang isara ang account mo", "easy-income": "Nangangako ng madaling kita araw-araw mula sa phone o bahay — ang totoong trabaho ay hindi nangangako ng arawang halaga nang walang karanasan o interview", "debt-threat": "Sinasabing may utang ka at nagbabanta ng korte o pulis para magbayad ka agad — tanungin muna ang kumpanya sa opisyal na numero bago magbayad", "visa-offer": "Nangangako ng garantisadong visa o walang requirements — walang makakagarantiya ng visa, at hindi ito ibinebenta ng mga embahada sa mensahe", "tax-refund": "Nangangako ng tax refund o pera ng gobyerno — ikaw mismo ang magbukas ng opisyal na site at mag-check, huwag gamitin ang link sa mensahe", "wallet-bait": "Binibigyan ka ng account na puno ng crypto at ng password nito — kilalang pain: hihingan ka ng site ng “fee” para mag-withdraw, at walang totoong pera", "parcel-address": "Sinasabing mali o kulang ang address mo at pinapapunan ito — buksan mismo ang app ng courier at i-check ang tracking number, hindi mula sa mensahe", "parcel-fee": "Humihingi ng bayad para maihatid ang parcel — magbayad lang sa app ng courier o sa site na ikaw mismo ang nag-type, hindi sa link ng mensahe"},
    "bn": {"app-support": "এটি হোয়াটসঅ্যাপ বা অন্য অ্যাপের সাপোর্ট বা নিরাপত্তা দল বলে দাবি করে — এসব অ্যাপ কোড চাইতে বা অ্যাকাউন্ট বন্ধের হুমকি দিতে মেসেজ পাঠায় না", "easy-income": "ফোন বা ঘর থেকে প্রতিদিন সহজ আয়ের প্রতিশ্রুতি দেয় — আসল চাকরি অভিজ্ঞতা বা ইন্টারভিউ ছাড়া দৈনিক টাকার প্রতিশ্রুতি দেয় না", "debt-threat": "আপনার কাছে টাকা পাওনা আছে বলে আদালত বা পুলিশের ভয় দেখায়, যাতে এখনই টাকা দেন — কিছু দেওয়ার আগে প্রতিষ্ঠানের অফিসিয়াল নম্বরে নিজে ফোন করে জিজ্ঞেস করুন", "visa-offer": "নিশ্চিত বা শর্ত ছাড়া ভিসার প্রতিশ্রুতি দেয় — ভিসার নিশ্চয়তা কেউ দিতে পারে না, আর দূতাবাস মেসেজে ভিসা বিক্রি করে না", "tax-refund": "কর ফেরত বা সরকারি টাকার প্রতিশ্রুতি দেয় — অফিসিয়াল সাইট নিজে খুলে দেখুন, মেসেজের লিংক ব্যবহার করবেন না", "wallet-bait": "ক্রিপ্টো ভরা একটা রেডি অ্যাকাউন্ট আর তার পাসওয়ার্ড দিয়ে দেয় — পরিচিত ফাঁদ: টাকা তুলতে গেলে সাইটটি «ফি» চায়, আসলে কোনো টাকাই নেই", "parcel-address": "বলে আপনার ঠিকানা ভুল বা অসম্পূর্ণ এবং তা পূরণ করতে বলে — কুরিয়ারের অ্যাপ নিজে খুলে ট্র্যাকিং নম্বর দেখুন, মেসেজ থেকে নয়", "parcel-fee": "পার্সেল পৌঁছাতে ফি চায় — শুধু কুরিয়ারের অ্যাপে বা নিজে টাইপ করা সাইটে টাকা দিন, মেসেজের লিংক থেকে নয়"}
  };
  Object.keys(ADD15).forEach(function (lang) { Object.assign(I18N[lang].reasons, ADD15[lang]); });

  // v0.19: invitations to casinos and betting (Arabic comes from the engine): [the sign, the advice]
  var ADD19 = {
    en: ["An invitation to a casino or betting through a link or chat from a stranger — the site may take your deposit and account details and never pay you",
         "Don't deposit money or register your wallet or card on a betting site whose link came in a message."],
    ur: ["کسی اجنبی کے لنک یا چیٹ سے جوئے یا کیسینو کی دعوت — یہ سائٹ آپ کی جمع رقم اور اکاؤنٹ کی معلومات لے سکتی ہے اور کچھ ادا نہ کرے",
         "پیغام میں آئے لنک والی جوئے کی سائٹ پر پیسے جمع نہ کریں اور اپنا والٹ یا کارڈ درج نہ کریں۔"],
    hi: ["किसी अनजान के लिंक या चैट से कैसीनो या सट्टे का न्योता — यह साइट आपका जमा पैसा और खाते की जानकारी ले सकती है और कुछ भी न चुकाए",
         "मैसेज में आए लिंक वाली सट्टे की साइट पर पैसे जमा न करें और अपना वॉलेट या कार्ड न जोड़ें।"],
    tl: ["Imbitasyon sa casino o pustahan mula sa link o chat ng hindi mo kilala — puwedeng kunin ng site ang deposito at detalye ng account mo at hindi ka bayaran",
         "Huwag magdeposito o magrehistro ng wallet o card mo sa pasugalang ang link ay dumating sa mensahe."],
    bn: ["অচেনা কারও লিংক বা চ্যাট থেকে ক্যাসিনো বা বাজির আমন্ত্রণ — সাইটটি আপনার জমা টাকা আর অ্যাকাউন্টের তথ্য নিয়ে নিতে পারে, কিন্তু কখনো টাকা দেবে না",
         "মেসেজে আসা লিংকের বাজির সাইটে টাকা জমা দেবেন না, নিজের ওয়ালেট বা কার্ডও যোগ করবেন না।"]
  };
  Object.keys(ADD19).forEach(function (lang) {
    I18N[lang].reasons["gambling"] = ADD19[lang][0]; I18N[lang].advice["gambling-nopay"] = ADD19[lang][1];
  });

  // v0.17: links that pass you on to another site, and the statistical model's sign (Arabic comes from the engine)
  var ADD17 = {
    en: { "link-redirect": "The link starts with «{host}» but it sends you on to another site: «{real}»", "model": "The wording resembles real scam messages that people reported (a statistical estimate made on your device)" },
    ur: { "link-redirect": "لنک «{host}» سے شروع ہوتا ہے لیکن آپ کو دوسری سائٹ پر لے جاتا ہے: «{real}»", "model": "پیغام کے الفاظ ان اصل فراڈ پیغامات سے ملتے جلتے ہیں جن کی لوگوں نے اطلاع دی (آپ کے فون پر لگایا گیا اندازہ)" },
    hi: { "link-redirect": "लिंक «{host}» से शुरू होता है लेकिन आपको दूसरी साइट पर ले जाता है: «{real}»", "model": "मैसेज के शब्द उन असली धोखाधड़ी वाले मैसेज जैसे हैं जिनकी लोगों ने शिकायत की (आपके फ़ोन पर लगाया गया अनुमान)" },
    tl: { "link-redirect": "Nagsisimula ang link sa «{host}» pero dinadala ka sa ibang site: «{real}»", "model": "Kahawig ng pagkakasulat nito ang mga totoong scam message na ini-report ng mga tao (tantiya na ginawa sa phone mo)" },
    bn: { "link-redirect": "লিংকটি «{host}» দিয়ে শুরু হলেও আপনাকে অন্য সাইটে নিয়ে যায়: «{real}»", "model": "মেসেজের ভাষা মানুষের রিপোর্ট করা আসল প্রতারণার মেসেজের মতো (আপনার ফোনেই করা একটা হিসাবভিত্তিক অনুমান)" }
  };
  Object.keys(ADD17).forEach(function (lang) { Object.assign(I18N[lang].reasons, ADD17[lang]); });
  // v0.17: the easy view, chats checked message by message, the picture's language
  var ADD17UI = {
    ar: { easyBtn: "خط كبير ونتيجة مختصرة", speak: "اسمع النتيجة", viaLabel: "يمر أولًا عبر {host}", ocrLangLabel: "لغة النص في الصورة", ocrAuto: "تلقائي ({lang})",
      chatNote: "فحصنا المحادثة رسالةً رسالة. عدد الرسائل: {n}، وعدد الأشخاص: {k}.", chatFlag: "الرسالة رقم {n} من {who}:", chatMe: "أي اسم هو اسمك؟ لن نحسب رسائلك.",
      easySay: { danger: "لا ترد عليها، ولا تضغط أي رابط، ولا ترسل أي رمز أو مال.", suspicious: "لا تفعل ما تطلبه الرسالة قبل أن تسأل شخصًا تثق به أو تتصل بالجهة على رقمها الرسمي.", unclear: "لم نجد علامات احتيال، لكن هذا لا يعني أنها آمنة. إن طلبت مالًا أو رمزًا، اسأل شخصًا تثق به أولًا." } },
    en: { easyBtn: "Big text, short result", speak: "Hear the result", viaLabel: "goes through {host} first", ocrLangLabel: "Language in the picture", ocrAuto: "Automatic ({lang})",
      chatNote: "Checked message by message. Messages: {n}, people: {k}.", chatFlag: "Message {n}, from {who}:", chatMe: "Which name is yours? We'll leave your messages out.",
      easySay: { danger: "Don't reply, don't tap any link, and don't send any code or money.", suspicious: "Don't do what it asks until you ask someone you trust or call the organisation on its official number.", unclear: "We found no scam signs, but that doesn't mean it's safe. If it asks for money or a code, ask someone you trust first." } },
    ur: { easyBtn: "بڑا متن، مختصر نتیجہ", speak: "نتیجہ سنیں", viaLabel: "پہلے {host} سے گزرتا ہے", ocrLangLabel: "تصویر میں لکھی زبان", ocrAuto: "خودکار ({lang})",
      chatNote: "ہر پیغام الگ الگ جانچا گیا۔ پیغامات: {n}، افراد: {k}۔", chatFlag: "پیغام نمبر {n}، {who} کی طرف سے:", chatMe: "ان میں سے آپ کا نام کون سا ہے؟ آپ کے پیغامات شمار نہیں ہوں گے۔",
      easySay: { danger: "جواب نہ دیں، کوئی لنک نہ دبائیں، اور کوئی کوڈ یا پیسے نہ بھیجیں۔", suspicious: "جو یہ پیغام کہتا ہے وہ نہ کریں جب تک کسی بھروسے کے شخص سے نہ پوچھ لیں یا ادارے کو اس کے سرکاری نمبر پر فون نہ کر لیں۔", unclear: "ہمیں فراڈ کی کوئی نشانی نہیں ملی، لیکن اس کا مطلب یہ نہیں کہ پیغام محفوظ ہے۔ اگر یہ پیسے یا کوڈ مانگے تو پہلے کسی بھروسے کے شخص سے پوچھیں۔" } },
    hi: { easyBtn: "बड़ा टेक्स्ट, छोटा नतीजा", speak: "नतीजा सुनें", viaLabel: "पहले {host} से होकर जाता है", ocrLangLabel: "तस्वीर में लिखी भाषा", ocrAuto: "अपने आप ({lang})",
      chatNote: "हर मैसेज अलग से जाँचा गया। मैसेज: {n}, लोग: {k}।", chatFlag: "मैसेज {n}, {who} की ओर से:", chatMe: "इनमें आपका नाम कौन सा है? आपके मैसेज नहीं गिने जाएँगे।",
      easySay: { danger: "जवाब न दें, कोई लिंक न दबाएँ, और कोई कोड या पैसा न भेजें।", suspicious: "यह जो कहता है वह तब तक न करें जब तक किसी भरोसेमंद व्यक्ति से न पूछ लें या संस्था को उसके आधिकारिक नंबर पर फ़ोन न कर लें।", unclear: "हमें धोखाधड़ी का कोई संकेत नहीं मिला, लेकिन इसका मतलब यह नहीं कि यह सुरक्षित है। अगर यह पैसे या कोड माँगे, तो पहले किसी भरोसेमंद व्यक्ति से पूछें।" } },
    tl: { easyBtn: "Malaking text, maikling resulta", speak: "Pakinggan ang resulta", viaLabel: "dumadaan muna sa {host}", ocrLangLabel: "Wika sa larawan", ocrAuto: "Awtomatiko ({lang})",
      chatNote: "Sinuri ang bawat mensahe. Mga mensahe: {n}, mga tao: {k}.", chatFlag: "Mensahe {n}, mula kay {who}:", chatMe: "Alin dito ang pangalan mo? Hindi isasama ang mga mensahe mo.",
      easySay: { danger: "Huwag sumagot, huwag pindutin ang anumang link, at huwag magpadala ng code o pera.", suspicious: "Huwag gawin ang hinihingi nito hangga't hindi ka nagtatanong sa taong pinagkakatiwalaan mo o tumatawag sa opisyal na numero ng kumpanya.", unclear: "Wala kaming nakitang palatandaan ng scam, pero hindi ibig sabihin na ligtas ito. Kung humihingi ito ng pera o code, magtanong muna sa taong pinagkakatiwalaan mo." } },
    bn: { easyBtn: "বড় লেখা, ছোট ফলাফল", speak: "ফলাফল শুনুন", viaLabel: "প্রথমে {host} হয়ে যায়", ocrLangLabel: "ছবির লেখার ভাষা", ocrAuto: "অটো ({lang})",
      chatNote: "প্রতিটি মেসেজ আলাদা করে যাচাই করা হয়েছে। মেসেজ: {n}টি, মানুষ: {k} জন।", chatFlag: "মেসেজ {n}, পাঠিয়েছেন {who}:", chatMe: "এর মধ্যে আপনার নাম কোনটি? আপনার মেসেজগুলো বাদ দিয়ে যাচাই করা হবে।",
      easySay: { danger: "উত্তর দেবেন না, কোনো লিংকে চাপ দেবেন না, আর কোনো কোড বা টাকা পাঠাবেন না।", suspicious: "বিশ্বস্ত কাউকে জিজ্ঞেস না করে বা প্রতিষ্ঠানের অফিসিয়াল নম্বরে ফোন না করে এটি যা চায় তা করবেন না।", unclear: "আমরা প্রতারণার কোনো চিহ্ন পাইনি, তবে এর মানে এই নয় যে এটি নিরাপদ। টাকা বা কোড চাইলে আগে বিশ্বস্ত কাউকে জিজ্ঞেস করুন।" } }
  };
  Object.keys(ADD17UI).forEach(function (lang) { Object.assign(I18N[lang].ui, ADD17UI[lang]); });

  // v0.9: link to the guide pages (in Arabic)
  var ADD9 = { ar: "أشهر رسائل الاحتيال وكيف تكشفها", en: "Common scam messages and how to spot them", ur: "عام دھوکہ دہی کے پیغامات اور انہیں کیسے پہچانیں",
    hi: "धोखाधड़ी के आम मैसेज और उन्हें पहचानने के तरीके", tl: "Karaniwang scam message at paano ito makikilala", bn: "প্রচলিত প্রতারণার মেসেজ ও কীভাবে চিনবেন" };
  Object.keys(ADD9).forEach(function (lang) { I18N[lang].ui.footerGuides = ADD9[lang]; });

  var LANGS = ["ar", "en", "ur", "hi", "tl", "bn"];

  // Site names and words are wrapped in a left-to-right isolate so they stay readable inside Arabic or Urdu text
  function iso(v) { return "\u2066" + String(v).replace(/-/g, "\u2011") + "\u2069"; }

  function fill(t, params) {
    return String(t).replace(/\{(\w+)\}/g, function (_, k) { return params && params[k] != null ? iso(params[k]) : ""; });
  }

  // Text for a reason or advice in a language, falling back to English, then the engine's Arabic.
  function reasonText(lang, r) {
    if (!I18N[lang]) lang = "en";
    if (lang === "ar") {
      // All the names in one pass, longest first, so a short name inside a longer one ("bank.com" in
      // "bank.com.evil.top") does not break the longer one into pieces
      var values = Object.keys(r.params || {}).map(function (k) { return String(r.params[k] == null ? "" : r.params[k]); })
        .filter(Boolean).sort(function (a, b) { return b.length - a.length; });
      if (!values.length) return r.reason;
      var any = new RegExp(values.map(function (v) { return v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|"), "g");
      return r.reason.replace(any, function (v) { return iso(v); });
    }
    var id = r.id === "qr-dest" && !(r.params && r.params.real) ? "qr-dest-none" : r.id;
    var t = (I18N[lang].reasons || {})[id] || I18N.en.reasons[id];
    var params = r.params;
    if (params && params.region) {
      params = Object.assign({}, params);
      try { params.country = new Intl.DisplayNames([lang === "tl" ? "fil" : lang], { type: "region" }).of(params.region); }
      catch (e) { params.country = params.region; }
    }
    return t ? fill(t, params) : r.reason;
  }

  function adviceText(lang, a) {
    if (!I18N[lang]) lang = "en";
    if (lang === "ar") return a.text;
    return (I18N[lang].advice || {})[a.id] || I18N.en.advice[a.id] || a.text;
  }

  function examples(lang) { return (I18N[lang] || I18N.en).examples || I18N.en.examples; }

  var api = { I18N: I18N, LANGS: LANGS, reasonText: reasonText, adviceText: adviceText, examples: examples };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.KashifI18n = api;
})(typeof self !== "undefined" ? self : this);
