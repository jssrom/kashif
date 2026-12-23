// English versions of the guide pages (same slugs as guides-data.js). Example messages are
// invented: no real names, numbers or working links. tests/guides.test.js checks that Kashif
// flags every example.
module.exports = {
  "card-blocked": {
    title: "“Your card has been blocked” text — is it a scam?",
    h1: "“Your bank card has been blocked”",
    desc: "Got a message saying your bank card or account is blocked and asking you to tap a link? Here are the signs of a scam and what to do.",
    intro: "One of the most common scam texts in Oman and the Gulf: a message that looks like it comes from your bank says your card is blocked or your account is frozen, and asks you to update your details through a link within a short time.",
    example: "Dear customer, your card has been temporarily blocked for security reasons. Update your details within 24 hours to reactivate it: bank-secure-update.top/verify",
    signs: ["It scares you with a blocked card or account so you act without thinking.", "It asks you to update or reactivate through a link — banks don't do this by text.",
            "The link doesn't go to the bank's official website, even if it contains the bank's name.", "It sets a short deadline, such as “within 24 hours”."],
    todo: ["Don't tap the link and don't reply.", "Open your bank's own app, or call the number on the back of your card.", "Block the sender and delete the message."],
    faq: [["Do banks send links to update your details?", "No. Banks in Oman and the Gulf don't ask you to update details or enter card details through a link in an SMS or WhatsApp message."],
          ["The message came under the bank's name. Is it real?", "The sender name can be faked. What matters is what the message asks for and where the link really goes."]]
  },
  "parcel-delivery-fee": {
    title: "Parcel delivery fee text — post and courier scams",
    h1: "“Your parcel is on hold — pay the delivery fee”",
    desc: "A message says your parcel couldn't be delivered and asks for a small payment through a link? Here's how to tell it's a scam.",
    intro: "A message pretending to be the post office or a well-known courier says your parcel couldn't be delivered because of a missing address or an unpaid fee, and asks for a small payment through a link. The amount is small so it looks normal — the real target is your card details.",
    example: "Post: we could not deliver your parcel today because the address is incomplete. Pay the redelivery fee of 0.300 OMR here: post-redelivery.top/pay",
    signs: ["It asks for a small fee to release a parcel — often one you weren't expecting.", "It wants your full card details to pay a tiny amount.",
            "The link isn't the courier's official website.", "It doesn't mention your name or a real tracking number."],
    todo: ["Track your parcel in the courier's own app or website, not from the link.", "Never enter card details on a page you opened from a message.", "If you are expecting a parcel, contact the shop you bought from."],
    faq: [["Do couriers ask for fees by text?", "Real notices exist, but always check in the official app, not through the link. Being asked for full card details to pay a small amount is a strong scam sign."],
          ["I paid the small amount. What now?", "Call your bank straight away to block the card — the scammer wants your card details, not the small amount."]]
  },
  "traffic-fine-discount": {
    title: "“50% off your traffic fines” text — a scam",
    h1: "“A discount on your traffic fines”",
    desc: "Messages offering a big discount on traffic fines through a link. Royal Oman Police warned about them. Here are the signs and what to do.",
    intro: "In 2026 Royal Oman Police warned about messages and links claiming to offer up to 50% off traffic fines. Similar messages in the UAE, Kuwait and Saudi Arabia threaten extra fines if you don't pay at once.",
    example: "Limited-time offer: 50% discount on all your traffic fines. Pay now before the offer ends: traffic-fines-discount.top",
    signs: ["It offers a discount on fines through a link in a message.", "It rushes you with “limited time” or “before the offer ends”.",
            "The link isn't the police website or official app.", "It asks for card details to pay the fine."],
    todo: ["Pay fines only in the police app or on the official website.", "Real discounts are announced on official channels, not in a text with a link.", "Don't enter your card details in the link."],
    faq: [["Are there real discounts on fines?", "Sometimes official bodies announce reductions, but check them on the official website or app, and never pay through a link you received in a message."]]
  },
  "otp-code-request": {
    title: "Someone asks for the code you received — don't send it",
    h1: "“I sent you a code by mistake, please send it back”",
    desc: "A friend or a stranger asks for a verification code you received by text? This is the most common way WhatsApp and bank accounts are stolen.",
    intro: "You receive a code you didn't ask for, then a message from someone — maybe a friend whose account was stolen — saying they sent it to you by mistake and asking you to send it back. That code is the key to your account: whoever has it can take over your WhatsApp or bank account.",
    example: "Hi, sorry I sent a 6 digit code to your number by mistake, can you send it back to me? It's urgent",
    signs: ["It asks for a code you received, whatever the reason.", "It says the code was sent “by mistake”, “for a competition” or “to verify”.",
            "It rushes you, and sounds upset or friendlier than usual.", "It may come from a real friend's number whose account was stolen."],
    todo: ["Never send any code to anyone, even family or friends.", "Call your friend on the number you know to check.", "Turn on two-step verification in WhatsApp: Settings → Account → Two-step verification."],
    faq: [["I sent the code. What now?", "Register WhatsApp on your number again right away to get a new code, turn on two-step verification, and tell your contacts not to send money to any request from your account."]]
  },
  "whatsapp-photo-link-code": {
    title: "“I found your photo” and device-linking codes — WhatsApp takeover",
    h1: "“I found your photo here” or “Enter the linking code”",
    desc: "A message says someone found your photo and sends a link, or asks you to enter a device-linking code? This is how WhatsApp accounts are stolen without a password.",
    intro: "A trick that spread in 2026: a message from someone you know says “I found your photo” with a link. The page asks you to “verify”, then makes you enter a real WhatsApp linking code — which links the scammer's device to your account, so they can read your messages and photos while your phone works normally.",
    example: "Hey, I found your photo on this site, check it quickly: photo-view.top/x9",
    signs: ["A link with words like “I found your photo” or “is this you?”.", "A page asking you to “verify” or sign in to see the photo.",
            "A request to enter a linking code or scan a QR code.", "The message comes from a real friend, because their account was stolen first."],
    todo: ["Don't open the link and don't enter any linking code.", "Check linked devices in WhatsApp: Settings → Linked devices, and remove any you don't recognise.", "Turn on two-step verification, and tell your friend their account may be stolen."],
    faq: [["How do I know if my account is linked to another device?", "In WhatsApp: Settings → Linked devices. If you see a device or browser you don't recognise, tap it and log it out."]]
  },
  "prize-winner": {
    title: "“Congratulations, you've won” texts — prize and draw scams",
    h1: "“Congratulations, you won a prize in our draw”",
    desc: "A message says you won a prize, a car or money and asks for a fee or your details? Here's how to tell it's a scam.",
    intro: "Messages congratulating you on winning a draw you never entered, in the name of a telecom company, a shop or a bank, then asking for a “collection fee” or your card details “to transfer the prize”.",
    example: "Congratulations! Your number won a 5000 OMR prize in our customer draw. To claim it, pay the transfer fee of 5 OMR here: prize-claim.top",
    signs: ["You won a draw you never entered.", "It asks for a fee or card details to receive the prize.", "It rushes you before the prize “expires”.", "The link isn't the company's official website."],
    todo: ["No real prize asks you to pay a fee.", "Check any competition in the company's app or official accounts.", "Don't enter your card details."],
    faq: [["It's in the name of my own telecom company. Is it real?", "The company's name is used to convince you. A real competition is on the official app or website, and it won't ask you for a fee."]]
  },
  "task-job-scam": {
    title: "Work-from-home tasks and likes — job scams",
    h1: "“Work from home: earn daily by rating products”",
    desc: "A job offer on WhatsApp or Telegram paying daily for simple tasks or likes? Here's how this trick works.",
    intro: "You get an unexpected job offer: daily pay for simple tasks such as liking videos or rating products. At first they pay you small amounts so you trust them, then they ask for a deposit “to unlock tasks” or “to withdraw your earnings” — and your money is gone.",
    example: "Hello, we have a part-time job from home. Earn 20 to 50 OMR a day just by liking videos. Message me on WhatsApp to register",
    signs: ["A job you never applied for, with big pay for easy work.", "A request to move to WhatsApp or Telegram.", "A request to deposit money to start or to withdraw your earnings.", "Small first payments to win your trust."],
    todo: ["A real job never asks you to pay to start or to receive your salary.", "Don't move to chats with people you don't know.", "Apply for jobs on companies' official websites and well-known job platforms."],
    faq: [["They really paid me a small amount. Is it real?", "That is the trick: small payments convince you to deposit bigger amounts later. Stop and don't deposit anything."]]
  },
  "investment-guaranteed-profit": {
    title: "Guaranteed daily profits — trading and crypto scams",
    h1: "“Invest and earn 30% a week, guaranteed”",
    desc: "An investment, trading or crypto offer with guaranteed profits? Here are the signs of a scam and what to do.",
    intro: "Offers to invest in shares, crypto or gold that promise big, guaranteed profits — often starting with a friendly chat or a WhatsApp group full of “investors” showing their gains. Royal Oman Police and the UAE Ministry of Interior have warned about this many times.",
    example: "Guaranteed crypto trading opportunity, 30% profit every week with no risk. Start with only 100 OMR, message me on WhatsApp",
    signs: ["“Guaranteed” or “risk-free” profits.", "Very high returns in a short time.", "Pressure to start quickly before you “miss out”.", "An unlicensed platform, or a transfer to a personal account."],
    todo: ["There is no real investment with guaranteed profits. Don't transfer anything.", "Deal only with firms licensed by the financial regulator or the central bank.",
           "If you lost money, beware of “fund recovery” companies asking for fees — that's a second scam."],
    faq: [["I can see my profits on the platform. Is it real?", "Fake platforms show fake numbers. The real test: try to withdraw your money, and they will ask for fees or taxes first."]]
  },
  "new-number-relative": {
    title: "“This is my new number” asking for money — family impersonation",
    h1: "“Hi, it's me, this is my new number — I need money urgently”",
    desc: "A message from a new number claims to be your child or relative and asks for an urgent transfer? Call their old number first.",
    intro: "A message from an unknown number: “Hi mum, this is my new number, my phone broke.” Soon after, they ask for an urgent transfer to a friend's account or to pay a bill. With AI voice cloning, you may even get a voice note that sounds like your relative.",
    example: "Hi mum, this is my new number, my old phone broke. I need you to send me 300 OMR today, it's urgent, I'll pay you back tomorrow",
    signs: ["A new number claiming to be your relative.", "An urgent request to transfer money to someone else's account.", "A request not to call the old number or not to tell anyone.", "Excuses for not being able to talk on the phone."],
    todo: ["Call your relative on their old, known number before any transfer.", "Ask something only they would know, or agree an emergency password with your family.", "Don't transfer to an account of someone you don't know."],
    faq: [["The voice note sounds like my son. Is it him?", "Voices can now be copied from short clips posted online. Don't rely on the voice — call him on his known number."]]
  },
  "police-video-call": {
    title: "A “police” video call to verify you — official impersonation scam",
    h1: "“This is the police, we will verify you on a video call”",
    desc: "Royal Oman Police warned about scammers impersonating officials on video calls and asking for the code and ID card details.",
    intro: "In April 2026 Royal Oman Police warned about scammers impersonating officials on video calls. The caller says the call is part of an “electronic verification”, then sends a code to your phone and asks for it, along with your ID card details.",
    example: "This is the police department. An officer will verify your identity on a video call, please keep your ID card and the code you receive ready.",
    signs: ["An official body contacting you on a video call or WhatsApp to verify you.", "A request for a code you receive on your phone.", "A request for ID card or bank card details.", "Threats or anger if you refuse."],
    todo: ["Hang up. The police don't question you on a video call or ask for a code.", "Don't give any code or card details.", "If you want to check, call the police on their official number, and report the attempt."],
    faq: [["The caller wears a uniform with the police logo behind him. Is it real?", "Uniforms and logos are easy to fake on a video call. An official body never asks for a code you receive on your phone."]]
  },
  "update-bank-details": {
    title: "“Update your bank details” text — data update scam",
    h1: "“Please update your details to avoid account suspension”",
    desc: "A message asks you to update your bank or ID details through a link? Here's how to tell it's a scam.",
    intro: "A message that looks like it comes from your bank or a government body asks you to “update your details” or your “expired ID” through a link, or your account will be suspended. The page looks like the bank's and asks for your username, password and verification code.",
    example: "Alert: your details are not up to date. Please update your bank details through the following link to avoid suspension of your account: secure-banking-update.top",
    signs: ["A request to update details through a link.", "A threat to suspend your account.", "A page that asks for your password, then your verification code.", "The link isn't the bank's official domain."],
    todo: ["Update your details only in your bank's app or at a branch.", "Never sign in from a link in a message.", "If you entered your details, change your password and call your bank at once."],
    faq: [["Do banks ask customers to update their details?", "Yes, sometimes — but in the app or at a branch, never through a link in a message."]]
  },
  "points-expiry": {
    title: "“Your points expire today” text — rewards points scam",
    h1: "“Your reward points expire today — redeem them now”",
    desc: "A message says your reward points are about to expire and asks you to redeem them through a link? The target is your card details.",
    intro: "A message in the name of a telecom company, a bank or a loyalty programme says your points expire today and asks you to redeem them for a gift through a link. The page then asks for card details to pay a “delivery fee” for the gift.",
    example: "Reminder: your reward points expire today. Redeem your points now for valuable gifts here: rewards-points-redeem.top",
    signs: ["It rushes you with points expiring “today”.", "A link to redeem points outside the official app.", "Card details requested for a “free” gift.", "It doesn't mention your name or your real points balance."],
    todo: ["Check your points in the company's or bank's own app.", "Don't enter card details to receive a gift.", "Block the sender."],
    faq: [["Do points really expire?", "They can, but check in the official app. Redeeming points never needs your card details on a link."]]
  },
  "flight-refund": {
    title: "Flight refund text after a cancellation — a scam",
    h1: "“Your flight was cancelled — claim your refund here”",
    desc: "During the regional flight cancellations, fake messages and accounts offered ticket refunds. Here's how to protect yourself.",
    intro: "During the flight cancellations and airspace closures in the region in 2026, fake accounts replied to travellers in the name of airlines, and messages offered a “ticket refund” through a link or asked for booking and card details in a private message.",
    example: "Dear traveller, your flight has been cancelled due to the airspace closure. To get your ticket refund, enter your card details: airline-refunds.help/claim",
    signs: ["Card details requested “for a refund”.", "A support account asking for booking details in a private message.", "A link that isn't the airline's official website.", "A fee to “speed up” the refund."],
    todo: ["Handle cancellations and refunds only in the airline's app or official website.", "Don't send booking or card details in private messages.", "A real refund goes back to the same card without you entering its details again."],
    faq: [["An account with the airline's name replied to me on X. Is it official?", "Check the verification badge and that the account is the one listed on the airline's website. Official accounts don't ask for card details in private messages."]]
  },
  "customs-hold": {
    title: "“Your parcel is held at customs” text — customs fee scam",
    h1: "“Your parcel is held — pay the customs fee”",
    desc: "A message says your parcel is held at customs and asks for a fee or a “tariff classification” through a link? Abu Dhabi Customs warned about it.",
    intro: "Abu Dhabi Customs warned about a fraudulent message titled “Official Customs Hold Notice – Customs Tariff Classification Required”. Similar messages say your parcel is held and ask for a fee through a link within a short deadline.",
    example: "Customs notice: your parcel is on hold pending payment of customs duty of 1.200 OMR within 24 hours: customs-pay.top",
    signs: ["A held parcel you didn't know about.", "A fee through a link with a short deadline.", "Complicated official terms to convince you.", "A link that isn't customs' or the courier's."],
    todo: ["Check the parcel in the courier's app or on the official customs website.", "Don't pay through a link you received in a message.", "If you are expecting a parcel, contact the shop you bought from."],
    faq: [["Are real customs fees charged?", "Yes, but they are paid through the courier or the official platform, and they appear in your account there."]]
  },
  "digital-id-approve": {
    title: "Approving a request in a digital ID app (Nafath, Absher, UAE PASS) — a scam",
    h1: "“Approve the request in the app and choose the number”",
    desc: "Someone asks you to approve a notification in your digital ID app or choose a number in it? Never approve a request you didn't start yourself.",
    intro: "Someone calls or messages you saying they will pay you support or compensation, and asks you to approve a notification in your digital ID app or choose the number shown. With that approval, the scammer signs in to your government or bank services in your name.",
    example: "To receive your refund, approve the request in UAE Pass and select the number shown on screen.",
    signs: ["Someone else asks you to approve a request in the app.", "A request to choose or read out a number shown to you.", "A promise of support, compensation or a refund.", "A sign-in notification you didn't start."],
    todo: ["Never approve a request you didn't start yourself.", "Decline the request in the app and change your password if needed.", "Official bodies never ask you to sign in or approve on someone's behalf."],
    faq: [["I approved the request. What now?", "Sign out of all devices in the app, change your password, and contact the app's provider and your bank at once."]]
  },
  "fake-charity": {
    title: "A donation request to a personal account or unofficial link — fake charity and online begging",
    h1: "“A family in need: donate anything to this account”",
    desc: "A message asks for an urgent donation to a person's account or through an unofficial link? These are the signs of fake charity, and how to give safely.",
    intro: "Moving donation appeals multiply in Ramadan and at Eid: a patient needing treatment, a family in need, a relief campaign, with a personal account number or a link. Every Ramadan, UAE authorities warn about fake fundraising that asks for transfers to unknown accounts, and in Ramadan 2026 they warned that AI is being used to make fake stories and moving recordings.",
    example: "Urgent appeal: a family needs help with medical bills. Donate now to this personal account, any amount helps, before tonight: charity-help-now.top",
    signs: ["The money goes to a person's account, not a licensed charity.", "A moving story with photos or recordings that can't be checked.",
            "Urgency: “before tonight” or “the case is critical”.", "A link that isn't a known charity's website."],
    todo: ["Give only through licensed charities, their apps and their official websites.", "Don't transfer to a stranger's account, however moving the story.", "Report the message: collecting donations without a licence is illegal in the Gulf."],
    faq: [["How do I know a charity is real?", "Look it up yourself on the website of the government body for charities in your country, and give from its own website or app, not from a link in a message."],
          ["A friend sent it to me. Is it safe?", "Friends forward these in good faith. What matters is where the money goes: if it's a personal account or an unofficial link, don't transfer."]]
  },
  "instant-loan": {
    title: "An instant loan with no guarantor, for a fee up front — loan scams",
    h1: "“Instant loan, no guarantor: just pay the processing fee”",
    desc: "An ad or message offers an instant loan with no conditions and asks for a fee before paying it out? These are the signs of loan scams and blackmailing loan apps.",
    intro: "In October 2026, the Royal Oman Police warned about a wave of “instant loan” ads targeting expatriates in their own languages. The scammer may first transfer a small amount to win trust, then ask for fee after fee (processing, insurance, verification) and the loan never arrives. Some fake loan apps also take your contacts and photos, then use them for blackmail.",
    example: "Instant loan up to 5000 OMR, no guarantor, no salary transfer, approved in minutes. Just pay the 15 OMR processing fee here: fast-loan-om.top",
    signs: ["A loan with no guarantor, no salary transfer and no papers, approved in minutes.", "A fee before the loan is paid: processing, insurance or verification.",
            "An app from a link, not the app store, that wants your contacts and photos.", "Talking on WhatsApp instead of at a bank branch or in a bank's app."],
    todo: ["Borrow only from a bank or lender licensed by your country's central bank.", "Never pay a fee up front to get a loan.", "Don't install a loan app from a link, and never give an app access to your contacts."],
    faq: [["They sent me a small amount first. Are they serious?", "That is the trick itself: the small amount wins your trust before bigger fees are asked for. Stop and pay nothing."],
          ["A loan app threatens to send my photos to my contacts. What do I do?", "Don't pay or negotiate. Keep the messages, remove the app's permissions, and report it to the police at once. See the blackmail guide."]]
  },
  "blackmail": {
    title: "A threat to publish your photos or videos unless you pay — online blackmail",
    h1: "“I have your photos: pay, or your family sees them”",
    desc: "Someone threatens to share photos, videos or chats unless you pay? Don't pay and don't reply. Here is what to do now.",
    intro: "In September 2026, the Royal Oman Police warned about online blackmail: the blackmailer gets private photos, videos or information through a fake account, a hacked account or old leaked data, then demands money or more pictures. The police advised not to reply to or negotiate with blackmailers, because replying encourages more demands, and to keep the evidence and report it.",
    example: "I have your private photos and videos. Send 500 USD within 24 hours or I will share them with all your friends and family",
    signs: ["A threat to send photos, videos or chats to your family or friends.", "A short deadline to pay: “within 24 hours”.",
            "A new or unknown account, or a friend's account acting strangely.", "Payment asked in a way that can't be traced or reversed."],
    todo: ["Don't pay or negotiate: paying doesn't stop a blackmailer, it encourages them.", "Keep the evidence (messages, account names and numbers), then block them.", "Report it to the police or your country's cybercrime unit; reports are handled confidentially."],
    faq: [["Will they really publish the photos if I don't pay?", "Many blackmailers have nothing at all and are guessing. And one who has photos and gets paid comes back for more. Safety lies in reporting, not paying."],
          ["I'm afraid of the shame if I report it", "The police handle blackmail reports confidentially, and the blackmailer is the one committing the crime. The sooner you report, the sooner they can be stopped."]]
  },
  "hajj-umrah-offer": {
    title: "A cheap Hajj or Umrah offer with a deposit up front — fake pilgrimage campaigns",
    h1: "“Special Hajj price, limited seats: transfer the deposit now”",
    desc: "A cheap Hajj or Umrah ad asks you to transfer a deposit to an account or link? The Ministry of Hajj and Umrah warns: Hajj only with an official permit.",
    intro: "Every season, Saudi Arabia's Ministry of Hajj and Umrah warns about fake Hajj campaigns offering tempting prices and visas. It says Hajj is only possible with an official Hajj visa or permit, that the Nusuk platform is the official channel for pilgrims from abroad to book Hajj packages, and that citizens and residents inside the Kingdom book through Nusuk Masar and the Nusuk app. In 2026, Dubai Police warned about fake Hajj campaigns on social media, and fake copies of Nusuk were reported.",
    example: "Special Hajj package for 900 OMR including visa and hotel next to the Haram. Limited seats, book now by transferring the deposit: hajj-offer-1448.top",
    signs: ["A price far below normal, with a “hotel next to the Haram”.", "“Limited seats” to rush you into paying a deposit.",
            "A transfer to a person's or office's account, not a booking on the official platform.", "A Hajj visa promised by someone other than the official body, or Hajj on another visa."],
    todo: ["Book Hajj only through Nusuk or your country's official Hajj authority.", "Check that the agency is licensed by the official body before paying anything.", "Never go for Hajj without an official Hajj visa or permit, and never transfer to an account from an ad."],
    faq: [["Can I perform Hajj on a visit or tourist visa?", "No. The Ministry of Hajj and Umrah says only an official Hajj visa or permit is accepted, and anyone who breaks the rules faces penalties."],
          ["How do I know a booking site is the real Nusuk?", "Type Nusuk's address yourself in the browser or install its app from the store, and don't open links from ads or WhatsApp messages."]]
  },
  "utility-disconnection": {
    title: "“Your power will be cut today, pay now” — electricity and water bill scams",
    h1: "“Your bill is unpaid: your power will be cut tonight”",
    desc: "A message says your electricity or water will be cut today unless you pay through a link? Here's how to tell it's a scam and check your bill.",
    intro: "Messages pretending to be from the electricity or water company: an overdue bill, the service cut “tonight” or “within two hours”, and a link to pay or a number to call. Kuwait's Ministry of Electricity and Water warned about fraudulent text messages in November 2025, and Dubai Electricity and Water Authority asks customers to pay only through its official channels and to check the sender.",
    example: "Dear customer, your electricity bill is unpaid and your power will be disconnected today at 9 pm. Pay now to avoid disconnection: electric-bill-pay.top",
    signs: ["A threat to cut your electricity or water within hours.", "A payment link that isn't the utility's official website.",
            "A personal mobile number “for urgent contact”.", "A generic greeting without your name or account number."],
    todo: ["Open the utility's app or official website yourself and check your bill.", "Pay only through official channels, never through a link in a message.", "Don't call the number in the message, and block the sender."],
    faq: [["Do utilities send messages about bills?", "Yes, they send reminders, but a real one doesn't ask you to pay through a strange link or threaten to cut you off within hours. Always check in the official app."]]
  }
};
