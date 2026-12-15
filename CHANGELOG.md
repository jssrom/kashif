# Changelog

## 0.5.0 — 2026-12
iPhone and Android.

- **Privacy fix:** the Android share target used `GET ?text=…`, so a shared message reached the web server in the address.
  It is now a `POST` handled by the service worker on the phone and kept in a local cache; old `?text=` links are answered
  from the cache. Shortcuts and the Android app pass the message after `#`, which is never sent to a server.
- **iPhone:** Shortcuts guide for “Check with Kashif” from the Share menu and with Siri (`docs/iphone-shortcut.md`);
  home-screen app polish (full-screen, status bar, safe areas for the notch and home bar); text follows the iPhone
  Larger Text setting (all sizes in rem, `-apple-system-body`); stronger colours with Increase Contrast.
- **Android:** “Install app” button; long-press icon shortcuts (check a message, check a QR code); themed monochrome
  and maskable icons; tiny Android app (no permissions) that adds “Check with Kashif” to the text-selection and Share
  menus, built by GitHub Actions (`android/`).
- **Phone protection tips:** for scam results, Kashif reminds iPhone users of Filter Unknown Senders and Report Junk,
  and Android users of Google Messages spam reporting and Play Protect. In all six languages.

## 0.4.0 — 2026-12
Fixes from an outside review of v0.3.0.

- **No more false alarms on official links.** Real messages from Google, PayPal, Bank Muscat and others were flagged
  because words like "bank", "pay" and "account" were matched inside site names. Bait words now match whole words only,
  and a verified list of official domains (Gulf banks, telecoms, couriers, airlines, big platforms) skips the lookalike checks.
  An official link gets a neutral note only; the message is never called safe.
- **Lookalike sites:** paypa1.com, bankmuskat.com, omantell-rewards.com (`link-lookalike`).
- **Hidden foreign letters:** pаypal.com with a Cyrillic "а" is now caught (`link-mixed-script`).
- **Spelling tricks:** Persian/Urdu letters (ی ک ہ), Arabic presentation forms from PDFs (NFKC), stretched letters
  (عاااجل) and spaced-out letters (ر م ز) are folded the same way for messages and patterns.
- **New families:** moving the chat to WhatsApp/Telegram (`chat-redirect`, stronger next to prizes, jobs, loans and
  investments), callback scams ("if you did not order, call +1…"), "account limited" wording.
- **Privacy enforced by the browser:** Content-Security-Policy (`connect-src 'self'`); fonts, Tesseract.js (core and
  language data) and jsQR are served from the site itself. No request leaves the site.
- **Highlights:** the parts of the message that raised a sign are marked in the result.
- **"Is this result wrong?"** link on every result, opening a GitHub issue without the message pre-filled.
- **Honest accuracy:** `tests/blind.js` is a sealed set for real reports; `tests/holdout.js` is now counted as tuned.
- Tests: 199 scam and 120 legitimate messages (26 with official links), plus the 13 probe messages from the review.

## 0.3.0 — 2026-12
- 61 scam families (was 21), built from warnings by Royal Oman Police, Dubai and Abu Dhabi Police, Gulf banks and telecoms, Saudi CST and the US FTC.
  New families include: reward points expiring, unpaid tolls (Salik, Darb, E-ZPass), fake traffic-fine discounts, "reply Y / copy the link to Safari" tricks,
  APK downloads, remote-access apps (AnyDesk, TeamViewer), crypto wallet recovery phrases, fund-recovery scams, blackmail, "is this you in the video",
  social-media copyright/deletion threats, fake tech support and "device blocked by police" pages, utility and SIM disconnection threats, failed
  subscription payments, full iCloud storage, upfront fees, instant loans, inheritance (419), fake charities, Hajj/Umrah and holiday rentals,
  domestic-worker agencies, too-cheap offers, gold, recruitment and scholarship fees, government subsidies, ID/residency updates, card upgrades,
  company-anniversary gift surveys, chain messages, greeting-card links, "wrong number" openers, investment groups, fake shares (Aramco, ADNOC),
  relatives in emergencies and overpayment refunds.
- 218 patterns with about 1,650 alternative words and phrasings in Arabic (MSA and Gulf dialect) and English.
- Fixed: Arabic patterns containing ئ or ؤ never matched (normalisation bug). Patterns are now normalised like messages.
- Fewer false alarms: "password changed" and "appointment cancelled" messages, and messages that warn about a scam.
- Clear warning when no signs are found: it does not mean the message is safe, with three questions to ask.
- Test corpus: 181 scam messages and 90 legitimate messages (tests/corpus.js, tests/holdout.js).
  Blind result before tuning: 48 of 60 unseen scams caught (80%), 0 of 30 legitimate messages flagged.
  After tuning: all 181 scams caught, 0 false alarms. Real-world accuracy will be lower than on our own test set.

## 0.2.0 — 2026-12
- Reveals the real site behind disguised links (omanpost.com.secure-pay.top → secure-pay.top) and flags brand imitation
- QR code checking from a photo, on the device
- Interface, reasons, advice and family warning in Arabic, English, Urdu, Hindi, Filipino and Bengali

## 0.1.0 — 2026-12
- First release: 20+ scam rules in Arabic (MSA and Gulf dialect) and English
- Link analysis: shorteners, IP links, punycode, risky domains, bait words, hyphens, http, @
- Recognises normal one-time-code messages to avoid false alarms
- Screenshot reading on the device (Tesseract.js)
- "Warn your family" WhatsApp message without the scam links
- Installable on phones, Android share target, works offline
