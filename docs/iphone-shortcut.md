# اختصار كاشف للآيفون: من قائمة المشاركة ومن سيري
# Kashif shortcut for iPhone: Share menu and Siri

الآيفون لا يضيف المواقع إلى قائمة المشاركة، لكن تطبيق **الاختصارات** يحل ذلك، ويجعل سيري يفحص الرسائل أيضًا.

## الإنشاء (مرة واحدة)
1. افتح تطبيق **الاختصارات** ← **+**.
2. اضغط اسم الاختصار في الأعلى وسمّه **افحص بكاشف** (هذا هو ما تقوله لسيري).
3. اضغط **(i)**:
   - فعّل **إظهار في ورقة المشاركة** (Show in Share Sheet).
   - في أنواع الإدخال اختر **النص** فقط.
   - في **إذا لم يكن هناك إدخال** اختر **الحصول على الحافظة** (Get Clipboard).
4. أضف إجراء **نسخ إلى الحافظة** (Copy to Clipboard) واجعل مدخله **مدخل الاختصار**.
5. أضف إجراء **فتح عناوين URL** (Open URLs) واكتب فيه: `https://jssrom.github.io/kashif/#paste`

## الاستخدام
- **من الرسالة:** اضغط مطولًا على الرسالة ← مشاركة ← **افحص بكاشف**، ثم اضغط **لصق** في الصفحة.
- **مع سيري:** انسخ الرسالة ثم قل: **«يا سيري، افحص بكاشف»**.

## الخصوصية
الرسالة تُنسخ في جوالك فقط ولا تُكتب في الرابط أبدًا، فلا تصل إلى أي خادم ولا تُحفظ في سجل المتصفح.

> كانت الطريقة القديمة تضع الرسالة بعد `#text=` في الرابط. لم تكن تُرسل إلى أي خادم، لكن المتصفح قد يحفظها في سجله. إن أنشأت الاختصار سابقًا، أعد إنشاءه بالخطوات الجديدة واحذف القديم.

## مشاركة الاختصار مع الناس
من تطبيق الاختصارات: اضغط مطولًا على الاختصار ← **مشاركة** ← **نسخ رابط iCloud**. ضع الرابط في `SHORTCUT_URL` داخل `app.js`، فيظهر زر «أضف اختصار كاشف» لمستخدمي الآيفون.

---

**English:** Shortcuts app → + → name it “Check with Kashif” → (i): Show in Share Sheet, Text only, “If there’s no input: Get Clipboard” → Copy to Clipboard (Shortcut Input) → Open URLs: `https://jssrom.github.io/kashif/#paste`, then tap “Paste” on the page. The message is never written in the link, so it is not sent anywhere or kept in the browser history. (The old `#text=` shortcut could leave the message in the browser history; please recreate it.) Share the shortcut’s iCloud link and put it in `SHORTCUT_URL` in `app.js`.
