# Measuring Kashif on real messages

The tuned test set (`tests/corpus.js`) is what the rules are adjusted against, so a perfect result there says little
about real life. This page records a measurement on messages other people collected.

## Collections used

Used for measuring and for learning common wordings. None of their messages are copied into this repository.

| Collection | What it holds |
|---|---|
| [reportsmishing/Smishing-Dataset-IMC25](https://github.com/reportsmishing/Smishing-Dataset-IMC25) (CC BY 4.0) | Real reported scam texts in many languages; links and names are masked |
| [KhalidAlsantali/Arabic-SMS-Spam-Data](https://github.com/KhalidAlsantali/Arabic-SMS-Spam-Data) (GPL-3.0) | Real Arabic messages, ordinary and spam (many are shop adverts) |
| [ummaysuzana/Bangla-sms-dataset](https://github.com/ummaysuzana/Bangla-sms-dataset) | Bengali messages (ordinary ones used) |
| [SubhanshuWalia/Spam_Ham](https://github.com/SubhanshuWalia/Spam_Ham) | Hindi messages (ordinary ones used) |
| UCI SMS Spam Collection | English messages (ordinary ones used) |
| [mirmueezakhtar/pk-sms-scam-detector](https://github.com/mirmueezakhtar/pk-sms-scam-detector), [KhangTran69/sms-spam-detector](https://github.com/KhangTran69/sms-spam-detector) | Messages written by their authors in Urdu, Roman Urdu, English and Filipino (counted separately) |

## Method

1. Duplicates are removed, and messages are split in two halves by a hash of their text.
2. The rules learn only from the first half. The second half is measured once, at the end.
3. Masked links become `https://link-site.com/x`, an ordinary-looking address. Real scam links often look worse, so
   real results with the original links may be better.

## Result (December 2026, second half only)

| | 0.15.1 | Now |
|---|---|---|
| Real scam texts, English | 1,589 of 6,166 (26%) | 2,650 of 6,166 (43%) |
| Real scam texts, Hindi, Urdu, Filipino, Bengali | 6 of 140 (4%) | 31 of 140 (22%) |
| Real spam and scam texts, Arabic | 46 of 106 (43%) | 50 of 106 (47%) |
| Written by other authors, scams | 145 of 251 (58%) | 201 of 251 (80%) |
| Real ordinary messages wrongly flagged | 10 of 3,910 (0.3%) | 11 of 3,910 (0.3%) |
| Written by other authors, ordinary, wrongly flagged | 12 of 263 (4.6%) | 5 of 263 (1.9%) |

## Limits

- The collections contain mislabelled items: adverts, real bank notices and fragments counted as scams. 100% is not reachable.
- "Hello, how are you?" from a stranger is in the scam collections too. Kashif cannot judge such a message from its text.
- Most of the English texts come from India, the UK and the US, not the Gulf. The sealed set of real Gulf reports
  (`tests/blind.js`) is still needed.
