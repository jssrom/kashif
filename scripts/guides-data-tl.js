// Filipino versions of the guide pages: a draft waiting for a native speaker's review (issue #9).
// Same slugs as guides-data.js. The example messages stay in English, as most Gulf scam texts reach Filipino readers that way.
const EN = require("./guides-data-en.js");
const g = (slug, o) => Object.assign({ example: EN[slug].example }, o);

module.exports = {
  "card-blocked": g("card-blocked", {
    title: "Text na “Na-block ang card mo”: scam ba ito?",
    h1: "“Na-block ang iyong bank card”",
    desc: "May mensaheng nagsasabing na-block ang bank card o account mo at pinapapindot ka ng link? Narito ang mga palatandaan ng scam at ang dapat gawin.",
    intro: "Isa sa pinakakaraniwang scam na text sa Oman at sa Gulf: isang mensaheng mukhang galing sa bangko mo ang nagsasabing na-block ang card mo o na-freeze ang account mo, at pinapa-update ang detalye mo sa isang link sa maikling oras.",
    signs: ["Tinatakot ka nito na na-block ang card o account para kumilos ka nang hindi nag-iisip.", "Pinapa-update o pinapa-reactivate ka sa link: hindi ito ginagawa ng bangko sa text.",
            "Hindi napupunta ang link sa opisyal na website ng bangko, kahit may pangalan pa ng bangko.", "Nagbibigay ito ng maikling deadline, gaya ng “sa loob ng 24 oras”."],
    todo: ["Huwag pindutin ang link at huwag sumagot.", "Buksan ang sariling app ng bangko mo, o tawagan ang numero sa likod ng card mo.", "I-block ang nagpadala at burahin ang mensahe."],
    faq: [["Nagpapadala ba ng link ang bangko para i-update ang detalye mo?", "Hindi. Hindi humihingi ang mga bangko sa Oman at sa Gulf ng detalye o card details sa link sa SMS o WhatsApp."],
          ["Galing sa pangalan ng bangko ang mensahe. Totoo ba ito?", "Napepeke ang pangalan ng nagpadala. Ang mahalaga ay kung ano ang hinihingi ng mensahe at kung saan talaga napupunta ang link."]]
  }),
  "parcel-delivery-fee": g("parcel-delivery-fee", {
    title: "Text tungkol sa delivery fee ng parcel: scam sa post at courier",
    h1: "“Naka-hold ang parcel mo: bayaran ang delivery fee”",
    desc: "Sinasabi ng mensahe na hindi maihatid ang parcel mo at humihingi ng maliit na bayad sa link? Ganito malalaman na scam ito.",
    intro: "Isang mensaheng nagpapanggap na post office o kilalang courier ang nagsasabing hindi naihatid ang parcel mo dahil kulang ang address o may hindi pa bayad, at humihingi ng maliit na bayad sa link. Maliit ang halaga para magmukhang normal: ang totoong target ay ang card details mo.",
    signs: ["Humihingi ng maliit na bayad para mailabas ang parcel, madalas na parcel na hindi mo hinihintay.", "Hinihingi ang buong card details para sa maliit na halaga.",
            "Hindi opisyal na website ng courier ang link.", "Wala ang pangalan mo o isang totoong tracking number."],
    todo: ["I-track ang parcel sa sariling app o website ng courier, hindi sa link.", "Huwag kailanman ilagay ang card details sa pahinang binuksan mo mula sa mensahe.", "Kung may hinihintay kang parcel, kontakin ang tindahang binilhan mo."],
    faq: [["Humihingi ba ng bayad ang courier sa text?", "May totoong abiso, pero laging tingnan sa opisyal na app, hindi sa link. Kapag hinihingi ang buong card details para sa maliit na halaga, malakas na palatandaan iyon ng scam."],
          ["Nabayaran ko na ang maliit na halaga. Ano na?", "Tawagan agad ang bangko para i-block ang card: ang card details mo ang gusto ng scammer, hindi ang maliit na halaga."]]
  }),
  "traffic-fine-discount": g("traffic-fine-discount", {
    title: "Text na “50% off sa traffic fines mo”: scam",
    h1: "“May discount ang traffic fines mo”",
    desc: "Mga mensaheng nag-aalok ng malaking discount sa traffic fines sa isang link. Nagbabala na ang Royal Oman Police tungkol dito. Narito ang mga palatandaan at ang dapat gawin.",
    intro: "Noong 2026, nagbabala ang Royal Oman Police tungkol sa mga mensahe at link na nag-aalok umano ng hanggang 50% off sa traffic fines. Sa UAE, Kuwait at Saudi Arabia, may katulad na mensaheng nagbabanta ng dagdag na multa kapag hindi ka nagbayad agad.",
    signs: ["Nag-aalok ng discount sa multa sa link sa mensahe.", "Minamadali ka gamit ang “limited time” o “bago matapos ang alok”.",
            "Hindi website ng pulis o opisyal na app ang link.", "Hinihingi ang card details para bayaran ang multa."],
    todo: ["Magbayad ng multa sa app ng pulis o sa opisyal na website lang.", "Ang totoong discount ay inaanunsyo sa opisyal na channel, hindi sa text na may link.", "Huwag ilagay ang card details mo sa link."],
    faq: [["May totoong discount ba sa multa?", "Minsan nag-aanunsyo ng bawas ang mga opisyal na ahensya, pero tingnan ito sa opisyal na website o app, at huwag kailanman magbayad sa link na natanggap mo sa mensahe."]]
  }),
  "otp-code-request": g("otp-code-request", {
    title: "May humihingi ng code na natanggap mo: huwag itong ipadala",
    h1: "“Napadala ko sa iyo ang code nang hindi sinasadya, pakibalik”",
    desc: "May kaibigan o estrangherong humihingi ng verification code na natanggap mo sa text? Ito ang pinakakaraniwang paraan ng pagnanakaw ng WhatsApp at bank account.",
    intro: "Nakatanggap ka ng code na hindi mo hiningi, tapos may mensahe mula sa isang tao, baka kaibigang nanakaw ang account, na nagsasabing napadala niya ito sa iyo nang hindi sinasadya at pinapabalik. Ang code na iyon ang susi ng account mo: ang may hawak nito ay makukuha ang WhatsApp o bank account mo.",
    signs: ["Humihingi ng code na natanggap mo, anuman ang dahilan.", "Sinasabing napadala ang code “nang hindi sinasadya”, “para sa paligsahan” o “para mag-verify”.",
            "Minamadali ka, at parang mas balisa o mas palakaibigan kaysa karaniwan.", "Puwedeng galing sa numero ng totoong kaibigan na nanakaw ang account."],
    todo: ["Huwag kailanman ipadala ang kahit anong code kaninuman, kahit sa pamilya o kaibigan.", "Tawagan ang kaibigan mo sa numerong alam mo para makasiguro.", "I-on ang two-step verification sa WhatsApp: Settings → Account → Two-step verification."],
    faq: [["Naipadala ko ang code. Ano na?", "I-register agad ulit ang WhatsApp sa numero mo para makakuha ng bagong code, i-on ang two-step verification, at sabihan ang mga contact mo na huwag magpadala ng pera sa kahit anong hiling mula sa account mo."]]
  }),
  "whatsapp-photo-link-code": g("whatsapp-photo-link-code", {
    title: "“Nakita ko ang litrato mo” at mga device-linking code: pag-agaw ng WhatsApp",
    h1: "“Nakita ko rito ang litrato mo” o “Ilagay ang linking code”",
    desc: "Sinasabi ng mensahe na may nakakita ng litrato mo at nagpapadala ng link, o pinapalagay ka ng device-linking code? Ganito nanakaw ang WhatsApp account nang walang password.",
    intro: "Isang modus na kumalat noong 2026: mensahe mula sa kakilala na “Nakita ko ang litrato mo” na may link. Pinapa-“verify” ka ng pahina, tapos pinapalagay ka ng totoong WhatsApp linking code, na nagkakabit sa device ng scammer sa account mo, kaya nababasa niya ang mga mensahe at litrato mo habang normal na gumagana ang phone mo.",
    signs: ["Link na may mga salitang “Nakita ko ang litrato mo” o “ikaw ba ito?”.", "Pahinang pinapa-“verify” o pinapa-sign in ka para makita ang litrato.",
            "Hiling na maglagay ng linking code o mag-scan ng QR code.", "Galing sa totoong kaibigan ang mensahe, dahil nanakaw muna ang account niya."],
    todo: ["Huwag buksan ang link at huwag maglagay ng kahit anong linking code.", "Tingnan ang mga naka-link na device sa WhatsApp: Settings → Linked devices, at alisin ang hindi mo kilala.", "I-on ang two-step verification, at sabihan ang kaibigan mo na baka nanakaw ang account niya."],
    faq: [["Paano ko malalaman kung naka-link ang account ko sa ibang device?", "Sa WhatsApp: Settings → Linked devices. Kung may device o browser na hindi mo kilala, pindutin ito at i-log out."]]
  }),
  "prize-winner": g("prize-winner", {
    title: "Text na “Congratulations, nanalo ka”: scam sa premyo at raffle",
    h1: "“Congratulations, nanalo ka ng premyo sa aming raffle”",
    desc: "Sinasabi ng mensahe na nanalo ka ng premyo, kotse o pera at humihingi ng bayad o detalye mo? Ganito malalaman na scam ito.",
    intro: "Mga mensaheng bumabati sa pagkapanalo mo sa raffle na hindi mo sinalihan, sa pangalan ng telecom company, tindahan o bangko, tapos humihingi ng “collection fee” o ng card details mo “para mailipat ang premyo”.",
    signs: ["Nanalo ka sa raffle na hindi mo sinalihan.", "Humihingi ng bayad o card details para matanggap ang premyo.",
            "Minamadali ka bago “mag-expire” ang premyo.", "Hindi opisyal na website ng kompanya ang link."],
    todo: ["Walang totoong premyong pinagbabayad ka.", "Tingnan ang kahit anong paligsahan sa app o opisyal na account ng kompanya.", "Huwag ilagay ang card details mo."],
    faq: [["Nasa pangalan ito ng sarili kong telecom company. Totoo ba?", "Ginagamit ang pangalan ng kompanya para mapaniwala ka. Ang totoong paligsahan ay nasa opisyal na app o website, at hindi ka nito pagbabayarin."]]
  }),
  "task-job-scam": g("task-job-scam", {
    title: "Work-from-home na tasks at likes: scam sa trabaho",
    h1: "“Work from home: kumita araw-araw sa pag-rate ng produkto”",
    desc: "Alok na trabaho sa WhatsApp o Telegram na nagbabayad araw-araw para sa simpleng tasks o likes? Ganito gumagana ang modus.",
    intro: "Bigla kang inalok ng trabaho: arawang bayad para sa simpleng tasks gaya ng pag-like ng video o pag-rate ng produkto. Sa simula binabayaran ka ng maliit para magtiwala ka, tapos pinapadeposito ka “para ma-unlock ang tasks” o “para ma-withdraw ang kita mo”, at nawawala ang pera mo.",
    signs: ["Trabahong hindi mo inaplayan, malaki ang bayad sa madaling gawain.", "Pinapalipat ka sa WhatsApp o Telegram.",
            "Pinapadeposito ka para makapagsimula o ma-withdraw ang kita mo.", "Maliliit na unang bayad para makuha ang tiwala mo."],
    todo: ["Hindi ka kailanman pagbabayarin ng totoong trabaho para makapagsimula o matanggap ang sahod mo.", "Huwag lumipat sa chat kasama ang mga taong hindi mo kilala.", "Mag-apply sa opisyal na website ng kompanya at sa mga kilalang job platform."],
    faq: [["Talagang binayaran nila ako ng maliit. Totoo ba ito?", "Iyan mismo ang modus: kinukumbinsi ka ng maliliit na bayad na magdeposito ng mas malaki pagkatapos. Tumigil at huwag magdeposito ng kahit ano."]]
  }),
  "investment-guaranteed-profit": g("investment-guaranteed-profit", {
    title: "Garantisadong kita araw-araw: scam sa trading at crypto",
    h1: "“Mag-invest at kumita ng 30% kada linggo, garantisado”",
    desc: "Alok na investment, trading o crypto na may garantisadong kita? Narito ang mga palatandaan ng scam at ang dapat gawin.",
    intro: "Mga alok na mag-invest sa shares, crypto o ginto na nangangako ng malaki at garantisadong kita: madalas nagsisimula sa palakaibigang chat o sa WhatsApp group na puno ng “investor” na nagpapakita ng kita nila. Ilang beses nang nagbabala ang Royal Oman Police at ang UAE Ministry of Interior tungkol dito.",
    signs: ["Kitang “garantisado” o “walang risk”.", "Napakataas na kita sa maikling panahon.",
            "Pinipilit kang magsimula agad bago ka “maiwan”.", "Platform na walang lisensya, o paglilipat sa personal na account."],
    todo: ["Walang totoong investment na may garantisadong kita. Huwag maglipat ng kahit ano.", "Makipag-transaksyon lang sa mga kompanyang may lisensya mula sa financial regulator o central bank.", "Kung nawalan ka ng pera, mag-ingat sa mga “fund recovery” na kompanyang humihingi ng bayad: pangalawang scam iyon."],
    faq: [["Nakikita ko ang kita ko sa platform. Totoo ba ito?", "Pekeng numero ang ipinapakita ng pekeng platform. Ang totoong pagsubok: subukang i-withdraw ang pera mo, at hihingan ka muna nila ng bayad o tax."]]
  }),
  "new-number-relative": g("new-number-relative", {
    title: "“Ito ang bago kong numero” at humihingi ng pera: pagpapanggap na kamag-anak",
    h1: "“Hi, ako ito, bago kong numero ito: kailangan ko ng pera agad”",
    desc: "May mensahe mula sa bagong numero na nagsasabing anak o kamag-anak mo ito at humihingi ng agarang padala? Tawagan muna ang lumang numero niya.",
    intro: "Mensahe mula sa hindi kilalang numero: “Hi ma, bago kong numero ito, nasira ang phone ko.” Maya-maya, humihingi ng agarang padala sa account ng kaibigan o pambayad ng bill. Dahil sa AI na gumagaya ng boses, puwede ka pang makatanggap ng voice note na kaboses ng kamag-anak mo.",
    signs: ["Bagong numero na nagsasabing kamag-anak mo.", "Agarang hiling na magpadala ng pera sa account ng ibang tao.",
            "Pinapakiusapan kang huwag tawagan ang lumang numero o huwag sabihin kaninuman.", "Mga dahilan kung bakit hindi siya makausap sa telepono."],
    todo: ["Tawagan ang kamag-anak mo sa luma at kilala niyang numero bago magpadala.", "Magtanong ng bagay na siya lang ang nakakaalam, o magkasundo kayo ng pamilya sa isang emergency password.", "Huwag magpadala sa account ng taong hindi mo kilala."],
    faq: [["Kaboses ng anak ko ang voice note. Siya ba iyon?", "Nagagaya na ngayon ang boses mula sa maiikling clip na naka-post online. Huwag umasa sa boses: tawagan siya sa kilala niyang numero."]]
  }),
  "police-video-call": g("police-video-call", {
    title: "Video call mula sa “pulis” para i-verify ka: scam na nagpapanggap na opisyal",
    h1: "“Pulis ito, ive-verify ka namin sa video call”",
    desc: "Nagbabala ang Royal Oman Police tungkol sa mga scammer na nagpapanggap na opisyal sa video call at humihingi ng code at detalye ng ID card.",
    intro: "Noong Abril 2026, nagbabala ang Royal Oman Police tungkol sa mga scammer na nagpapanggap na opisyal sa video call. Sinasabi ng tumatawag na bahagi ito ng “electronic verification”, tapos nagpapadala siya ng code sa phone mo at hinihingi ito, kasama ang detalye ng ID card mo.",
    signs: ["Opisyal na ahensyang kumokontak sa iyo sa video call o WhatsApp para i-verify ka.", "Hinihingi ang code na natanggap mo sa phone.",
            "Hinihingi ang detalye ng ID card o bank card.", "Pagbabanta o galit kapag tumanggi ka."],
    todo: ["Ibaba ang tawag. Hindi nag-iimbestiga ang pulis sa video call at hindi humihingi ng code.", "Huwag ibigay ang kahit anong code o card details.", "Kung gusto mong makasiguro, tawagan ang pulis sa opisyal nilang numero, at i-report ang tangka."],
    faq: [["Naka-uniporme ang tumatawag at may logo ng pulis sa likod niya. Totoo ba?", "Madaling pekein ang uniporme at logo sa video call. Hindi kailanman hihingi ang opisyal na ahensya ng code na natanggap mo sa phone."]]
  }),
  "update-bank-details": g("update-bank-details", {
    title: "Text na “I-update ang bank details mo”: scam sa pag-update ng detalye",
    h1: "“Paki-update ang detalye mo para hindi ma-suspend ang account”",
    desc: "Pinapa-update ka ng mensahe ng bank o ID details sa isang link? Ganito malalaman na scam ito.",
    intro: "Isang mensaheng mukhang galing sa bangko mo o sa ahensya ng gobyerno ang nagpapa-update ng “detalye” o “expired na ID” mo sa link, kung hindi ay masu-suspend ang account mo. Mukhang pahina ng bangko ang pahina at hinihingi ang username, password at verification code mo.",
    signs: ["Hiling na i-update ang detalye sa link.", "Banta na isu-suspend ang account mo.",
            "Pahinang humihingi ng password, tapos ng verification code.", "Hindi opisyal na domain ng bangko ang link."],
    todo: ["I-update ang detalye mo sa app ng bangko o sa branch lang.", "Huwag kailanman mag-sign in mula sa link sa mensahe.", "Kung nailagay mo na ang detalye mo, palitan ang password at tawagan agad ang bangko."],
    faq: [["Pinapa-update ba ng bangko ang detalye ng mga customer?", "Oo, minsan, pero sa app o sa branch, hindi kailanman sa link sa mensahe."]]
  }),
  "points-expiry": g("points-expiry", {
    title: "Text na “Mag-e-expire ngayon ang points mo”: scam sa reward points",
    h1: "“Mag-e-expire ngayon ang reward points mo: i-redeem na”",
    desc: "Sinasabi ng mensahe na malapit nang mag-expire ang reward points mo at pinapa-redeem ka sa link? Ang card details mo ang target.",
    intro: "Isang mensahe sa pangalan ng telecom company, bangko o loyalty programme ang nagsasabing mag-e-expire ngayon ang points mo at pinapa-redeem ka ng regalo sa link. Pagkatapos, hinihingi ng pahina ang card details para sa “delivery fee” ng regalo.",
    signs: ["Minamadali ka dahil mag-e-expire “ngayon” ang points.", "Link para mag-redeem sa labas ng opisyal na app.",
            "Hinihingi ang card details para sa “libreng” regalo.", "Wala ang pangalan mo o ang totoong balanse ng points mo."],
    todo: ["Tingnan ang points mo sa sariling app ng kompanya o bangko.", "Huwag ilagay ang card details para makatanggap ng regalo.", "I-block ang nagpadala."],
    faq: [["Talaga bang nag-e-expire ang points?", "Puwede, pero tingnan sa opisyal na app. Hindi kailanman kailangan ang card details mo sa link para mag-redeem ng points."]]
  }),
  "flight-refund": g("flight-refund", {
    title: "Text tungkol sa refund ng flight pagkatapos ma-cancel: scam",
    h1: "“Na-cancel ang flight mo: i-claim ang refund mo rito”",
    desc: "Noong mga pagkansela ng flight sa rehiyon, may mga pekeng mensahe at account na nag-alok ng refund ng ticket. Ganito protektahan ang sarili mo.",
    intro: "Noong 2026, sa gitna ng mga pagkansela ng flight at pagsara ng airspace sa rehiyon, may mga pekeng account na sumagot sa mga biyahero sa pangalan ng airline, at may mga mensaheng nag-alok ng “ticket refund” sa link o humingi ng booking at card details sa private message.",
    signs: ["Hinihingi ang card details “para sa refund”.", "Support account na humihingi ng booking details sa private message.",
            "Link na hindi opisyal na website ng airline.", "Bayad para “mapabilis” ang refund."],
    todo: ["Asikasuhin ang cancellation at refund sa app o opisyal na website ng airline lang.", "Huwag magpadala ng booking o card details sa private message.", "Ang totoong refund ay bumabalik sa parehong card nang hindi mo na inilalagay ulit ang detalye nito."],
    faq: [["Sinagot ako sa X ng account na may pangalan ng airline. Opisyal ba ito?", "Tingnan ang verification badge at kung ito ang account na nakalista sa website ng airline. Hindi humihingi ng card details sa private message ang mga opisyal na account."]]
  }),
  "customs-hold": g("customs-hold", {
    title: "Text na “Naka-hold sa customs ang parcel mo”: scam sa customs fee",
    h1: "“Naka-hold ang parcel mo: bayaran ang customs fee”",
    desc: "Sinasabi ng mensahe na naka-hold sa customs ang parcel mo at humihingi ng bayad o “tariff classification” sa link? Nagbabala na ang Abu Dhabi Customs tungkol dito.",
    intro: "Nagbabala ang Abu Dhabi Customs tungkol sa pekeng mensaheng may pamagat na “Official Customs Hold Notice – Customs Tariff Classification Required”. May mga katulad na mensaheng nagsasabing naka-hold ang parcel mo at humihingi ng bayad sa link sa maikling deadline.",
    signs: ["Naka-hold na parcel na hindi mo alam.", "Bayad sa link na may maikling deadline.",
            "Mga komplikadong opisyal na salita para mapaniwala ka.", "Link na hindi sa customs o sa courier."],
    todo: ["Tingnan ang parcel sa app ng courier o sa opisyal na website ng customs.", "Huwag magbayad sa link na natanggap mo sa mensahe.", "Kung may hinihintay kang parcel, kontakin ang tindahang binilhan mo."],
    faq: [["May totoong customs fee ba?", "Oo, pero binabayaran ito sa courier o sa opisyal na platform, at lumalabas ito sa account mo roon."]]
  }),
  "digital-id-approve": g("digital-id-approve", {
    title: "Pag-approve ng request sa digital ID app (Nafath, Absher, UAE PASS): scam",
    h1: "“I-approve ang request sa app at piliin ang numero”",
    desc: "May nagpapa-approve sa iyo ng notification sa digital ID app mo o nagpapapili ng numero roon? Huwag kailanman i-approve ang request na hindi ikaw ang nagsimula.",
    intro: "May tumatawag o nagme-message na nagsasabing bibigyan ka niya ng tulong o kompensasyon, at pinapa-approve ka ng notification sa digital ID app mo o pinapapili ng numerong ipinapakita. Sa approval na iyon, nakakapag-sign in ang scammer sa mga serbisyo ng gobyerno o bangko sa pangalan mo.",
    signs: ["Ibang tao ang nagpapa-approve sa iyo ng request sa app.", "Hiling na piliin o basahin nang malakas ang numerong ipinapakita sa iyo.",
            "Pangakong tulong, kompensasyon o refund.", "Sign-in notification na hindi ikaw ang nagsimula."],
    todo: ["Huwag kailanman i-approve ang request na hindi ikaw ang nagsimula.", "Tanggihan ang request sa app at palitan ang password kung kailangan.", "Hindi kailanman pinapa-sign in o pinapa-approve ng opisyal na ahensya para sa ibang tao."],
    faq: [["Na-approve ko ang request. Ano na?", "Mag-sign out sa lahat ng device sa app, palitan ang password mo, at kontakin agad ang provider ng app at ang bangko mo."]]
  }),
  "fake-charity": g("fake-charity", {
    title: "Hiling na donasyon sa personal na account o hindi opisyal na link: pekeng charity at online na pamamalimos",
    h1: "“Isang pamilyang nangangailangan: mag-donate kahit magkano sa account na ito”",
    desc: "May mensaheng humihingi ng agarang donasyon sa account ng isang tao o sa hindi opisyal na link? Narito ang mga palatandaan ng pekeng charity, at kung paano magbigay nang ligtas.",
    intro: "Dumarami tuwing Ramadan at Eid ang mga nakakaantig na panawagan: pasyenteng kailangang magpagamot, pamilyang nangangailangan, o relief campaign, may kasamang personal na account number o link. Tuwing Ramadan, nagbababala ang mga awtoridad sa UAE tungkol sa pekeng fundraising na nagpapapadala sa mga hindi kilalang account, at noong Ramadan 2026 binalaan nila na ginagamit ang AI para gumawa ng pekeng kuwento at nakakaantig na recording.",
    signs: ["Sa account ng isang tao napupunta ang pera, hindi sa lisensyadong charity.", "Nakakaantig na kuwento na may litrato o recording na hindi masuri.",
            "Minamadali ka: “bago mag-gabi” o “kritikal ang kalagayan”.", "Link na hindi website ng kilalang charity."],
    todo: ["Mag-donate lang sa mga lisensyadong charity, sa kanilang app at opisyal na website.", "Huwag magpadala sa account ng hindi mo kilala, gaano man kaantig ang kuwento.", "I-report ang mensahe: bawal sa Gulf ang mangolekta ng donasyon nang walang lisensya."],
    faq: [["Paano ko malalaman kung totoo ang charity?", "Hanapin ito mismo sa website ng ahensya ng gobyerno para sa charity sa bansa mo, at mag-donate mula sa sarili nitong website o app, hindi sa link sa mensahe."],
          ["Kaibigan ang nagpadala nito. Ligtas ba?", "Ipinapasa ito ng mga kaibigan nang may mabuting loob. Ang mahalaga ay kung saan napupunta ang pera: kung personal na account o hindi opisyal na link, huwag magpadala."]]
  }),
  "instant-loan": g("instant-loan", {
    title: "Instant loan na walang guarantor, may bayad muna: scam sa pautang",
    h1: "“Instant loan, walang guarantor: processing fee lang ang bayaran”",
    desc: "May ad o mensaheng nag-aalok ng instant loan na walang kondisyon at humihingi ng bayad bago ito ibigay? Narito ang mga palatandaan ng scam sa pautang at mga loan app na nambablackmail.",
    intro: "Noong Oktubre 2026, nagbabala ang Royal Oman Police tungkol sa sunod-sunod na ad ng “instant loan” na tumatarget sa mga expat sa sarili nilang wika. Puwedeng magpadala muna ang scammer ng maliit na halaga para makuha ang tiwala mo, tapos hihingi ng sunod-sunod na bayad (processing, insurance, verification) at hindi kailanman darating ang pautang. May mga pekeng loan app din na kumukuha ng contacts at litrato mo, at ginagamit ang mga ito pang-blackmail.",
    signs: ["Pautang na walang guarantor, walang salary transfer at walang papeles, aprubado sa loob ng ilang minuto.", "Bayad bago maibigay ang pautang: processing, insurance o verification.",
            "App mula sa link, hindi sa app store, na humihingi ng contacts at litrato mo.", "Usapan sa WhatsApp sa halip na sa branch o app ng bangko."],
    todo: ["Umutang lang sa bangko o lender na may lisensya mula sa central bank ng bansa mo.", "Huwag kailanman magbayad nang maaga para makakuha ng pautang.", "Huwag mag-install ng loan app mula sa link, at huwag bigyan ang app ng access sa contacts mo."],
    faq: [["Pinadalhan muna nila ako ng maliit na halaga. Seryoso ba sila?", "Iyan mismo ang modus: kinukuha ng maliit na halaga ang tiwala mo bago humingi ng mas malaking bayad. Tumigil at huwag magbayad ng kahit ano."],
          ["Binabantaan ako ng loan app na ipapadala ang mga litrato ko sa contacts ko. Ano ang gagawin ko?", "Huwag magbayad o makipag-areglo. Itago ang mga mensahe, alisin ang permissions ng app, at i-report agad sa pulis. Tingnan ang gabay sa blackmail."]]
  }),
  "blackmail": g("blackmail", {
    title: "Bantang ikakalat ang mga litrato o video mo kapag hindi ka nagbayad: online blackmail",
    h1: "“Nasa akin ang mga litrato mo: magbayad ka, o makikita ng pamilya mo”",
    desc: "May nagbabantang ikakalat ang mga litrato, video o chat mo kapag hindi ka nagbayad? Huwag magbayad at huwag sumagot. Ito ang gawin ngayon.",
    intro: "Noong Setyembre 2026, nagbabala ang Royal Oman Police tungkol sa online blackmail: nakukuha ng blackmailer ang mga pribadong litrato, video o impormasyon mula sa pekeng account, na-hack na account o lumang na-leak na data, tapos humihingi ng pera o dagdag na litrato. Pinayuhan ng pulis na huwag sumagot o makipag-areglo sa blackmailer, dahil lalo itong humihingi kapag sinagot, at itago ang ebidensya at i-report.",
    signs: ["Bantang ipapadala ang mga litrato, video o chat sa pamilya o kaibigan mo.", "Maikling deadline para magbayad: “sa loob ng 24 oras”.",
            "Bago o hindi kilalang account, o account ng kaibigan na kakaiba ang kilos.", "Paraan ng pagbabayad na hindi masusundan o maibabalik."],
    todo: ["Huwag magbayad o makipag-areglo: hindi napapatigil ng bayad ang blackmailer, lalo pa itong nagpapalakas sa kanya.", "Itago ang ebidensya (mga mensahe, pangalan at numero ng account), tapos i-block siya.", "I-report sa pulis o sa cybercrime unit ng bansa mo; kumpidensyal ang mga report."],
    faq: [["Talaga bang ikakalat niya ang mga litrato kapag hindi ako nagbayad?", "Maraming blackmailer ang walang hawak at nanghuhula lang. At ang may hawak na litrato at nabayaran ay bumabalik para humingi pa. Nasa pag-report ang kaligtasan, hindi sa pagbabayad."],
          ["Natatakot akong mapahiya kapag nag-report ako", "Kumpidensyal na hinahawakan ng pulis ang mga report ng blackmail, at ang blackmailer ang gumagawa ng krimen. Habang mas maaga kang nag-report, mas maagang mapipigilan siya."]]
  }),
  "hajj-umrah-offer": g("hajj-umrah-offer", {
    title: "Murang alok na Hajj o Umrah na may deposito muna: pekeng Hajj campaign",
    h1: "“Espesyal na presyo ng Hajj, limitado ang upuan: ipadala na ang deposito”",
    desc: "May murang ad ng Hajj o Umrah na nagpapapadala ng deposito sa isang account o link? Babala ng Ministry of Hajj and Umrah: Hajj lang na may opisyal na permit.",
    intro: "Tuwing season, nagbababala ang Ministry of Hajj and Umrah ng Saudi Arabia tungkol sa mga pekeng Hajj campaign na nag-aalok ng kaakit-akit na presyo at visa. Ayon dito, posible lang ang Hajj kapag may opisyal na Hajj visa o permit, ang Nusuk platform ang opisyal na daan para sa mga pilgrim mula sa ibang bansa na mag-book ng Hajj package, at ang mga mamamayan at residente sa loob ng Kingdom ay nagbo-book sa Nusuk Masar at sa Nusuk app. Noong 2026, nagbabala ang Dubai Police tungkol sa mga pekeng Hajj campaign sa social media, at may naiulat na mga pekeng kopya ng Nusuk.",
    signs: ["Presyong mas mababa nang malaki kaysa karaniwan, may “hotel sa tabi ng Haram”.", "“Limitado ang upuan” para madaliin kang magdeposito.",
            "Paglilipat sa account ng tao o opisina, hindi booking sa opisyal na platform.", "Hajj visa na ipinapangako ng hindi opisyal na ahensya, o Hajj gamit ang ibang visa."],
    todo: ["Mag-book ng Hajj sa Nusuk o sa opisyal na Hajj authority ng bansa mo lang.", "Tiyaking lisensyado ng opisyal na ahensya ang agency bago magbayad ng kahit ano.", "Huwag kailanman mag-Hajj nang walang opisyal na Hajj visa o permit, at huwag magpadala sa account mula sa ad."],
    faq: [["Puwede ba akong mag-Hajj gamit ang visit o tourist visa?", "Hindi. Ayon sa Ministry of Hajj and Umrah, opisyal na Hajj visa o permit lang ang tinatanggap, at may parusa ang lumalabag."],
          ["Paano ko malalaman kung ang booking site ay ang totoong Nusuk?", "I-type mismo ang address ng Nusuk sa browser o i-install ang app nito mula sa store, at huwag buksan ang mga link mula sa ad o WhatsApp."]]
  }),
  "utility-disconnection": g("utility-disconnection", {
    title: "“Puputulin ang kuryente ngayon, magbayad na” — scam sa bill ng kuryente at tubig",
    h1: "“Hindi bayad ang bill mo: puputulin ang kuryente mamayang gabi”",
    desc: "May mensaheng nagsasabing puputulin ngayon ang kuryente o tubig mo kapag hindi ka nagbayad sa link? Ganito malalaman na scam ito at masusuri ang bill mo.",
    intro: "Mga mensaheng nagpapanggap na galing sa kompanya ng kuryente o tubig: may utang na bill, puputulin ang serbisyo “mamayang gabi” o “sa loob ng dalawang oras”, at may link para magbayad o numerong tatawagan. Nagbabala ang Ministry of Electricity and Water ng Kuwait tungkol sa mga mapanlinlang na text noong Nobyembre 2025, at pinapayuhan ng Dubai Electricity and Water Authority ang mga customer na magbayad lang sa opisyal na channel at suriin ang nagpadala.",
    signs: ["Bantang puputulin ang kuryente o tubig sa loob ng ilang oras.", "Link pambayad na hindi opisyal na website ng kompanya.",
            "Personal na mobile number “para sa agarang kontak”.", "Pangkalahatang bati na walang pangalan o account number mo."],
    todo: ["Buksan mismo ang app o opisyal na website ng kompanya ng kuryente at tubig at suriin ang bill mo.", "Magbayad lang sa opisyal na channel, hindi kailanman sa link sa mensahe.", "Huwag tawagan ang numero sa mensahe, at i-block ang nagpadala."],
    faq: [["Nagpapadala ba ng mensahe tungkol sa bill ang mga kompanya ng kuryente?", "Oo, nagpapadala sila ng paalala, pero ang totoong mensahe ay hindi nagpapabayad sa kakaibang link at hindi nagbabantang puputulin ka sa loob ng ilang oras. Laging suriin sa opisyal na app."]]
  })
};
