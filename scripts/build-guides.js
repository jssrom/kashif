#!/usr/bin/env node
// Builds the guide pages (guides/<slug>/index.html), the guides index and sitemap.xml
// from scripts/guides-data.js. Run: node scripts/build-guides.js
// Pages are plain HTML with no scripts, so search engines read them fully.
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SITE = "https://jssrom.github.io/kashif/";
const GUIDES = require("./guides-data.js");
const EN = require("./guides-data-en.js");
// Drafts for native review. Their example messages stay in English: that is how most Gulf scam texts reach these readers.
const draftData = (f) => { try { return require(f); } catch (e) { return {}; } };
const UR = draftData("./guides-data-ur.js"), HI = draftData("./guides-data-hi.js"), TL = draftData("./guides-data-tl.js"), BN = draftData("./guides-data-bn.js");
const TODAY = new Date().toISOString().slice(0, 10);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

const CSP = "default-src 'self'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; " +
  "object-src 'none'; base-uri 'self'; form-action 'none'";

const LOGO = '<svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="kg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#19d987"/><stop offset="1" stop-color="#008a4f"/></linearGradient></defs><path d="M32 4.5c-6.6 3.6-14.3 5.6-22.5 5.8-.9 0-1.5.7-1.5 1.6V29c0 14.6 9.8 25.1 23.3 30.3.5.2 1 .2 1.4 0C46.2 54.1 56 43.6 56 29V11.9c0-.9-.6-1.6-1.5-1.6C46.3 10.1 38.6 8.1 32 4.5Z" fill="url(#kg)"/><circle cx="32" cy="29" r="10.5" fill="none" stroke="#fff" stroke-width="5"/><path d="m27.4 29.2 3.2 3.2 6-6.4" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="m39.8 36.8 6 6" stroke="#fff" stroke-width="5.4" stroke-linecap="round"/></svg>';

