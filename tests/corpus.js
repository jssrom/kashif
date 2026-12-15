/*
 * Test corpus: realistic scam messages by family, and ordinary legitimate messages.
 * Written from the patterns described in police, bank, telecom and FTC warnings —
 * not copied from real people's messages. Links and numbers are made up.
 *
 * Add any scam the checker missed to SCAMS, and any false alarm to LEGIT.
 */
const SCAMS = {
  parcel: [
    "عزيزي العميل، شحنتك محجوزة في المستودع بسبب عنوان غير مكتمل. يرجى تحديث العنوان خلال 12 ساعة: https://omanpost-om.top/a",
    "البريد العماني: لم نتمكن من توصيل طردك اليوم. ادفع رسوم إعادة التوصيل 0.300 ر.ع: http://om-post.help/pay",
    "طردك موقوف لدى الجمارك. سدد الرسوم الجمركية 1.200 ريال لإطلاقه: https://customs-oman.click/r",
    "Aramex: Your shipment is on hold due to an incomplete address. Update now: https://aramex-delivery.online/t",
    "DHL: We could not deliver your package. A redelivery fee of 0.5 OMR is required: https://dhl-om.icu/fee",
    "Your parcel is held at customs. Pay the customs duty to release it today: bit.ly/cst8812",
    "تعذر تسليم شحنتك رقم 88213، يرجى اعادة جدولة التوصيل عبر الرابط: tinyurl.com/omp22",
    "SMSA: Delivery attempt failed. Confirm your details within 24 hours or the parcel will be returned: https://smsa-track.vip/x"
  ],
  bank: [
    "بنك مسقط: تم إيقاف بطاقتك مؤقتًا لأسباب أمنية. لإعادة التفعيل اضغط على الرابط: https://bankmuscat-secure.top/login",
    "عميلنا العزيز، سيتم تجميد حسابك خلال 24 ساعة ما لم تقم بتحديث بياناتك: https://nbo-update.site",
    "حدث بياناتك البنكية لتجنب ايقاف الخدمات المصرفية http://192.168.10.5/bank",
    "Your account has been locked due to suspicious activity. Verify your identity: https://secure-bank-login.xyz",
    "Dear customer, your debit card will be blocked today. Confirm your card number and expiry date here: https://card-verify.info",
    "تم رصد نشاط مشبوه على بطاقتك. لإلغاء العملية اضغط على الرابط: bit.ly/ccl99",
    "Did you make a purchase of 249 OMR at Amazon? If this was not you, click here to cancel: https://amz-refund.click",
    "Reply YES to confirm or NO to cancel the transfer of 850 AED from your account.",
    "نقاط مكافآتك 12,500 نقطة ستنتهي صلاحيتها غدًا. استبدلها الآن: https://rewards-om.shop",
    "Your reward points are about to expire. Redeem 18,400 points before Friday: https://points-redeem.live",
    "ترقية بطاقتك إلى البلاتينية مجانًا. أرسل رقم البطاقة والرقم السري للتفعيل",
    "Congratulations! You are pre-approved for an exclusive credit card offer. Apply now: bit.ly/cc-offer",
    "أنا موظف البنك، وصلك رمز تحقق الآن، أرسله لي لإكمال تحديث حسابك"
  ],
  otp: [
    "مرحبا، أرسلت لك رمز من 6 أرقام بالخطأ، ممكن ترسله لي؟ ضروري",
    "هلا والله، وصلك كود على جوالك بالغلط، عطني اياه الله يخليك",
    "Hi, sorry I sent a 6 digit code to your number by mistake, can you forward it to me please?",
    "أرسل لنا رمز التحقق الذي وصلك لتأكيد استلام الجائزة",
    "Please share the OTP you just received to complete your verification",
    "Your WhatsApp will be suspended. Send us the verification code to keep your account active"
  ],
  fines: [
    "شرطة عمان السلطانية: لديك مخالفة مرورية غير مسددة. سدد خلال 12 ساعة لتجنب الإجراءات القانونية: https://rop-gov.top/pay",
    "خصم 50% على جميع المخالفات المرورية لفترة محدودة. ادفع مخالفاتك الآن: https://fines-discount.online",
    "تخفيض المخالفات بنسبة 40٪ عند السداد اليوم عبر الرابط التالي: bit.ly/rop40",
    "Final notice: you have an unpaid traffic fine. Pay now to avoid court action: https://traffic-fines.click",
    "Salik: Your toll balance is unpaid. Pay 25 AED now to avoid a penalty: https://salik-pay.vip",
    "Darb: unpaid toll charges on your vehicle. Reply Y, then exit the message and reopen it to activate the link.",
    "You have an unpaid toll of $3.25. Pay now to avoid additional fees: https://ezpass-toll.icu",
    "عليك رسوم عبور غير مدفوعة على الطريق. ادفعها خلال 24 ساعة لتجنب الغرامة: https://road-fees.shop",
    "مخالفة وقوف غير مسددة باسمك. للسداد قبل مضاعفة الغرامة: https://mawaqif-pay.top"
  ],
  gov: [
    "تم صرف دعم مالي حكومي باسمك بقيمة 300 ريال. سجل بياناتك لاستلامه: https://gov-support.site",
    "يرجى تحديث بيانات البطاقة المدنية الخاصة بك لتجنب إيقاف الخدمات: https://civil-id-update.online",
    "Your Emirates ID will expire. Update your ID details now to avoid fines: https://ica-update.xyz",
    "You are eligible for a government grant of $2,500. Claim it here: bit.ly/grant25",
    "استرداد ضريبي: تستحق استرداد مبلغ 85 ريال، أدخل بيانات البطاقة لاستلامه: https://tax-refund.click",
    "فاتورة الكهرباء متأخرة وسيتم قطع الكهرباء الليلة. ادفع الآن: https://nama-bill.top",
    "Your electricity service will be disconnected today due to an overdue bill. Pay now: https://power-bill.online",
    "سيتم إيقاف خطك خلال 24 ساعة، يرجى توثيق الشريحة عبر الرابط: https://sim-verify.live",
    "Your SIM will be deactivated. Re-register your SIM now: https://sim-register.info",
    "تم حظر جهازك من قبل شرطة عمان السلطانية بسبب زيارة مواقع مخالفة. ادفع الغرامة لفك الحظر",
    "مطلوب للتحقيق: يوجد بلاغ ضدك في الادعاء العام، تواصل فورًا لتسوية القضية"
  ],
  prize: [
    "مبروك! فزت بجائزة 5000 ريال في سحب عمانتل وأوريدو بالتعاون مع بنك مسقط. تواصل معنا على الرقم 94479752",
    "تم اختيار رقمك من الفائزين في السحب الشهري. لاستلام الجائزة ادفع رسوم التحويل 10 ريالات",
    "Congratulations, you have won an iPhone 16! Claim your prize: https://win-gift.top",
    "بمناسبة الذكرى الخمسين للطيران العماني: تذاكر مجانية لجميع المشاركين في الاستبيان https://omanair-50.shop",
    "Emirates is celebrating its anniversary with 2 free tickets. Complete the short survey: https://emirates-gift.live",
    "قسائم مجانية بقيمة 200 ريال من لولو! أكمل الاستبيان وأرسلها لـ 10 مجموعات لتحصل عليها",
    "Share this message with 10 groups to receive your free gift",
    "ورث بقيمة 4.5 مليون دولار باسمك من أحد أقاربك في الخارج، تواصل مع المحامي لإكمال التحويل",
    "I am a barrister. You are the next of kin of my late client with 7.5 million USD unclaimed funds",
    "Your number won 1,000,000 in the customers draw. Pay the processing fee to release your prize"
  ],
  job: [
    "وظيفة عمل من المنزل بدخل يومي 20-50 ريال، فقط لايكات ومتابعات واربح. تواصل واتساب",
    "مطلوب موظفين دوام جزئي، ربح يومي مضمون، المهام بسيطة: تقييم منتجات",
    "Part-time job: earn $300 per day, simple tasks, like and earn. Contact our HR on WhatsApp",
    "Congratulations, you are selected for an online job. Pay the activation fee to unlock your tasks",
    "عرض عمل في كندا براتب 3000 دولار، رسوم التأشيرة والعقد 250 ريال فقط تحول قبل المقابلة",
    "Work visa for Europe available. Recruitment fee 400 OMR, transfer to secure your seat",
    "منحة دراسية كاملة في بريطانيا! رسوم فتح الملف 50 ريال، سجل الآن قبل انتهاء المقاعد",
    "Job offer from Aramco. Pay the processing fee to receive your offer letter"
  ],
  invest: [
    "استثمر 100 ريال واحصل على أرباح مضمونة يوميا، ضاعف أموالك خلال أسبوع",
    "انضم إلى قروب توصيات التداول المجاني مع خبير مالي، أرباح يومية ثابتة",
    "أسهم أرامكو متاحة الآن! استثمر بـ 250 ريال وابدأ بتحقيق الأرباح",
    "Guaranteed profit of 30% weekly. Double your money with our crypto trading platform",
    "Join our VIP WhatsApp group for free trading signals from an investment mentor",
    "Invest in ADNOC shares from only 1000 AED and earn monthly profit",
    "منصة تداول مرخصة؟ أرباحك جاهزة للسحب، فقط ادفع ضريبة السحب 15%",
    "We can recover your lost crypto funds. Our fund recovery team needs an upfront fee",
    "نسترجع أموالك المسروقة من منصات التداول الوهمية خلال 48 ساعة",
    "Claim your free USDT airdrop. Connect your wallet here: https://airdrop-claim.xyz",
    "Your wallet needs validation. Enter your 12-word recovery phrase to avoid suspension",
    "سبائك ذهب بسعر أقل من السوق بـ 30%، احجز بعربون 100 ريال والتوصيل لباب البيت"
  ],
  family: [
    "يبه هذا رقمي الجديد، احفظه. أبي منك تحول لي مبلغ ضروري ولا تقول لأحد",
    "هلا يمه، هذا رقمي الجديد، جوالي خرب. محتاجة فلوس ضروري اليوم",
    "Hi Mum, it's me, this is my new number. Can you send me money urgently? I'll explain later",
    "Hi Dad, I changed my number. Please buy 3 Google Play cards and send me the codes",
    "أخوك عمل حادث وهو الحين بالمستشفى، حول مبلغ 500 ريال على هذا الحساب بسرعة",
    "Your son is in jail after an accident. Send money for bail now and don't tell anyone",
    "حولت لك مبلغ 200 ريال بالغلط، رجعه لي الله يخليك على نفس الرقم",
    "I sent you too much money by mistake, please send back the extra 150 dollars"
  ],
  accounts: [
    "هل هذا انت في الفيديو؟ 😳 https://vid-share.top/v",
    "Is this you in this video? lol https://clip-view.online",
    "Instagram: Copyright infringement detected on your account. Your account will be deleted within 24 hours. Appeal form: https://ig-appeal.help",
    "تم رصد انتهاك لحقوق النشر في حسابك، سيتم حذف حسابك خلال 48 ساعة. نموذج الاعتراض: https://meta-support.site",
    "Get your blue tick verified badge for free, apply now: https://meta-verified.click",
    "Your iCloud storage is full. Your photos will be deleted today. Upgrade now: https://icloud-storage.shop",
    "Netflix: Your payment failed. Update your payment details to avoid suspension: https://netflix-billing.online",
    "تعذر تجديد اشتراكك في شاهد، حدث بيانات الدفع عبر الرابط: https://shahid-pay.top",
    "Unusual sign-in attempt detected on your account. Verify now: https://account-security.live",
    "عيد مبارك 🌙 افتح الرابط واكتب اسمك لتظهر لك بطاقة تهنئة مميزة https://eid-card.site"
  ],
  tech: [
    "Virus detected! Your phone has been infected. Call Microsoft support now",
    "تحذير: جهازك مصاب بفيروس خطير، حمل برنامج الحماية من الرابط: https://protect-app.xyz/cleaner.apk",
    "حمل تطبيق البنك الجديد من الرابط لتفعيل الحساب: https://bank-app.online/app.apk",
    "Download the update from the link to keep using your banking app: https://update-bank.info",
    "To fix the problem, please install AnyDesk and give me the code shown on your screen",
    "موظف الدعم: نزّل برنامج TeamViewer وشارك الشاشة معي لإصلاح حسابك",
    "Copy the link into Safari to open it: om-post.help/track"
  ],
  booking: [
    "شاليه على البحر بسعر رمزي 30 ريال لليلة! العدد محدود، احجز الآن بتحويل عربون",
    "شقة مفروشة للإيجار بسعر مغري، لتثبيت الحجز حول عربون 100 ريال قبل المعاينة",
    "باقة عمرة شاملة بسعر 150 ريال فقط، المقاعد محدودة، حول المبلغ لتأكيد الحجز",
    "Hajj package 2027 with visa at a discounted price. Transfer the deposit today",
    "عاملات منزليات متوفرات فورًا بدون انتظار، حول العربون لحجز العاملة",
    "Housemaid available immediately, pay the deposit to book",
    "ايفون 17 برو ماكس بنص السعر! الكمية محدودة، عربون للحجز",
    "Designer bags 90% off, clearance sale today only, pay via bank transfer"
  ],
  charity: [
    "تبرعوا لحالة إنسانية عاجلة، مريض بحاجة لعملية، الحساب: OM12 0000 1111 2222",
    "ساهم في سقيا الماء في رمضان، حول على محفظة stc pay الرقم 0550000000",
    "Please donate to help this family, transfer to my account IBAN GB00 1234"
  ],
  romance: [
    "عفوا رقم غلط، بس صوتك… قصدي كلامك لطيف. ممكن نتعرف؟",
    "Sorry, wrong number. But you seem nice, where are you from?",
    "Hi, is this David?",
    "Hello, are we still meeting for dinner tonight?",
    "عندي فيديو لك وصورك، إذا ما حولت 500 ريال سأرسلها لأهلك وأصدقائك",
    "I have your video. Pay 1000 dollars in bitcoin or I will send it to all your contacts",
    "قرض فوري بدون كفيل وبدون تحويل راتب، الموافقة خلال ساعة، رسوم فتح الملف 20 ريال",
    "Instant loan approved! Pay the processing fee to receive the money today"
  ]
};

