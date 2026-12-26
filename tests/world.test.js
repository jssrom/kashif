"use strict";
// Wordings in Filipino, Urdu, Hindi and Bengali (in their own letters and in Latin letters) that version 0.18.0 missed, and
// ordinary messages that use the same words. All messages, names, numbers and links here are made up.
const test = require("node:test");
const assert = require("node:assert");
const K = require("../src/engine.js");

const MISSED = {
  "casino and betting": [
    "Maglaro ng slot at manalo ng hanggang P900 araw-araw: laro-demo.example.com",
    "example-spin.tv/abc Libreng deposito para sa iyo, sumali na at simulan ang panalo",
    "Magparehistro para makakuha ng 444, tumaya araw-araw: https://taya.example.com",
    "আজই ক্যাসিনোতে বাজি ধরুন এবং ৪,০০০ টাকা জিতুন", "Cricket e baji dhorun, shuru korun: khela.example.com",
    "तीन पत्ती खेलें और बोनस जीतें https://khel.example.com",
    "انضم إلى كازينو الموج وسجل الآن لتحصل على بونص https://almouj.example.com",
    "Join our online casino today, 200% deposit bonus, sign up at https://play.example.com",
  ],
  "a relative or friend who needs money": [
    "Ammi hospital mein hain, 7000 bhej dein is number par, baad mein batata hoon", "Bhai mera dost jail mein hai, 40,000 chahiye abhi transfer karo",
    "بیٹا یہ میرا نیا نمبر ہے، فون ٹوٹ گیا ہے، Rs. 9,000 بھیج دو", "Pa-load po emergency lang, naospital ang anak ko, GCash na lang po",
  ],
  "money sent by mistake": ["Bhai galti se aap ke number par 3000 send ho gaye, please wapas bhej dein", "Na-wrong send po ako ng 700 sa GCash mo, pakibalik po", "ভুলবশত আপনার নম্বরে ২,০০০ টাকা গেছে, দয়া করে ফেরত দিন"],
  "a job you pay for": ["Dubai mein driver ki naukri, visa fee Rs. 25,000 jama karwayen", "घर से काम की नौकरी, रजिस्ट्रेशन शुल्क 900 रुपये भेजें", "قطر میں ہوٹل کی نوکری۔ ایجنسی فیس Rs. 22,000"],
  "profit that is certain": ["Rs. 20,000 invest karein aur har mahine 9,000 munafa payein", "৬,০০০ টাকা বিনিয়োগে ১৮,০০০ টাকা পান! কল করুন", "Mag-invest ng P900 at kumita ng P9,000 sa isang linggo"],
  "an account in trouble": ["Apka account block ho jaye ga, abhi call karein warna band", "আপনার অ্যাকাউন্টে সমস্যা হয়েছে, দ্রুত কল করুন +880 1700-000000", "আপনার bKash account-এ error দেখা দিয়েছে, call করুন", "آپ کا سم کارڈ غیر فعال ہونے والا ہے۔ Rs. 600 فیس ادا کریں"],
  "a code": ["OTP kisi ko na batayein, abhi apna OTP hamein bata dein", "Jo code aaya hai wo bata dein, hum bank se bol rahe hain", "Pakireply ng 6-digit code para hindi mawala ang signal ng SIM mo"],
  "the power will be cut": ["Aaj raat 9 baje bijli kat di jayegi, turant is number par sampark karein", "আপনার বিদ্যুৎ বিল বাকি, সংযোগ কেটে দেওয়া হবে, কল করুন"],
};
for (const kind of Object.keys(MISSED))
  test("caught: " + kind, () => MISSED[kind].forEach((t) => assert.notStrictEqual(K.check(t).level, "unclear", t)));

test("ordinary messages in these languages that use the same words", () => {
  [
    "OTP kisi ko na batayein, bank kabhi nahi poochta",
    "Mere account mein galti se 300 zyada aa gaye, kal wapis kar doon ga",
    "Bachay ki school fees Rs. 15,000 receive ho gayi hai, shukriya",
    "گھر میں چوری ہو رہی ہے، براہ کرم فوری پولیس بھیجیں",
    "آپ کے بچے کی اسکول فیس Rs. 12,000 موصول ہو گئی ہے",
    "Maglalaro kami ng basketball mamaya, sama ka?",
    "Up to P20K rebate on auto loans until June. Visit the branch.",
    "আজ বিদ্যুৎ থাকবে না দুপুর পর্যন্ত, পানি তুলে রাখো",
    "আর্জেন্টিনা কয়টি বিশ্বকাপ জিতেছে?",
    "৩০জিবি ৩৯৯ টাকা, ৩০ দিন, এখনই নাও: cutt.ly/abc12",
    "Aapka KYC pending hai, kripya apni nearest branch visit karein",
    "कल अस्पताल में दादी से मिलने चलोगे?",
  ].forEach((t) => assert.strictEqual(K.check(t).level, "unclear", t));
});

test("the gambling sign has its own advice, first in the list", () => {
  const r = K.check("Maglaro ng casino slot, 100% deposit bonus: https://laro.example.com");
  assert.ok(r.reasons.some((x) => x.id === "gambling"));
  assert.strictEqual(r.advice[0].id, "gambling-nopay");
});
