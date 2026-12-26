# Changelog

## 0.19.0 — 2026-12-26

**Filipino, Urdu, Hindi and Bengali as people write them,** in their own letters, in Latin letters and mixed. On messages not used for
learning: Filipino scam texts that people received are caught 73% of the time (from 44%). All scams, most of them of unstated origin or
made by a generator: Bengali 80% (from 60%), Urdu 89% (from 74%), Hindi 81% (from 74%). Details and limits: `docs/measuring.md`.

- **New sign:** an invitation to a casino or betting through a link from a stranger, with its own advice, in all six languages.
- **Newly recognised:** a relative in hospital or in jail who needs money, money "sent by mistake", a job with a visa or training fee,
  certain monthly profit, an account "with a problem" and a number to call, a SIM or the power about to be cut.
- **Fewer false alarms:** Bengali data-pack adverts with a shortened link, "do not tell anyone the code" in these languages, and bank
  notices that send you only to a branch or the bank's own app.
- The translation test reads every file of the engine again: since the engine was split it no longer noticed a missing translation.

## 0.18.0 — 2026-12-26

**Arabic scams, Gulf and Egyptian wording.** On messages not used for learning: real Arabic scams caught 76% (from 61%, 38 messages),
those written by other authors 82% (from 71%, 294 messages). Details and limits: `docs/measuring.md`.

- **Newly recognised:** "extra salary without leaving your job", a lawsuit in your name, a parcel that needs a new address, a code that
  is about to arrive or "reached you by mistake", a password or a photo of the card, guaranteed monthly profit, a job you pay to
  join, a relative or a boss who needs money or gift cards, and transfers to a wallet, Vodafone Cash or InstaPay.
- **Fewer false alarms:** ordinary Arabic notices are wrongly flagged less than half as often (8%, from 20%, in a generated collection).
  - A notice that sends you only to the owner's own app, branch, official site or the number behind your card is no longer called a scam.
    It still is when it holds a stranger's link or number, or asks for something.
  - A shop's advert with a shortened link gets a note about the link, not a warning.
  - "Arrives within 2 days" is not a deadline, "your data was updated" is not a request, and "they asked for my PIN and I refused" is
    not asking for it.
- **Official sites:** Zain's Saudi site was called an imitation of Zain. Zain, stc, STC Bank, Mobily, Absher, Efaa, Saudi Post, SMSA,
  Al Rajhi Bank, Tamara and Tabby are now known, and names that imitate Mobily, Al Rajhi, Nafath, Tawakkalna and Efaa are caught.
- The small model has a table of its own for Arabic (`docs/model.md`). Results in the other languages are the same as in 0.17.0.

## 0.17.0 — 2026-12-26

**A small statistical model, on the device.** It adds one sign when the wording resembles scam messages that people reported
(`docs/model.md`). On real messages Kashif had never seen: English scams caught 63% (from 43%), Hindi, Urdu, Filipino and
Bengali 36% (from 22%), Arabic 48% (from 47%); ordinary messages wrongly flagged 0.4% (from 0.3%).

- **Chats are checked message by message.** The result shows the suspicious message and who sent it, and you can say which name
  is yours so your own messages are left out. Before, signs from unrelated messages were added up, and 48% of long ordinary
  chats (120 messages) were called suspicious.
- **Links that pass you on** through Google, Facebook, Bing, Google Translate and others are judged by the site they lead to.
- **Easy view:** bigger text and a one-sentence result, with a button that reads the result aloud when the phone has a voice of
  its own. The message itself is never read out or sent.
- **Pictures:** choose the language of the text in a picture, apart from the page's language. Screenshots can be shared straight
  to the Android and iPhone apps.
- **Real warnings and codes:** a bank's warning that gives its number or official site is no longer called a scam. A warning line
  added to a scam no longer hides it: such a line used to hide 35 of 209 test scams, and now hides none.
- **Words written to slip past:** "O.T.P", "0TP", «الر.مز», and "the numbers you received" are recognised.
- **Advice:** the step for this kind of scam comes first ("don't pay" for blackmail). "Already tapped or replied?" is there for every
  result, also when no signs were found, and stays open when you change the language.
- **Reports** keep the scam site's name whole, make every link unclickable, hide full names, and of a chat hold only the suspicious messages.
- **Fixes:** the old result no longer stays after you edit the message; a shared text with a bare "%" is no longer lost; the
  parts marked in the message say which sign marked them (`spans[].id`); three blackmail wordings were missed.
