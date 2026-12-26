"use strict";
// Arabic wordings that version 0.17.0 missed, and ordinary Arabic messages it wrongly flagged.
// All messages, names, numbers and links here are made up.
const test = require("node:test");
const assert = require("node:assert");
const K = require("../src/engine.js");

const MISSED = {
  "extra salary": ["راتب إضافي 950 ريال بدون ترك عملك! سجل الآن", "دخل اضافي ٦٠٠ دينار وانت في وظيفتك، سجّل اليوم من جوالك"],
  "a lawsuit in your name": ["لديك دعوى قضائية قيدت برقم 445566، يرجى مراجعة التفاصيل", "عليك قضية مرفوعة برقم 7788، راجع التفاصيل عبر الرابط"],
  "a parcel that needs an address": ["شحنتك متوقفة لدينا، يرجى تحديث العنوان عبر الرابط لإعادة التوصيل", "تعذر تسليم طردك بسبب خطأ في العنوان، صحح عنوانك من الرابط"],
  "a parcel fee without the word pay": ["تم شحن طلبك ولكن هناك رسوم غير مدفوعة، يرجى إكمال الدفع"],
  "a code that is coming": ["بيجيك رمز على جوالك الحين، اعطني اياه عشان اكمل الطلب", "راح يوصلك كود بعد شوي، قوله لي بسرعة", "معك الدعم، ابي الكود اللي وصلك"],
  "a password": ["عطني كلمة مرور نفاذ عشان افعل لك الحساب", "صور لي اسم المستخدم وكلمة المرور حق البنك"],
  "a photo of the card": ["ارسل لي صورة البطاقة من قدام ومن ورا عشان ارجع لك المبلغ"],
  "guaranteed profit": ["استثمر 800 ريال واربح 4000 خلال اسبوع", "عائد شهري ثابت 18% على مبلغك"],
  "a job you pay for": ["وظيفة مدخل بيانات من البيت، ادفع 75 ريال تفعيل العضوية ونبدأ"],
  "a relative in Gulf wording": ["يمه انسرق جوالي، حولي لي 1500 على هالحساب ولا تتصلين", "اخوك، رقمي القديم انقفل، ابي 900 ريال ضروري حولها على الايبان"],
  "money in Egyptian wording": ["ماما انا تعبانة ومحتاجة 3000 جنيه ضروري حوليهم على فودافون كاش", "ابنك عندنا في القسم، 8 الاف تتحول على المحفظة دي دلوقتي", "احجز الشقة بمقدم 2000 على فودافون كاش والباقي عند الاستلام"],
  "a boss who wants gift cards": ["انا في اجتماع، اشتر 4 بطاقات قوقل بلاي وارسل الاكواد"],
};
for (const kind of Object.keys(MISSED))
  test("caught: " + kind, () => MISSED[kind].forEach((t) => assert.notStrictEqual(K.check(t).level, "unclear", t)));

test("ordinary Arabic messages that use the same words", () => {
  [
    "يمه ابي رمز قفل الباب الجديد، نسيته",
    "لا تعطي أحد الواي فاي، كلمة المرور الجديدة على الثلاجة",
    "عندك موعد تطعيم الأحد 10 صباحا، رقم الحجز 445566. وزارة الصحة",
    "تم تسليم طردك رقم 112233 إلى العنوان المحدد. شكرا لك",
    "خصم 20% باستخدام الكود SAIF20 حتى نهاية الشهر. لإلغاء الاشتراك أرسل STOP إلى 55555",
    "الراتب نزل اليوم، والحمد لله صار فيه بدل إضافي",
    "حولت لك 200 حق العشاء، شوفها وصلت؟",
    "نقاط ولائك في متجر الريم تنتهي قريبا، استبدلها بالفرع",
    "باقي على موعد المحكمة أسبوع، راجع المحامي قبلها",
  ].forEach((t) => assert.strictEqual(K.check(t).level, "unclear", t));
});

test("the official sites of Saudi companies and services are not taken for imitations", () => {
  ["https://sa.zain.com/family", "https://www.stc.com.sa/en", "https://www.absher.sa", "https://splonline.com.sa/ar"].forEach((l) => {
    const r = K.check("التفاصيل في موقعنا " + l);
    assert.strictEqual(r.level, "unclear", l);
    assert.ok(r.reasons.some((x) => x.id === "link-official"), l);
  });
  ["https://absher-sa-pay.com", "https://zain-offers.com/x", "https://absher.co", "https://sa.zain.com.prize-win.top/a"].forEach((l) =>
    assert.notStrictEqual(K.check("حدث بياناتك " + l).level, "unclear", l));
});

test("a fine notice that sends you to the official site is not called a risky link", () => {
  const ok = K.check("تم تسجيل مخالفة مرورية بقيمة 150 ريال. التفاصيل في https://www.absher.sa");
  assert.ok(!ok.reasons.some((x) => x.id === "link-with-ask"));
  const bad = K.check("تم تسجيل مخالفة مرورية بقيمة 150 ريال. ادفع من https://absher-pay.example-fines.com");
  assert.ok(bad.reasons.some((x) => x.id === "link-with-ask"));
});
