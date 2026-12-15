# Security Policy

Kashif runs entirely in the browser and must never send user messages anywhere.

**How this is enforced:** `index.html` sets a Content-Security-Policy with `default-src 'self'` and `connect-src 'self'`,
so the browser itself blocks this page from sending data to any other site. Fonts and all libraries
(Tesseract.js, its WebAssembly core and language data, jsQR) are served from this repository (`fonts/`, `vendor/`),
not from a CDN. `'wasm-unsafe-eval'` is allowed only so the OCR engine can run its WebAssembly code.
The OCR runs in a Web Worker loaded from the same site.

المتصفح نفسه يمنع هذه الصفحة من إرسال أي بيانات لأي موقع آخر. If you find a way the site leaks message content, runs injected content, or a rule that could be abused to label scams as safe, please report it privately via GitHub's **Report a vulnerability** (Security tab), not a public issue. We aim to reply within 7 days.

للإبلاغ عن ثغرة أمنية استخدم خيار Report a vulnerability في تبويب Security بدل فتح Issue عام.
