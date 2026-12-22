## What this changes / ماذا يغيّر هذا

<!-- One or two sentences. Link the issue if there is one: Closes #12 -->

## Checklist / قائمة التحقق

- [ ] `npm test` passes / الاختبارات تنجح
- [ ] New or changed rules have test messages in `tests/corpus.js` (a scam it should catch, and a normal message it must not flag) / القواعد الجديدة لها أمثلة اختبار
- [ ] `node tests/measure.js` still shows 0 false alarms / لا تنبيهات خاطئة
- [ ] Example messages have no real names, phone numbers or account numbers / لا أسماء أو أرقام حقيقية في الأمثلة
- [ ] New interface text is in all six languages in `src/i18n.js` (mark machine translations for review) / النصوص الجديدة باللغات الست
- [ ] `CHANGELOG.md` has a line under "Unreleased" / سطر في سجل التغييرات
