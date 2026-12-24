// Scams written wholly in Urdu, Hindi, Bengali and Filipino, wordings missed in Arabic and English, and
// ordinary messages that look like them. The rules are tuned on these. All names, numbers and links are made up.
const SCAMS = {
  ur: ["آپ کا بینک اکاؤنٹ بند ہو جائے گا، اپنا او ٹی پی بھیجیں", "آپ کی سم 24 گھنٹوں میں بند ہو جائے گی، بائیومیٹرک تصدیق کے لیے کوڈ بتائیں",
    "آپ کا نمبر لکی ڈرا میں نکلا ہے، انعام کے لیے واٹس ایپ پر رابطہ کریں", "بیٹا میرا نیا نمبر ہے، 20 ہزار روپے بھیج دو، بعد میں بتاتا ہوں",
    "غلطی سے میرا کوڈ آپ کے نمبر پر آ گیا، ذرا بھیج دیں", "پولیس افسر آپ سے ویڈیو کال پر بات کرے گا، کیمرہ کھول کر رکھیں",
    "گھر بیٹھے موبائل سے روزانہ 3000 کمائیں", "قرض منظور! رجسٹریشن فیس پہلے جمع کرائیں", "یورپ کا ویزا گارنٹی کے ساتھ، پہلے 50 ہزار روپے جمع کریں"],
  hi: ["आपका खाता बंद हो जाएगा, अपना ओटीपी भेजें", "आपके कार्ड की वैधता समाप्त हो रही है, कार्ड नंबर और सीवीवी बताएं",
    "आपने लॉटरी में 25 लाख जीते हैं, व्हाट्सएप पर संपर्क करें", "मम्मी यह मेरा नया नंबर है, 10 हज़ार रुपये भेज दो",
    "मेरा कोड गलती से आपके पास आ गया है, भेज दीजिए", "आपके नाम का पार्सल पकड़ा गया है, पुलिस अधिकारी वीडियो कॉल पर बात करेंगे",
    "रोज़ाना 2000 कमाएँ, घर बैठे काम", "लोन अप्रूव हो गया, रजिस्ट्रेशन फीस जमा करें", "पैन कार्ड अपडेट करें वरना खाता बंद हो जाएगा http://pan-kyc.top"],
  bn: ["আপনার বিকাশ অ্যাকাউন্ট বন্ধ হয়ে যাবে, পিন নম্বর দিন", "আপনার সিম আজই বন্ধ হবে, কোডটি পাঠান",
    "আপনার নম্বর লাকি ড্রতে বিজয়ী, টাকা নিতে হোয়াটসঅ্যাপে যোগাযোগ করুন", "আব্বু এটা আমার নতুন নম্বর, ১০ হাজার টাকা পাঠান",
    "আমার কোড ভুলে আপনার ফোনে গেছে, পাঠিয়ে দিন", "পুলিশ অফিসার ভিডিও কলে আপনার সাথে কথা বলবেন, ক্যামেরা চালু রাখুন",
    "মোবাইল দিয়ে ঘরে বসে ইনকাম, প্রতিদিন ১৫০০ টাকা", "ঋণ মঞ্জুর হয়েছে, রেজিস্ট্রেশন ফি জমা দিন"],
  tl: ["Ang iyong GCash account ay ma-block. Ibigay ang OTP para ma-verify", "I-update ang KYC mo ngayon na, kung hindi ay isasara ang account mo http://gcash-kyc.top",
    "Nanalo ka sa raffle ng mall! I-claim ang premyo sa WhatsApp", "Nak, bago kong number ito, padalhan mo muna ako ng 3000", "Paki send ang code, nagkamali kasi ako ng number",
    "Pulis ito, may kaso laban sa iyo. Sagutin ang video call", "Kikita ka ng 2000 kada araw gamit lang ang cellphone", "Approved na ang loan, magbayad muna ng registration fee na 800"],
  ar: ["مرحبا، أنا من فريق دعم واتساب، حسابك راح ينحذف إذا ما أكدت الرقم المكون من 6 خانات", "السلام عليكم، معك المقدم سالم من الشرطة، افتح الكاميرا لنتحقق من هويتك",
    "هل تبحث عن دخل إضافي؟ 50 ريال يوميًا من جوالك فقط، راسلني خاص", "انت مدين بمبلغ 120 ريال لشركة الاتصالات وسيتم تحويلك للادعاء العام، ادفع الآن",
    "صديقي أنا بالمطار وانسرقت محفظتي، ممكن تسلفني 100 ريال وأرجعها لك بكرة؟ هذا رقم الحساب", "سيتم خصم 49 ريالًا من بطاقتك لتجديد الاشتراك، للإلغاء اتصل الآن على 80012345",
    "نعتذر عن الإزعاج، أرسلت لك رقم من 6 أرقام بالخطأ، ممكن ترسله؟", "احصل على فيزا كندا بدون شروط، ادفع 100 ريال لفتح الملف", "يرجى مسح الرمز لتوثيق حساب الواتساب الخاص بك",
    "أخي، أنا زوجة وزير سابق وأريد تحويل 5 ملايين دولار إلى حسابك وآخذ أنت 20%", "حبيبتي أنا مهندس في منصة نفط، أرسلت لك هدية ذهب وتحتاجين تدفعين الجمارك",
    "لديك رسالة صوتية جديدة من بنك مسقط، استمع إليها: http://vm-listen.net/x"],
  en: ["Hi, I'm Lisa from HR at Amazon. Earn 300 AED daily reviewing products. Text me on Telegram @lisa_hr", "Hello dear, I am Dr. Smith from the US army in Syria, I have a box of money to send to you",
    "Selling iPhone 17 Pro for 90 OMR, pay deposit to hold it, serious buyers only", "Congratulations, your loan of 50,000 AED is approved, pay 500 AED insurance to receive it",
    "Instagram Help Center: your page will be deleted, verify your account within 24 hours", "Unpaid balance on your file. Settle now or a lawsuit and travel ban will follow"]
};
const LEGIT = {
  ur: ["آپ کا کوڈ 554210 ہے، کسی سے شیئر نہ کریں", "میں نے اپنا پرانا کارڈ بلاک کروا دیا ہے", "بچوں کی فیس جمع کرا دی ہے", "ویڈیو کال کرو، بچے بات کرنا چاہتے ہیں", "دفتر میں نوکری کا انٹرویو کل ہے", "پیسے مل گئے، شکریہ بھائی"],
  hi: ["आपका OTP 482913 है, किसी को न बताएं", "आपका कोड 554210 है। किसी के साथ शेयर न करें", "मैंने अपना पुराना कार्ड ब्लॉक करवा दिया", "बच्चों की फीस जमा कर दी है", "वीडियो कॉल करो, बच्चे बात करना चाहते हैं", "स्कूल में बेटे को इनाम मिला"],
  bn: ["আপনার OTP 482913, কাউকে বলবেন না", "আমার কার্ডটা হারিয়ে গেছে, ব্যাংকে জানিয়েছি", "বাচ্চাদের স্কুলের ফি জমা দিয়েছি", "ভিডিও কল দিও, মা কথা বলবে", "কোড 7 দিন বৈধ থাকবে", "টাকা পেয়েছি, ধন্যবাদ ভাই"],
  tl: ["Ang OTP mo ay 554210. Huwag ibigay kahit kanino", "Nanalo ang Ginebra kahapon!", "Na-block ko na ang luma kong card", "Video call tayo mamaya, miss ka na ng mga bata", "Nabayaran ko na ang tuition fee", "Natanggap ko na ang pera, salamat"],
  ar: ["حجزت لنا شاليه نهاية الأسبوع، العربون 20 ريال دفعته أنا", "ذكرني أدفع فاتورة الكهرباء قبل ما ينقطع التيار", "الشرطة ركبت كاميرا في شارعنا", "رقم القاعة من 6 خانات مكتوب على الباب", "فريق الدعم حل مشكلة الواتساب عندي", "تجديد الاشتراك في النادي 15 ريال",
    "وصلت الهدية من الجمارك بدون مشاكل", "طلعت لي تأشيرة العمرة الحمد لله", "راتبه 40 ريال في اليوم ما شاء الله"],
  en: ["Hi, what's the PIN for the garage door?", "My phone died yesterday, sorry I missed your call", "Dear parent, please send the medical details form and the card number for the library", "The police officer opened the camera shop case", "I bought an iPhone and got my deposit back",
    "Scan the QR code to join our class group", "I owe you lunch, see you in court... the tennis one", "Our company reached 2 million users this year"]
};
module.exports = { SCAMS, LEGIT };
