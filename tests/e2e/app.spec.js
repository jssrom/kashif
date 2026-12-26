// End-to-end tests of the page in real browsers (Android Chrome and iPhone Safari profiles).
const { test, expect } = require("@playwright/test");
const path = require("path");
const fx = (f) => path.join(__dirname, "fixtures", f);

const SCAM = "Dear customer, your card is blocked. Verify your card number now: https://secure-bank-login.top/verify";
const NORMAL = "See you at 7 for dinner, I'll bring the dessert";

// Privacy guard: every test fails if the page contacts any other site
test.beforeEach(async ({ page }) => {
  page.outside = [];
  page.on("request", (r) => {
    const u = r.url();
    if (!/^(http:\/\/localhost:8787\/|data:|blob:|about:)/.test(u)) page.outside.push(u);
  });
});
test.afterEach(async ({ page }) => { expect(page.outside, "requests to other sites").toEqual([]); });

async function open(page, url = "/") {
  await page.goto(url);
  await expect(page.locator("#msg")).toBeVisible();
}

test("pasting a scam checks it at once and highlights the reasons", async ({ page }) => {
  await open(page);
  await page.locator("#msg").fill(SCAM);
  await page.locator("#msg").dispatchEvent("paste");
  await expect(page.locator("#result")).toBeVisible();
  await expect(page.locator("#vTitle")).not.toHaveText("");
  await expect(page.locator("#hlText mark").first()).toBeVisible();
  await expect(page.locator("#links")).toContainText("secure-bank-login.top");
});

test("the three verdicts", async ({ page }) => {
  await open(page);
  const verdict = async (t) => { await page.locator("#msg").fill(t); await page.locator("#checkBtn").click(); return page.evaluate(() => document.getElementById("result").className); };
  expect(await verdict(SCAM)).toContain("danger");
  expect(await verdict("Your account will be suspended today, act now")).toMatch(/suspicious|danger/);
  expect(await verdict(NORMAL)).toContain("unclear");
  // "No signs" always keeps its warning, and never says "safe"
  await expect(page.locator("#uWarn")).toBeVisible();
  await expect(page.locator("#vTitle")).not.toContainText(/safe/i);
  await expect(page.locator("#uWarn")).toContainText(/not mean/i);
});

test("all six languages, with right-to-left where needed", async ({ page }) => {
  await open(page);
  for (const [code, dir] of [["ar", "rtl"], ["en", "ltr"], ["ur", "rtl"], ["hi", "ltr"], ["tl", "ltr"], ["bn", "ltr"]]) {
    await page.locator("#lang").selectOption(code);
    await expect(page.locator("html")).toHaveAttribute("lang", code);
    await expect(page.locator("html")).toHaveAttribute("dir", dir);
  }
});

test("a message opened with #text= is checked and removed from the address", async ({ page }) => {
  await page.goto("/#text=" + encodeURIComponent(SCAM));
  await expect(page.locator("#result")).toBeVisible();
  expect(page.url()).not.toContain("secure-bank");
  expect(page.url()).not.toContain("#text=");
});

test("a QR code shows the real site behind a backslash trick", async ({ page }) => {
  await open(page);
  await page.locator("#qrImg").setInputFiles(fx("qr-backslash.png"));
  await expect(page.locator("#links")).toContainText("evil.top");
  await expect(page.locator("#result")).toHaveClass(/danger|suspicious/);
});

test("a failed copy never overwrites the checked message", async ({ page }) => {
  await open(page);
  await page.locator("#msg").fill(SCAM);
  await page.locator("#checkBtn").click();
  await page.locator("#msg").fill("my original message");
  await page.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error("blocked"));
    document.getElementById("copyWarn").click();
  });
  await expect(page.locator("#msg")).toHaveValue("my original message");
});

