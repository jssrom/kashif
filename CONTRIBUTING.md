# المساهمة في كاشف / Contributing

## أبلغ عن رسالة احتيال
افتح Issue من قالب "نمط احتيال جديد". **احذف قبلها أي اسم أو رقم هاتف أو رقم حساب شخصي.**

## أضف قاعدة كشف
1. افتح `src/engine.js` وأضف قاعدة إلى قائمة `RULES`:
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
4. شغّل `node --test tests/*.test.js` و`node tests/measure.js` لترى نسبة الكشف والتنبيهات الخاطئة، ثم افتح Pull Request.

## أضف موقعًا رسميًا
القائمة `OFFICIAL` في `src/engine.js` تمنع التنبيه الخاطئ على الروابط الرسمية. **لا تضف موقعًا إلا بعد التحقق منه** من مصدر رسمي (موقع الجهة نفسها أو جهة رقابية مثل البنك المركزي)، واذكر المصدر في Pull Request. موقع خاطئ في هذه القائمة يمنع كاشف من التنبيه على الموقع المقلّد.

## المجموعة العمياء
`tests/blind.js` مغلقة: لا تقرأها وأنت تكتب القواعد. اتبع التعليمات في أعلى الملف.

## راجع ترجمة
النصوص في `src/i18n.js`. إذا كانت لغتك الأردية أو الهندية أو الفلبينية أو البنغالية، صحّح أي عبارة غير طبيعية وافتح Pull Request. الاختبارات تتأكد أن كل سبب ونصيحة مترجمة.

## القواعد
- لا نرفع أي رسالة من المستخدمين إلى خادم. أي ميزة جديدة يجب أن تعمل على الجهاز.
- لا نصف أي رسالة بأنها "آمنة تمامًا".
- لا نضع أسماء أشخاص أو أرقامهم في الأمثلة.

## English
Add a rule to `RULES` in `src/engine.js` (patterns in normalized Arabic), add both a scam sample and a similar legitimate sample to `tests/samples.json`, run `node --test tests/*.test.js`, and open a PR. Never add features that send user messages off the device.
