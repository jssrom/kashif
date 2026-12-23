# Security Policy

Kashif runs entirely in the browser and must never send user messages anywhere.

**How this is enforced:** `index.html` sets a Content-Security-Policy with `default-src 'self'` and `connect-src 'self'`,
so the browser itself blocks this page from sending data to any other site. Fonts and all libraries
(Tesseract.js, its WebAssembly core and language data, jsQR) are served from this repository (`fonts/`, `vendor/`),
not from a CDN. `'wasm-unsafe-eval'` is allowed only so the OCR engine can run its WebAssembly code.
The OCR runs in a Web Worker loaded from the same site.

**Other protections**
- **No freezing on crafted messages:** link and script checks run in linear time and input is capped at 5000
  characters; `tests/fuzz.test.js` fails if any crafted input gets slow.
- **Hiding tricks:** `tests/evasion.test.js` checks that invisible characters, emoji between words, look-alike
  letters and similar tricks do not hide a scam.
- **Signed releases:** every release file is built by GitHub Actions from the tagged commit and signed with
  Sigstore. Check one with `gh attestation verify <file> --repo jssrom/kashif` (see `docs/releasing.md`).
- **Vendored files:** `vendor/CHECKSUMS.sha256` is checked on every push, and `scripts/verify-vendor.sh` compares each
  file byte for byte with the official npm release.
- **Build pipeline:** every GitHub Action is pinned to a full commit SHA; each job gets only the permissions it needs;
  CodeQL runs on every push and weekly; Dependabot updates the pins.

سياسة الأمان في الصفحة لا تسمح لها بالاتصال إلا بموقع كاشف نفسه، والشيء الوحيد الذي يخرج من الجهاز هو ما يختار المستخدم مشاركته (مقتطف قصير في رابط واتساب، بعد حذف الروابط وإخفاء الأرقام والأسماء).
The page's Content-Security-Policy only allows connections to Kashif's own origin. The only thing that leaves the device is what the user chooses to share (a short excerpt in a wa.me link, with links removed and numbers and names masked). A CSP does not stop top-level navigation, so any script injection would be serious.

If you find a way the site leaks message content, runs injected content, or a rule that could be abused to label scams as safe, please report it privately via GitHub's **Report a vulnerability** (Security tab), not a public issue. We aim to reply within 7 days.

للإبلاغ عن ثغرة أمنية استخدم خيار Report a vulnerability في تبويب Security بدل فتح Issue عام.