test("works offline after the first visit, and the share target keeps text on the device", async ({ page, context, browserName }) => {
  test.skip(browserName === "webkit", "service workers in Playwright WebKit are limited");
  await open(page);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await page.evaluate(() => navigator.serviceWorker.ready);
  // Android share: a POST handled by the service worker, then read from the on-device cache
  await page.evaluate(async (text) => {
    const fd = new FormData(); fd.append("text", text);
    await fetch("share-target", { method: "POST", body: fd });
  }, SCAM);
  await page.goto("/#shared");
  await expect(page.locator("#result")).toBeVisible();
  await expect(page.locator("#msg")).toHaveValue(SCAM);
  // Offline reload
  await context.setOffline(true);
  await page.reload();
  await page.locator("#msg").fill(SCAM);
  await page.locator("#checkBtn").click();
  await expect(page.locator("#result")).toHaveClass(/danger/);
  await context.setOffline(false);
});

test("a dark-mode screenshot is read on the device", async ({ page }) => {
  test.slow();
  await open(page);
  await page.locator("#img").setInputFiles(fx("dark-screenshot.png"));
  await expect(page.locator("#msg")).toHaveValue(/blocked/i, { timeout: 80000 });
  await expect(page.locator("#result")).toHaveClass(/danger|suspicious/);
});

test("a small screenshot is enlarged before reading, and clock and battery lines are dropped", async ({ page }) => {
  test.slow();
  await open(page);
  await page.locator("#lang").selectOption("en");
  await page.locator("#img").setInputFiles(fx("small-screenshot.jpg"));
  await expect(page.locator("#msg")).toHaveValue(/bankmuscat-verify\.top\/login/, { timeout: 80000 });
  const text = await page.locator("#msg").inputValue();
  expect(text).not.toMatch(/9:41|87%|10:2\d/);
  await expect(page.locator("#result")).toHaveClass(/danger/);
});

test("a message that contains HTML is shown as text, never run", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  const html = '<img src=x onerror="window.__ran=1"> Your card is blocked, verify at https://bank-verify.top/<b>login</b>';
  await page.locator("#msg").fill(html);
  await page.locator("#checkBtn").click();
  await expect(page.locator("#result")).toHaveClass(/danger/);
  expect(await page.locator("img[src='x']").count()).toBe(0);
  expect(await page.locator("b", { hasText: /^login$/ }).count()).toBe(0);
  expect(await page.evaluate(() => window.__ran)).toBeUndefined();
  await expect(page.locator("#hlText")).toContainText("<img src=x");
});

test("each language has its own address: kept on opening, set when the language changes", async ({ page }) => {
  await open(page, "/index.html?lang=bn");
  await expect(page.locator("html")).toHaveAttribute("lang", "bn");
  expect(new URL(page.url()).search).toBe("?lang=bn");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://jssrom.github.io/kashif/?lang=bn");
  await page.locator("#lang").selectOption("ur");
  expect(new URL(page.url()).search).toBe("?lang=ur");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  expect(await page.locator('meta[name="description"]').getAttribute("content")).toMatch(/[\u0600-\u06ff]/);
  await expect(page.locator("#guidesLink")).toHaveAttribute("href", "guides/ur/");
  // a message passed in the address is removed, the language stays
  await page.goto("/index.html?lang=hi#text=" + encodeURIComponent("hello"));
  await expect(page.locator("#msg")).toHaveValue("hello");
  expect(page.url()).not.toContain("hello");
  expect(new URL(page.url()).search).toBe("?lang=hi");
});

test("a result links to the guide in the reader's own language, and the guide opens the app in it", async ({ page }) => {
  await open(page, "/index.html?lang=tl");
  await page.locator("#msg").fill("Limited-time offer: 50% discount on all your traffic fines. Pay now before the offer ends: traffic-fines-discount.top");
  await page.locator("#checkBtn").click();
  await expect(page.locator("#guideLink")).toHaveAttribute("href", "guides/tl/traffic-fine-discount/");
  await page.locator("#guideLink").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "tl");
  await expect(page.locator(".draft")).toBeVisible();
  await page.locator('.foot .langs a[lang="hi"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "hi");
  await page.locator("a.cta-sm").click();
  await expect(page.locator("#msg")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "hi");
});

