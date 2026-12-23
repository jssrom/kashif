# كاشف — افحص رسائل الاحتيال قبل أن تضغط

[![tests](https://github.com/jssrom/kashif/actions/workflows/tests.yml/badge.svg)](https://github.com/jssrom/kashif/actions/workflows/tests.yml)
[![CodeQL](https://github.com/jssrom/kashif/actions/workflows/codeql.yml/badge.svg)](https://github.com/jssrom/kashif/actions/workflows/codeql.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/jssrom/kashif/badge)](https://scorecard.dev/viewer/?uri=github.com/jssrom/kashif)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

**العربية** · [English](README.en.md)

**كاشف** أداة عربية مجانية ومفتوحة المصدر تفحص الرسائل النصية ورسائل واتساب المشبوهة، وتخبرك خلال ثانية: هل تحمل علامات احتيال؟ ولماذا؟ وماذا تفعل؟

🔒 **الفحص يتم على جهازك بالكامل، ولا تُرسل رسالتك إلى أي خادم.** الصفحة تحمل سياسة أمان (Content-Security-Policy) لا تسمح لها بالاتصال إلا بموقع كاشف نفسه، وكل الخطوط ومكتبات قراءة الصور ورموز QR محفوظة داخل الموقع. لا يخرج شيء من جهازك إلا ما تختار مشاركته بنفسك: زر **«حذّر عائلتك في واتساب»** يفتح واتساب بمقتطف قصير من الرسالة، بعد حذف الروابط وإخفاء الأرقام والأسماء والبريد الإلكتروني.

**جرّبها:** https://jssrom.github.io/kashif/

## كيف تستخدمها؟

1. انسخ الرسالة المشبوهة والصقها في الموقع، أو ارفع صورة الشاشة، أو صوّر رمز QR.
2. اضغط **افحص الرسالة**.
3. ستظهر النتيجة: **احتيال على الأغلب** أو **مشبوهة** أو **لم نجد علامات واضحة**، مع الأسباب والخطوات التالية.
4. اضغط **حذّر عائلتك** لترسل تحذيرًا جاهزًا إلى قروب العائلة في واتساب (بدون روابط الاحتيال).

**على الآيفون:** أنشئ اختصار «افحص بكاشف» مرة واحدة ([الطريقة](docs/iphone-shortcut.md))، ثم اضغط مطولًا على أي رسالة ← مشاركة ← **افحص بكاشف**، أو انسخ الرسالة وقل: **«يا سيري، افحص بكاشف»**. يتبع كاشف حجم الخط الذي اخترته في الآيفون، وإعداد زيادة التباين.

**على أندرويد:** اضغط زر **«ثبّت التطبيق»** أعلى الصفحة، ثم اضغط مطولًا على أي رسالة ← مشاركة ← **كاشف**. والضغط المطوّل على أيقونة كاشف يعطيك اختصارين: «افحص رسالة» و«افحص رمز QR». وهناك [تطبيق أندرويد صغير](android/README.md) يضيف **«افحص بكاشف»** إلى قائمة تحديد النص في أي تطبيق.

**خصوصية المشاركة:** الرسالة المشتركة لا تمر بأي خادم. في أندرويد يستقبلها كاشف داخل الجوال نفسه، وفي الآيفون توضع بعد علامة `#` في الرابط، وهذا الجزء لا يُرسل لأي خادم.

## ما الذي يكشفه؟

- **الموقع الحقيقي خلف الرابط:** في رابط مثل `omanpost.com.secure-pay.top` يوضّح أن الموقع الحقيقي هو `secure-pay.top`.
- **رموز QR:** يقرأ الرمز من صورة ويخبرك أين سيأخذك قبل أن تفتحه.
- **الروابط الخادعة:** الروابط المختصرة، والأرقام بدل الأسماء، والحروف المقنّعة، والامتدادات التي يكثر بها الاحتيال، والأسماء التي تقلّد المواقع الرسمية.
- **طلبات البيانات:** رمز التحقق، وكلمة المرور، وبيانات البطاقة.
- **أساليب الضغط:** المهل القصيرة، والتهديد بإيقاف الحساب، والجوائز، والغرامات، والشحنات المعلّقة.
- **احتيال الأقارب:** "هذا رقمي الجديد" مع طلب تحويل مال أو بطاقات شحن.
- **حيلة "أرسلت لك رمزًا بالخطأ"** لسرقة حسابات واتساب.
- **الوظائف والاستثمارات الوهمية.**

يفهم العربية الفصحى واللهجة الخليجية والإنجليزية.

**بست لغات:** العربية، والإنجليزية، والأردية، والهندية، والفلبينية، والبنغالية، ليخدم الوافدين أيضًا. الترجمات (عدا العربية والإنجليزية) تحتاج مراجعة متحدثين أصليين — ساهم في `src/i18n.js`.

**80 فئة احتيال** مبنية على تحذيرات شرطة عُمان السلطانية، وشرطة دبي وأبوظبي، والبنوك وشركات الاتصالات الخليجية، وهيئة الاتصالات السعودية، ولجنة التجارة الأمريكية FTC، منها: نقاط المكافآت المنتهية، ورسوم الطرق، وخصومات المخالفات الوهمية، وتنزيل التطبيقات من روابط، وبرامج التحكم عن بعد، والابتزاز، و"هل هذا أنت في الفيديو؟"، وتهديد حذف الحسابات، والقروض الفورية، والتبرعات الوهمية، وعروض الحج والعمرة والشاليهات، ورسائل "الرقم الخطأ"، وأسهم أرامكو الوهمية، ومن أنواع 2026: سرقة واتساب برمز ربط الجهاز، واسترداد تذاكر الطيران والإجلاء الوهمي، والتأمين الرخيص في إنستغرام، وانتحال الشرطة بمكالمة فيديو، والاحتجاز الجمركي، وتذاكر كأس العالم، وطلب قصّ البطاقة وتسليمها لمندوب، والموافقة على طلب في تطبيق الهوية الرقمية. تضم 334 نمطًا بنحو 1,650 كلمة وصيغة بديلة.

## الدقة

نقيس كاشف بثلاثة أرقام، ونذكرها كما هي:

| المقياس | النتيجة |
|---|---|
| مجموعة الاختبار المعدّلة (269 رسالة احتيال و178 رسالة سليمة، منها رسائل باللهجات المصرية والشامية والعراقية والمغاربية، كتبناها ونعدّل القواعد عليها) | كشف كل رسائل الاحتيال، دون أي تنبيه خاطئ |
| تنبيهات خاطئة على رسائل سليمة فيها روابط رسمية (Google، PayPal، بنك مسقط، عمانتل…) | 0 من 27 |
| **المجموعة العمياء المغلقة** (رسائل حقيقية من البلاغات، لا نعدّل القواعد عليها) | **لم تكتمل بعد** — تُملأ من بلاغاتكم |

نتيجة المجموعة المعدّلة لا تعني أن كاشف يكشف كل احتيال في الواقع، لأننا نعدّل القواعد عليها. أول اختبار أعمى أجريناه (قبل تعديل القواعد عليه) كشف 80% من رسائل احتيال لم يرها كاشف من قبل. الرقم الحقيقي سيأتي من المجموعة العمياء المغلقة في `tests/blind.js`.

## حدود الأداة

كاشف يبحث عن علامات الاحتيال المعروفة، ولا يضمن أن أي رسالة آمنة. المحتالون يغيّرون أساليبهم باستمرار، لذلك نحدّث القواعد مع كل بلاغ جديد. عند الشك، تواصل مع الجهة من رقمها أو تطبيقها الرسمي.

## يعمل بدون إنترنت؟

فحص النص يعمل بدون إنترنت بعد أول زيارة. قراءة صورة الشاشة ورموز QR تحتاج اتصالًا في أول استخدام فقط، لتحميل أدواتها من موقع كاشف نفسه، ثم تعمل بعدها بدون إنترنت.

## ساهم

- **أبلغ عن رسالة احتيال جديدة** من [هنا](../../issues/new?template=new-scam.md) — احذف منها أي اسم أو رقم شخصي.
- **أضف قاعدة كشف** في `src/engine/rules.js` مع رسالة اختبار في `tests/samples.json`. التفاصيل في [CONTRIBUTING.md](CONTRIBUTING.md).

## للمطورين

```bash
node --test tests/*.test.js          # تشغيل الاختبارات
python3 -m http.server      # تشغيل الموقع محليًا ثم افتح http://localhost:8000
```

المحرّك ملف واحد بدون أي مكتبات خارجية، ويعمل في المتصفح وفي Node:

```js
const Kashif = require("./src/engine.js");
Kashif.check("تم إيقاف بطاقتك، اضغط هنا bit.ly/x");
// { level: "danger", score: 10, reasons: [...], advice: [...], links: ["bit.ly"] }
```

## الرخصة

MIT — انظر [LICENSE](LICENSE).

---

## English

Full English README: **[README.en.md](README.en.md)** · Engine API: **[docs/api.md](docs/api.md)**

**Kashif** ("detector") is a free, open-source Arabic tool that checks suspicious SMS and WhatsApp messages for scam signs: deceptive links, requests for codes or card details, pressure tactics, fake parcels, prizes and fines, relative-impersonation ("this is my new number"), and the WhatsApp "I sent you a code by mistake" trick. The page carries a Content-Security-Policy that only allows connections (fetch, scripts, fonts, workers) to its own origin, and all fonts and libraries (Tesseract.js, jsQR) are served from the site itself. Nothing leaves the device unless the user chooses to share it: “Warn your family on WhatsApp” opens a wa.me link with a short excerpt, with links removed and numbers, emails and names masked. It understands Modern Standard Arabic, Gulf dialect and English, reveals the real site hidden in disguised links, checks where QR codes lead, and its interface is available in Arabic, English, Urdu, Hindi, Filipino and Bengali.

Everything runs on the user's device, including screenshot reading (Tesseract.js); no message is sent to any server. The engine (`src/engine.js` and its parts in `src/engine/`) has no dependencies and works in browsers and Node, with TypeScript types; it is ready to publish on npm as `kashif-scam-check`. MIT licensed.
