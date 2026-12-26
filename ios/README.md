# Kashif for iPhone and iPad

A native app with every website file inside it (`ios/Kashif/web`, copied by `scripts/copy-web.sh`):
it works with no network and loads nothing from the internet. Links to other sites open in Safari.

- **The app** shows Kashif's page through a private `kashif-app://` address (`KashifWebView.swift`).
  `kashif://check?text=…` opens it with a message to check (for the iPhone Shortcut).
- **"Check with Kashif" in the share menu** (`CheckExtension`): select a message in any app, tap Share,
  and the verdict appears at once. It runs Kashif's engine (`src/`) in JavaScriptCore on the phone.
  A shared screenshot is read with the iPhone's own reader (Vision), also on the phone. Older iOS versions do not read
  Arabic there; the extension then says so and points to the app, whose reader does.

GitHub Actions builds it on every change (`.github/workflows/ios.yml`) without signing, and runs `KashifTests` on a simulator:
a scam is shared to the extension and to the app's page, and the verdict is read back.

## Publishing on the App Store (owner's steps)
1. Join the **Apple Developer Program** (99 USD a year) at developer.apple.com with your Apple ID.
2. In `project.yml`, set `DEVELOPMENT_TEAM` to your Team ID (Membership details page). Change the bundle IDs
   (`io.github.jssrom.kashif`, `…kashif.check`) if you prefer your own.
3. In **App Store Connect** create the app with the same bundle ID: name «كاشف - Kashif», primary language Arabic,
   category Utilities, price free.
4. **App Privacy:** choose **"Data Not Collected"** — the app sends nothing anywhere.
5. Build and upload: on a Mac, `bash ios/scripts/copy-web.sh && cd ios && xcodegen generate`, open the project in
   Xcode, choose *Any iOS Device*, then **Product → Archive → Distribute App**. (Later this can be automated in
   GitHub Actions with an App Store Connect API key stored as a secret.)
6. Test with **TestFlight** on your own iPhone first, then submit for review.
7. **Review notes** (helps approval): "Kashif checks SMS/WhatsApp messages for scam signs entirely on the device.
   It includes a native share-sheet action (select text in any app → Share → Check with Kashif) that runs the
   checker offline. No account, no network requests, no data collected."

Screenshots needed: 6.9" iPhone (1320×2868) and, for iPad support, 13" iPad (2064×2752).