test("colours are set even without CSS light-dark()", async ({ page }) => {
  await open(page);
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).not.toBe("rgba(0, 0, 0, 0)");
  const css = await page.evaluate(() => [...document.querySelectorAll("style")].map((s) => s.textContent).join(""));
  expect(css).not.toMatch(/--[\w-]+:light-dark\(/);
});

test("a result links to the guide that explains it, in the reader's language", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  await page.locator("#msg").fill("Limited-time offer: 50% discount on all your traffic fines. Pay now before the offer ends: traffic-fines-discount.top");
  await page.locator("#checkBtn").click();
  await expect(page.locator("#guideLink")).toBeVisible();
  await expect(page.locator("#guideLink")).toHaveAttribute("href", "guides/en/traffic-fine-discount/");
  await page.locator("#guideLink").click();
  await expect(page.locator("h1")).toContainText(/traffic fines/i);
});

test("a UPI payment QR code is explained: payee, amount, and that scanning pays", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  await page.locator("#qrImg").setInputFiles(fx("qr-upi.png"));
  await expect(page.locator(".qrbox")).toContainText("Payment code (UPI)");
  await expect(page.locator(".qrbox")).toContainText("Prize Dept");
  await expect(page.locator(".qrbox")).toContainText("5000 INR");
  await expect(page.locator("#result")).toContainText(/never receives money/i);
});

test("phone numbers are listed with their country", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  await page.locator("#msg").fill("Dear customer, your card is blocked. To reactivate call +234 803 123 4567");
  await page.locator("#checkBtn").click();
  await expect(page.locator("#links .phone.far")).toContainText("Nigeria");
  await expect(page.locator("#result")).toContainText(/from\W*Nigeria/i);
});

const result = (page) => page.locator("#result");
// A blank or drawn picture made in the page: rows = [y, text]
async function picture(page, w, h, rows, bg = "#fff", ink = "#111") {
  const b64 = await page.evaluate(([w, h, rows, bg, ink]) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const x = c.getContext("2d"); x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = ink; x.font = "38px Arial";
    rows.forEach(([y, s]) => x.fillText(s, 40, y));
    return c.toDataURL("image/png").split(",")[1];
  }, [w, h, rows, bg, ink]);
  return { name: "shot.png", mimeType: "image/png", buffer: Buffer.from(b64, "base64") };
}

test("a very long screenshot is read to its end", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  const rows = [];
  for (let y = 100; y < 7400; y += 170) rows.push([y, "Good morning, see you at the office later today"]);
  rows.push([7600, "Dear customer, your account is suspended"], [7660, "Verify at http://bankmuscat-login.top/verify"]);
  await page.locator("#img").setInputFiles(await picture(page, 1080, 8000, rows));
  await expect(page.locator("#vTitle")).toHaveText("Most likely a scam", { timeout: 80000 });
});

test("reading a screenshot shows its steps and can be cancelled", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  const rows = [];
  for (let y = 100; y < 7400; y += 170) rows.push([y, "Good morning, see you at the office later today"]);
  await page.locator("#img").setInputFiles(await picture(page, 1080, 8000, rows));
  await expect(page.locator("#ocrProg")).toBeVisible();
  await expect(page.locator("#ocrStep")).toContainText(/Step [12] of 3/);
  await page.locator("#ocrCancel").click();
  await expect(page.locator("#ocrProg")).toBeHidden();
  await expect(page.locator("#status")).toHaveText(/Stopped/);
  await expect(page.locator("#result")).toBeHidden();
});

test("return visits get the smaller header", async ({ page }) => {
  await open(page);
  await expect(page.locator("header")).not.toHaveClass(/compact/);
  await page.locator("#msg").fill(NORMAL);
  await page.locator("#checkBtn").click();
  await page.reload();
  await expect(page.locator("header")).toHaveClass(/compact/);
  expect(await page.evaluate(() => Object.keys(localStorage).sort())).toEqual(expect.arrayContaining(["kashif-seen"]));
});

