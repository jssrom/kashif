# Kashif engine API

The engine has no dependencies and never uses the network. `src/engine.js` is its entry point; its parts are in
`src/engine/` (`text.js`, `rules.js`, `links.js`, `advice.js`, `phones.js`, `chat.js`, `model.js`), loaded in that order.

## From npm

The package is ready to publish as `kashif-scam-check` (not published yet). It holds the engine, a one-file build
(`dist/kashif.js`), the six languages (`kashif-scam-check/i18n`) and TypeScript types.

```js
const Kashif = require("kashif-scam-check");      // or: import * as Kashif from "kashif-scam-check"
const r = Kashif.check("Your Bank Muscat card is blocked. Verify: bankmuscat-verify.top within 24 hours");
r.level;   // "danger"
r.score;   // 16
r.reasons; // [{ id: "suspended", weight: 3, reason: "…", params: {} }, …]
```

## From this repository

```js
const Kashif = require("./src/engine.js");        // requires its parts itself
```

In a page, load the parts before the engine, as `index.html` does, or use the one-file build
(`npm run build-dist` writes `dist/kashif.js`):

```html
<script src="dist/kashif.js"></script>
<script>
  const r = Kashif.check(document.querySelector("textarea").value);
</script>
```

## Types

`types/kashif.d.ts` describes every function and result field. `npm run typecheck` checks the engine's
JavaScript against it with TypeScript, with no build step: the engine stays plain JavaScript.

## `check(message, options?)`

Checks one message and returns its verdict. It is synchronous; a typical message takes about 0.2 ms in Node
on an ordinary computer.

| Option | Values | Meaning |
| --- | --- | --- |
| `source` | `"text"` (default), `"qr"` | `"qr"` when the text came from a QR code: the result then explains what the code does (`qr`). |

Long messages are checked in overlapping parts up to `MAX_TOTAL` characters, so a scam can't be hidden after
filler text; `truncated` says when anything past that was not checked.

### The result

| Field | Type | Meaning |
| --- | --- | --- |
| `level` | `"danger"` \| `"suspicious"` \| `"unclear"` | The verdict. `"unclear"` means no known scam signs were found, **not** that the message is safe. |
| `score` | number | Sum of the signs' weights after the rules that raise or lower it. `danger` from 6, `suspicious` from 3. |
| `reasons` | `Reason[]` | Why, strongest first. |
| `advice` | `{ id, text }[]` | What to do, in Arabic. Use `id` with `src/i18n.js` to show it in another language. |
| `links` | `{ host, real, official }[]` | Every link found. `real` is the site the browser would really open; `official` is the official site's name when the link goes to one, else `null`. |
| `phones` | `{ number, region, arab }[]` | Phone numbers in international form, with their country code (`region`, e.g. `"OM"`). |
| `qr` | object \| `null` | With `source: "qr"`: what a code that isn't a web link does, e.g. `{ type: "upi", address, amount, currency }`, `{ type: "wifi", … }`, `{ type: "device", app: "WhatsApp" }`. |
| `spans` | `{ start, end, id?, tag? }[]` | Character ranges in the original message that raised concern, for highlighting. `id` is the sign that marked it; `tag` is `"link"` for a link. |
| `chat` | `{ messages, senders, names, flagged? }` | Only for a WhatsApp chat. It is checked message by message; `flagged` is the message that raised the signs: `{ number, who, text, from, to }`. Pass `{ me: "name" }` to leave the reader's own messages out. |
| `truncated` | boolean | `true` when part of a very long message was not checked. |

A `Reason` is `{ id, weight, reason, params }`:

- `id` is stable, e.g. `otp`, `link-disguise`, `gov-asks-code`. Translations live in `src/i18n.js` under
  `I18N[lang].reasons[id]`; `params` fill the placeholders (`{real}`, `{brand}`…).
- `weight` is how much the sign adds; `0` marks an informational note (for example, that a link goes to the
  official site).
- `reason` is the Arabic text.

## Other functions

| Function | Returns |
| --- | --- |
| `analyseLink(link)` | `{ link, host, real, signs, official }` for one link: the same signs `check` uses. |
| `extractLinks(text)` | The links in a text, the way `check` finds them (including disguised ones such as `name . top` or `hxxp`). |
| `realDomain(host)` | The registrable domain a browser would treat as the owner: `"a.b.example.com.om"` → `"example.com.om"`. |
| `lookalikeOf(host)` | The official brand a host imitates (`paypa1.com`), or `null`. |
| `findPhones(text)` | Phone numbers with their positions and country codes. |
| `qrInfo(data)` | What a QR code's content does when it isn't a web link. |
| `maskPersonal(text)` | The text with emails, runs of 4+ digits (not amounts next to a currency) and the name after a greeting replaced by `•••`. Use it before quoting a message anywhere. |
| `warningText(message, siteUrl, strings?)` | The ready-made family warning: an excerpt with links removed and personal details masked. `strings` comes from `I18N[lang].warn`. |
| `normalize(text)` | The folded form the rules match against (Arabic letter variants, digits, diacritics, invisible characters). |

Constants: `version`, `RULES` (the rule list: `{ id, weight, re, reason, advice }`), `MAX_INPUT`, `MAX_TAIL`, `MAX_TOTAL`.

## Stability

`level`, `score`, `reasons[].id`, `links`, `phones` and `spans` are stable within a minor version. Weights and
the Arabic `reason` texts change as rules are tuned; compare `id`s, not texts. New reason IDs are added in
minor versions and listed in `CHANGELOG.md`.
