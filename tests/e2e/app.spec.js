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
  await expect(page.locator("#why")).toContainText(/never receives money/i);
});

test("phone numbers are listed with their country", async ({ page }) => {
  await open(page);
  await page.locator("#lang").selectOption("en");
  await page.locator("#msg").fill("Dear customer, your card is blocked. To reactivate call +234 803 123 4567");
  await page.locator("#checkBtn").click();
  await expect(page.locator("#links .phone.far")).toContainText("Nigeria");
  await expect(page.locator("#why")).toContainText(/from\W*Nigeria/i);
});