test("after a scam: steps for what happened, with official numbers to call", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  await page.locator("#msg").fill(SCAM);
  await page.locator("#checkBtn").click();
  await expect(page.locator("#clickedBox")).toBeVisible();
  await page.locator("#clickedOpen").click();
  await page.locator('.copt[data-case="money"]').click();
  await expect(page.locator("#clickedList li")).toHaveCount(3);
  await expect(page.locator("#clickedList")).toContainText(/recall the transfer/i);
  await expect(page.locator('#hotlines a[href="tel:80077444"]')).toHaveCount(1);
  await expect(page.locator('#hotlines a[href="sms:330330"]')).toHaveCount(1);
  // changing the language keeps the open steps open, in the new language
  await page.locator("#lang").selectOption("ar");
  await expect(page.locator("#clickedSteps")).toBeVisible();
  await expect(page.locator("#clickedList")).toContainText("بنك");
  // also there, closed, when no signs were found: Kashif can miss a scam
  await page.locator("#msg").fill(NORMAL);
  await page.locator("#checkBtn").click();
  await expect(page.locator("#clickedBox")).toBeVisible();
  await expect(page.locator("#clickedBody")).toBeHidden();
});

test("share Kashif and send to family open WhatsApp with the site address, never the message", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  await page.evaluate(() => { window.__opened = []; window.open = (u) => { window.__opened.push(u); }; Object.defineProperty(navigator, "share", { value: undefined }); });
  await page.locator("#msg").fill(SCAM);
  await page.locator("#checkBtn").click();
  await page.locator('#result [data-share="family"]').click();
  await page.locator('#result [data-share="kashif"]').click();
  const opened = await page.evaluate(() => window.__opened);
  expect(opened).toHaveLength(2);
  for (const u of opened) {
    expect(u).toMatch(/^https:\/\/wa\.me\/\?text=/);
    expect(decodeURIComponent(u)).toContain("https://jssrom.github.io/kashif/?lang=en");
    expect(decodeURIComponent(u)).not.toContain("secure-bank-login");
  }
});

test("on a phone, the faster way (sharing straight to Kashif) is shown under the box", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  await expect(page.locator("#fast")).toBeVisible();
  expect(await page.locator("#fastSteps li").count()).toBeGreaterThanOrEqual(1);
});

test("report a message: a preview with personal details hidden, ready to copy", async ({ page, context, browserName }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  await page.locator("#msg").fill("Dear Ahmed, your card 4421 is blocked. Call +968 9234 5678 or verify at https://secure-bank-login.top/verify");
  await page.locator("#checkBtn").click();
  await page.locator("#reportOpen").click();
  const report = await page.locator("#reportText").inputValue();
  expect(report).toContain("Kashif ");
  expect(report).toContain("secure-bank-login[.]top");
  for (const hidden of ["Ahmed", "4421", "9234", "https://"]) expect(report).not.toContain(hidden);
  expect(await page.locator("#reportGh").getAttribute("href")).toContain(encodeURIComponent("secure-bank-login[.]top"));
  await expect(page.locator("#reportMail")).toBeHidden();
  if (browserName === "chromium") {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.locator("#reportCopy").click();
    await expect(page.locator("#reportStatus")).toContainText(/Copied/);
  }
});

test("a whole WhatsApp chat is checked as a conversation", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  await page.locator("#msg").fill("[20/12/2026, 10:15:32] Sara: Hi, is this David?\n[20/12/2026, 10:16:01] Me: No, wrong number\n[22/12/2026, 21:30:05] Sara: You can invest in crypto too, start with 500 USDT, guaranteed profit");
  await page.locator("#checkBtn").click();
  await expect(page.locator("#vChat")).toContainText(/Messages: 3, people: 2/);
  await expect(page.locator("#vTop")).toContainText(/wrong number or a hello from a stranger/);
  await page.locator("#reportOpen").click();
  const report = await page.locator("#reportText").inputValue();
  expect(report).toContain("3. You can invest in crypto");
  expect(report).not.toContain("No, wrong number");       // the reader's own message is not part of the report
  for (const hidden of ["Sara", "20/12", "10:15"]) expect(report).not.toContain(hidden);
});

