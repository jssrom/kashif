# Measuring Kashif on real messages

The tuned test set (`tests/corpus.js`) is what the rules are adjusted against, so a perfect result there says little
about real life. This page records a measurement on messages other people collected.

## Collections used

Used for measuring and for learning common wordings, and some of them for training the small model ([model.md](model.md)). None of their messages are copied into this repository.

| Collection | What it holds |
|---|---|
| [reportsmishing/Smishing-Dataset-IMC25](https://github.com/reportsmishing/Smishing-Dataset-IMC25) (CC BY 4.0) | Real reported scam texts in many languages; links and names are masked |
| [KhalidAlsantali/Arabic-SMS-Spam-Data](https://github.com/KhalidAlsantali/Arabic-SMS-Spam-Data) (GPL-3.0) | Real Arabic messages, ordinary and spam (many are shop adverts) |
| [ummaysuzana/Bangla-sms-dataset](https://github.com/ummaysuzana/Bangla-sms-dataset) | Bengali messages (ordinary ones used) |
| [SubhanshuWalia/Spam_Ham](https://github.com/SubhanshuWalia/Spam_Ham) | Hindi messages (ordinary ones used) |
| [alzh0/fatin](https://github.com/alzh0/fatin) (MIT) | Arabic messages, scams and ordinary: some written by people, most by a generator (counted apart) |
| [nahuelsantos/scamdb](https://github.com/nahuelsantos/scamdb) (data CC BY 4.0) | Arabic scams and ordinary messages from Egypt, Saudi Arabia and the UAE |
| [arabic-scam-messages](https://huggingface.co/datasets/arabic-safe-messages/arabic-scam-messages) (CC BY 4.0), [arabic-spam-sample-dataset](https://huggingface.co/datasets/Abdullah1Hizam/arabic-spam-sample-dataset) (MIT) | Arabic messages, nearly all by a generator |
| [Smishing reports and spam texts from the Philippines](https://github.com/AGR-Yes/ScamMessagesPhilippines), [Tagalog-SMS and PH Spam](https://github.com/javecilla/OopsScam) (CC0, CC BY 4.0), [Filipino Spam SMS](https://github.com/Yissuh/Filipino-Spam-SMS-Detection-Model) (BSD-3), [Scamba](https://github.com/id-Nick010/scamba-app-transformer-model-trainer) | Filipino and Taglish: texts people received, real notices and adverts, and some of unstated origin |
| [Muhafiz AI](https://github.com/saifkhandev/Muhafiz-AI) (MIT), [Roman Urdu Phishing SMS](https://doi.org/10.5281/zenodo.21810885) (CC BY 4.0), [scam-sms-pk](https://huggingface.co/datasets/freakingjerry/scam-sms-pk) (CC BY 4.0), [Pak-Spam-Guard](https://github.com/Izazaqsa/Pak-Spam-Guard) | Urdu and Roman Urdu, of unstated origin or made by a generator |
| [scam_ham_india_14_languages](https://huggingface.co/datasets/anmolshrivastav/scam_ham_india_14_languages) (MIT), [indian-scam-sms-synthetic](https://huggingface.co/datasets/Ridham115/indian-scam-sms-synthetic-audited) (CC BY 4.0) | Hindi, Hinglish and Bengali made by a generator |
| [Bengali SMS Smishing](https://huggingface.co/datasets/shariul-islam/bengali-sms-smishing-dataset) (MIT), BangalaBarta | Bengali and Banglish; how the messages were collected is not stated |
| UCI SMS Spam Collection | English messages (ordinary ones used) |
| [mirmueezakhtar/pk-sms-scam-detector](https://github.com/mirmueezakhtar/pk-sms-scam-detector), [KhangTran69/sms-spam-detector](https://github.com/KhangTran69/sms-spam-detector) | Messages written by their authors in Urdu, Roman Urdu, English and Filipino (counted separately) |

## Method

1. Duplicates are removed, and messages are split in two halves by a hash of their text.
2. The rules learn only from the first half. The second half is measured once, at the end.
3. Masked links become `https://link-site.com/x`, an ordinary-looking address. Real scam links often look worse, so
   real results with the original links may be better.

## Result (December 2026, second half only)

| | 0.15.1 | 0.16.0 | 0.17.0 |
|---|---|---|---|
| Real scam texts, English | 1,589 of 6,166 (26%) | 2,650 of 6,166 (43%) | 3,890 of 6,166 (63%) |
| Real scam texts, Hindi, Urdu, Filipino, Bengali | 6 of 140 (4%) | 31 of 140 (22%) | 50 of 140 (36%) |
| Real spam and scam texts, Arabic | 46 of 106 (43%) | 50 of 106 (47%) | 51 of 106 (48%) |
| Written by other authors, scams | 145 of 251 (58%) | 201 of 251 (80%) | 215 of 251 (86%) |
| Real ordinary messages wrongly flagged | 10 of 3,910 (0.3%) | 11 of 3,910 (0.3%) | 14 of 3,910 (0.4%) |
| Written by other authors, ordinary, wrongly flagged | 12 of 263 (4.6%) | 5 of 263 (1.9%) | 10 of 263 (3.8%) |

## Arabic (December 2026, after 0.17.0)

The Arabic row above mixes scams with shop adverts, which that collection also calls spam, so it says little about scams.
This second measurement has more Arabic messages and counts adverts apart. Everything was learned from one half; the other half
is shown here.

| Arabic, second half only | 0.17.0 | 0.18.0 |
|---|---|---|
| Scams people really received | 23 of 38 (61%) | 29 of 38 (76%) |
| Scams written by other authors | 208 of 294 (71%) | 241 of 294 (82%) |
| Scams made by a generator | 1,544 of 1,689 (91%) | 1,609 of 1,689 (95%) |
| Real ordinary messages wrongly flagged | 8 of 136 (6%) | 6 of 136 (4%) |
| Ordinary messages written by other authors, wrongly flagged | 8 of 130 (6%) | 5 of 130 (4%) |
| Ordinary messages made by a generator, wrongly flagged | 402 of 1,989 (20%) | 153 of 1,989 (8%) |
| Real shop adverts flagged | 31 of 65 (48%) | 21 of 65 (32%) |

- 38 real scams are few: one message is 2.6 points. More real Arabic reports are what is needed most.
- The second half was measured twice: once before the false alarms were worked on, once after. Only totals were read, never its
  messages. The kinds of scam to work on were chosen after a look at misses in both halves; the wordings came from the first
  half only.
- On the first half, which the rules learned from, adverts are flagged 10% of the time and ordinary messages by other authors 2%.
  The gap to the second half shows how much is still particular to the messages seen.
- The other languages give the same results as 0.17.0: Arabic has its own table in the model, so what is learned there does not touch them.

## Hindi, Urdu, Bengali and Filipino (December 2026, after 0.18.0)

Messages in each language's own letters and in Latin letters. Similar messages were kept in the same half. The wordings were
learned from one half; the other half is shown here, measured once.

| Second half only | 0.18.0 | 0.19.0 |
|---|---|---|
| Filipino, scam texts people received | 149 of 335 (44%) | 244 of 335 (73%) |
| Filipino, all scams | 386 of 709 (54%) | 540 of 709 (76%) |
| Bengali, all scams | 650 of 1,077 (60%) | 858 of 1,077 (80%) |
| Urdu, all scams | 586 of 793 (74%) | 706 of 793 (89%) |
| Hindi, all scams | 745 of 1,001 (74%) | 811 of 1,001 (81%) |
| Filipino, ordinary messages wrongly flagged | 93 of 1,351 (7%) | 97 of 1,351 (7%) |
| Bengali, ordinary messages wrongly flagged | 4 of 2,095 (0.2%) | 6 of 2,095 (0.3%) |
| Urdu, ordinary messages wrongly flagged | 47 of 1,225 (4%) | 52 of 1,225 (4%) |
| Hindi, ordinary messages wrongly flagged | 52 of 1,364 (4%) | 49 of 1,364 (4%) |
| Bengali adverts flagged | 365 of 1,508 (24%) | 164 of 1,508 (11%) |
| Filipino adverts flagged | 109 of 394 (28%) | 109 of 394 (28%) |

- **Only Filipino has many real scam texts (335 of 709).** In the second half there are 41 real scams in Hindi (17 caught, no change), 26 in Urdu
  (19 caught, from 16) and 4 in Bengali (none caught). The rest were made by a generator or their origin is not stated.
- Samples of all the messages were looked at while the collections were being cleaned, so the second half is not fully unseen.
- Many of the Filipino and Bengali texts are invitations to casinos and betting. They are called suspicious because a stranger sends
  a link and asks for a deposit; not every such site is known to be a fraud.
- On the second halves of the older sets, Arabic did not change (1,879 of 2,021), and English went from 3,890 to 3,924 of 6,166.

## Limits

- Scammers send the same text many times with small changes, so some messages in the second half resemble ones in the first.
  The gain from the small model may be smaller on scams of a new kind.
- On 30 new Gulf scams and 40 ordinary messages written for this check, the model by itself found no extra scams: 0.16.0 and this
  version with the model both caught 23. It made more of them "most likely a scam" (15, from 11).

- The collections contain mislabelled items: adverts, real bank notices and fragments counted as scams. 100% is not reachable.
- "Hello, how are you?" from a stranger is in the scam collections too. Kashif cannot judge such a message from its text.
- Most of the English texts come from India, the UK and the US, not the Gulf. The sealed set of real Gulf reports
  (`tests/blind.js`) is still needed.