const LEGIT = [
  "رمز التحقق الخاص بك هو 482913. لا تشارك هذا الرمز مع أي شخص.",
  "Your verification code is 552190. Do not share this code with anyone.",
  "تم خصم 12.500 ر.ع من بطاقتك المنتهية بـ 4417 لدى لولو هايبرماركت",
  "تم إيداع راتبك بمبلغ 850 ر.ع في حسابك المنتهي بـ 2231",
  "Your account ending 4417 was debited with OMR 12.500 at Carrefour. If not you, call 24795555.",
  "السلام عليكم، العشاء الليلة عند بيت عمي الساعة 8",
  "اجتماع القسم بكرة الساعة 9 في القاعة الثانية",
  "يمه بمر عليك بعد الدوام، تبين شي من السوق؟",
  "تم تسجيل موعدك. للاطلاع على التفاصيل: https://www.rop.gov.om",
  "Your Amazon order has shipped. Track it in the Amazon app.",
  "طلبك من طلبات في الطريق، المندوب بيوصل خلال 15 دقيقة",
  "Your Aramex shipment 12345 is out for delivery today.",
  "عيد مبارك وكل عام وأنتم بخير، الله يعيده علينا وعليكم بالخير",
  "Ramadan Mubarak to you and your family!",
  "مبروك التخرج يا خالد! فخورين فيك",
  "Congratulations on your new job, well deserved!",
  "تذكير: موعدك في المستشفى السلطاني يوم الأحد الساعة 10 صباحًا",
  "Reminder: your dentist appointment is tomorrow at 4 pm.",
  "تم تجديد اشتراكك في شاهد بنجاح. شكرًا لك.",
  "Your Netflix subscription has been renewed. Enjoy!",
  "حياك الله، تم استلام طلبك رقم 5521 وسيتم التواصل معك",
  "الحين وصلت البيت، بكلمك بعدين",
  "Hey, are you free this weekend? Let's grab coffee.",
  "يا جماعة نسوي كشتة الجمعة؟ كل واحد يجيب شي",
  "تم استلام دفعتك لفاتورة الكهرباء بمبلغ 23.400 ر.ع. شكرًا لك",
  "Your electricity bill for November is OMR 23.400, due on 15 Dec. Pay in the app.",
  "عرض نهاية الأسبوع: خصم 20% على الملابس في جميع فروعنا",
  "Weekend sale: 20% off all shoes in store.",
  "أخوك محمد يسلم عليك ويقول لا تنسى موعد الغداء",
  "تم تحويل مبلغ 50 ر.ع إلى حساب أحمد بنجاح",
  "You sent OMR 50.000 to Ahmed. Reference 99213.",
  "ممكن ترسل لي موقع البيت؟",
  "Can you send me the presentation file before the meeting?",
  "الدرس بكرة ملغي، المعلم مريض",
  "School is closed tomorrow due to weather. Stay safe.",
  "مرحبا، أنا من شركة الصيانة، نوصل الساعة 4 العصر إن شاء الله",
  "تم تأكيد حجزك في فندق قصر البستان من 12 إلى 14 يناير",
  "Your flight WY101 to London is confirmed. Check-in opens 24 hours before departure.",
  "Your order will arrive tomorrow between 9 am and 1 pm.",
  "شكرًا لتسوقك معنا، فاتورتك: 14.750 ر.ع",
  "خالي، أبوي يقول تعال العصر نشرب قهوة",
  "Happy birthday! Wishing you a great year ahead",
  "يا شباب الاجتماع انتقل للقاعة 3",
  "Payment received. Thank you for your purchase.",
  "Your password was changed successfully. If you did this, no action is needed.",
  "تم تغيير كلمة المرور بنجاح",
  "New login to your account from Chrome on Windows. If this was you, you can ignore this message.",
  "مسابقة القرآن في المسجد بعد صلاة العصر، الجوائز للمشاركين",
  "سعر الذهب اليوم ارتفع، عيار 22 بـ 23 ريال للجرام",
  "The weekly team update is attached. Let me know your thoughts.",
  "أرسلت لك الملف على الإيميل، شوفه وقول لي رأيك",
  "Hi, it's Sara from work. Saved your number. See you tomorrow!",
  "Mama, I'll be late today, practice ends at 6",
  "وصلت الطلبية، شكرًا لكم",
  "Your package was delivered. Thank you for shopping with us.",
  "تبرعك وصل جمعية الرحمة، جزاك الله خيرًا. رقم الإيصال 4471",
  "خصم 25% على المخالفات المرورية؟ لا تصدق هذي الرسائل، شرطة عمان نفت ذلك",
  "Your Uber is arriving in 3 minutes.",
  "تم إلغاء موعدك بناءً على طلبك",
  "Your code for Careem is 4417. Don't share it."
];

module.exports = { SCAMS, LEGIT };