test("checking only a phone number says which country it is from, and its limits", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  await page.locator("#msg").fill("+234 801 234 5678");
  await page.locator("#checkBtn").click();
  await expect(page.locator("#vPhone")).toContainText(/Nigeria/);
  await expect(page.locator("#vPhone")).toContainText(/not who owns it/);
});

test("'new this month' lists recent scam types with links to their guides", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  await expect(page.locator("#alerts")).toBeVisible();
  expect(await page.locator("#alertsList li").count()).toBeGreaterThanOrEqual(3);
  await expect(page.locator('#alertsList a[href="guides/en/card-blocked/"]')).toHaveCount(1);
});

test("a picture that cannot be read does not leave the previous result on the screen", async ({ page }) => {
  await open(page);
  await page.locator("#msg").fill("Your account will be suspended today, act now");
  await page.locator("#checkBtn").click();
  await expect(result(page)).toBeVisible();
  await page.locator("#img").setInputFiles(await picture(page, 400, 300, []));
  await expect(page.locator("#img")).toBeEnabled({ timeout: 60000 });
  await expect(result(page)).toBeHidden();
});

test("a picture shared with a caption: both are checked; an old picture never replaces a new message", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Share targets are an Android feature");
  await open(page);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  const share = (withImage) => page.evaluate(async (withImage) => {
    const c = document.createElement("canvas"); c.width = 300; c.height = 200;
    c.getContext("2d").fillStyle = "#fff"; c.getContext("2d").fillRect(0, 0, 300, 200);
    const f = new FormData(); f.set("text", "Send me the OTP code now http://evil-bank.top");
    if (withImage) f.set("image", new File([await new Promise((r) => c.toBlob(r))], "a.png", { type: "image/png" }));
    await fetch("share-target", { method: "POST", body: f });
  }, withImage);
  await share(true);
  await page.goto("about:blank"); await page.goto("/#shared");
  await expect(page.locator("#msg")).toHaveValue(/evil-bank/, { timeout: 60000 });
  await expect(result(page)).toBeVisible();
  await share(true); await share(false);
  expect(await page.evaluate(async () => !!(await (await caches.open("kashif-share")).match("shared-image")))).toBe(false);
});

test("the page opens in the phone's first language that Kashif speaks", async ({ browser }) => {
  for (const [langs, expected] of [[["ur-PK", "ar"], "ur"], [["en-US", "ar"], "en"], [["ar-OM", "en"], "ar"], [["fil-PH", "en"], "tl"], [["fr-FR", "ar"], "ar"]]) {
    const ctx = await browser.newContext();
    await ctx.addInitScript((l) => Object.defineProperty(navigator, "languages", { get: () => l }), langs);
    const p = await ctx.newPage(); await p.goto("http://localhost:8787/");
    await expect(p.locator("html")).toHaveAttribute("lang", expected);
    await ctx.close();
  }
});

test("the iPhone shortcut's #paste address asks for one tap and holds no message", async ({ page }) => {
  await page.goto("/#paste");
  await expect(page.locator("#status")).toContainText("Paste");
  expect(page.url()).not.toContain("#");
});

test("inside the Android app: the message comes from the app, and the family warning has the public address", async ({ browser }) => {
  const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..", "..");
  const types = { html: "text/html", js: "text/javascript", css: "text/css", svg: "image/svg+xml", png: "image/png", woff2: "font/woff2", webmanifest: "application/manifest+json" };
  const ctx = await browser.newContext({ locale: "en-US", serviceWorkers: "block" });
  await ctx.route("https://appassets.androidplatform.net/**", (r) => {
    const f = path.join(root, new URL(r.request().url()).pathname);
    return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: types[f.split(".").pop()] || "application/octet-stream" }) : r.fulfill({ status: 404 });
  });
  await ctx.addInitScript(() => {
    let m = "x ".repeat(2500) + "Your account is suspended. Send the OTP at http://bankmuscat-login.top/verify";
    window.KashifApp = { message() { const r = m; m = ""; return r; }, clipboard: () => "Your card is blocked, send the PIN" };
  });
  const p = await ctx.newPage(); await p.goto("https://appassets.androidplatform.net/index.html");
  await expect(p.locator("#vTitle")).toHaveText("Most likely a scam");
  expect(await p.locator("#warnBtn").getAttribute("href")).toContain(encodeURIComponent("https://jssrom.github.io/kashif/"));
  expect(p.url()).toBe("https://appassets.androidplatform.net/index.html");
  await p.locator("#pasteBtn").click();
  await expect(p.locator("#msg")).toHaveValue(/send the PIN/);
  await ctx.close();
});

