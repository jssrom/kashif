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
4. أضف إجراء **ترميز URL** (URL Encode) واجعل مدخله **مدخل الاختصار**.
5. أضف إجراء **نص** (Text) واكتب فيه:
   `https://jssrom.github.io/kashif/#text=` ثم أدرج متغير **النص المرمّز** مباشرة بعده.
6. أضف إجراء **فتح عناوين URL** (Open URLs).

## الاستخدام
- **من الرسالة:** اضغط مطولًا على الرسالة ← مشاركة ← **افحص بكاشف**.
- **مع سيري:** انسخ الرسالة ثم قل: **«يا سيري، افحص بكاشف»**.

## الخصوصية
الرسالة توضع بعد علامة `#` في الرابط. هذا الجزء لا يُرسل إلى أي خادم أبدًا، ويحذفه كاشف من شريط العنوان فور قراءته.

## مشاركة الاختصار مع الناس
من تطبيق الاختصارات: اضغط مطولًا على الاختصار ← **مشاركة** ← **نسخ رابط iCloud**. ضع الرابط في `SHORTCUT_URL` داخل `app.js`، فيظهر زر «أضف اختصار كاشف» لمستخدمي الآيفون.

---

**English:** Shortcuts app → + → name it “Check with Kashif” → (i): Show in Share Sheet, Text only, “If there’s no input: Get Clipboard” → URL Encode (Shortcut Input) → Text: `https://jssrom.github.io/kashif/#text=` + Encoded text → Open URLs. The message goes after `#`, which browsers never send to the server. Share the shortcut’s iCloud link and put it in `SHORTCUT_URL` in `app.js`.
