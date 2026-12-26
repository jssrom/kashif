# Kashif — check a suspicious message before you tap

[![tests](https://github.com/jssrom/kashif/actions/workflows/tests.yml/badge.svg)](https://github.com/jssrom/kashif/actions/workflows/tests.yml)
[![CodeQL](https://github.com/jssrom/kashif/actions/workflows/codeql.yml/badge.svg)](https://github.com/jssrom/kashif/actions/workflows/codeql.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/jssrom/kashif/badge)](https://scorecard.dev/viewer/?uri=github.com/jssrom/kashif)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

[العربية](README.md) · **English**

**Kashif** ("detector" in Arabic) is a free, open-source scam checker for SMS and WhatsApp messages, built for
Oman and the Gulf. Paste a message, upload a screenshot or scan a QR code, and in a fraction of a second it
tells you whether the message shows scam signs, why, and what to do. **Everything runs on your device**; no
message is sent to any server.

**Try it:** https://jssrom.github.io/kashif/

## What it catches

- **The real site behind a link.** In `omanpost.com.secure-pay.top` it shows that the real site is
  `secure-pay.top`. It also reads links written to dodge filters: `name . top`, `name[.]top`, `hxxp`,
  full-width letters, numeric IPs, and the backslash trick that makes a link look like an official site.
- **Requests for data:** verification codes, passwords, card details, digital-ID approvals.
- **Pressure tactics:** deadlines, threats to block an account or SIM, prizes, fines and parcel fees.
- **Family impersonation:** "this is my new number, can you transfer…".
- **WhatsApp takeover:** "I sent you a code by mistake" and device-linking QR codes.
- **QR codes** that aren't links: UPI payment requests, Wi-Fi, phone and SMS actions, crypto wallets.
- **Phone numbers:** shows which country a number belongs to, and flags foreign numbers in messages claiming
  to be a local bank or ministry.

88 scam families, built from warnings by Royal Oman Police, Dubai and Abu Dhabi Police, Gulf banks, telecom
regulators and the US FTC. It understands Modern Standard Arabic, Gulf and other Arabic dialects, and
English. The interface is in **Arabic, English, Urdu, Hindi, Filipino and Bengali**.

## Privacy

The page carries a Content-Security-Policy that only lets it connect to Kashif's own site, and every font and
library (Tesseract.js for screenshots, jsQR for QR codes) is served from the site itself. Nothing leaves your
device unless you choose to share it: **"Warn your family on WhatsApp"** opens a wa.me link with a short
excerpt, with links removed and numbers, emails and names masked. After the first visit it works offline.

## On your phone

- **Android:** install the page as an app, then long-press any message → Share → **Kashif**. A native app
  with no permissions is in testing (`android/`).
- **iPhone:** add the "Check with Kashif" shortcut once ([how](docs/iphone-shortcut.md)), then long-press a
  message → Share. A native app is in `ios/`.

## Accuracy

| Test | Result |
| --- | --- |
| Tuned test set: 269 scam and 178 normal messages, including Egyptian, Levantine, Iraqi and Maghrebi dialects | Every scam caught, no false alarms |
| False alarms on normal messages with official links (Google, PayPal, Bank Muscat, Omantel…) | 0 of 27 |
| **Sealed blind set** (real reported messages the rules are never tuned on) | **Not filled yet**: it is filled from your reports |

The tuned set is what the rules are adjusted against, so it doesn't prove real-world accuracy. The first
blind test, run before tuning, caught 80% of scam messages Kashif had never seen. The real figure will come
from the sealed blind set in `tests/blind.js`.

**On real messages collected by others** (December 2026, [details](docs/measuring.md)): Kashif caught 63% of 6,166 real
English scam texts it had never seen (43% in 0.16.0), and wrongly flagged 0.4% of 3,910 ordinary messages. So "no signs
found" never means a message is safe.

Kashif looks for known scam signs and cannot guarantee a message is safe. If in doubt, contact the
organisation through its official number or app.

## Quick start for developers

```bash
git clone https://github.com/jssrom/kashif && cd kashif
npm test                    # engine tests, no install needed (Node 22+)
python3 -m http.server      # then open http://localhost:8000
npm ci && npx playwright install && npm run e2e   # browser tests (optional)
```

The engine is one dependency-free file that runs in the browser and in Node:

```js
const Kashif = require("./src/engine.js");
const r = Kashif.check("Your card is blocked, verify at bit.ly/x");
r.level;    // "danger"
r.reasons;  // [{ id: "suspended", weight: 3, … }, …]
```

Full reference: **[docs/api.md](docs/api.md)**. Releases are automatic and signed: **[docs/releasing.md](docs/releasing.md)**.

## Project layout

| Path | What it is |
| --- | --- |
| `src/engine.js` | The detection engine's entry point: the check, scoring, the family warning and hiding personal details |
| `src/engine/` | Its parts, in loading order: `text.js` (folding letters), `rules.js` (scam patterns), `links.js` (link analysis, official sites), `advice.js`, `phones.js` (numbers and QR codes), `chat.js` (whole conversations), `model.js` (a small statistical model, see [docs/model.md](docs/model.md)) |
| `src/i18n.js` | Interface text, reasons and advice in six languages |
| `app.js`, `index.html`, `sw.js` | The web app and its offline service worker |
| `guides/` | 15 scam guides in 6 languages (Urdu, Hindi, Filipino and Bengali are drafts for native review), built by `scripts/build-guides.js`, with share pictures from `scripts/build-og.js` |
| `tests/` | Engine tests, the test corpus (`corpus.js`), the sealed blind set and browser tests (`e2e/`) |
| `android/`, `ios/` | Native apps that check text shared from other apps |
| `vendor/` | Tesseract.js and jsQR, checked against the official npm releases on every push |

## Contributing

Contributions are very welcome, including ones with no code: reporting a scam message, reviewing a
translation, or adding examples in your dialect. Start with the issues labelled
[good first issue](https://github.com/jssrom/kashif/labels/good%20first%20issue), and see
[CONTRIBUTING.md](CONTRIBUTING.md) (English section at the end) for a step-by-step first pull request.
Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

Security problems: please report them privately, as described in [SECURITY.md](SECURITY.md).

## Licence

MIT: see [LICENSE](LICENSE).
