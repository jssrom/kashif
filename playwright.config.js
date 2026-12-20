// Browser tests: node_modules/.bin/playwright test  (CI runs both phones; locally use --project=pixel)
const { defineConfig, devices } = require("@playwright/test");
module.exports = defineConfig({
  testDir: "tests/e2e",
  timeout: 90000,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: "http://localhost:8787/", locale: "en-US" },
  webServer: { command: "node tests/e2e/serve.js", url: "http://localhost:8787/index.html", reuseExistingServer: true },
  projects: [
    { name: "pixel", use: { ...devices["Pixel 7"] } },
    { name: "iphone", use: { ...devices["iPhone 14"] } }
  ]
});