// Interface words of the guide pages, per language. Arabic pages stay at guides/<slug>/,
// other languages at guides/<lang>/<slug>/. "draft" marks a translation still waiting for a native speaker's review.
const L = {
  ar: { dir: "rtl", locale: "ar_AR", base: "guides/", name: "كاشف", check: "افحص رسالة", crumbs: "مسار الصفحة",
        hub: "أدلة رسائل الاحتيال", example: "مثال على الرسالة", tryIt: "افحص هذا المثال في كاشف", yours: "افحص رسالتك أنت",
        signs: "علامات الاحتيال", todo: "ماذا تفعل؟", faq: "أسئلة شائعة",
        after: "<b>إن ضغطت الرابط أو أدخلت بياناتك:</b> اتصل ببنكك فورًا لإيقاف البطاقة، وغيّر كلمات المرور، وأبلغ الشرطة.",
        otherT: "وصلتك رسالة مختلفة؟", otherP: "الصق أي رسالة أو صورتها أو رمز QR في كاشف، وستعرف خلال ثانية هل فيها علامات احتيال ولماذا. مجاني، بدون تسجيل، والفحص يتم على جهازك ولا تُرسل رسالتك لأي مكان.",
        open: "افتح كاشف", related: "رسائل احتيال أخرى", home: "كاشف — افحص أي رسالة مجانًا", all: "كل الأدلة", gh: "مفتوح المصدر على GitHub",
        note: "كاشف يبحث عن علامات الاحتيال المعروفة، ولا يستطيع ضمان أن أي رسالة آمنة. الرسائل في هذه الصفحات أمثلة مكتوبة للتوضيح، والروابط فيها غير حقيقية.",
        indexT: "أشهر رسائل الاحتيال في عُمان والخليج وكيف تكشفها",
        indexD: "دليل مجاني لأشهر رسائل الاحتيال في عُمان والسعودية والإمارات والكويت وقطر والبحرين: أمثلة، وعلامات الاحتيال، وماذا تفعل.",
        indexP: "وصلتك رسالة مشبوهة؟ ابحث عنها هنا، أو الصقها مباشرة في <a href=\"{home}\">كاشف</a> ليفحصها على جهازك خلال ثانية.",
        langName: "العربية" },
  en: { dir: "ltr", locale: "en_GB", base: "guides/en/", name: "Kashif", check: "Check a message", crumbs: "Breadcrumb",
        hub: "Scam message guides", example: "Example message", tryIt: "Check this example in Kashif", yours: "Check your own message",
        signs: "Signs of a scam", todo: "What should I do?", faq: "Questions and answers",
        after: "<b>If you tapped the link or entered your details:</b> call your bank at once to block the card, change your passwords, and report it to the police.",
        otherT: "Got a different message?", otherP: "Paste any message, screenshot or QR code into Kashif and see in a second whether it shows scam signs, and why. Free, no sign-up, and the check runs on your phone — your message is not sent anywhere.",
        open: "Open Kashif", related: "Other scam messages", home: "Kashif — check any message for free", all: "All guides", gh: "Open source on GitHub",
        note: "Kashif looks for known scam signs and cannot guarantee that a message is safe. The messages on these pages are written examples; their links are not real.",
        indexT: "Common scam messages in Oman and the Gulf, and how to spot them",
        indexD: "A free guide to the most common scam messages in Oman, Saudi Arabia, the UAE, Kuwait, Qatar and Bahrain: examples, the signs, and what to do.",
        indexP: "Got a suspicious message? Find it here, or paste it straight into <a href=\"{home}\">Kashif</a> to check it on your phone in a second.",
        langName: "English" },
  ur: { dir: "rtl", locale: "ur_PK", base: "guides/ur/", name: "کاشف", langName: "اردو", check: "پیغام چیک کریں", crumbs: "صفحے کا راستہ",
        hub: "فراڈ پیغامات کی گائیڈز", example: "پیغام کی مثال", tryIt: "یہ مثال کاشف میں چیک کریں", yours: "اپنا پیغام چیک کریں",
        signs: "فراڈ کی علامات", todo: "کیا کریں؟", faq: "سوال و جواب",
        after: "<b>اگر آپ نے لنک کھولا یا اپنی معلومات ڈالیں:</b> فوراً اپنے بینک کو فون کر کے کارڈ بند کروائیں، پاس ورڈ بدلیں اور پولیس کو اطلاع دیں۔",
        otherT: "کوئی اور پیغام آیا ہے؟", otherP: "کوئی بھی پیغام، اسکرین شاٹ یا QR کوڈ کاشف میں ڈالیں اور ایک سیکنڈ میں جانیں کہ اس میں فراڈ کی علامات ہیں یا نہیں، اور کیوں۔ مفت، بغیر رجسٹریشن، اور جانچ آپ کے فون پر ہوتی ہے: آپ کا پیغام کہیں نہیں بھیجا جاتا۔",
        open: "کاشف کھولیں", related: "دوسرے فراڈ پیغامات", home: "کاشف: کوئی بھی پیغام مفت چیک کریں", all: "تمام گائیڈز", gh: "GitHub پر اوپن سورس",
        note: "کاشف فراڈ کی معروف علامات تلاش کرتا ہے، اور یہ ضمانت نہیں دے سکتا کہ کوئی پیغام محفوظ ہے۔ ان صفحات کے پیغامات سمجھانے کے لیے لکھی گئی مثالیں ہیں، اور ان کے لنک اصلی نہیں ہیں۔",
        indexT: "عمان اور خلیج میں عام فراڈ پیغامات اور انہیں پہچاننے کا طریقہ",
        indexD: "عمان، سعودی عرب، امارات، کویت، قطر اور بحرین کے سب سے عام فراڈ پیغامات کی مفت گائیڈ: مثالیں، علامات، اور کیا کرنا ہے۔",
        indexP: "مشکوک پیغام آیا ہے؟ اسے یہاں تلاش کریں، یا سیدھا <a href=\"{home}\">کاشف</a> میں ڈالیں تاکہ آپ کے فون پر ایک سیکنڈ میں چیک ہو جائے۔",
        draft: "یہ صفحہ ترجمے کا مسودہ ہے۔ اگر کوئی جملہ غیر فطری لگے تو <a href=\"https://github.com/jssrom/kashif/issues/7\" rel=\"noopener\">اسے بہتر بنانے میں مدد کریں</a>۔" },
  hi: { dir: "ltr", locale: "hi_IN", base: "guides/hi/", name: "Kashif", langName: "हिन्दी", check: "मैसेज जाँचें", crumbs: "पेज का रास्ता",
        hub: "ठगी वाले मैसेज की गाइड", example: "मैसेज का उदाहरण", tryIt: "यह उदाहरण काशिफ़ में जाँचें", yours: "अपना मैसेज जाँचें",
        signs: "ठगी के संकेत", todo: "क्या करें?", faq: "सवाल-जवाब",
        after: "<b>अगर आपने लिंक खोला या अपनी जानकारी डाली:</b> तुरंत अपने बैंक को फ़ोन करके कार्ड बंद करवाएँ, पासवर्ड बदलें और पुलिस को बताएँ।",
        otherT: "कोई और मैसेज आया है?", otherP: "कोई भी मैसेज, स्क्रीनशॉट या QR कोड काशिफ़ में डालें और एक सेकंड में जानें कि उसमें ठगी के संकेत हैं या नहीं, और क्यों। मुफ़्त, बिना साइन-अप, और जाँच आपके फ़ोन पर होती है: आपका मैसेज कहीं नहीं भेजा जाता।",
        open: "काशिफ़ खोलें", related: "ठगी वाले दूसरे मैसेज", home: "काशिफ़: कोई भी मैसेज मुफ़्त में जाँचें", all: "सभी गाइड", gh: "GitHub पर ओपन सोर्स",
        note: "काशिफ़ ठगी के जाने-पहचाने संकेत ढूँढता है, और यह गारंटी नहीं दे सकता कि कोई मैसेज सुरक्षित है। इन पेजों के मैसेज समझाने के लिए लिखे गए उदाहरण हैं, और उनके लिंक असली नहीं हैं।",
        indexT: "ओमान और खाड़ी देशों में आम ठगी वाले मैसेज, और उन्हें पहचानने का तरीका",
        indexD: "ओमान, सऊदी अरब, UAE, कुवैत, क़तर और बहरीन के सबसे आम ठगी वाले मैसेज की मुफ़्त गाइड: उदाहरण, संकेत, और क्या करें।",
        indexP: "संदिग्ध मैसेज आया है? उसे यहाँ ढूँढें, या सीधे <a href=\"{home}\">काशिफ़</a> में डालें ताकि आपके फ़ोन पर एक सेकंड में जाँच हो जाए।",
        draft: "यह पेज अनुवाद का ड्राफ़्ट है। अगर कोई वाक्य अटपटा लगे तो <a href=\"https://github.com/jssrom/kashif/issues/8\" rel=\"noopener\">उसे बेहतर बनाने में मदद करें</a>।" },
  tl: { dir: "ltr", locale: "fil_PH", base: "guides/tl/", name: "Kashif", langName: "Filipino", check: "Suriin ang mensahe", crumbs: "Daanan ng pahina",
        hub: "Mga gabay sa scam na mensahe", example: "Halimbawa ng mensahe", tryIt: "Suriin ang halimbawang ito sa Kashif", yours: "Suriin ang sarili mong mensahe",
        signs: "Mga palatandaan ng scam", todo: "Ano ang dapat gawin?", faq: "Mga tanong at sagot",
        after: "<b>Kung pinindot mo ang link o naglagay ka ng detalye:</b> tawagan agad ang bangko mo para i-block ang card, palitan ang mga password mo, at i-report ito sa pulis.",
        otherT: "Iba ang mensaheng natanggap mo?", otherP: "I-paste ang kahit anong mensahe, screenshot o QR code sa Kashif at malalaman mo sa isang segundo kung may palatandaan ito ng scam, at bakit. Libre, walang sign-up, at sa phone mo ginagawa ang pagsusuri: hindi ipinapadala kahit saan ang mensahe mo.",
        open: "Buksan ang Kashif", related: "Iba pang scam na mensahe", home: "Kashif: suriin nang libre ang kahit anong mensahe", all: "Lahat ng gabay", gh: "Open source sa GitHub",
        note: "Hinahanap ng Kashif ang mga kilalang palatandaan ng scam, at hindi nito magagarantiya na ligtas ang isang mensahe. Ang mga mensahe sa mga pahinang ito ay mga halimbawang isinulat para magpaliwanag; hindi totoo ang mga link nila.",
        indexT: "Mga karaniwang scam na mensahe sa Oman at sa Gulf, at kung paano sila makikilala",
        indexD: "Libreng gabay sa pinakakaraniwang scam na mensahe sa Oman, Saudi Arabia, UAE, Kuwait, Qatar at Bahrain: mga halimbawa, palatandaan, at ano ang gagawin.",
        indexP: "May natanggap kang kahina-hinalang mensahe? Hanapin ito dito, o i-paste agad sa <a href=\"{home}\">Kashif</a> para masuri sa phone mo sa isang segundo.",
        draft: "Draft na salin ang pahinang ito. Kung may pangungusap na hindi natural, <a href=\"https://github.com/jssrom/kashif/issues/9\" rel=\"noopener\">tumulong na pagandahin ito</a>." },
  bn: { dir: "ltr", locale: "bn_BD", base: "guides/bn/", name: "Kashif", langName: "বাংলা", check: "মেসেজ যাচাই করুন", crumbs: "পেজের পথ",
        hub: "প্রতারণার মেসেজের গাইড", example: "মেসেজের উদাহরণ", tryIt: "এই উদাহরণটি কাশিফে যাচাই করুন", yours: "আপনার নিজের মেসেজ যাচাই করুন",
        signs: "প্রতারণার লক্ষণ", todo: "কী করবেন?", faq: "প্রশ্ন ও উত্তর",
        after: "<b>লিংকে চাপ দিলে বা তথ্য দিলে:</b> এখনই আপনার ব্যাংকে ফোন করে কার্ড বন্ধ করুন, পাসওয়ার্ড বদলান এবং পুলিশকে জানান।",
        otherT: "অন্য কোনো মেসেজ এসেছে?", otherP: "যেকোনো মেসেজ, স্ক্রিনশট বা QR কোড কাশিফে দিন, আর এক সেকেন্ডে জানুন তাতে প্রতারণার লক্ষণ আছে কি না, এবং কেন। বিনামূল্যে, নিবন্ধন ছাড়া, আর যাচাই হয় আপনার ফোনেই: আপনার মেসেজ কোথাও পাঠানো হয় না।",
        open: "কাশিফ খুলুন", related: "প্রতারণার অন্যান্য মেসেজ", home: "কাশিফ: যেকোনো মেসেজ বিনামূল্যে যাচাই করুন", all: "সব গাইড", gh: "GitHub-এ ওপেন সোর্স",
        note: "কাশিফ প্রতারণার পরিচিত লক্ষণ খোঁজে, এবং কোনো মেসেজ নিরাপদ বলে নিশ্চয়তা দিতে পারে না। এই পেজগুলোর মেসেজ বোঝানোর জন্য লেখা উদাহরণ, এদের লিংক আসল নয়।",
        indexT: "ওমান ও উপসাগরীয় দেশে প্রতারণার সাধারণ মেসেজ, এবং সেগুলো চেনার উপায়",
        indexD: "ওমান, সৌদি আরব, আমিরাত, কুয়েত, কাতার ও বাহরাইনে প্রতারণার সবচেয়ে সাধারণ মেসেজের বিনামূল্যের গাইড: উদাহরণ, লক্ষণ, আর কী করবেন।",
        indexP: "সন্দেহজনক মেসেজ এসেছে? এখানে খুঁজুন, অথবা সরাসরি <a href=\"{home}\">কাশিফে</a> দিন, আপনার ফোনেই এক সেকেন্ডে যাচাই হয়ে যাবে।",
        draft: "এই পেজটি অনুবাদের খসড়া। কোনো বাক্য অস্বাভাবিক লাগলে <a href=\"https://github.com/jssrom/kashif/issues/39\" rel=\"noopener\">এটি উন্নত করতে সাহায্য করুন</a>।" }

};
const LANGS = Object.keys(L);
// The guides in one language: Arabic from guides-data.js, others merged over it (same slug and ids)
function guidesIn(lang) {
  if (lang === "ar") return GUIDES;
  const T = { en: EN, ur: UR, hi: HI, tl: TL, bn: BN }[lang];
  return GUIDES.filter((g) => T[g.slug]).map((g) => Object.assign({}, g, T[g.slug]));
}
const pageUrl = (lang, slug) => SITE + L[lang].base + (slug ? slug + "/" : "");