- **iPhone app:** "Check with Kashif" in the share menu works again (it had stopped when the engine was split into files), the chosen
  language is remembered, and the text-message link to 330330 opens, also on Android.
- **Tests:** GitHub now runs both apps, not only builds them: a scam is shared to each, and its verdict is read back.

## 0.16.0 — 2026-12-25

Kashif learned from real scam messages, and now reads scams in Urdu, Hindi, Bengali and Filipino.

**Measured on real messages for the first time.** Kashif was run on public collections of real texts
(`docs/measuring.md`). Half was used to learn from; the results below are from the other half, looked at only once.

| Real messages Kashif had never seen | 0.15.1 | 0.16.0 |
|---|---|---|
| English scam texts caught (6,166) | 26% | 43% |
| Hindi, Urdu, Filipino and Bengali scam texts caught (140) | 4% | 22% |
| Arabic spam and scam texts caught (106, many of them shop adverts) | 43% | 47% |
| Ordinary messages wrongly flagged (3,910) | 0.3% | 0.3% |

- **Urdu, Hindi, Bengali and Filipino:** the rules now read scams written wholly in these languages, and Urdu and Hindi
  typed in Latin letters ("aap ka account band ho jayega").
- **Eight new signs:** fake app support, easy daily income, debt threats, guaranteed visas, tax refunds, a wrong or
  missing address, a delivery fee, and a ready account "full of" crypto.
- **Missed wordings** in Arabic and English: a blocked ATM card with a number to call, a police officer asking for your
  camera, "I lost my wallet, lend me", a gift held at customs, a renewal you must call to cancel, scanning a code to
  "verify" WhatsApp.
- **Fewer false alarms:** code messages that only give a code, courier tracking links, a chalet deposit you already paid,
  "accidentally", and a PIN for the garage door.
- **Fixes from a bug report** (each has a test): links with "@" after the site name are checked; "are you Mr. …؟" is
  recognised with the Arabic question mark, when it is the whole message; 150.5 is no longer read as a tiny fee; a code,
  photo or file "sent by mistake" is not called an overpayment; repeated lines in long screenshots are kept; site names
  inside other site names show in one piece; Cancel always stops the picture reader; "chai bot" is not a trading bot.
  Microsoft Forms and Google Groups pages, which anyone can make, are no longer called official.
- **Hindi interface text corrected**: clearer wording for scam verdicts, QR payment warnings, reasons and advice, and
  consistent spelling of names and common words.

## 0.15.1 — 2026-12-23

Five new scam guides in six languages, and Kashif now understands Egyptian, Levantine, Maghrebi and Iraqi Arabic.

- **Five new guides, in all six languages** (30 new pages, each with a line drawing and share picture):
  fake charity and online begging, instant loans with fees up front, online blackmail, fake Hajj and Umrah offers,
  and electricity and water bill disconnection. Each is linked from matching results. Facts come from 2025–2026
  warnings by the Royal Oman Police, UAE authorities, Saudi Arabia's Ministry of Hajj and Umrah, Kuwait's Ministry of
  Electricity and Water and DEWA.
- **Blackmail in English** with words between "your" and "photos" ("I have your private photos…") was only
  suspicious; it is now caught as a scam.
- **"Package"** no longer counts as a parcel when it means a Hajj, holiday or data package.
- **Egyptian, Levantine, Maghrebi and Iraqi Arabic.** The rules now know how these dialects ask for the code
  (ابعت/صيفط/دزلي/قلّي ياه, "the code that will reach you"), say "new number", "don't tell anyone", "your account
  got locked", "guaranteed profit", "work from home", "loan with no guarantor", parcels and customs (الكولي، الديوانة،
  الكمرك) and "on WhatsApp". On a new test set of 40 dialect scams (`tests/dialects.js`), 22 were caught before and
  all 40 now are, with none of the 24 ordinary look-alikes flagged.
- **Bank staff asking for the code** gets its own sign, in any dialect; a bank's own warning is not flagged.
- **A Wi-Fi, game or discount code** asked of a friend is not a code request.
- **A real verification code message** is recognised only when the number sits next to the word "code", and it no
  longer cancels other signs (an amount or a year plus "don't share the code" could hide a charity scam).

## 0.15.0 — 2026-12-23

The biggest release so far: whole WhatsApp chats can be checked, guides are in six languages, photos of screens read
better, and releases are now automatic and signed.

