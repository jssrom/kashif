// Screenshot comparison: the page before and after a change, in all 6 languages × the 3 verdicts (18 screens).
// Usage: node tests/visual/compare.js <url before> <url after> <output folder>
// Writes before/after/diff pictures and a summary table (also to the GitHub job summary). It reports and never fails:
// design changes are expected, and a person decides from the pictures whether a change is right.
"use strict";
const fs = require("fs");
const path = require("path");
const { chromium, devices } = require("@playwright/test");

const [before, after, out = "visual-out"] = process.argv.slice(2);
if (!before || !after) { console.error("Usage: node tests/visual/compare.js <url before> <url after> [out]"); process.exit(1); }

const LANGS = ["ar", "en", "ur", "hi", "tl", "bn"];
const MESSAGES = {
  danger: "Your Bank Muscat card has been blocked. Verify now: bankmuscat-verify.top/login within 24 hours",
  suspicious: "Your account will be suspended today, act now",
  unclear: "See you at the meeting tomorrow at 10, bring the report"
};

async function shoot(browser, base, lang, level) {
  const ctx = await browser.newContext({ ...devices["Pixel 7"], reducedMotion: "reduce", locale: "en-US" });
  const page = await ctx.newPage();
  await page.goto(base + "index.html?lang=" + lang);
  await page.locator("#msg").fill(MESSAGES[level]);
  await page.locator("#checkBtn").click();
  await page.locator("#result").waitFor({ state: "visible" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const png = await page.screenshot({ fullPage: true });
  await ctx.close();
  return png;
}

// Compare two PNGs inside the browser (canvas), so no image library is needed
async function diff(page, a, b) {
  return page.evaluate(async ([a, b]) => {
    const load = (b64) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = "data:image/png;base64," + b64; });
    const [ia, ib] = await Promise.all([load(a), load(b)]);
    const w = Math.max(ia.width, ib.width), h = Math.max(ia.height, ib.height);
    const px = (img) => { const c = new OffscreenCanvas(w, h), x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.drawImage(img, 0, 0); return x.getImageData(0, 0, w, h).data; };
    const da = px(ia), db = px(ib);
    const c = new OffscreenCanvas(w, h), x = c.getContext("2d");
    x.globalAlpha = 0.25; x.drawImage(ib, 0, 0); x.globalAlpha = 1;
    const out = x.getImageData(0, 0, w, h);
    let changed = 0;
    for (let i = 0; i < da.length; i += 4) {
      const d = Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]);
      if (d > 48) { changed++; out.data[i] = 230; out.data[i + 1] = 30; out.data[i + 2] = 60; out.data[i + 3] = 255; }
    }
    x.putImageData(out, 0, 0);
    const blob = await c.convertToBlob({ type: "image/png" });
    const buf = new Uint8Array(await blob.arrayBuffer());
    let s = ""; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
    return { pct: changed / (w * h) * 100, height: [ia.height, ib.height], png: btoa(s) };
  }, [a.toString("base64"), b.toString("base64")]);
}

(async () => {
  for (const d of ["before", "after", "diff"]) fs.mkdirSync(path.join(out, d), { recursive: true });
  const browser = await chromium.launch();
  const cmp = await (await browser.newContext()).newPage();
  const rows = [];
  for (const lang of LANGS) for (const level of Object.keys(MESSAGES)) {
    const name = `${lang}-${level}.png`;
    const a = await shoot(browser, before, lang, level), b = await shoot(browser, after, lang, level);
    fs.writeFileSync(path.join(out, "before", name), a);
    fs.writeFileSync(path.join(out, "after", name), b);
    const r = await diff(cmp, a, b);
    fs.writeFileSync(path.join(out, "diff", name), Buffer.from(r.png, "base64"));
    rows.push({ lang, level, pct: r.pct, height: r.height });
  }
  await browser.close();

  const changed = rows.filter((r) => r.pct >= 0.05);
  const lines = ["## Screenshot comparison", "",
    changed.length ? `${changed.length} of ${rows.length} screens changed. Pictures: the **visual-comparison** artifact of this run (before, after, and diff with changes in red).`
                   : `No visible change in any of the ${rows.length} screens.`, "",
    "| Language | Verdict | Changed | Page height before → after |", "| --- | --- | --- | --- |",
    ...rows.map((r) => `| ${r.lang} | ${r.level} | ${r.pct < 0.05 ? "—" : r.pct.toFixed(1) + "%"} | ${r.height[0]} → ${r.height[1]} px |`)];
  const md = lines.join("\n") + "\n";
  fs.writeFileSync(path.join(out, "summary.md"), md);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
  console.log(md);
})().catch((e) => { console.error(e); process.exit(1); });
