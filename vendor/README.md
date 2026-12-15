# Third-party files served from this site

Kept here so the page never loads code or data from another server (see the
Content-Security-Policy in `index.html`). Do not edit these files; replace them
with a newer release instead.

| Folder | Package | Version | License |
|---|---|---|---|
| `tesseract/tesseract.min.js`, `tesseract/worker.min.js` | tesseract.js | 7.0.0 | Apache-2.0 |
| `tesseract/core/*.wasm.js` | tesseract.js-core (LSTM builds only) | 7.0.0 | Apache-2.0 (`core/LICENSE`) |
| `tesseract/lang/*.traineddata.gz` | @tesseract.js-data/{ara,eng,urd,hin,ben}, `4.0.0` models | 1.0.0 | MIT (models: Apache-2.0, tesseract-ocr/tessdata) |
| `jsqr/jsQR.js` | jsqr | 1.4.0 | Apache-2.0 (`jsqr/LICENSE`) |

Fonts in `/fonts` come from Fontsource (IBM Plex Sans Arabic, Noto Sans Devanagari,
Noto Sans Bengali, Noto Nastaliq Urdu) under the SIL Open Font License.