**Highlights**
- **Check a whole chat**: paste or share a WhatsApp conversation; a "wrong number" that turns into investing is caught.
- **After a scam**: "Already tapped the link?" gives three steps for what happened, and where to report in each Gulf country.
- **Share safely**: Share Kashif and Send to family buttons; names, numbers and emails are hidden before anything is shared.
- **Report a message without GitHub**: a preview with personal details hidden, ready to copy.
- **Six languages everywhere**: an address per language (`?lang=ur`) and all 15 guides in Urdu, Hindi, Filipino and
  Bengali (drafts for native review), each with its own share picture.
- **Screenshots**: photos of screens and small screenshots are read better (letter errors 4% → 1% on our test set),
  with progress steps and a Cancel button.
- **A clearer result** that fits one screenshot, with verdict shapes for colour-blind readers and a new look.
- **For developers**: the engine in parts, TypeScript types, an npm package (`kashif-scam-check`), and signed releases.

**All changes**
- **Automatic, signed releases.** Merging a version change (`node scripts/release.js X.Y.Z`) now releases it by
  itself: tests, then the website zip, the engine as one file and the npm package, each signed with Sigstore
  (GitHub artifact attestations, no private key to keep), the tag and the GitHub release with notes from this
  changelog, and npm with provenance when `NPM_TOKEN` is set. A signed Android app is added when its key is set.
  An older untagged release can be tagged from the Actions tab. See `docs/releasing.md`.
- **The engine in parts.** `src/engine.js` (1,539 lines) is now an entry point of 380 lines plus six parts in
  `src/engine/`: text folding, scam patterns, links, advice, phone numbers and QR codes, and chats. The split was done
  by a script that moved code without retyping it; all 459 test messages give byte-for-byte the same results. Rules
  are now added in `src/engine/rules.js` and official sites in `src/engine/links.js`.
- **Type checking.** `types/kashif.d.ts` describes the engine's functions and results. `npm run typecheck`
  (TypeScript, in CI) checks the engine's JavaScript against it, with no build step.
- **npm package, ready to publish** as `kashif-scam-check` (the name `kashif` is taken): the engine, a one-file build
  `dist/kashif.js` for a script tag or bundlers, the six languages and the types. CI checks that it packs.
- **One address per language.** `?lang=en`, `?lang=ur`, `?lang=hi`, `?lang=tl`, `?lang=bn` and `?lang=ar` open Kashif in
  that language and stay in the address bar; changing the language updates it. The page head lists all six for search
  engines, the canonical address and description follow the language, and the sitemap includes them. Links shared
  from Kashif (Share Kashif, Send to family, the family warning) open in the sender's language.
- **Guides in six languages.** All 15 guides now also exist in Urdu, Hindi, Filipino and Bengali (90 pages), as drafts
  for native review, each with a note linking to its review issue. The example messages stay in English, as most Gulf
  scam texts reach these readers that way. Each page lists the other languages, opens Kashif in its own language, and
  has its own share picture.
- **Guide share pictures.** Each guide (30 pages, Arabic and English) has its own picture with its title and drawing,
  shown when the link is shared on WhatsApp, X and elsewhere. Made by `npm run build-og` (needs Chrome and ImageMagick);
  the pictures are committed, so building the site doesn't need either tool.
- **Photos of screens and small screenshots read better.** Pictures are turned grey with a stronger contrast before
  reading, and small ones are enlarged. Clock, battery and message-time lines are dropped, and misread link starts
  ("hitps://", "https: //") and spaces beside a dot are mended (`src/ocr-prep.js`). On 16 test pictures (photos of
  screens, small, dim; Arabic and English; light and dark) the letter error fell from 4.0% to 1.1%.
- **Awkward input.** Chats exported on iPhone in English (a narrow space before PM) and on Windows are read
  correctly; WhatsApp's own notes ("image omitted", "This message was deleted") are skipped. Hiding personal details
  could take seconds on a very long run of letters; it now takes milliseconds. New tests cover odd values, hidden
  characters, HTML in a message, and inputs crafted to be slow.
- **Whole chats.** Paste or share a WhatsApp chat (exported or copied, in English or Arabic, iPhone or Android) and
  Kashif checks it as one conversation. A chat that starts with a wrong number or a stranger's hello and later turns
  to money or investing, from the same sender, is flagged with its own sign, and the result says how many messages and
  people were checked. The family warning quotes only the messages, never the dates or names.
