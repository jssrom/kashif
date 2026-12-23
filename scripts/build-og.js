#!/usr/bin/env node
// Builds the share pictures of the guide pages (guides/<slug>/og.jpg and guides/en/<slug>/og.jpg):
// the picture WhatsApp, X and others show when someone shares a guide link.
// Needs Google Chrome or Chromium (to draw the text with the site's own fonts) and ImageMagick
// (to save it as a small JPEG). Run after changing a guide's title: node scripts/build-og.js
// The pictures are committed, so building the site does not need either tool.
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const GUIDES = require("./guides-data.js");
const DATA = { en: require("./guides-data-en.js"), ur: require("./guides-data-ur.js"), hi: require("./guides-data-hi.js"),
  tl: require("./guides-data-tl.js"), bn: require("./guides-data-bn.js") };

const CHROME = ["google-chrome", "chromium", "chromium-browser", "google-chrome-stable"].find((c) => {
  try { execFileSync("which", [c], { stdio: "ignore" }); return true; } catch (e) { return false; }
});
if (!CHROME) { console.error("Chrome or Chromium is needed to draw the pictures."); process.exit(1); }

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const LOGO = fs.readFileSync(path.join(ROOT, "icons/logo.svg"), "utf8").replace(/<\?xml[^>]*>/, "");
const T = {
  ar: { dir: "rtl", name: "كاشف", kicker: "دليل كاشف", tag: "كيف تكشفها؟", chips: ["مجاني", "على جهازك", "بدون تسجيل"] },
  en: { dir: "ltr", name: "Kashif", kicker: "Kashif guide", tag: "How to spot it", chips: ["Free", "On your phone", "No sign-up"] },
  ur: { dir: "rtl", name: "کاشف", tag: "کیسے پہچانیں؟", chips: ["مفت", "آپ کے فون پر", "بغیر رجسٹریشن"], font: '"Noto Nastaliq Urdu"', scale: 0.82 },
  hi: { dir: "ltr", name: "काशिफ़", tag: "कैसे पहचानें", chips: ["मुफ़्त", "आपके फ़ोन पर", "बिना साइन-अप"], font: '"Noto Sans Devanagari"' },
  tl: { dir: "ltr", name: "Kashif", tag: "Paano makikilala", chips: ["Libre", "Sa phone mo", "Walang sign-up"] },
  bn: { dir: "ltr", name: "কাশিফ", tag: "কীভাবে চিনবেন", chips: ["বিনামূল্যে", "আপনার ফোনেই", "নিবন্ধন ছাড়া"], font: '"Noto Sans Bengali"' }
};

// The guide's title, split at the dash: the scam in white, the rest in green
function lines(title) {
  const i = title.indexOf(" — ");
  if (i < 0) return [title, ""];
  const b = title.slice(i + 3);
  return [title.slice(0, i), b.charAt(0).toUpperCase() + b.slice(1)];
}

function page(lang, g) {
  const t = T[lang], [a, b] = lines(g.title);
  const icon = "data:image/svg+xml;base64," + Buffer.from(fs.readFileSync(path.join(ROOT, "icons/scams", g.slug + ".svg"))).toString("base64");
  const big = Math.round((a.length > 38 ? 54 : 64) * (t.scale || 1));
  return `<!DOCTYPE html><html lang="${lang}" dir="${t.dir}"><head><meta charset="utf-8">
<link rel="stylesheet" href="file://${ROOT}/fonts/fonts.css">
<style>
*{box-sizing:border-box;margin:0}
html,body{width:1200px;height:630px;overflow:hidden}
body{font-family:${t.font ? t.font + "," : ""}"IBM Plex Sans Arabic",system-ui,sans-serif;color:#fff;
  background:radial-gradient(900px 500px at ${lang === "ar" ? "85%" : "15%"} 0%,#0f3d2a 0%,transparent 60%),radial-gradient(600px 400px at ${lang === "ar" ? "0%" : "100%"} 100%,#0b2a1e 0%,transparent 70%),#0b0b10;
  display:flex;align-items:center;gap:64px;padding:0 80px}
.tile{flex:none;width:300px;height:300px;border-radius:48px;background:#15151d;border:1px solid #2a2a35;
  display:grid;place-items:center;box-shadow:0 30px 80px rgba(0,0,0,.45)}
.ico{width:180px;height:180px;background:#19d987;-webkit-mask:url("${icon}") center/contain no-repeat}
.text{flex:1;min-width:0}
.brand{display:flex;align-items:center;gap:14px;font-size:30px;font-weight:700;margin-bottom:34px;color:#e9e9ee}
.brand svg{width:48px;height:48px}
.brand small{font-size:22px;font-weight:500;color:#9a9aa6}
h1{font-size:${big}px;line-height:${lang === "ur" ? 1.7 : 1.18};font-weight:700;letter-spacing:${lang === "ar" ? "0" : "-.01em"}}
h2{font-size:${Math.round(big * .7)}px;line-height:1.25;font-weight:600;color:#19d987;margin-top:14px}
.chips{display:flex;gap:12px;margin-top:38px}
.chips span{font-size:22px;padding:6px 18px;border:1px solid #33333f;border-radius:99px;color:#d6d6dd}
.url{position:absolute;bottom:34px;${lang === "ar" ? "left" : "right"}:80px;font-family:system-ui,sans-serif;font-size:22px;color:#7d7d89;direction:ltr}
</style></head><body>
<div class="tile"><div class="ico"></div></div>
<div class="text">
  <div class="brand">${LOGO}<span>${t.name}</span><small>· ${esc(t.tag)}</small></div>
  <h1>${esc(a)}</h1>${b ? `<h2>${esc(b)}</h2>` : ""}
  <div class="chips">${t.chips.map((c) => `<span>${esc(c)}</span>`).join("")}</div>
</div>
<div class="url">jssrom.github.io/kashif</div>
</body></html>`;
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "kashif-og-"));
let made = 0;
for (const lang of Object.keys(T)) {
  for (const base of GUIDES) {
    const g = lang === "ar" ? base : (DATA[lang][base.slug] ? Object.assign({}, base, DATA[lang][base.slug]) : null);
    if (!g) continue;
    const html = path.join(tmp, `${lang}-${g.slug}.html`), png = html.replace(/\.html$/, ".png");
    fs.writeFileSync(html, page(lang, g));
    execFileSync(CHROME, ["--headless=new", "--no-sandbox", "--disable-background-networking", "--disable-component-update", "--no-first-run", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
      "--allow-file-access-from-files", "--window-size=1200,630", "--virtual-time-budget=3000", "--screenshot=" + png, "file://" + html], { stdio: "ignore" });
    const out = path.join(ROOT, "guides", lang === "ar" ? "" : lang, g.slug, "og.jpg");
    execFileSync("convert", [png, "-strip", "-quality", "84", "-sampling-factor", "4:2:0", out]);
    made++;
  }
}
console.log(`${made} share pictures written.`);
