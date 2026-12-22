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
const TODAY = new Date().toISOString().slice(0, 10);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

const CSP = "default-src 'self'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; " +
  "object-src 'none'; base-uri 'self'; form-action 'none'";

const LOGO = '<svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="kg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#19d987"/><stop offset="1" stop-color="#008a4f"/></linearGradient></defs><path d="M32 4.5c-6.6 3.6-14.3 5.6-22.5 5.8-.9 0-1.5.7-1.5 1.6V29c0 14.6 9.8 25.1 23.3 30.3.5.2 1 .2 1.4 0C46.2 54.1 56 43.6 56 29V11.9c0-.9-.6-1.6-1.5-1.6C46.3 10.1 38.6 8.1 32 4.5Z" fill="url(#kg)"/><circle cx="32" cy="29" r="10.5" fill="none" stroke="#fff" stroke-width="5"/><path d="m27.4 29.2 3.2 3.2 6-6.4" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="m39.8 36.8 6 6" stroke="#fff" stroke-width="5.4" stroke-linecap="round"/></svg>';

// Interface words of the guide pages, per language. Arabic pages stay at guides/<slug>/,
// other languages at guides/<lang>/<slug>/.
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
        indexP: "وصلتك رسالة مشبوهة؟ ابحث عنها هنا، أو الصقها مباشرة في <a href=\"{home}#check\">كاشف</a> ليفحصها على جهازك خلال ثانية.",
        other: "English" },
  en: { dir: "ltr", locale: "en_GB", base: "guides/en/", name: "Kashif", check: "Check a message", crumbs: "Breadcrumb",
        hub: "Scam message guides", example: "Example message", tryIt: "Check this example in Kashif", yours: "Check your own message",
        signs: "Signs of a scam", todo: "What should I do?", faq: "Questions and answers",
        after: "<b>If you tapped the link or entered your details:</b> call your bank at once to block the card, change your passwords, and report it to the police.",
        otherT: "Got a different message?", otherP: "Paste any message, screenshot or QR code into Kashif and see in a second whether it shows scam signs, and why. Free, no sign-up, and the check runs on your phone — your message is not sent anywhere.",
        open: "Open Kashif", related: "Other scam messages", home: "Kashif — check any message for free", all: "All guides", gh: "Open source on GitHub",
        note: "Kashif looks for known scam signs and cannot guarantee that a message is safe. The messages on these pages are written examples; their links are not real.",
        indexT: "Common scam messages in Oman and the Gulf, and how to spot them",
        indexD: "A free guide to the most common scam messages in Oman, Saudi Arabia, the UAE, Kuwait, Qatar and Bahrain: examples, the signs, and what to do.",
        indexP: "Got a suspicious message? Find it here, or paste it straight into <a href=\"{home}#check\">Kashif</a> to check it on your phone in a second.",
        other: "العربية" }
};
const LANGS = Object.keys(L);
// The guides in one language: Arabic from guides-data.js, others merged over it (same slug and ids)
function guidesIn(lang) {
  if (lang === "ar") return GUIDES;
  const T = { en: EN }[lang];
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
  <a class="brand" href="${up}">${LOGO}<span>${T.name}</span></a>
  <a class="cta-sm" href="${up}#check">${T.check}</a>
</div></header>
<main class="wrap">`;
}

function foot(lang, up, otherLink) {
  const T = L[lang];
  return `</main>
<footer class="wrap foot">
  <a href="${up}">${T.home}</a>
  <a href="${up}${T.base}">${T.all}</a>
  ${otherLink ? `<a href="${otherLink[1]}" hreflang="${otherLink[0]}" lang="${otherLink[0]}">${L[lang].other}</a>` : ""}
  <a href="https://github.com/jssrom/kashif" rel="noopener">${T.gh}</a>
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
  const checkUrl = up + "#text=" + encodeURIComponent(g.example);
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.desc, inLanguage: lang,
      url, dateModified: TODAY, image: SITE + "og.png",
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
  const other = alt.find(([l]) => l !== lang);
  const related = guidesIn(lang).filter((x) => x.slug !== g.slug).slice(0, 4);
  return head({ lang, title: g.title, desc: g.desc, url, up, ld, alt }) + `
<nav class="crumbs" aria-label="${T.crumbs}"><a href="${up}">${T.name}</a> › <a href="../">${T.hub}</a></nav>
<span class="scam-ico scam-${g.slug}" aria-hidden="true"></span>
<h1>${esc(g.h1)}</h1>
<p class="lead">${esc(g.intro)}</p>

<section class="card">
  <h2>${T.example}</h2>
  <blockquote class="msg" dir="auto">${esc(g.example)}</blockquote>
  <div class="btns">
    <a class="cta" href="${esc(checkUrl)}">${T.tryIt}</a>
    <a class="cta ghost" href="${up}#check">${T.yours}</a>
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
  <a class="cta" href="${up}#check">${T.open}</a>
</section>

<section class="related">
  <h2>${T.related}</h2>
  <ul>${related.map((x) => `<li><a href="../${x.slug}/">${esc(x.h1)}</a></li>`).join("")}</ul>
</section>
` + foot(lang, up, other && [other[0], up + L[other[0]].base + g.slug + "/"]);
}

function indexPage(lang) {
  const T = L[lang];
  const up = "../".repeat(T.base.split("/").filter(Boolean).length);
  const url = pageUrl(lang);
  const list = guidesIn(lang);
  const ld = { "@context": "https://schema.org", "@type": "CollectionPage", name: T.indexT, description: T.indexD, inLanguage: lang, url,
    hasPart: list.map((g) => ({ "@type": "Article", headline: g.title, url: pageUrl(lang, g.slug) })) };
  const alt = LANGS.map((l) => [l, pageUrl(l)]);
  const other = alt.find(([l]) => l !== lang);
  return head({ lang, title: T.indexT, desc: T.indexD, url, up, ld, alt }) + `
<nav class="crumbs" aria-label="${T.crumbs}"><a href="${up}">${T.name}</a></nav>
<h1>${esc(T.indexT)}</h1>
<p class="lead">${T.indexP.replace("{home}", up)}</p>
<ul class="index">
${list.map((g) => `  <li><a href="${g.slug}/"><b>${esc(g.h1)}</b><span>${esc(g.desc)}</span></a></li>`).join("\n")}
</ul>
` + foot(lang, up, other && [other[0], up + L[other[0]].base]);
}

function sitemap() {
  const urls = [SITE];
  for (const l of LANGS) { urls.push(pageUrl(l)); guidesIn(l).forEach((g) => urls.push(pageUrl(l, g.slug))); }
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
