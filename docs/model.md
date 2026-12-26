# The small statistical model

The rules (`src/engine/rules.js`) look for known wordings, and most real scam texts are worded some other way. This model
(`src/engine/model.js`) looks at all the words of a message together and says how much they resemble scam messages that
people have reported.

## What it is

- Two logistic regressions over hashed words and word pairs: 4,096 one-byte numbers for Arabic and 8,192 for the other
  languages, 16 KB in the file. They are apart so that learning more of one does not change the other.
- It runs on the device, in the same script as the rules. No library, no download, no network.
- **It holds no messages.** A word pair seen in fewer than 3 training messages is left out.

## What it may do

- It is one extra sign (`model`, weight 3). Alone it can make a message "suspicious", never "most likely a scam".
- It is asked last, and only when the message gives a way to act on it: a link that is not official, a long number, a chat
  app, "call", "reply".
- It is not asked for real code messages or warnings about scams, and it can only add a sign: it never makes a message
  look better.
- It is not used for Hindi and Bengali letters: it has not seen enough ordinary messages in them, and it wrongly flagged
  2 in 100.

## What it was trained on

| Source | Used for |
|---|---|
| [Smishing-Dataset-IMC25](https://github.com/reportsmishing/Smishing-Dataset-IMC25) (CC BY 4.0), first half | Scam messages |
| UCI SMS Spam Collection (Almeida and Gómez Hidalgo, CC BY 4.0), first half | Ordinary messages between friends, in English |
| [pk-sms-scam-detector](https://github.com/mirmueezakhtar/pk-sms-scam-detector) (MIT), first half | Urdu, Roman Urdu and English, both kinds |
| [Fatin](https://github.com/alzh0/fatin) (MIT), [ScamDB](https://github.com/nahuelsantos/scamdb) (data CC BY 4.0), [arabic-scam-messages](https://huggingface.co/datasets/arabic-safe-messages/arabic-scam-messages) (CC BY 4.0), [arabic-spam-sample-dataset](https://huggingface.co/datasets/Abdullah1Hizam/arabic-spam-sample-dataset) (MIT), first half | Arabic, both kinds. Texts made by a generator count less than texts written by people |
| This project's own test messages | Both kinds |
| `scripts/model/ordinary.js`, written for this project | Ordinary messages from banks, couriers, schools, shops and family, in Arabic and English |

Collections whose licence is missing or does not allow this were used only to measure it: `docs/measuring.md` has the results.

## Limits

- Most of the scam messages are in English, from India, the UK and the US. The Arabic ones are fewer,
  and most were made by a generator.
- Like any such model it can be wrong with no clear reason. That is why it counts for so little, and why the result says it is
  "a statistical estimate".

## Building it again

```bash
node scripts/model/features.js rows.json messages.jsonl   # one {"t": message, "y": 1 or 0, "lang": "English"} per line, "w" for its own weight
python3 -I scripts/model/build.py rows.json               # writes the numbers into src/engine/model.js
# The Arabic table is trained apart, with the same commands and "ar" at the end:
node scripts/model/features.js rows-ar.json messages.jsonl ar && python3 -I scripts/model/build.py rows-ar.json ar
npm test && npm run measure
```
