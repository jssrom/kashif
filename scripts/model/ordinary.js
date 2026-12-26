// Ordinary messages for training the small model (src/engine/model.js): written for this project, with made-up names,
// numbers and sites. Public collections have friends' chats but few messages from real banks, couriers and shops, and
// without them a model learns that the word "bank" is itself a scam. {a|b|c} is one of the choices; {n} a number.
// A template is a kind of message, not a real one. Every fifth template is kept out of training and used for tuning.
"use strict";
const EN = `{Dear customer, |Dear Ahmed, |}{OMR|AED|SAR} {n}.{n2} {was|has been} {debited from|credited to} your account ending {n4} on {n2}/{n2}. {Available balance|Balance}: {OMR|AED} {n}.{n2}
Your card ending {n4} was used for {OMR|AED|SAR} {n} at {LuLu|Carrefour|the pharmacy|Shell}{.| on 12 Dec.| today.}
{Your|The} {statement|e-statement|credit card statement} for {December|October|May} is ready. {View it in the app|Log in to the mobile app to see it}.
{Salary|Your salary} of {OMR|AED} {n} has been credited to your account{.| ending {n4}.}
{n6} is your {verification|login|security} code{.| for the app.} {Do not share it with anyone.|Never share this code.|It expires in 5 minutes.}
Use {n6} to {sign in|complete your purchase}. {We will never ask you for this code.|Do not share it.}
Your {electricity|water|internet|mobile} bill for {December|June} is {OMR|AED} {n}. {Due date|Pay by} {n2} {January|July}{.| through the app or any branch.}
{Thank you|Thanks}, we received your payment of {OMR|SAR} {n} for {your electricity bill|invoice {n4}|your order}.
Your {data|internet} package {will renew|renews} on {n2} {January|March}. {Remaining data: {n} GB.|Dial *{n3}# to check your balance.}
You have used {80|90|100}% of your {data|minutes}. {Your plan renews on 1 January.|Buy an add-on in the app.}
Your order {#{n4} |}{has been shipped|is on its way|is out for delivery}{.| and will arrive tomorrow.| today between 3 and 6 pm.}
Your parcel {was delivered|has been delivered} {to your door|to reception|to the parcel locker}. {Thank you.|Rate your driver in the app.}
{Hello|Hi}, I am your {delivery driver|courier}. {I am outside|I will be there in 10 minutes}. {Please come down.|Are you home?}
Your {parcel|package} is ready for {pickup|collection} at {the post office|the Ruwi branch}. {Bring your ID.|Open until 8 pm.}
We missed you today. {We will try again tomorrow|Your parcel is back at the branch}{.|. No action is needed.}
{Reminder:|Reminder, } your {appointment|visit} with Dr {Salim|Huda|Rana} is on {Sunday|Monday} at {n}:30. {Please arrive 15 minutes early.|Reply 1 to confirm.|Call us to change it.}
Your {lab results|test results} are ready. {Please collect them from the clinic.|The doctor will call you.}
Your {prescription|medicine} is ready at {the pharmacy|the clinic pharmacy}.
{Your flight|Flight {n3}} to {Dubai|Salalah|Cairo} is {on time|delayed by 40 minutes}. {Gate|Boarding at gate} {n2}{.|, boarding at {n}:15.}
{Your booking is confirmed|Booking confirmed}: {2 nights|1 room|a table for four} on {n2} {January|April}. {See you soon!|Free cancellation until the day before.}
{Dear parents,|Dear parent,} school {will be closed|is off} on {Sunday|Thursday} because of {the rain|National Day|exams}. {Classes resume on Monday.|}
{Dear parents,|Hello parents,} please {sign the report card|send a sun hat|pay the bus fee at the office} by {Thursday|Sunday}.
{The meeting|Our meeting|The team meeting} is {moved|changed} to {n}:30 {tomorrow|on Monday}. {Same room.|Please confirm.|Agenda attached.}
Please {find attached|see attached} the {invoice|contract|report|quotation}{.| for October.} {Payment is due in 30 days.|Let me know if you have questions.}
{Hi team,|Dear all,} {please submit your timesheets|please update your details in the HR portal|the office closes early} {by Thursday|today}.
We are hiring a {nurse|driver|barista|site engineer} in {Muscat|Sohar|Doha}. {Two years of experience needed.|Full time.} Send your CV to jobs@company{n2}.example
{Your application|Your job application} was received. {We will contact you if you are shortlisted.|Interviews start next week.}
{Your visa|Your residence card|Your driving licence} {has been renewed|is ready}. {Collect it from the service centre.|Thank you for using our services.}
{Your car|The car} is due for service {at {n4} km|this month}. Call us on 24{n6} to book.
Your car is ready. {The total is {OMR|AED} {n}.|We are open until 7 pm.}
{Sale|Weekend offer|Winter sale}: {30|50|20}% off {shoes|kitchen items|all books} {this week|until Saturday} {in our stores|at the mall}. {Terms apply.|}
{Buy one get one free|New menu} at {the cafe|our Al Mouj branch} {today|this weekend}.
{Your membership|Your gym membership|Your subscription} {ends|expires} on {n2} {January|May}. {Renew at reception.|You can renew any time in the app.}
You earned {n} points on your last purchase. Total: {n4} points. {Use them at any branch.|}
Dinner at {n}{?| tonight?| at my place?} {Bring the kids.|I will cook.|}
{Can you|Could you} {pick up bread|call mum|get milk} on your way {home|back}?
I {sent|transferred} you {n} {rials|dirhams} for {lunch|the gift|the tickets}. {Did it arrive?|Thanks again!}
{Send me your account number|What is your IBAN}, I owe you for {dinner|the taxi}.
{I am|I'm} at the {bank|airport|post office}, {there is a long queue|will call you later}.
My {phone|battery} is {dying|about to die}, {call me on the landline|talk later}.
{The bank|The branch} {opens|closes} at {n} {on Sunday|during Ramadan}.
{My card|My bank card} {expired|got stuck in the ATM}, {the new one comes next week|I have to go to the branch}.
Happy {birthday|Eid|New Year}! {Wishing you a great year.|Hope to see you soon.|May it bring you joy.}
Congratulations on {the new baby|your graduation|the new house}! {We are so happy for you.|Let's celebrate.}
{We won the match|Our team won|I won the chess game}! {What a night.|3-1!}
{The plumber|The electrician} is coming {at {n}|tomorrow morning}. {He charges {n} rials.|Leave the key with the guard.}
{Is this still available?|Is the car still for sale?} {Can I see it tomorrow?|What is the last price?}
{Yes, it is available|It is still available}. {You can see it after {n} pm.|Price is {n4}, a little negotiable.} {Cash on pickup.|}
The {password|code} for the {wifi|building door|meeting} is {on the fridge|{n4}}.
Here is the {link|folder} for the {wedding photos|slides|meeting}: https://drive.google.com/drive/folders/abc{n3}
Join the meeting: https://meet.google.com/abc-defg-hij
{Your account|Your profile} was updated. {If this was you, no action is needed.|You can review changes in the app.}
{Planned maintenance|Scheduled maintenance}: the app {will be unavailable|is down} from {n} to {n} am on Friday. {Sorry for the trouble.|}
{Power|Water} will be off on {Sunday|Tuesday} from {n} am to {n} pm in {Al Hail|Mawaleh} for maintenance.
{The bank|We} will never ask for your {PIN|password|code}. {Never share it with anyone.|If someone calls, hang up.}
{Scam alert|Be careful}: {people are getting fake parcel messages|there are fake calls from the bank}. {Do not reply.|Do not click.}
{Your refund|The refund} of {OMR|AED} {n} {has been processed|was sent to your card}. {It takes 5 to 7 days to appear.|}
{Your loan instalment|The car instalment} of {OMR|SAR} {n} {is due|will be deducted} on {n2} {January|June}.
{Your cheque book|Your new card} is ready at the {Ruwi|main} branch. {Bring your ID.|Working hours 8 to 2.}
{Your traffic fine|The parking fine} of {n} rials {was paid|has been paid}. {Receipt number {n6}.|Thank you.}
{Customs is closed on Friday|The tax office moved to the new building}{.|, please come on Sunday.}
{Please rate|How was} your {visit|call with us} {from 1 to 5|today}{?|.}
{Where are you?|Are you coming?} {We are waiting at gate {n}.|The film starts at {n}.}
{I got the job!|I got accepted at the university!} {I start on Sunday.|Classes start in January.}`;
const AR = `{عزيزي العميل، |}{تم خصم|تم سحب|تم إيداع} {n}.{n3} {ر.ع|درهم|ريال} {من|في} حسابك المنتهي بـ {n4}{.| بتاريخ {n2}/{n2}.} {الرصيد|الرصيد المتاح}: {n4}.{n3} {ر.ع|ريال}
تم استخدام بطاقتك المنتهية بـ {n4} بمبلغ {n} {ر.ع|درهم} في {لولو|كارفور|الصيدلية|محطة شل}{.| اليوم.}
{كشف حسابك|كشف حساب البطاقة} لشهر {ديسمبر|أكتوبر|مايو} جاهز. {تقدر تشوفه في التطبيق.|يمكنك الاطلاع عليه من تطبيق البنك.}
تم إيداع {راتبك|راتب شهر ديسمبر} {بمبلغ {n} ر.ع|في حسابك}{.| شكرًا لك.}
{رمز التحقق|رمز الدخول} {الخاص بك|} {هو |}{n6}. {لا تشاركه مع أي شخص.|صالح لمدة 5 دقائق.|لن نطلب منك هذا الرمز.}
{فاتورة الكهرباء|فاتورة المياه|فاتورة الإنترنت|فاتورة الجوال} لشهر {ديسمبر|يونيو} {n} {ر.ع|ريال}. {آخر موعد للسداد|تستحق في} {n2} {يناير|يوليو}{.| من التطبيق أو أي فرع.}
{استلمنا|تم استلام} دفعتك بمبلغ {n} {ر.ع|ريال} {لفاتورة الكهرباء|للطلب رقم {n4}}. شكرًا لك
{باقتك|باقة الإنترنت} تتجدد يوم {n2} {يناير|مارس}. {المتبقي {n} جيجا.|للاستفسار عن الرصيد اطلب *{n3}#.}
استهلكت {80|90}% من {باقتك|بيانات الإنترنت}. {تتجدد الباقة أول الشهر.|}
{طلبك|طلبك رقم {n4}} {في الطريق|خرج للتوصيل|تم شحنه}{.| ويوصل بكرة.| ويصلك اليوم بين 3 و6 مساءً.}
{تم تسليم|تم توصيل} {شحنتك|طلبك}{.| عند الاستقبال.| شكرًا لك.} {قيّم المندوب في التطبيق.|}
{السلام عليكم|مرحبا}، {أنا مندوب التوصيل|معك السائق}. {أنا تحت البناية|أوصل بعد 10 دقايق}. {ممكن تنزل؟|أنت في البيت؟}
{شحنتك|الطرد} جاهز للاستلام من {مكتب البريد|فرع روي}. {أحضر بطاقتك الشخصية.|الدوام إلى 8 مساءً.}
{تذكير:|تذكير} موعدك مع {د. سالم|د. هدى|طبيب الأسنان} يوم {الأحد|الاثنين} الساعة {n}:30. {يرجى الحضور قبل الموعد بربع ساعة.|لتغيير الموعد اتصل بالعيادة.}
{نتائج التحاليل|نتائج الفحص} جاهزة. {يرجى استلامها من العيادة.|الدكتور بيتصل فيك.}
{رحلتك|الرحلة {n3}} إلى {دبي|صلالة|القاهرة} {في موعدها|تأخرت 40 دقيقة}. البوابة {n2}
{تم تأكيد حجزك|حجزك مؤكد}: {ليلتين|غرفة|طاولة لأربعة} يوم {n2} {يناير|أبريل}. {بانتظاركم.|الإلغاء مجاني قبل يوم.}
{أولياء الأمور الكرام،|ولي الأمر الكريم،} {الدوام معلق|إجازة} يوم {الأحد|الخميس} بسبب {الأمطار|العيد الوطني|الاختبارات}
{أولياء الأمور الكرام،|ولي الأمر الكريم،} يرجى {توقيع كشف الدرجات|إحضار الكتب|دفع رسوم الحافلة في المدرسة} قبل {الخميس|الأحد}
{الاجتماع|اجتماعنا} {تأجل|تغير} إلى الساعة {n}:30 {بكرة|يوم الاثنين}. {نفس القاعة.|أكدوا حضوركم.}
مرفق {الفاتورة|العقد|التقرير|عرض السعر}{.| لشهر أكتوبر.} {السداد خلال 30 يومًا.|إذا عندك سؤال خبرني.}
{مطلوب|وظيفة شاغرة:} {ممرضة|سائق|مهندس مدني|محاسب} في {مسقط|صحار|الدوحة}. {خبرة سنتين.|دوام كامل.} السيرة الذاتية على jobs@company{n2}.example
{تم استلام طلبك للوظيفة|وصلنا طلب التوظيف}. {سنتواصل معك إذا تم ترشيحك.|المقابلات الأسبوع القادم.}
{إقامتك|رخصة القيادة|ملكية المركبة} {تجددت|جاهزة}. {يمكنك استلامها من مركز الخدمة.|شكرًا لاستخدامك خدماتنا.}
{سيارتك جاهزة|خلصنا السيارة}. {المبلغ {n} ريال.|نحن مفتوحين إلى 7 مساءً.}
{تخفيضات|عرض نهاية الأسبوع}: خصم {30|50|20}% على {الأحذية|أدوات المطبخ|الكتب} {هذا الأسبوع|حتى السبت} في {فروعنا|المول}
{اشتراكك في النادي|اشتراكك} ينتهي يوم {n2} {يناير|مايو}. {جدده من الاستقبال.|التجديد من التطبيق.}
حصلت على {n} نقطة من آخر عملية شراء. المجموع {n4} نقطة
{العشاء|الغداء} {عندنا الليلة|الساعة {n}}{.|، لا تتأخر.} {جيب العيال معك.|}
{ممكن تجيب|لا تنسى تجيب} {خبز|حليب|ماي} وأنت {جاي|راجع}؟
{حولت لك|أرسلت لك} {n} ريال {حق الغداء|حق الهدية|قيمة التذاكر}. {وصلتك؟|شكرًا مرة ثانية.}
{عطني رقم حسابك|كم آيبانك}، {أبي أحول لك حق العشا|علي لك فلوس التاكسي}
{أنا في|توني واصل} {البنك|المطار|البريد}، {زحمة واجد|بكلمك بعدين}
{بطاقتي|بطاقة البنك} {انتهت|علقت في الصراف}، {الجديدة بتوصل الأسبوع الجاي|لازم أروح الفرع}
{كل عام وأنتم بخير|عيد مبارك|سنة سعيدة}! {الله يعيده عليكم بالصحة.|نشوفكم على خير.}
{مبروك المولود|مبروك التخرج|مبروك البيت الجديد}! {الله يبارك فيه.|تستاهل كل خير.}
{فزنا بالمباراة|فاز المنتخب}! {3-1|ليلة جميلة.}
{السباك|الكهربائي} {بيجي الساعة {n}|جاي بكرة الصبح}. {ياخذ {n} ريال.|خل المفتاح عند الحارس.}
{السيارة|الغرفة|الجهاز} {لسه موجود؟|للحين موجودة؟} {ممكن أشوفها بكرة؟|كم آخر سعر؟}
{نعم موجودة|موجودة}. {تقدر تشوفها بعد {n} العصر.|السعر {n4} وفيه مجال بسيط.} {الدفع عند الاستلام.|}
{كلمة سر الواي فاي|كود الباب|كود العمارة} {مكتوب على الثلاجة|{n4}}
{هذا رابط|رابط} {صور العرس|العرض|الاجتماع}: https://drive.google.com/drive/folders/abc{n3}
{صيانة|أعمال صيانة}: التطبيق متوقف من {n} إلى {n} صباحًا يوم الجمعة. {نعتذر عن الإزعاج.|}
{انقطاع الكهرباء|انقطاع المياه} يوم {الأحد|الثلاثاء} من {n} صباحًا إلى {n} ظهرًا في {الحيل|الموالح} للصيانة
{البنك|نحن} لن {يطلب|نطلب} منك {الرمز السري|كلمة المرور|رمز التحقق} أبدًا. {لا تشاركه مع أحد.|إذا اتصل بك أحد أغلق الخط.}
{انتبهوا|احذروا}، {توصل رسائل مزيفة عن الشحنات|في مكالمات من ناس يقولون من البنك}. {لا تردون عليهم.|لا تفتحون الروابط.}
{المبلغ المسترد|استرداد} {n} {ر.ع|درهم} {تم تحويله إلى بطاقتك|تمت معالجته}. {يظهر خلال 5 إلى 7 أيام.|}
{قسط القرض|قسط السيارة} {n} {ر.ع|ريال} {يستحق|سيخصم} يوم {n2} {يناير|يونيو}
{دفتر الشيكات|بطاقتك الجديدة} {جاهز|جاهزة} في فرع {روي|الخوير}. {أحضر البطاقة الشخصية.|الدوام من 8 إلى 2.}
{تم سداد|تم دفع} {المخالفة|مخالفة المواقف} {n} ريال. {رقم الإيصال {n6}.|شكرًا لك.}
{قيّم|كيف كانت} {زيارتك|مكالمتك معنا} {من 1 إلى 5|اليوم}{؟|.}
{وينك؟|متى توصل؟} {ننتظرك عند البوابة {n}.|الفيلم يبدأ الساعة {n}.}
{انقبلت في الوظيفة|انقبلت في الجامعة}! {أبدأ يوم الأحد.|الدوام في يناير.}
{أمي|أبوي|خالتي} {تسلم عليك|تسأل عنك} {وتقول تعال على الغداء|وتقول لا تنسى الموعد}
{البنك|الفرع} {يفتح|يقفل} الساعة {n} {يوم الأحد|في رمضان}
{رحت|مريت على} {الشرطة|المرور} {أجدد الرخصة|أدفع المخالفة}، {خلصت بسرعة|الموظفين متعاونين}
{خصم|خصم خاص|تخفيض} {15|20|30|40}% على {العطور|الأثاث|الملابس الشتوية|الأجهزة المنزلية} في {متجر الريم|بيت السدرة|أسواق النخلة}. {تسوق الآن|اطلب الآن}: https://alreem-shop{n}.example/{offers|sale}
{آخر يومين|آخر أيام} {التخفيضات|عروض نهاية الموسم} في {متجر الريم|معرض السدرة}! {زوروا فروعنا|تسوقوا من موقعنا} https://alsidra{n}.example
{توصيل مجاني|الشحن علينا} {لأول طلب|للطلبات فوق {n3} ريال} {هذا الأسبوع|حتى الخميس}. اطلب من https://souq-nakhla{n}.example
استخدم كود {SAVE{n2}|HALA{n2}|RAMADAN{n2}} واحصل على خصم {10|15|25}% {على كل المنتجات|على طلبك القادم}. {لإلغاء الاشتراك أرسل STOP إلى {n5}.|تطبق الشروط.}
{عميلنا العزيز، |}{وصلت تشكيلة الشتاء|المجموعة الجديدة وصلت} إلى {متجر الريم|بوتيك ليان}. {اكتشفها على|شاهدها في} https://layan{n}.example/new
{عرض خاص|عرض اليوم}: {ثلاجة|غسالة|شاشة {n2} بوصة|مكيف} بسعر {n4} ريال {مع التركيب|وضمان سنتين}. {للاستفسار|اتصل} 9200{n5}
{قهوتك علينا|اشتر واحدا والثاني مجانا} في {مقهى الموج|مقهى الديرة} {اليوم|نهاية الأسبوع}. {موقع الفرع|القائمة}: https://almouj-cafe{n}.example
{تم إصدار فاتورتك|فاتورتك جاهزة}: {n3} ريال {عن خدمة الإنترنت|عن شهر ديسمبر}. {التفاصيل في|يمكنك السداد من} التطبيق {.|أو من أي جهاز صراف.}
{تم قيد|سجلت} مخالفة {وقوف|سرعة} بمبلغ {n3} ريال على مركبتك. {التفاصيل والاعتراض في منصة أبشر.|السداد من التطبيق الرسمي.}
{تم تسجيل دخول جديد إلى حسابك|سجل دخول من جهاز جديد}. {إذا كنت أنت فلا حاجة لأي إجراء.|إذا لم تكن أنت غيّر كلمة المرور من التطبيق.}
{شحنتك|طلبيتك} رقم {n6} {وصلت إلى المستودع|في الطريق إليك}. {تتبعها من|التتبع} https://courier{n}.example/track/{n6}
{موعدك|حجزك} في {عيادة الأسنان|مركز الفحص} {n2}/{n2} الساعة {n}:30، رقم الحجز {n5}. {للتغيير اتصل 9200{n5}.|نتمنى لك الصحة.}
{قسط {n}|القسط القادم} بقيمة {n3} ريال {يستحق|موعده} {n2}/{n2}. {يخصم تلقائيا من بطاقتك.|ادفعه من التطبيق في أي وقت.}
{باقتك|اشتراكك} {تنتهي|ينتهي} بعد {n} أيام. {للتجديد أرسل {n4} إلى {n3}.|جددها من التطبيق أو أقرب فرع.}
{تم تأكيد طلبك|استلمنا طلبك} من {مطعم الوادي|متجر الريم}، المبلغ {n2} ريال. {المندوب بيتصل فيك.|الدفع عند الاستلام.}`;

let seed = 1;
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const num = (d) => String(Math.floor((0.1 + 0.9 * rnd()) * Math.pow(10, d)));
function fill(t) {
  let s = t, last;
  do { last = s; s = s.replace(/\{n(\d?)\}/g, (_, d) => num(+d || 1 + Math.floor(rnd() * 3))).replace(/\{([^{}]*)\}/g, (_, c) => { const o = c.split("|"); return o[Math.floor(rnd() * o.length)]; }); } while (s !== last);
  return s.replace(/\s+/g, " ").trim();
}
/** @returns {{t: string, k: number, lang: string}[]} */
function make(each) {
  const out = [];
  for (const [lang, list] of [["en", EN], ["ar", AR]]) list.split("\n").forEach((tpl, k) => {
    const seen = new Set();
    for (let i = 0; i < each; i++) seen.add(fill(tpl));
    seen.forEach((t) => out.push({ t, k, lang }));
  });
  return out;
}
module.exports = { make };