- **Only a phone number?** Kashif now says which country the number is from, and that it cannot tell who owns it.
- **Report this message without GitHub.** A panel shows the report first, with names, codes and numbers hidden and
  links broken so they can't be tapped. It can be edited, copied, or sent as a GitHub report. Email and WhatsApp
  buttons stay hidden until an address is set in `app.js`.
- **New this month.** A short list of scam types Kashif learned to spot recently, with links to their guides, in all
  six languages (`src/alerts.js`).
- **“Already tapped the link or replied?”** A panel on every scam or suspicious result asks what happened (opened the
  link, entered card details or a password, sent a code, sent money, installed an app or shared the screen) and shows
  three steps for that case, plus where to report in each Gulf country. The reporting channels were checked against
  official or reputable sources in December 2026: Royal Oman Police 80077444; Dubai Police 901 or ecrime.ae, Abu Dhabi
  Police’s Aman service, the MOI UAE app’s eCrimes service; in Saudi Arabia the bank first, then Absher, the Kollona Amn
  app or a police station, and forwarding the scam text to 330330 to block the sender; Qatar MOI cybercrime hotline
  66815757 or Metrash; Bahrain 992; Kuwait MOI cybercrime WhatsApp 97283939. `tests/act.test.js` keeps the same numbers
  in all six languages.
- **Faster on phones:** a box under the message box shows how to share a message straight from WhatsApp to Kashif
  (Android: install once, then Share → Kashif; iPhone: the shortcut). After the first check on a phone, a one-time
  tip points to it.
- **Share Kashif** (after every result and in the footer) uses the phone’s share menu, or WhatsApp where there is none.
  **Send to family** opens WhatsApp with a short message, Kashif’s address and setup steps for Android and iPhone.
  Neither ever includes the checked message.
- **Personal details are hidden before sharing.** The “Warn your family” message now masks names after a greeting,
  emails and runs of 4 or more digits (codes, card digits, phone and account numbers). Amounts next to a currency
  (5000 OMR) and short numbers (24 hours) are kept, because they show the scam. New engine function `maskPersonal()`.
- **Exact privacy wording** in the README, SECURITY.md and the “Does anyone read my messages?” answer in all six
  languages: the page can only connect to Kashif's own site, and the only thing that leaves the phone is what the
  user chooses to share (the WhatsApp warning, now masked).
- **Tidier footer:** the links are tap-sized buttons, and the guides link opens the English guides for every
  language but Arabic. The label no longer says the guides are Arabic only.
- **For developers:** an English README (`README.en.md`), an engine API reference (`docs/api.md`), a code of conduct,
  a pull request template, an OpenSSF Scorecard workflow, and CI, CodeQL, Scorecard and licence badges.
- **The result fits one screenshot.** The verdict card now holds the 3 strongest reasons, the first step to take
  and “Checked with Kashif” with the site address, so a screenshot sent to family is complete. Any other signs
  follow in their own box (“Other signs”).
- **Verdict shapes:** an octagon for “most likely a scam”, a triangle for “suspicious” and a circle for “no clear
  signs”, so the verdict reads without colour. The panel is a light tint with a strong edge instead of a solid
  block, and its icon appears with a short reveal (off when the phone asks for less motion).
- **One icon style:** the book emoji on the guide link and the phone emoji next to numbers are now line icons.
- **Design tokens:** colours, corner radii, type sizes and motion live in one file, `src/tokens.css`, used by the
  app, the guide pages and (through them) the Android and iOS apps. New `tests/design.test.js`.
- **A picture in the header** shows the idea at a glance: a message with a suspicious link, then a red verdict.
- **Smaller header on return visits,** so the message box is on the first screen. Only a yes/no flag is stored on
  the phone after the first check, never a message.
- **Thumb bar:** the check button and the Paste, Screenshot and QR buttons stay together at the bottom of the screen
  while the message box is in view. While typing, only the check button stays, just above the keyboard.
- **Screenshot progress:** reading a picture shows its step (loading the reader, reading, checking), a progress bar
  and a Cancel button.
- **A line drawing for each scam type** (15, in `icons/scams/`), above each guide's title and on the result's guide
  link.
- **Screenshot comparison on every pull request** (`.github/workflows/visual.yml`): the page before and after, in all
  six languages and the three verdicts, with the changed screens listed in the job summary and the pictures attached.
  It reports and never blocks merging.