test("editing or emptying the box hides the old result", async ({ page }) => {
  await open(page);
  await page.locator("#msg").fill(SCAM);
  await page.locator("#checkBtn").click();
  await expect(page.locator("#result")).toBeVisible();
  await page.locator("#msg").fill(SCAM + " thanks");
  await expect(page.locator("#result")).toBeHidden();
  await page.locator("#checkBtn").click();
  await page.locator("#msg").fill("");
  await page.locator("#checkBtn").click();
  await expect(page.locator("#result")).toBeHidden();
});

test("a message in the address with a bare % is not lost", async ({ page }) => {
  await page.goto("/#text=خصم 50% على كل شي، ارسل الرمز");
  await expect(page.locator("#result")).toBeVisible();
  await expect(page.locator("#msg")).toHaveValue("خصم 50% على كل شي، ارسل الرمز");
});

test("in a chat, the scam message and its sender are shown, and the reader can say which name is theirs", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  await page.locator("#msg").fill("1/12/2026, 10:15 - Sara: hello\n1/12/2026, 10:16 - Omar: ok\n1/12/2026, 10:17 - Sara: send me the code you received");
  await page.locator("#checkBtn").click();
  await expect(page.locator("#vFlag")).toContainText("Message 3");
  await expect(page.locator("#vFlag")).toContainText("Sara");
  await page.locator("#chatMeNames button", { hasText: "Sara" }).click();
  await expect(page.locator("#vTitle")).toHaveText("No clear scam signs found");
  await expect(page.locator("#uWarn")).toBeVisible();
});

test("the easy view: bigger text, one sentence, remembered, and the warning stays", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  const size = () => page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  const before = await size();
  await page.locator("#easyBtn").click();
  expect(await size()).toBeGreaterThan(before * 1.2);
  await page.locator("#msg").fill(NORMAL);
  await page.locator("#checkBtn").click();
  await expect(page.locator("#easyLine")).toContainText("doesn't mean it's safe");
  await expect(page.locator("#uWarn")).toBeVisible();
  await expect(page.locator("#why")).toBeHidden();
  await page.reload();
  await expect(page.locator("#easyBtn")).toHaveAttribute("aria-pressed", "true");
  await page.locator("#easyBtn").click();
  await expect(page.locator("#easyLine")).toBeHidden();
});

test("the result is read aloud only with a voice on the device, and never the message", async ({ page }) => {
  await page.addInitScript(() => {
    window.said = [];
    let voices = [{ lang: "en-US", localService: false, name: "cloud" }];
    const s = { getVoices: () => voices, speak: (u) => window.said.push(u.text + "|" + u.voice.name), cancel() {}, speaking: false, addEventListener(_, f) { s.f = f; } };
    Object.defineProperty(window, "speechSynthesis", { value: s });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    window.addVoice = () => { voices = voices.concat({ lang: "en-GB", localService: true, name: "phone" }); s.f(); };
  });
  await open(page);
  await page.locator("#lang").selectOption("en");
  await page.locator("#easyBtn").click();
  await page.locator("#msg").fill(SCAM);
  await page.locator("#checkBtn").click();
  await expect(page.locator("#speakBtn")).toBeHidden();
  await page.evaluate(() => window.addVoice());
  await page.locator("#speakBtn").click();
  const said = await page.evaluate(() => window.said);
  expect(said).toHaveLength(1);
  expect(said[0]).toMatch(/Most likely a scam.*\|phone$/);
  expect(said[0]).not.toContain("secure-bank-login");
});

