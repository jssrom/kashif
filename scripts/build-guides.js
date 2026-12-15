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
const TODAY = new Date().toISOString().slice(0, 10);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

const CSP = "default-src 'self'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; " +
  "object-src 'none'; base-uri 'self'; form-action 'none'";

const LOGO = '<svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="kg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#19d987"/><stop offset="1" stop-color="#008a4f"/></linearGradient></defs><path d="M32 4.5c-6.6 3.6-14.3 5.6-22.5 5.8-.9 0-1.5.7-1.5 1.6V29c0 14.6 9.8 25.1 23.3 30.3.5.2 1 .2 1.4 0C46.2 54.1 56 43.6 56 29V11.9c0-.9-.6-1.6-1.5-1.6C46.3 10.1 38.6 8.1 32 4.5Z" fill="url(#kg)"/><circle cx="32" cy="29" r="10.5" fill="none" stroke="#fff" stroke-width="5"/><path d="m27.4 29.2 3.2 3.2 6-6.4" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="m39.8 36.8 6 6" stroke="#fff" stroke-width="5.4" stroke-linecap="round"/></svg>';

function head({ title, desc, url, depth, ld }) {
  const up = "../".repeat(depth);
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>${esc(title)} | كاشف</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="كاشف">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}og.png">
<meta property="og:locale" content="ar_AR">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b0b10">
<link rel="icon" href="${up}icons/logo.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}icons/apple-touch-icon.png">
<link rel="stylesheet" href="${up}fonts/fonts.css">
<link rel="stylesheet" href="${up}guides/guides.css">
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<header class="band"><div class="wrap">
  <a class="brand" href="${up}">${LOGO}<span>كاشف</span></a>
  <a class="cta-sm" href="${up}#check">افحص رسالة</a>
</div></header>
<main class="wrap">`;
}

function foot(depth) {
  const up = "../".repeat(depth);
  return `</main>
<footer class="wrap foot">
  <a href="${up}">كاشف — افحص أي رسالة مجانًا</a>
  <a href="${up}guides/">كل الأدلة</a>
  <a href="https://github.com/jssrom/kashif" rel="noopener">مفتوح المصدر على GitHub</a>
  <p>كاشف يبحث عن علامات الاحتيال المعروفة، ولا يستطيع ضمان أن أي رسالة آمنة. الرسائل في هذه الصفحات أمثلة مكتوبة للتوضيح، والروابط فيها غير حقيقية.</p>
</footer>
</body>
</html>
`;
}

function guidePage(g) {
  const url = `${SITE}guides/${g.slug}/`;
  const checkUrl = "../../#text=" + encodeURIComponent(g.example);
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.desc, inLanguage: "ar",
      url, dateModified: TODAY, image: SITE + "og.png",
      author: { "@type": "Organization", name: "كاشف", url: SITE },
      publisher: { "@type": "Organization", name: "كاشف", url: SITE, logo: { "@type": "ImageObject", url: SITE + "icons/icon-512.png" } } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faq.map(([q, a]) => ({
      "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "كاشف", item: SITE },
      { "@type": "ListItem", position: 2, name: "أدلة رسائل الاحتيال", item: SITE + "guides/" },
      { "@type": "ListItem", position: 3, name: g.h1, item: url }] }
  ];
  const related = GUIDES.filter((x) => x.slug !== g.slug).slice(0, 4);
  return head({ title: g.title, desc: g.desc, url, depth: 2, ld }) + `
<nav class="crumbs" aria-label="مسار الصفحة"><a href="../../">كاشف</a> › <a href="../">أدلة رسائل الاحتيال</a></nav>
<h1>${esc(g.h1)}</h1>
<p class="lead">${esc(g.intro)}</p>

<section class="card">
  <h2>مثال على الرسالة</h2>
  <blockquote class="msg" dir="auto">${esc(g.example)}</blockquote>
  <div class="btns">
    <a class="cta" href="${esc(checkUrl)}">افحص هذا المثال في كاشف</a>
    <a class="cta ghost" href="../../#check">افحص رسالتك أنت</a>
  </div>
</section>

<section class="card danger">
  <h2>علامات الاحتيال</h2>
  <ul>${g.signs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
</section>

<section class="card">
  <h2>ماذا تفعل؟</h2>
  <ol>${g.todo.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
  <p class="after"><b>إن ضغطت الرابط أو أدخلت بياناتك:</b> اتصل ببنكك فورًا لإيقاف البطاقة، وغيّر كلمات المرور، وأبلغ الشرطة.</p>
</section>

<section class="card">
  <h2>أسئلة شائعة</h2>
  ${g.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n  ")}
</section>

<section class="card promo">
  <h2>وصلتك رسالة مختلفة؟</h2>
  <p>الصق أي رسالة أو صورتها أو رمز QR في كاشف، وستعرف خلال ثانية هل فيها علامات احتيال ولماذا. مجاني، بدون تسجيل، والفحص يتم على جهازك ولا تُرسل رسالتك لأي مكان.</p>
  <a class="cta" href="../../#check">افتح كاشف</a>
</section>

<section class="related">
  <h2>رسائل احتيال أخرى</h2>
  <ul>${related.map((x) => `<li><a href="../${x.slug}/">${esc(x.h1)}</a></li>`).join("")}</ul>
</section>
` + foot(2);
}

function indexPage() {
  const url = SITE + "guides/";
  const title = "أشهر رسائل الاحتيال في عُمان والخليج وكيف تكشفها";
  const desc = "دليل مجاني لأشهر رسائل الاحتيال في عُمان والسعودية والإمارات والكويت وقطر والبحرين: أمثلة، وعلامات الاحتيال، وماذا تفعل.";
  const ld = { "@context": "https://schema.org", "@type": "CollectionPage", name: title, description: desc, inLanguage: "ar", url,
    hasPart: GUIDES.map((g) => ({ "@type": "Article", headline: g.title, url: `${SITE}guides/${g.slug}/` })) };
  return head({ title, desc, url, depth: 1, ld }) + `
<nav class="crumbs" aria-label="مسار الصفحة"><a href="../">كاشف</a></nav>
<h1>${esc(title)}</h1>
<p class="lead">وصلتك رسالة مشبوهة؟ ابحث عنها هنا، أو الصقها مباشرة في <a href="../#check">كاشف</a> ليفحصها على جهازك خلال ثانية.</p>
<ul class="index">
${GUIDES.map((g) => `  <li><a href="${g.slug}/"><b>${esc(g.h1)}</b><span>${esc(g.desc)}</span></a></li>`).join("\n")}
</ul>
` + foot(1);
}

function sitemap() {
  const urls = [SITE, SITE + "guides/", ...GUIDES.map((g) => `${SITE}guides/${g.slug}/`)];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n")}
</urlset>
`;
}

for (const g of GUIDES) {
  const dir = path.join(ROOT, "guides", g.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), guidePage(g));
}
fs.writeFileSync(path.join(ROOT, "guides", "index.html"), indexPage());
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap());
console.log(`Built ${GUIDES.length} guide pages, the guides index and sitemap.xml`);