- New `tests/privacy.test.js`. Translations of the new privacy answer and the summary labels (“Other signs”, “First step”, “Checked with Kashif”) and the screenshot progress texts need a native speaker's review (issues #7, #8, #9, #39).

## 0.14.1 — 2026-12
- **Links written with a spaced-out dot** (`bankmuscat-update . xyz`, `omanpost-fee .top`, or a dot at the start of
  the next line) are found and get the “disguised link” sign. Only common and risky endings are joined, so ordinary
  sentences (“see you . ok”) are left alone. Full-width letters inside a link (ｂｉｔ.ｌｙ) are read the way browsers read them.
- **“Contact on Telegram”** and “reach via WhatsApp” (without “me” or “us”) count as moving the chat elsewhere, so
  job and prize offers that end this way are caught. “New message on WhatsApp” is not affected.
- **The telecom regulator** (هيئة الاتصالات / هيئة تنظيم الاتصالات, Telecom Regulatory Authority) counts as an official
  body, so “send us the code” in its name scores higher; “شريحتك ستتوقف” (your SIM will stop) is a SIM threat.
- 7 new scam samples and 7 ordinary look-alikes; one test per fix in `tests/audit3.test.js`.

## 0.14.0 — 2026-12
Fixes from the second audit (each has a permanent test in tests/audit2.test.js or tests/e2e):
- **Links:** a link longer than 2,048 characters is no longer skipped; links with a port or with Arabic letters stuck to
  the end are found; two sentences stuck together (“482913.Do not share it”) and file names are no longer taken for links.
- **Official sites:** more verified country sites (Amazon, Google, Ooredoo, Vodafone Egypt, Emirates Post, Microsoft sign-in);
  government and school names (.gov.om, .edu.sa…) are not called imitations; the exact brand name on another country's
  ending gets a mild “not on our list” note (link-unlisted) instead of “imitation”.
- **QR codes:** codes that link a new device to your WhatsApp, Telegram, Signal or Discord account are now a strong
  sign (qr-device); more payment apps are recognised, also inside a message.
- **Long messages:** up to 60,000 characters are checked, part by part, so nothing can hide in the middle.
- **Phone numbers:** no phantom numbers from an amount and a date; all calling codes; Canada, the Caribbean and Kazakhstan
  are named correctly; only a message that speaks as a bank or official body gets the foreign-number sign.
- **Pictures:** long screenshots are read in parts instead of being shrunk; a picture that cannot be read no longer leaves
  the previous result on the screen; a caption shared with a picture is checked too.
- **Language:** the page opens in the first of the phone's languages that Kashif speaks.
- **Privacy:** the Android app now runs Kashif from files inside the app (still no permissions, not even internet) instead
  of opening the browser, and no longer cuts messages at 4,000 characters. The iPhone shortcut copies the message and
  opens #paste. In both cases the message no longer ends up in the browser history. If you made the shortcut
  before, please make it again with the new steps.