test("a picture shared to the Android app is read from the app itself", async ({ browser }) => {
  const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..", "..");
  const types = { html: "text/html", js: "text/javascript", css: "text/css", svg: "image/svg+xml", png: "image/png" };
  const ctx = await browser.newContext({ locale: "en-US", serviceWorkers: "block" });
  let asked = 0;
  await ctx.route("https://appassets.androidplatform.net/**", (r) => {
    const name = new URL(r.request().url()).pathname, f = path.join(root, name);
    if (name === "/shared-image") { asked++; return r.fulfill({ body: fs.readFileSync(path.join(__dirname, "fixtures", "dark-screenshot.png")), contentType: "image/png" }); }
    if (name.endsWith("tesseract.min.js")) return r.fulfill({ contentType: "text/javascript", body: FAKE_READER.replace("1200", "10") });
    return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: types[f.split(".").pop()] || "application/octet-stream" }) : r.fulfill({ status: 404 });
  });
  await ctx.addInitScript(() => { window.KashifApp = { message: () => "", clipboard: () => "", hasImage: () => true }; });
  const p = await ctx.newPage(); await p.goto("https://appassets.androidplatform.net/index.html");
  await expect(p.locator("#msg")).toHaveValue(/will be suspended today/, { timeout: 20000 });
  await expect(p.locator("#result")).toBeVisible();
  expect(asked).toBe(1);
  await ctx.close();
});

// A stand-in for the picture reader: slow to load, and it counts how often it was stopped
const FAKE_READER = `self.Tesseract = { createWorker: () => new Promise((r) => setTimeout(() => r({
  recognize: async () => ({ data: { text: "Your account will be suspended today, act now" } }),
  terminate: async () => { self.stopped = (self.stopped || 0) + 1; } }), 1200)) };`;

test.describe("with a stand-in picture reader", () => {
// The service worker would serve the real reader from its cache
test.use({ serviceWorkers: "block" });

test("Cancel while the picture reader is loading stops it", async ({ page }) => {
  await page.route("**/tesseract.min.js", (r) => r.fulfill({ contentType: "text/javascript", body: FAKE_READER }));
  await open(page);
  await page.locator("#img").setInputFiles(await picture(page, 400, 300, []));
  await expect(page.locator("#ocrCancel")).toBeVisible();
  await page.waitForTimeout(500);
  await page.locator("#ocrCancel").click();
  await expect.poll(() => page.evaluate(() => self.stopped || 0), { timeout: 8000 }).toBeGreaterThan(0);
  await expect(page.locator("#result")).toBeHidden();
});

test("the picture's language can be chosen, is remembered, and reads the last picture again", async ({ page }) => {
  await page.route("**/tesseract.min.js", (r) => r.fulfill({ contentType: "text/javascript",
    body: FAKE_READER.replace("1200", "10").replace("createWorker: () =>", "createWorker: (l) => (self.asked = (self.asked || []).concat(l), 0) ||") }));
  await open(page);
  await page.locator("#img").setInputFiles(await picture(page, 400, 300, []));
  await expect(page.locator("#result")).toBeVisible({ timeout: 20000 });
  await page.locator("#ocrLang").selectOption("ur");
  await expect.poll(() => page.evaluate(() => self.asked)).toEqual(["eng+ara", "urd+eng"]);
  await expect(page.locator("#result")).toBeVisible({ timeout: 20000 });
  await page.reload();
  await expect(page.locator("#ocrLang")).toHaveValue("ur");
});

test("the note about a picture that is too long stays after changing the language", async ({ page }) => {
  await page.route("**/tesseract.min.js", (r) => r.fulfill({ contentType: "text/javascript", body: FAKE_READER.replace("1200", "10") }));
  await open(page);
  await page.locator("#img").setInputFiles(await picture(page, 100, 16000, []));
  await expect(page.locator("#truncNote")).toBeVisible({ timeout: 60000 });
  await page.locator("#lang").selectOption("en");
  await expect(page.locator("#truncNote")).toContainText("only its first part was read");
  await expect(page.locator("#truncNote")).toBeVisible();
});
});