function head({ lang, title, desc, url, up, ld, alt }) {
  const T = L[lang];
  // A guide's own share picture (made by scripts/build-og.js), or the site's
  const own = path.join(ROOT, url.slice(SITE.length), "og.jpg");
  const img = fs.existsSync(own) ? url + "og.jpg" : SITE + "og.png";
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${T.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>${esc(title)} | ${T.name}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
${alt.map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${alt[0][1]}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="${T.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
<meta property="og:locale" content="${T.locale}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${img}">
<meta name="theme-color" content="#0b0b10">
<link rel="icon" href="${up}icons/logo.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}icons/apple-touch-icon.png">
<link rel="stylesheet" href="${up}src/tokens.css">
<link rel="stylesheet" href="${up}fonts/fonts.css">
<link rel="stylesheet" href="${up}guides/guides.css">
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<header class="band"><div class="wrap">
  <a class="brand" href="${up}?lang=${lang}">${LOGO}<span>${T.name}</span></a>
  <a class="cta-sm" href="${up}?lang=${lang}#check">${T.check}</a>
</div></header>
<main class="wrap">`;
}

// others: [lang, address] of this page in the other languages, listed by their own names
function foot(lang, up, others) {
  const T = L[lang];
  return `</main>
<footer class="wrap foot">
  <a href="${up}?lang=${lang}">${T.home}</a>
  <a href="${up}${T.base}">${T.all}</a>
  <a href="https://github.com/jssrom/kashif" rel="noopener">${T.gh}</a>
  ${others.length ? `<nav class="langs">${others.map(([l, u]) => `<a href="${u}" hreflang="${l}" lang="${l}" dir="${L[l].dir}">${L[l].langName}</a>`).join("")}</nav>` : ""}
  <p>${T.note}</p>
</footer>
</body>
</html>
`;
}

// Same guide in the other languages (for hreflang and the language link)
function alternates(slug) {
  return LANGS.filter((l) => guidesIn(l).some((g) => g.slug === slug)).map((l) => [l, pageUrl(l, slug)]);
}

function guidePage(lang, g) {
  const T = L[lang];
  const up = "../".repeat(T.base.split("/").filter(Boolean).length + 1);
  const url = pageUrl(lang, g.slug);
  const checkUrl = up + "?lang=" + lang + "#text=" + encodeURIComponent(g.example);
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.desc, inLanguage: lang,
      url, dateModified: TODAY, image: fs.existsSync(path.join(ROOT, T.base, g.slug, "og.jpg")) ? url + "og.jpg" : SITE + "og.png",
      author: { "@type": "Organization", name: T.name, url: SITE },
      publisher: { "@type": "Organization", name: T.name, url: SITE, logo: { "@type": "ImageObject", url: SITE + "icons/icon-512.png" } } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faq.map(([q, a]) => ({
      "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: T.name, item: SITE },
      { "@type": "ListItem", position: 2, name: T.hub, item: pageUrl(lang) },
      { "@type": "ListItem", position: 3, name: g.h1, item: url }] }
  ];
  const alt = alternates(g.slug);
  const others = alt.filter(([l]) => l !== lang).map(([l]) => [l, up + L[l].base + g.slug + "/"]);
  const related = guidesIn(lang).filter((x) => x.slug !== g.slug).slice(0, 4);
  return head({ lang, title: g.title, desc: g.desc, url, up, ld, alt }) + `
<nav class="crumbs" aria-label="${T.crumbs}"><a href="${up}?lang=${lang}">${T.name}</a> › <a href="../">${T.hub}</a></nav>
<span class="scam-ico scam-${g.slug}" aria-hidden="true"></span>
<h1>${esc(g.h1)}</h1>
<p class="lead">${esc(g.intro)}</p>
${T.draft ? `<p class="draft">${T.draft}</p>\n` : ""}
<section class="card">
  <h2>${T.example}</h2>
  <blockquote class="msg" dir="auto">${esc(g.example)}</blockquote>
  <div class="btns">
    <a class="cta" href="${esc(checkUrl)}">${T.tryIt}</a>
    <a class="cta ghost" href="${up}?lang=${lang}#check">${T.yours}</a>
  </div>
</section>

<section class="card danger">
  <h2>${T.signs}</h2>
  <ul>${g.signs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
</section>

<section class="card">
  <h2>${T.todo}</h2>
  <ol>${g.todo.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
  <p class="after">${T.after}</p>
</section>

<section class="card">
  <h2>${T.faq}</h2>
  ${g.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n  ")}
</section>

<section class="card promo">
  <h2>${T.otherT}</h2>
  <p>${T.otherP}</p>
  <a class="cta" href="${up}?lang=${lang}#check">${T.open}</a>
</section>

<section class="related">
  <h2>${T.related}</h2>
  <ul>${related.map((x) => `<li><a href="../${x.slug}/">${esc(x.h1)}</a></li>`).join("")}</ul>
</section>
` + foot(lang, up, others);
}

function indexPage(lang) {
  const T = L[lang];
  const up = "../".repeat(T.base.split("/").filter(Boolean).length);
  const url = pageUrl(lang);
  const list = guidesIn(lang);
  const ld = { "@context": "https://schema.org", "@type": "CollectionPage", name: T.indexT, description: T.indexD, inLanguage: lang, url,
    hasPart: list.map((g) => ({ "@type": "Article", headline: g.title, url: pageUrl(lang, g.slug) })) };
  const alt = LANGS.filter((l) => guidesIn(l).length).map((l) => [l, pageUrl(l)]);
  const others = alt.filter(([l]) => l !== lang).map(([l]) => [l, up + L[l].base]);
  return head({ lang, title: T.indexT, desc: T.indexD, url, up, ld, alt }) + `
<nav class="crumbs" aria-label="${T.crumbs}"><a href="${up}">${T.name}</a></nav>
<h1>${esc(T.indexT)}</h1>
<p class="lead">${T.indexP.replace("{home}", up + "?lang=" + lang + "#check")}</p>
${T.draft ? `<p class="draft">${T.draft}</p>` : ""}
<ul class="index">
${list.map((g) => `  <li><a href="${g.slug}/"><b>${esc(g.h1)}</b><span>${esc(g.desc)}</span></a></li>`).join("\n")}
</ul>
` + foot(lang, up, others);
}

function sitemap() {
  // The app in each language (?lang=), then the guides
  const urls = [SITE].concat(LANGS.map((l) => SITE + "?lang=" + l));
  for (const l of LANGS) { if (!guidesIn(l).length) continue; urls.push(pageUrl(l)); guidesIn(l).forEach((g) => urls.push(pageUrl(l, g.slug))); }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n")}
</urlset>
`;
}

// For the app: which guide explains which result reason, and in which languages it exists
function guidesMap() {
  const map = GUIDES.map((g) => {
    const langs = LANGS.filter((l) => guidesIn(l).some((x) => x.slug === g.slug));
    const title = {}; langs.forEach((l) => { title[l] = guidesIn(l).find((x) => x.slug === g.slug).h1; });
    return { slug: g.slug, ids: g.ids || [], langs, title };
  });
  return "// Built by scripts/build-guides.js — do not edit by hand.\n" +
    "(function (root) { root.KashifGuides = " + JSON.stringify({ bases: Object.fromEntries(LANGS.map((l) => [l, L[l].base])), guides: map }) +
    "; })(typeof self !== \"undefined\" ? self : this);\n";
}

let pages = 0;
for (const lang of LANGS) {
  if (!guidesIn(lang).length) continue;
  for (const g of guidesIn(lang)) {
    const dir = path.join(ROOT, L[lang].base, g.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), guidePage(lang, g));
    pages++;
  }
  fs.mkdirSync(path.join(ROOT, L[lang].base), { recursive: true });
  fs.writeFileSync(path.join(ROOT, L[lang].base, "index.html"), indexPage(lang));
}
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap());
fs.writeFileSync(path.join(ROOT, "src", "guides-map.js"), guidesMap());
console.log(`Built ${pages} guide pages in ${LANGS.length} languages, the indexes, sitemap.xml and src/guides-map.js`);
