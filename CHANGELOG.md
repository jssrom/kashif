# Changelog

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