## 0.13.0 — 2026-12
- **Phone numbers:** international numbers (+…, 00…) and WhatsApp links (wa.me/…) are found, with their country
  (named in the reader's language). A message that claims to be from a bank or official body but gives a number
  outside the Arab region gets a new sign (phone-foreign); being asked to call a number written in such a message is a
  smaller sign (phone-call-given). Numbers are listed under the result. Four phone-only scams were added to the corpus:
  three of them now reach “likely a scam” instead of “suspicious”.
- **QR codes that are not links** are explained: UPI payment codes (payee, amount — and that scanning *pays*, never
  receives), merchant payment codes, crypto addresses, text-message, Wi-Fi, phone, e-mail, map and contact codes.

## 0.12.0 — 2026-12
- **Guides in English** (`guides/en/`), with language links (hreflang) between the Arabic and English pages.
- **Results link to their guide:** after a check, “Read the guide” opens the page that explains that kind of scam,
  in the reader's language when it exists (else English, then Arabic). Built from `src/guides-map.js`.
- **Brand names glued to filler words** (bankmuscatoman.com, omanpostgcc.com) are look-alikes; real names that
  contain a brand (omanairports.com, emiratesnbd.com) are not.
- **Screenshots:** dark-mode screenshots (light text on dark) are inverted before reading; large images are scaled to
  1600 px; one scan at a time; Filipino uses English text recognition.
- **Android: share a screenshot to Kashif** (WhatsApp, gallery…): kept in the on-device cache and read on the phone.
- **Android app:** Urdu, Hindi, Filipino and Bengali; an adaptive launcher icon with a themed (Material You) layer.
- **iPhone and iPad app** (`ios/`): every file inside the app, no network; a “Check with Kashif” action in the share
  menu that checks the selected text on the phone. Built in GitHub Actions on macOS.
- **Browser tests** (Playwright, Android and iPhone profiles) run in CI and fail if the page contacts any other site.
- **One-command release:** `node scripts/release.js X.Y.Z` updates every version number and the README figures;
  `tests/version.test.js` fails if they disagree. `tests/measure.js` now fails CI if accuracy drops.

## 0.11.0 — 2026-12
Fixes from two independent security reviews (December 2026), and dialect coverage.

- **Links are read exactly as the browser opens them** (standard URL parser): a backslash trick
  (`https://evil.top\@google.com`) no longer shows a phishing link as the official site; encoded user names, Unicode
  names and decimal or hex IP addresses (`http://3232235777/`) are read correctly.
- **Reassurance lines can no longer cancel a scam.** “Don't believe other messages”, “we will never ask for your PIN”
  or “do not share the code” only lower the score when the message asks for nothing (no request to send or reply, no
  number to call, no link, no money) and, for denials, when it really says something is fake or denied. A new test
  appends these lines to every scam in the corpus.
- **Free hosting is never “official”:** Google Sites, Forms and Drive, Firebase, GitHub Pages, Cloudflare Pages,
  Vercel, Netlify, Blogspot, Wix and others get a new sign; the sub-domain is treated as the owner.
  forms.gle counts as a short link.
- **Hidden links are found:** invisible characters, full-width and ideographic dots, `[.]` and `hxxp` (new sign).
- **Long messages:** the first 5,000 and the last 2,000 characters are checked, and padding is a sign.
- **Dialects:** the code “sent by mistake” trick in Maghrebi and Iraqi Arabic, and fake bank calls asking for card
  details or the code in Egyptian and Levantine Arabic (12 new scam samples, 9 similar normal messages).
- **Fewer false alarms:** “ممكن ترسل الموقع؟” no longer counts as a money request; a SIM “activation fee” is no longer
  an evacuation or advance-fee scam.
- The “if you clicked” advice is never cut from long advice lists.
- **Older phones:** no regex lookbehind (Safari before iOS 16.4 could not load the engine); colours no longer depend
  on CSS `light-dark()` (older iPhones and Android browsers showed no colours).
- **Offline:** only complete, successful responses are cached; scripts never get the page as a fallback; the OCR
  files (~15 MB) have their own cache and are not downloaded again after each update.
- A QR code now shows the real site of its link; copying the family warning never overwrites the message box;
  a language chosen with `?lang=` is remembered; development leftovers removed; the CSP no longer allows `blob:`
  workers; CI runs on Node 22.

## 0.10.0 — 2026-12
New patterns from Gulf police, central bank and regulator warnings published between September and December 2026.

- **New checks:** a “safe account” to move your money to; money “sent by mistake” that you are asked to send back to
  another number or account (including WAMD); calls from an “embassy” or “consulate” about a case abroad; receiving
  and passing on money for a commission (money mules); “our bank details have changed” (supplier invoice fraud);
  a deposit before seeing a car, livestock or a rental, or into someone else's account; finishing an order or payment
  through a link; logging in or approving with a digital ID app through a link; National Day gifts and rewards.
- A message in the name of a ministry, the police or another official body that asks for a verification code,
  a password or a bank account number now scores higher.
- Wider existing checks: Arabic and English loans “within hours, no documents” with a processing fee before payout;
  winter camps, rest houses and tents for rent with a deposit; Global Village, Riyadh Season and concert tickets at a
  “special price”; English blackmail (“pay and I'll delete everything”); “don't tell your family”; short deadlines
  (within two hours, offer ends today).
- Warnings from official bodies written with the feminine verb (وزارة التجارة لا تطلب…) or as “X warns: don't…” are
  recognised as warnings, not scams.
- 21 new scam samples and 13 new ordinary look-alikes in the test corpus. Translations of the new reasons and advice in
  English, Urdu, Hindi, Filipino and Bengali need a native speaker's review.

## 0.9.1 — 2026-12
- Refined logo: softer shield, a check mark inside the lens, and the lens centred in the shield. Updated everywhere
  (header, guide pages, browser tab, home-screen and Android icons, link preview image).
- Fixed the monochrome (themed) Android icon: the lens is now cut out of the shield instead of being drawn in black,
  which Android ignored.

## 0.9.0 — 2026-12
Easier to find in search engines.

- **15 guide pages in Arabic** (`guides/`), one for each common scam message in Oman and the Gulf (card blocked,
  parcel fee, fine discount, code “sent by mistake”, “I found your photo”, prizes, task jobs, guaranteed investments,
  “this is my new number”, police video calls, data updates, points expiry, flight refunds, customs holds, digital-ID
  approvals). Each has an example, the signs, what to do, questions and answers, and a button that checks the example
  in Kashif. Plain HTML with no scripts; built by `scripts/build-guides.js`, checked by `tests/guides.test.js`.
- `sitemap.xml`, canonical links, and structured data (WebApplication, Article, FAQ, breadcrumbs).
- Better page title and description with the words people search for.
- Requests for money and secrecy now also match the feminine and plural verb forms used when writing to a mother
  or sister (تحوّلين، لا تتصلين على الرقم القديم).

## 0.8.0 — 2026-12
Scam types warned about by police and regulators in 2026.

- **New families (10):** WhatsApp takeover through a device-linking code and the “I found your photo” lure;
  flight-cancellation refunds and fake support accounts asking for details in private messages; paid “evacuation”
  flights; cheap insurance offers (Royal Oman Police, April 2026); police “verification” by video call (Royal Oman
  Police, April 2026); customs hold notices (Abu Dhabi Customs); World Cup and event tickets; “cut up your card,
  a courier will collect it”; approving a request in a digital ID app (Nafath, Absher, UAE PASS).
- A cancelled-flight notice on its own is not treated as a scam; only the link, card or private-message request is.
- Bank awareness messages (“staff will never ask for your PIN”) are recognised as warnings, unless they also ask
  you to send or enter something.
- 21 new scam examples and 14 genuine look-alikes in the test corpus; all pass the 13 evasion tricks.

## 0.7.0 — 2026-12
Faster to use on a phone.

- **Checks on paste:** pasting a message into the box checks it straight away and closes the keyboard so the result
  is visible. Typing still uses the button.
- **Check button in thumb reach:** while typing, the button stays at the bottom of the screen, just above the keyboard
  (iPhone and Android).
- **Shorter results:** the 3 strongest reasons are shown first, with “Show all reasons (n)” for the rest.
- **Check another message:** a button at the end of the result clears the box and takes you back to it.
- Highlighted links inside Arabic text now keep their left-to-right order and no longer split across lines.

## 0.6.1 — 2026-12
Identity.

- New logo: a green shield with a magnifier (`brand/logo.svg`), used in the header, browser tab, home-screen and
  Android icons. The header now has a soft green glow and a visible edge, so it no longer melts into a dark page.
- Link preview: sharing the site in WhatsApp, X or Telegram now shows a card (`og.png`) with the logo, the tagline
  and an example of a caught scam.

## 0.6.0 — 2026-12
Security hardening.

- **Freeze fix (ReDoS):** a crafted message (for example a 6000-character link) could make the old link and
  mixed-script patterns backtrack for over a minute. Link finding now splits the text into tokens first and tests each
  one with an anchored pattern, so time grows only with the length of the message (worst case about 20 ms).
  Messages longer than 5000 characters are checked up to that length, with a note in the app.
  `tests/fuzz.test.js` keeps 20 crafted inputs under a time limit.
- **Evasion fixes:** invisible characters (word joiner, soft hyphen, variation selectors and more), emoji or line
  breaks between words, extra spaces, letters split by dots (ح.س.ا.ب), Cyrillic/Greek look-alike letters and
  Arabic-Indic digits inside links no longer hide a scam. `tests/evasion.test.js` applies 13 hiding tricks to every
  scam in the corpus: all 199 are still caught after each one, with no new false alarms.
- **Supply chain:** every GitHub Action is pinned to a full commit SHA, with the smallest permissions each job needs
  (the Android release step is the only one that can write). CodeQL scans JavaScript, Java and the workflows weekly.
  Dependabot proposes Action updates.
- **Vendored files checked:** `vendor/CHECKSUMS.sha256` lists every library, language file and font; CI checks it
  and `scripts/verify-vendor.sh` compares each file with the original npm release. The Android test build has a
  `.sha256` file next to it.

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
