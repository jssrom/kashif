# المساهمة في كاشف / Contributing to Kashif

[English below](#english)

أهلًا بك! كاشف أداة عربية مجانية تفحص رسائل الاحتيال على جهاز المستخدم نفسه. كل رسالة احتيال جديدة، وكل لهجة، وكل ترجمة مراجَعة، تحمي ناسًا حقيقيين من خسارة أموالهم.

**لا تحتاج أن تكون مبرمجًا لتساهم.** إذا كنت تتكلم العربية بأي لهجة، أو الأردية أو الهندية أو الفلبينية أو البنغالية، فعندك ما ينقصنا.

## من أين أبدأ؟

| عندك… | ابدأ بـ | تحتاج برمجة؟ |
|---|---|---|
| رسالة احتيال لم يكشفها كاشف | [بلاغ نمط احتيال جديد](../../issues/new?template=new-scam.md) | لا |
| رسالة سليمة وصفها كاشف بالاحتيال | [بلاغ تنبيه خاطئ](../../issues/new?template=false-alarm.md) | لا |
| لغة أم: الأردية أو الهندية أو الفلبينية أو البنغالية | [مراجعة ترجمة](#ar-translation) | قليلًا (تعديل نص فقط) |
| لهجة مصرية أو شامية أو مغاربية أو عراقية | [أمثلة بلهجتك](#ar-dialect) | قليلًا |
| وقت لكتابة صفحة توعية | [دليل لنوع احتيال جديد](#ar-guide) | قليلًا |
| خبرة في JavaScript والتعابير النمطية | [قاعدة كشف جديدة](#ar-rule) | نعم |

المهام الجاهزة للبدء عليها موسومة بـ [`good first issue`](../../labels/good%20first%20issue)، والمهام التي نحتاج فيها مساعدة بـ [`help wanted`](../../labels/help%20wanted). اكتب تعليقًا في المهمة قبل أن تبدأ، حتى لا يعمل شخصان على الشيء نفسه.

## أول Pull Request لك (خطوة بخطوة)

1. اضغط **Fork** أعلى صفحة المستودع لتنسخه إلى حسابك.
2. للتعديلات الصغيرة (مثل الترجمة): افتح الملف في نسختك على GitHub، واضغط رمز القلم ✏️، وعدّل، ثم **Commit changes**. هذا يكفي، ولا تحتاج تثبيت شيء.
3. للتعديلات الأكبر: انسخ المستودع إلى جهازك، وأنشئ فرعًا جديدًا، ثم شغّل الاختبارات (تحتاج Node.js 20 أو أحدث):
   ```bash
   git clone https://github.com/YOUR-NAME/kashif.git
   cd kashif
   git checkout -b my-change
   npm test                      # كل الاختبارات يجب أن تنجح
   node tests/measure.js         # نسبة الكشف والتنبيهات الخاطئة (يفشل إذا فات مثال أو ظهر تنبيه خاطئ)
   python3 -m http.server        # لتجربة الموقع على http://localhost:8000
   ```
   اختبارات المتصفح اختيارية على جهازك، وتعمل تلقائيًا على GitHub: `npm ci` ثم `npx playwright install chromium webkit` ثم `npm run e2e`.
   **لا تغيّر رقم الإصدار:** صاحب المشروع يغيّره عند الإصدار بالأمر `node scripts/release.js`.
4. افتح Pull Request، واكتب فيه ماذا غيّرت ولماذا، واذكر رقم المهمة (مثل `closes #7`).
5. **لا تقلق إذا رأيت أن الفحوص متوقفة:** في أول مساهمة لك، ينتظر GitHub موافقة صاحب المشروع قبل تشغيل الفحوص. هذا إجراء عادي من GitHub وليس خطأ منك.

## طرق المساهمة

### أبلغ عن رسالة احتيال
افتح Issue من قالب "نمط احتيال جديد". **احذف قبلها أي اسم أو رقم هاتف أو رقم حساب شخصي.** البلاغات الحقيقية تذهب إلى المجموعة العمياء (`tests/blind.js`)، وهي التي تعطينا الرقم الصادق لدقة كاشف.

### أبلغ عن تنبيه خاطئ
إذا وصف كاشف رسالة سليمة من بنكك أو شركة الاتصالات بأنها احتيال، افتح Issue من قالب "تنبيه خاطئ"، مع حذف المعلومات الشخصية.

<a id="ar-translation"></a>

### راجع ترجمة
النصوص في `src/i18n.js`. الترجمات غير العربية والإنجليزية كُتبت آليًا وتحتاج متحدثًا أصليًا.
- ابحث عن قسم لغتك: `ur` (الأردية)، `hi` (الهندية)، `tl` (الفلبينية)، `bn` (البنغالية). عبارات لغتك موزعة على أكثر من قسم في الملف (`ADD` و`ADD4` حتى `ADD10`)، فابحث عن `ur:` مثلًا لتجدها كلها.
- غيّر العبارات غير الطبيعية فقط. **لا تغيّر** المفاتيح ولا الرموز بين الأقواس مثل `{n}` ولا علامات التنصيص.
- اكتب للناس العاديين: كبار السن والعمال الوافدين، بلغة بسيطة.
- الاختبارات تتأكد أن كل سبب ونصيحة مترجمة.

مثال: مراجعة البنغالية دُمجت في [PR #21](../../pull/21). المهام المفتوحة: الأردية [#7](../../issues/7)، الهندية [#8](../../issues/8)، الفلبينية [#9](../../issues/9).

<a id="ar-dialect"></a>

### أضف أمثلة بلهجتك
كاشف يفهم الفصحى واللهجة الخليجية والإنجليزية، ويكشف الحيل الشائعة بالمصرية والشامية والمغاربية والعراقية: في `tests/dialects.js` عشر رسائل احتيال وست رسائل سليمة لكل لهجة، وكلها تُختبر في كل تعديل. لكنها كُتبت دون متحدث أصلي، فنحتاج أمثلتك الحقيقية:
1. اكتب رسائل احتيال كما تصل فعلًا في بلدك (بنك، شحنة، جائزة، قريب يطلب مالًا…)، **مع أسماء وروابط وأرقام مختلقة**.
2. اكتب بجانبها رسائل **سليمة** تشبهها، حتى لا ينبّه كاشف عليها خطأً.
3. **الأسهل، وبدون برمجة:** الصق الأمثلة في تعليق على مهمة لهجتك (الروابط في الأسفل).
4. **إذا أردت فتح Pull Request:** أضف الأمثلة إلى `tests/dialects.js` تحت لهجتك (أو إلى `tests/corpus.js`) (الاحتيال في `SCAMS` تحت الفئة المناسبة، والسليمة في `LEGIT`)، ثم شغّل `node tests/measure.js`. الأمثلة التي لا يكشفها كاشف تظهر بجانب كلمة `MISSED`، وإذا بقيت في `corpus.js` يفشل الاختبار. لذلك إما أن تضيف قاعدة تكشفها، أو تنقلها من الملف إلى نص Pull Request ليضيف غيرك القاعدة لاحقًا. الأمثلة التي لا يكشفها كاشف هي أثمن ما تقدمه، فلا تحذفها.

المهام: المصرية [#11](../../issues/11)، الشامية [#12](../../issues/12)، المغاربية [#13](../../issues/13)، العراقية [#14](../../issues/14).

<a id="ar-guide"></a>

### اكتب دليلًا لنوع احتيال
صفحات `guides/` تُبنى من `scripts/guides-data.js`. اختر نوع احتيال له قاعدة في `src/engine/rules.js` وليس له دليل بعد (مثل التبرعات الوهمية، والقروض الفورية، والابتزاز، وعروض العمرة الوهمية)، وأضف عنصرًا جديدًا على نمط العناصر الموجودة.
- اكتب في `ids` أسماء قواعد الكشف التي يشرحها الدليل (مثل `"loan"`)، ليظهر رابط الدليل تحت نتيجة الفحص.
- يجب أن يكشف كاشف مثال الدليل، والاختبارات تتأكد من ذلك.
- إذا كنت تكتب بالإنجليزية أيضًا، أضف نسخة إنجليزية بالاسم نفسه في `scripts/guides-data-en.js` (اختياري).

ثم شغّل:
```bash
node scripts/build-guides.js
npm test
```
دليل واحد في كل Pull Request. المهمة: [#19](../../issues/19).

<a id="ar-rule"></a>

### أضف قاعدة كشف
1. افتح `src/engine/rules.js` وأضف قاعدة إلى قائمة `RULES`:
   ```js
   { id: "my-rule", weight: 3, advice: "bank",
     reason: "سبب واضح يفهمه أي شخص",
     re: [/نمط عربي بعد التوحيد/, /english pattern/] }
   ```
   - اكتب الأنماط بعد التوحيد: `ا` بدل `أ إ آ`، و`ه` بدل `ة`، و`ي` بدل `ى`، وأرقام إنجليزية.
   - `weight`: من 1 (علامة خفيفة) إلى 6 (احتيال شبه مؤكد).
   - `advice`: مجموعة النصائح: general, otp, card, bank, parcel, prize, gov, job, invest, family.
2. أضف رسالة مثال إلى `tests/corpus.js` (أو `tests/samples.json`) مع النتيجة المتوقعة: `danger` أو `suspicious` أو `unclear`.
3. أضف أيضًا رسالة **عادية** تشبهها، للتأكد أن القاعدة لا تنبّه على الرسائل السليمة.
4. شغّل `npm test` و`node tests/measure.js` لترى نسبة الكشف والتنبيهات الخاطئة، ثم افتح Pull Request.
5. إذا أضفت سببًا أو نصيحة جديدة، أضف ترجمتها في `src/i18n.js` (الاختبارات تفشل بدونها)، واذكر في Pull Request أن الترجمات تحتاج مراجعة.

### أضف موقعًا رسميًا
القائمة `OFFICIAL` في `src/engine/links.js` تمنع التنبيه الخاطئ على الروابط الرسمية. **لا تضف موقعًا إلا بعد التحقق منه** من مصدر رسمي (موقع الجهة نفسها أو جهة رقابية مثل البنك المركزي)، واذكر المصدر في Pull Request. موقع خاطئ في هذه القائمة يمنع كاشف من التنبيه على الموقع المقلّد.

## المجموعة العمياء
`tests/blind.js` مغلقة: لا تقرأها وأنت تكتب القواعد. اتبع التعليمات في أعلى الملف.

## القواعد
- لا نرفع أي رسالة من المستخدمين إلى خادم. أي ميزة جديدة يجب أن تعمل على الجهاز.
- لا نصف أي رسالة بأنها "آمنة تمامًا".
- لا نضع أسماء أشخاص أو أرقامهم في الأمثلة.
- كن لطيفًا ومحترمًا في النقاش. كلنا متطوعون.
- للثغرات الأمنية لا تفتح Issue عامًا، اتبع [SECURITY.md](SECURITY.md).

## أسئلة؟
افتح Issue واكتب سؤالك، بالعربية أو الإنجليزية.

---

<a id="english"></a>

## English

Welcome! Kashif is a free Arabic tool that checks scam messages on the user's own device. Every new scam sample, every dialect and every reviewed translation protects real people from losing money.

**You don't need to be a programmer to help.** If you speak Arabic in any dialect, or Urdu, Hindi, Filipino or Bengali, you have something we need.

### Where to start

| You have… | Start with | Coding needed? |
|---|---|---|
| A scam message Kashif missed | [New scam pattern report](../../issues/new?template=new-scam.md) | No |
| A legitimate message Kashif flagged | [False alarm report](../../issues/new?template=false-alarm.md) | No |
| Urdu, Hindi, Filipino or Bengali as your first language | [Review a translation](#review-a-translation) | A little (text edits only) |
| An Egyptian, Levantine, Maghrebi or Iraqi dialect | [Add samples in your dialect](#add-samples-in-your-dialect) | A little |
| Time to write an awareness page | [Write a guide for a scam type](#write-a-guide-for-a-scam-type) | A little |
| JavaScript and regular expressions | [Add a detection rule](#add-a-detection-rule) | Yes |

Issues ready for newcomers are labelled [`good first issue`](../../labels/good%20first%20issue); issues where we need help are labelled [`help wanted`](../../labels/help%20wanted). Leave a comment on an issue before you start, so two people don't do the same work.

### Your first pull request

1. Click **Fork** at the top of the repository page.
2. For small edits (like translations): open the file in your fork on GitHub, click the pencil ✏️, edit, then **Commit changes**. Nothing to install.
3. For bigger changes: clone your fork, create a branch and run the tests (Node.js 20 or newer):
   ```bash
   git clone https://github.com/YOUR-NAME/kashif.git
   cd kashif
   git checkout -b my-change
   npm test                      # all tests must pass
   node tests/measure.js         # detection rate and false alarms (fails if a sample is missed or a false alarm appears)
   python3 -m http.server        # try the site at http://localhost:8000
   ```
   Browser tests are optional on your machine and run automatically on GitHub: `npm ci`, then `npx playwright install chromium webkit`, then `npm run e2e`.
   **Don't change the version number:** the maintainer sets it at release time with `node scripts/release.js`.
4. Open a pull request saying what you changed and why, and mention the issue (for example `closes #7`).
5. **Don't worry if the checks are waiting:** on your first contribution, GitHub waits for the maintainer to approve the checks before they run. That's normal GitHub behaviour, not a problem with your change.

### Ways to contribute

#### Report a scam message
Open an issue from the "New scam pattern" template. **Remove any personal name, phone number or account number first.** Real reports go into the sealed blind set (`tests/blind.js`), which gives Kashif's honest accuracy number.

#### Report a false alarm
If Kashif flagged a legitimate message from your bank or telecom company, open an issue from the "False alarm" template, with personal details removed.

#### Review a translation
Strings live in `src/i18n.js`. Translations other than Arabic and English were machine-made and need a native speaker.
- Find your language: `ur` (Urdu), `hi` (Hindi), `tl` (Filipino), `bn` (Bengali). Your language's strings are spread over several blocks of the file (`ADD`, `ADD4` up to `ADD10`); search for `ur:` (for example) to find them all.
- Change only phrases that sound unnatural. **Don't change** the keys, placeholders like `{n}`, or the quote marks.
- Write for ordinary people, including older people and migrant workers, in plain language.
- The tests check that every reason and piece of advice is translated.

Example: the Bengali review was merged in [PR #21](../../pull/21). Open issues: Urdu [#7](../../issues/7), Hindi [#8](../../issues/8), Filipino [#9](../../issues/9).

#### Add samples in your dialect
Kashif understands Modern Standard Arabic, Gulf dialect and English, and catches the common tricks in Egyptian, Levantine, Maghrebi and Iraqi Arabic: `tests/dialects.js` holds ten scams and six ordinary messages per dialect, tested on every change. They were written without native speakers, though, so we need your real examples:
1. Write scam messages the way they really arrive in your country (bank, parcel, prize, a relative asking for money…), **with made-up names, links and numbers**.
2. Write similar **legitimate** messages next to them, so Kashif doesn't flag those by mistake.
3. **Easiest, no coding:** paste your samples in a comment on your dialect's issue (links below).
4. **If you'd like to open a pull request:** add the samples under your dialect in `tests/dialects.js` (or to `tests/corpus.js`) (scams under the right family in `SCAMS`, legitimate ones in `LEGIT`), then run `node tests/measure.js`. Samples Kashif misses are printed next to `MISSED`, and the tests fail while they stay in `corpus.js`. So either add a rule that catches them, or move them into your pull request's description so someone can add the rule later. The samples Kashif misses are the most valuable part of your help, so don't throw them away.

Issues: Egyptian [#11](../../issues/11), Levantine [#12](../../issues/12), Maghrebi [#13](../../issues/13), Iraqi [#14](../../issues/14).

#### Write a guide for a scam type
Pages in `guides/` are built from `scripts/guides-data.js`. Pick a scam type that has a rule in `src/engine/rules.js` but no guide yet (for example remote-access apps, rental deposits or fake recruitment fees), and add an entry following the existing ones. Put the detection rules the guide explains in `ids` (for example `"loan"`), so the guide is linked under the check result; Kashif must flag the guide's example. If you also write English, add an English version with the same slug to `scripts/guides-data-en.js` (optional). Then run `node scripts/build-guides.js` and `npm test`. If you have Chrome and ImageMagick, `npm run build-og` makes the guide's share picture; if not, leave it out and it will be added after merging. One guide per pull request. Issue: [#19](../../issues/19).

#### Add a detection rule
Add a rule to `RULES` in `src/engine/rules.js`, with patterns in normalized Arabic (`ا` for `أ إ آ`, `ه` for `ة`, `ي` for `ى`, Western digits). `weight` goes from 1 (a light sign) to 6 (almost certainly a scam); `advice` is one of general, otp, card, bank, parcel, prize, gov, job, invest, family. Add a scam sample and a similar legitimate sample to `tests/corpus.js` or `tests/samples.json` with the expected level (`danger`, `suspicious` or `unclear`), run `npm test` and `node tests/measure.js`, and open a PR. If you add a new reason or advice, add its translations to `src/i18n.js` too (the tests fail without them) and say in the PR that they need review.

#### Add an official site
The `OFFICIAL` list in `src/engine/links.js` stops false alarms on official links. **Only add a site after checking it** against an official source (the organisation's own site or a regulator such as the central bank), and name the source in your PR. A wrong entry would stop Kashif from warning about a look-alike site.

### The sealed blind set
`tests/blind.js` is sealed: don't read it while writing rules. Follow the instructions at the top of the file.

### Rules
- No user message is ever sent to a server. Every new feature must work on the device.
- Never describe a message as "completely safe".
- No real people's names or numbers in examples.
- Be kind and respectful in discussions. We're all volunteers.
- For security problems, don't open a public issue; follow [SECURITY.md](SECURITY.md).

### Questions?
Open an issue and ask, in Arabic or English.
