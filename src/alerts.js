// "New this month": scam types Kashif learned to recognise recently, newest first. Update with each release.
// Each item says what the scam looks like; `guide` links to the guide page when there is one (guides/<slug>/).
// Only describe scams Kashif already detects, and keep each line short: people read this on a phone.
(function (root) {
  root.KashifAlerts = {
    month: "2026-12",
    items: [
      { guide: "card-blocked", text: {
        ar: ["«انقل أموالك إلى حساب آمن»", "متصل يدّعي أنه من البنك أو الشرطة يطلب نقل أموالك إلى «حساب آمن». لا يوجد حساب آمن: البنك لا يطلب هذا أبدًا."],
        en: ["“Move your money to a safe account”", "A caller posing as the bank or police asks you to move your money to a “safe account”. There is no such account: banks never ask this."],
        ur: ["«اپنے پیسے محفوظ اکاؤنٹ میں منتقل کریں»", "بینک یا پولیس بن کر کوئی کہتا ہے کہ پیسے «محفوظ اکاؤنٹ» میں بھیجیں۔ ایسا کوئی اکاؤنٹ نہیں ہوتا: بینک کبھی یہ نہیں کہتا۔"],
        hi: ["«अपने पैसे सुरक्षित खाते में डालें»", "बैंक या पुलिस बनकर कोई कहता है कि पैसे «सुरक्षित खाते» में भेजें। ऐसा कोई खाता नहीं होता: बैंक कभी यह नहीं कहता।"],
        tl: ["“Ilipat ang pera mo sa safe account”", "May tumatawag na nagpapanggap na bangko o pulis at pinalilipat ang pera mo sa “safe account”. Walang ganoon: hindi ito hinihingi ng bangko."],
        bn: ["«আপনার টাকা নিরাপদ অ্যাকাউন্টে সরান»", "ব্যাংক বা পুলিশ সেজে কেউ বলে টাকা «নিরাপদ অ্যাকাউন্টে» পাঠাতে। এমন কোনো অ্যাকাউন্ট নেই: ব্যাংক কখনো এটা বলে না।"] } },
      { guide: null, text: {
        ar: ["«حوّلت لك مبلغًا بالخطأ»", "شخص يقول إنه حوّل لك مالًا بالخطأ ويطلب إعادته إلى رقم أو حساب آخر. أعده فقط عن طريق بنكك."],
        en: ["“I sent you money by mistake”", "Someone says they sent you money by mistake and asks you to send it back to another number or account. Only return it through your bank."],
        ur: ["«غلطی سے آپ کو پیسے بھیج دیے»", "کوئی کہتا ہے کہ اس نے غلطی سے پیسے بھیجے اور کسی دوسرے نمبر یا اکاؤنٹ پر واپس مانگتا ہے۔ واپسی صرف اپنے بینک کے ذریعے کریں۔"],
        hi: ["«गलती से आपको पैसे भेज दिए»", "कोई कहता है कि उसने गलती से पैसे भेजे और किसी दूसरे नंबर या खाते में वापस माँगता है। वापसी सिर्फ़ अपने बैंक के ज़रिए करें।"],
        tl: ["“Napadalhan kita ng pera nang hindi sinasadya”", "May nagsasabing nagkamali siya ng padala at pinababalik ito sa ibang numero o account. Ibalik lang sa pamamagitan ng bangko mo."],
        bn: ["«ভুল করে আপনাকে টাকা পাঠিয়েছি»", "কেউ বলে ভুল করে টাকা পাঠিয়েছে এবং অন্য নম্বর বা অ্যাকাউন্টে ফেরত চায়। শুধু আপনার ব্যাংকের মাধ্যমে ফেরত দিন।"] } },
      { guide: "police-video-call", text: {
        ar: ["مكالمة فيديو من «الشرطة» أو «السفارة»", "شخص بزي رسمي أو باسم سفارة يقول إن عليك قضية ويطلب مالًا أو بياناتك. الجهات الرسمية لا تحقق عبر مكالمات الفيديو."],
        en: ["A video call from the “police” or an “embassy”", "Someone in uniform, or claiming to be from an embassy, says there is a case against you and asks for money or details. Officials don't investigate by video call."],
        ur: ["«پولیس» یا «سفارت خانے» کی ویڈیو کال", "وردی میں یا سفارت خانے کے نام پر کوئی کہتا ہے کہ آپ پر کیس ہے اور پیسے یا تفصیلات مانگتا ہے۔ سرکاری ادارے ویڈیو کال پر تفتیش نہیں کرتے۔"],
        hi: ["«पुलिस» या «दूतावास» की वीडियो कॉल", "वर्दी में या दूतावास के नाम पर कोई कहता है कि आप पर केस है और पैसे या जानकारी माँगता है। अधिकारी वीडियो कॉल पर जाँच नहीं करते।"],
        tl: ["Video call mula sa “pulis” o “embahada”", "May nakauniporme o nagsasabing taga-embahada na may kaso ka raw, at humihingi ng pera o detalye. Hindi nag-iimbestiga ang mga opisyal sa video call."],
        bn: ["«পুলিশ» বা «দূতাবাস» থেকে ভিডিও কল", "ইউনিফর্ম পরে বা দূতাবাসের নামে কেউ বলে আপনার বিরুদ্ধে মামলা আছে, টাকা বা তথ্য চায়। কর্মকর্তারা ভিডিও কলে তদন্ত করেন না।"] } },
      { guide: "whatsapp-photo-link-code", text: {
        ar: ["رمز QR يدفع بدل أن يستقبل، أو يربط واتساب", "رمز يقال إنه لاستلام مال لكنه يرسل مالك (UPI)، أو رمز «للتحقق» يربط حسابك في واتساب بجهاز آخر. لا تمسح رمزًا أرسله لك غريب."],
        en: ["QR codes that pay instead of receive, or link WhatsApp", "A code said to receive money that actually sends yours (UPI), or a “verification” code that links your WhatsApp to another device. Never scan a code a stranger sent you."],
        ur: ["QR کوڈ جو وصول کرنے کے بجائے ادائیگی کرے، یا واٹس ایپ جوڑ دے", "کہا جاتا ہے کہ کوڈ پیسے وصول کرنے کے لیے ہے مگر وہ آپ کے پیسے بھیجتا ہے (UPI)، یا «تصدیق» کا کوڈ آپ کا واٹس ایپ دوسرے فون سے جوڑ دیتا ہے۔ اجنبی کا بھیجا کوڈ اسکین نہ کریں۔"],
        hi: ["QR कोड जो पैसे लेने की जगह भेज दे, या WhatsApp जोड़ दे", "कहा जाता है कि कोड पैसे लेने के लिए है, पर वह आपके पैसे भेज देता है (UPI), या «वेरिफ़िकेशन» कोड आपका WhatsApp दूसरे फ़ोन से जोड़ देता है। अजनबी का भेजा कोड स्कैन न करें।"],
        tl: ["QR code na nagbabayad sa halip na tumanggap, o nagli-link ng WhatsApp", "Code na pang-tanggap daw ng pera pero nagpapadala pala ng pera mo (UPI), o “verification” code na nagli-link ng WhatsApp mo sa ibang device. Huwag i-scan ang code na galing sa estranghero."],
        bn: ["QR কোড যা টাকা নেওয়ার বদলে পাঠায়, বা WhatsApp যুক্ত করে", "বলা হয় কোডটি টাকা নেওয়ার জন্য, কিন্তু সেটি আপনার টাকা পাঠায় (UPI), বা «যাচাই» কোড আপনার WhatsApp অন্য ফোনে যুক্ত করে। অপরিচিতের পাঠানো কোড স্ক্যান করবেন না।"] } },
      { guide: "task-job-scam", text: {
        ar: ["وظيفة «اضغط إعجاب واربح» عبر تيليجرام", "عرض عمل من البيت مقابل الإعجاب بالفيديوهات، ثم يطلبون إيداعًا «لفتح مهام أعلى». لا يدفع لك عمل حقيقي مقابل الإعجاب."],
        en: ["“Like videos and earn” jobs on Telegram", "A work-from-home offer to like videos, then a deposit to “unlock bigger tasks”. No real job pays you to like videos."],
        ur: ["ٹیلیگرام پر «ویڈیو لائک کریں اور کمائیں» نوکری", "گھر بیٹھے ویڈیوز لائک کرنے کی نوکری، پھر «بڑے ٹاسک کھولنے» کے لیے رقم جمع کرانے کا کہا جاتا ہے۔ کوئی اصل نوکری لائک کے پیسے نہیں دیتی۔"],
        hi: ["Telegram पर «वीडियो लाइक करो और कमाओ» जॉब", "घर बैठे वीडियो लाइक करने का काम, फिर «बड़े टास्क खोलने» के लिए पैसे जमा करने को कहा जाता है। कोई असली नौकरी लाइक के पैसे नहीं देती।"],
        tl: ["Trabahong “mag-like ng video at kumita” sa Telegram", "Alok na work-from-home para mag-like ng video, tapos hihingan ka ng deposito para “ma-unlock ang mas malaking task”. Walang tunay na trabahong nagbabayad sa pag-like."],
        bn: ["Telegram-এ «ভিডিও লাইক করে আয়» চাকরি", "বাড়ি থেকে ভিডিও লাইক করার কাজ, তারপর «বড় টাস্ক খুলতে» টাকা জমা দিতে বলা হয়। কোনো আসল চাকরি লাইকের জন্য টাকা দেয় না।"] } },
      { guide: null, text: {
        ar: ["محادثة تبدأ برقم خطأ وتنتهي باستثمار", "«عفوًا، رقم خطأ» ثم صداقة لأيام، ثم دعوة لاستثمار أو عملات رقمية. الصق المحادثة كاملة في كاشف ليفحصها."],
        en: ["A chat that starts with a wrong number and ends in investing", "“Sorry, wrong number”, then days of friendly chat, then an invitation to invest or trade crypto. Paste the whole chat into Kashif to check it."],
        ur: ["غلط نمبر سے شروع ہو کر سرمایہ کاری پر ختم ہونے والی گفتگو", "«معاف کیجیے، غلط نمبر» پھر کئی دن دوستانہ باتیں، پھر سرمایہ کاری یا کرپٹو کی دعوت۔ پوری گفتگو کاشف میں چسپاں کر کے چیک کریں۔"],
        hi: ["ग़लत नंबर से शुरू होकर निवेश पर खत्म होने वाली बातचीत", "«माफ़ कीजिए, ग़लत नंबर», फिर कई दिन दोस्ताना बातें, फिर निवेश या क्रिप्टो का न्योता। पूरी बातचीत काशिफ़ में पेस्ट करके जाँचें।"],
        tl: ["Usapang nagsimula sa wrong number at nauwi sa pamumuhunan", "“Sorry, wrong number”, ilang araw na palakaibigang usapan, tapos imbitasyong mamuhunan o mag-crypto. I-paste ang buong usapan sa Kashif para masuri."],
        bn: ["ভুল নম্বর দিয়ে শুরু হয়ে বিনিয়োগে শেষ হওয়া কথোপকথন", "«দুঃখিত, ভুল নম্বর», তারপর কয়েক দিন বন্ধুত্বপূর্ণ কথা, তারপর বিনিয়োগ বা ক্রিপ্টোর আমন্ত্রণ। পুরো কথোপকথন কাশিফে পেস্ট করে যাচাই করুন।"] } }
    ]
  };
})(typeof self !== "undefined" ? self : this);
