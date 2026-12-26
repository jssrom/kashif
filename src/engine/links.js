/*
 * Kashif engine, part 3 of 8: Link finding and analysis: real site names, look-alikes, shorteners, official sites.
 * Loaded before src/engine.js in the page (index.html) and the offline cache (sw.js);
 * in Node, src/engine.js requires it. Each part adds what it defines to K, the engine's shared parts.
 */
// @ts-check
(function (/** @type {any} */ root, /** @type {(K: any) => void} */ part) {
  if (typeof module !== "undefined" && module.exports) module.exports = part;
  else (root.KashifParts = root.KashifParts || {})["links"] = part;
})(typeof self !== "undefined" ? self : this, function (K) {
  "use strict";

  // ------------------------------------------------------------------
  // Link analysis
  // ------------------------------------------------------------------
  var SHORTENERS = ["bit.ly", "tinyurl.com", "cutt.ly", "is.gd", "rb.gy", "shorturl.at", "tiny.cc",
    "ow.ly", "s.id", "t.ly", "v.gd", "rebrand.ly", "goo.su", "t.co", "short.gy", "bit.do", "lnkd.in",
    "qrco.de", "u.to", "clck.ru", "tinu.be", "shorturl.asia", "shorte.st", "linkfly.to"];

  var RISKY_TLDS = ["top", "xyz", "icu", "click", "live", "shop", "online", "site", "buzz", "vip", "cc",
    "cyou", "sbs", "rest", "monster", "work", "loan", "info", "win", "bond", "lol", "cfd", "qpon",
    "today", "life", "support", "help", "link", "ru", "su", "tk", "ml", "ga", "cf", "gq"];

  var BAIT_WORDS = ["login", "signin", "verify", "verification", "secure", "security", "update",
    "account", "confirm", "support", "unlock", "billing", "refund", "reward", "bonus", "gift", "prize",
    "track", "tracking", "delivery", "parcel", "customs", "fine", "pay", "payment", "wallet", "bank"];

  // Link finding is done in two linear steps so that no message, however long or
  // strange, can make it slow: (1) cut the text into tokens at spaces, (2) test each
  // token with an anchored pattern. (A single big regex here could take minutes on
  // crafted input.)
  var HOSTCH = "a-z0-9\\u0370-\\u03FF\\u0400-\\u04FF";
  var URL_RE = /(?:https?:\/\/|www\.)[^\s<>"'،]+/gi;            // kept for warningText()
  var TOKEN_RE = /[^\s<>"'،]+/g;
  var LEAD_RE = new RegExp("^[^" + HOSTCH + "]+", "i");
  var SCHEME_RE = /^(?:https?:\/\/|www\.)/i;
  var BARE_RE = new RegExp("^[" + HOSTCH + "][" + HOSTCH + "-]*(?:\\.[" + HOSTCH + "-]+)*\\.[a-z]{2,24}(?::\\d{1,5})?(?:[/?#].*)?$", "i");
  var MAX_TOKEN = 2048;

  // Real endings of site names (IANA list). A name without
  // https:// is a link only with one of these, so "code is 482913.Please" or "report.pdf" is not a link.
  // Refresh it with: node scripts/update-tlds.js
  var TLDS = (" aaa aarp abb abbott abbvie abc able abogado abudhabi ac academy accenture accountant accountants aco actor ad ads adult ae aeg aero aetna af afl africa ag agakhan agency ai aig airbus airforce airtel akdn al alibaba alipay allfinanz allstate ally alsace alstom am amazon americanexpress americanfamily amex amfam amica amsterdam analytics android anquan anz ao aol apartments app apple aq aquarelle ar arab aramco archi army arpa art arte as asda asia associates at athleta attorney au auction audi audible audio auspost author auto autos aw aws ax axa az azure ba baby baidu banamex band bank bar barcelona barclaycard barclays barefoot bargains baseball basketball bauhaus bayern bb bbc bbt bbva bcg bcn bd be beats beauty beer berlin best bestbuy bet bf bg bh bharti bi bible bid bike bing bingo bio biz bj black blackfriday blockbuster blog bloomberg blue bm bms bmw bn bnpparibas bo boats boehringer bofa bom bond boo book booking bosch bostik boston bot boutique box br bradesco bridgestone broadway broker brother brussels bs bt build builders business buy buzz bv bw by bz bzh ca cab cafe cal call calvinklein cam camera camp canon capetown capital capitalone car caravan cards care career careers cars casa case cash casino cat catering catholic cba cbn cbre cc cd center ceo cern cf cfa cfd cg ch chanel channel charity chase chat cheap chintai christmas chrome church ci cipriani circle cisco citadel citi citic city ck cl claims cleaning click clinic clinique clothing cloud club clubmed cm cn co coach codes coffee college cologne com commbank community company compare computer comsec condos construction consulting contact contractors cooking cool coop corsica country coupon coupons courses cpa cr credit creditcard creditunion cricket crown crs cruise cruises cu cuisinella cv cw cx cy cymru cyou cz dad dance data date dating datsun day dclk dds de deal dealer deals degree delivery dell deloitte delta democrat dental dentist desi design dev dhl diamonds diet digital direct directory discount discover dish diy dj dk dm dnp do docs doctor dog domains dot download drive dtv dubai dupont durban dvag dvr dz earth eat ec eco edeka edu education ee eg email emerck energy engineer engineering enterprises epson equipment er ericsson erni es esq estate et eu eurovision eus events exchange expert exposed express extraspace fage fail fairwinds faith family fan fans farm farmers fashion fast fedex feedback ferrari ferrero fi fidelity fido film final finance financial fire firestone firmdale fish fishing fit fitness fj fk flickr flights flir florist flowers fly fm fo foo food football ford forex forsale forum foundation fox fr free fresenius frl frogans frontier ftr fujitsu fun fund furniture futbol fyi ga gal gallery gallo gallup game games gap garden gay gb gbiz gd gdn ge gea gent genting george gf gg ggee gh gi gift gifts gives giving gl glass gle global globo gm gmail gmbh gmo gmx gn godaddy gold goldpoint golf goo goodyear goog google gop got gov gp gq gr grainger graphics gratis green gripe grocery group gs gt gu gucci guge guide guitars guru gw gy hair hamburg hangout haus hbo hdfc hdfcbank health healthcare help helsinki here hermes hiphop hisamitsu hitachi hiv hk hkt hm hn hockey holdings holiday homedepot homegoods homes homesense honda horse hospital host hosting hot hotels hotmail house how hr hsbc ht hu hughes hyatt hyundai ibm icbc ice icu id ie ieee ifm ikano il im imamat imdb immo immobilien in inc industries infiniti info ing ink institute insurance insure int international intuit investments io ipiranga iq ir irish is ismaili ist istanbul it itau itv jaguar java jcb je jeep jetzt jewelry jio jll jm jmp jnj jo jobs joburg jot joy jp jpmorgan jprs juegos juniper kaufen kddi ke kerryhotels kerryproperties kfh kg kh ki kia kids kim kindle kitchen kiwi km kn koeln komatsu kosher kp kpmg kpn kr krd kred kuokgroup kw ky kyoto kz la lacaixa lamborghini lamer land landrover lanxess lasalle lat latino latrobe law lawyer lb lc lds lease leclerc lefrak legal lego lexus lgbt li lidl life lifeinsurance lifestyle lighting like lilly limited limo lincoln link live living lk llc llp loan loans locker locus lol london lotte lotto love lpl lplfinancial lr ls lt ltd ltda lu lundbeck luxe luxury lv ly ma madrid maif maison makeup man management mango map market marketing markets marriott marshalls mattel mba mc mckinsey md me med media meet melbourne meme memorial men menu merckmsd mg mh miami microsoft mil mini mint mit mitsubishi mk ml mlb mls mm mma mn mo mobi mobile moda moe moi mom monash money monster mormon mortgage moscow moto motorcycles mov movie mp mq mr ms msd mt mtn mtr mu museum music mv mw mx my mz na nab nagoya name navy nba nc ne nec net netbank netflix network neustar new news next nextdirect nexus nf nfl ng ngo nhk ni nico nike nikon ninja nissan nissay nl no nokia norton now nowruz nowtv np nr nra nrw ntt nu nyc nz obi observer office okinawa olayan olayangroup ollo om omega one ong onl online ooo open oracle orange org organic origins osaka otsuka ott ovh pa page panasonic paris pars partners parts party pay pccw pe pet pf pfizer pg ph pharmacy phd philips phone photo photography photos physio pics pictet pictures pid pin ping pink pioneer pizza pk pl place play playstation plumbing plus pm pn pnc pohl poker politie porn post pr praxi press prime pro prod productions prof progressive promo properties property protection pru prudential ps pt pub pw pwc py qa qpon quebec quest racing radio re read realestate realtor realty recipes red redumbrella rehab reise reisen reit reliance ren rent rentals repair report republican rest restaurant review reviews rexroth rich richardli ricoh ril rio rip ro rocks rodeo rogers room rs rsvp ru rugby ruhr run rw rwe ryukyu sa saarland safe safety sakura sale salon samsclub samsung sandvik sandvikcoromant sanofi sap sarl sas save saxo sb sbi sbs sc scb schaeffler schmidt scholarships school schule schwarz science scot sd se search seat secure security seek select sener services seven sew sex sexy sfr sg sh shangrila sharp shell shia shiksha shoes shop shopping shouji show si silk sina singles site sj sk ski skin sky skype sl sling sm smart smile sn sncf so soccer social softbank software sohu solar solutions song sony soy spa space sport spot sr srl ss st stada staples star statebank statefarm stc stcgroup stockholm storage store stream studio study style su sucks supplies supply support surf surgery suzuki sv swatch swiss sx sy sydney systems sz tab taipei talk taobao target tatamotors tatar tattoo tax taxi tc tci td tdk team tech technology tel temasek tennis teva tf tg th thd theater theatre tiaa tickets tienda tips tires tirol tj tjmaxx tjx tk tkmaxx tl tm tmall tn to today tokyo tools top toray toshiba total tours town toyota toys tr trade trading training travel travelers travelersinsurance trust trv tt tube tui tunes tushu tv tvs tw tz ua ubank ubs ug uk unicom university uno uol ups us uy uz va vacations vana vanguard vc ve vegas ventures verisign versicherung vet vg vi viajes video vig viking villas vin vip virgin visa vision viva vivo vlaanderen vn vodka volvo vote voting voto voyage vu wales walmart walter wang wanggou watch watches weather weatherchannel webcam weber website wed wedding weibo weir wf whoswho wien wiki williamhill win windows wine winners wme wolterskluwer woodside work works world wow ws wtc wtf xbox xerox xihuan xin xxx xyz yachts yahoo yamaxun yandex ye yodobashi yoga yokohama you youtube yt yun za zappos zara zero zip zm zone zuerich zw ");
  // Two-letter or common words that start a sentence after a full stop with no space ("482913.Do not share")
  var SENTENCE_WORDS = " do so no it in is my me am as at to be by us he we if or an now click today help support live work call open for you one new here how ";
  function realBareLink(raw) {
    var m = /^([^/?#:]+)(:\d+)?([/?#].*)?$/.exec(raw);
    if (!m) return false;
    var labels = m[1].split("."), end = labels[labels.length - 1], low = end.toLowerCase();
    if (TLDS.indexOf(" " + low + " ") < 0) return false;
    if (labels.length > 2 || m[2] || m[3]) return true;
    // Two parts and nothing after them: may be two sentences stuck together
    var before = labels[0], sentenceWord = SENTENCE_WORDS.indexOf(" " + low + " ") >= 0;
    if (!sentenceWord) return true;
    if (/^\d+$/.test(before)) return false;                        // "482913.do", "at 5.In the"
    var capital = /^[A-Z][a-z]*$/.test(end);
    if (!capital || /[-\d]/.test(before)) return true;              // "secure-pay.Click", "evil.click"
    return low.length > 2 && BRANDS.some(function (b) { return b.length >= 5 && before.toLowerCase().indexOf(b) >= 0; });
  }
  // "omanpost-pay.topالآن": Arabic letters stuck to the end of a link are not part of it
  function cutGluedArabic(tok) {
    var m = /^((?:https?:\/\/)?[^/?#\u0621-\u064A]*\.([a-z]{2,24})(?::\d{1,5})?)[\u0621-\u064A]/i.exec(tok);
    if (!m) return tok;
    var end = m[2].toLowerCase();
    return TLDS.indexOf(" " + end + " ") >= 0 ? m[1] : tok;
  }

  // A link-only copy of the text that undoes the tricks used to hide links from filters:
  // invisible characters, full-width letters and dots, ideographic dots, [.] (.) {.}, spaced-out dots, and hxxp. map[i] is the
  // position in the original text, so highlights still line up.
  // Endings that are joined across a spaced-out dot (a short list on purpose: common and risky
  // endings and Arab-region country codes; endings that are everyday words, like help, live or win, are left out)
  var SPACED_TLDS = " com net org info biz io co om ae sa qa kw bh eg jo top xyz icu click shop online site vip cc cyou sbs " +
    "cfd qpon ru su tk ml ga cf gq buzz ";
  var LINK_INVISIBLE =/[\u00AD\u034F\u061C\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF]/;
  function linkView(text) {
    var out = [], map = [], i = 0, n = text.length;
    while (i < n) {
      var c = text[i];
      if (LINK_INVISIBLE.test(c)) { i++; continue; }
      if (c === "\u3002" || c === "\uFF0E" || c === "\uFF61") { out.push("."); map.push(i); i++; continue; }
      if ((c === "[" || c === "(" || c === "{") && text[i + 1] === "." && "])}".indexOf(text[i + 2]) >= 0 &&
          /[a-z0-9]/i.test(text[i - 1] || "") && /[a-z0-9]/i.test(text[i + 3] || "")) { out.push("."); map.push(i); i += 3; continue; }
      // A dot with spaces around it before a common ending: "bankmuscat-update . xyz", "secure-pay .top".
      // Only after a Latin label of 3+ characters and before an ending from SPACED_TLDS, so ordinary
      // sentences ("see you . ok", "office . Co-workers") are left alone. "name. com" is not joined:
      // that is how sentences end.
      // (Checked on the cleaned copy, so invisible characters inside the name don't break it; a line break counts as a space.)
      if ((c === " " || c === "\n" || c === "\r" || c === "\t") && /[a-z0-9][a-z0-9-]{2}$/i.test(out.slice(-3).join("")) &&
          /[a-z0-9]$/i.test(out.slice(-1).join(""))) {
        var sd = /^[ \t\r\n]{1,3}\.[ \t]{0,3}([a-z]{2,7})(?=$|[\s\/?#,!؟،):]|\.(?:\s|$)|[\u0600-\u06FF])/i.exec(text.slice(i, i + 16));
        if (sd && SPACED_TLDS.indexOf(" " + sd[1].toLowerCase() + " ") >= 0) {
          out.push("."); map.push(i); i += sd[0].length - sd[1].length; continue;
        }
      }
      if ((c === "h" || c === "H") && /^hxxps?:\/\//i.test(text.slice(i, i + 8))) {
        out.push("h", "t", "t", "p"); map.push(i, i + 1, i + 2, i + 3); i += 4; continue;
      }
      var code = c.charCodeAt(0);
      if (code >= 0xFF01 && code <= 0xFF5E) c = String.fromCharCode(code - 0xFEE0);   // full-width letters: browsers read ｂｉｔ.ｌｙ as bit.ly
      else if (code >= 0x0660 && code <= 0x0669) c = String(code - 0x0660);      // Arabic-Indic digits
      else if (code >= 0x06F0 && code <= 0x06F9) c = String(code - 0x06F0);
      out.push(c); map.push(i); i++;
    }
    map.push(n);
    return { text: out.join(""), map: map };
  }

  // Links with their position in the original text
  function findLinks(text) {
    var found = [], m;
    var orig = String(text || "");
    var view = linkView(orig);
    var src = view.text;
    TOKEN_RE.lastIndex = 0;
    while ((m = TOKEN_RE.exec(src))) {
      var tok = m[0], start = m.index;
      var schemeAt = tok.search(/https?:\/\/|www\./i);
      if (schemeAt > 0) { start += schemeAt; tok = tok.slice(schemeAt); }
      else if (schemeAt < 0) {
        var lead = LEAD_RE.exec(tok);
        if (lead) { if (lead[0].indexOf("@") >= 0) continue; start += lead[0].length; tok = tok.slice(lead[0].length); }
      }
      if (!tok) continue;
      // A very long link is judged by its beginning (the site name is there); it is never skipped
      var whole = tok.length;
      if (tok.length > MAX_TOKEN) tok = tok.slice(0, MAX_TOKEN);
      var cut = cutGluedArabic(tok);
      if (cut.length < tok.length) { tok = cut; whole = tok.length; TOKEN_RE.lastIndex = start + tok.length; }
      var raw = tok.replace(/[.,!?؟)\]»"']+$/, "");
      if (!SCHEME_RE.test(raw) && !(BARE_RE.test(raw) && realBareLink(raw))) continue;
      if (/^\d+(\.\d+)+$/.test(raw)) continue;          // plain decimals like 12.500
      if (!SCHEME_RE.test(raw) && raw.split(/[\/\\?#]/)[0].indexOf("@") >= 0) continue;  // e-mail addresses ("@" after the site name is part of the link)
      var oStart = view.map[start], oEnd = view.map[start + raw.length - 1] + 1;
      // Found only after undoing a hiding trick: the original text differs from the link
      var obfuscated = orig.slice(oStart, oEnd).replace(/[\u0660-\u0669\u06F0-\u06F9]/g, "0") !==
                       raw.replace(/[0-9]/g, function (d, k) { var o = orig[view.map[start + k]]; return /[\u0660-\u0669\u06F0-\u06F9]/.test(o) ? "0" : d; });
      if (whole > MAX_TOKEN) oEnd = view.map[start + whole - 1] + 1;    // the whole link, for highlighting and removal
      found.push({ raw: raw, start: oStart, end: oEnd, obfuscated: obfuscated });
    }
    return found;
  }
  function extractLinks(text) { return findLinks(text).map(function (l) { return l.raw; }); }

  // The host the browser will really open. Uses the browser's own URL parser, so tricks like
  // https://evil.top\@google.com (a backslash is a slash to browsers), %-encoded user names,
  // Unicode names (shown as xn--) and decimal or hex IP addresses (3232235777) are read exactly.
  function legacyHostOf(link) {
    var s = link.replace(/^https?:\/\//i, "").replace(/^www\./i, "");
    var host = s.split(/[\/\\?#]/)[0].toLowerCase();
    if (host.indexOf("@") >= 0) host = host.split("@").pop();
    return host.split(":")[0];
  }
  function hostOf(link) {
    try {
      if (typeof URL === "function") {
        var h = new URL(/^https?:\/\//i.test(link) ? link : "http://" + link).hostname.toLowerCase();
        h = h.replace(/\.$/, "").replace(/^www\./, "");
        if (h) return h;
      }
    } catch (e) {}
    return legacyHostOf(link);
  }

  // Second-level labels used under country domains (example: com.om, co.uk, gov.sa)
  var SECOND_LEVEL = ["com", "co", "net", "org", "gov", "edu", "ac", "mil", "med", "sch", "ltd", "plc", "me", "info", "biz", "nic"];

  // The part of a host name that says who really owns the site.
  // "omanpost.com.secure-pay.top" → "secure-pay.top"
  function realDomain(host) {
    var parts = String(host || "").toLowerCase().split(".").filter(Boolean);
    if (parts.length <= 2) return parts.join(".");
    if (/^\d+$/.test(parts[parts.length - 1])) return parts.join("."); // IP address
    var tld = parts[parts.length - 1], sld = parts[parts.length - 2];
    var n = (tld.length === 2 && SECOND_LEVEL.indexOf(sld) >= 0) ? 3 : 2;
    return parts.slice(-n).join(".");
  }

  // Names scammers like to imitate. Matched as whole words inside a host name.
  var BRANDS = ["paypal", "apple", "icloud", "amazon", "netflix", "whatsapp", "google", "microsoft", "outlook",
    "facebook", "instagram", "tiktok", "snapchat", "dhl", "aramex", "fedex", "ups", "usps", "smsa",
    "omanpost", "omantel", "ooredoo", "vodafone", "bankmuscat", "nbo", "bankdhofar", "sohar", "ahlibank",
    "alizz", "etisalat", "stc", "mystc", "stcpay", "stcbank", "zain", "mobily", "alrajhi", "nafath", "tawakkalna", "efaa", "batelco", "emiratespost", "saudipost", "absher", "visa", "mastercard",
    "emirates", "qatarairways", "omanair", "salamair", "talabat", "noon", "careem", "uber", "binance"];

  // Official sites of those names (checked by hand; add only domains you have verified).
  var OFFICIAL = {
    google: ["google.com", "youtube.com", "gmail.com", "google.ae", "google.com.om", "google.com.sa", "google.com.qa", "google.com.kw",
      "google.com.bh", "google.com.eg", "google.jo", "google.com.lb", "google.iq", "google.co.ma", "google.dz", "google.tn", "google.com.ly",
      "google.co.in", "google.com.pk", "google.com.bd", "google.com.ph", "google.co.uk", "google.com.tr", "google.de", "google.fr", "google.lk", "google.com.np"], paypal: ["paypal.com"], apple: ["apple.com", "icloud.com"],
    icloud: ["icloud.com", "apple.com"], amazon: ["amazon.com", "amazon.ae", "amazon.sa", "amazon.eg", "amazon.co.uk", "amazon.in", "amazon.com.tr", "amazon.de", "amazon.fr",
      "amazon.it", "amazon.es", "amazon.nl", "amazon.se", "amazon.pl", "amazon.ie", "amazon.com.be", "amazon.co.jp", "amazon.sg",
      "amazon.com.au", "amazon.ca", "amazon.com.mx", "amazon.com.br", "amazon.co.za"],
    netflix: ["netflix.com"], whatsapp: ["whatsapp.com", "whatsapp.net"], microsoft: ["microsoft.com", "live.com", "office.com", "outlook.com", "microsoftonline.com", "office365.com"],
    outlook: ["outlook.com", "live.com", "microsoft.com"], facebook: ["facebook.com", "fb.com", "meta.com"], instagram: ["instagram.com"],
    tiktok: ["tiktok.com"], snapchat: ["snapchat.com"], dhl: ["dhl.com"], aramex: ["aramex.com"], fedex: ["fedex.com"],
    ups: ["ups.com"], usps: ["usps.com"], omanpost: ["omanpost.om"], omantel: ["omantel.om"], ooredoo: ["ooredoo.om", "ooredoo.com", "ooredoo.qa", "ooredoo.com.kw", "ooredoo.dz"],
    vodafone: ["vodafone.om", "vodafone.com", "vodafone.com.eg"], emiratespost: ["emiratespost.ae"], bankmuscat: ["bankmuscat.com"], nbo: ["nbo.om"], bankdhofar: ["bankdhofar.com"],
    sohar: ["soharinternational.com"], ahlibank: ["ahlibank.om"], alizz: ["alizzislamic.com", "alizzislamic.om"],
    rop: ["rop.gov.om"], emirates: ["emirates.com"], qatarairways: ["qatarairways.com"], omanair: ["omanair.com"],
    salamair: ["salamair.com"], talabat: ["talabat.com"], noon: ["noon.com"], careem: ["careem.com"], uber: ["uber.com"],
    // Saudi sites, checked in December 2026: the operators' and the post's own pages; absher.sa as named by the platform itself
    zain: ["zain.com"], stc: ["stc.com.sa"], absher: ["absher.sa"], saudipost: ["splonline.com.sa"], mobily: ["mobily.com.sa"],
    alrajhi: ["alrajhibank.com.sa", "alrajhibank.com.jo"], efaa: ["efaa.sa"], smsa: ["smsaexpress.com"], tamara: ["tamara.co"], tabby: ["tabby.ai"], stcbank: ["stcbank.com.sa", "stcpay.com.sa"],
    binance: ["binance.com"], visa: ["visa.com"], mastercard: ["mastercard.com"]
  };
  var OFFICIAL_OWNER = {};
  Object.keys(OFFICIAL).forEach(function (b) { OFFICIAL[b].forEach(function (d) { if (!OFFICIAL_OWNER[d]) OFFICIAL_OWNER[d] = b; }); });

  // Links that open a chat with an unknown person rather than a website
  var CHAT_HOSTS = ["wa.me", "api.whatsapp.com", "chat.whatsapp.com", "t.me", "telegram.me", "telegram.dog"];

  // Ordinary words that are one letter away from a brand name
  var NOT_LOOKALIKE = ["mobile", "mobiles", "mobil", "mobility", "career", "careers", "apply", "solar", "ample", "uber", "noon", "amazonia",
    "finance", "financial", "salama", "omanoil", "omanport", "omanports", "omanhotel", "omanhotels", "omanfair", "omani", "omania", "mantel", "emirate", "emirati"];

  function editDistance(a, b) {
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++)
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }

  // Undo the usual letter swaps: paypa1 → paypal, g00gle → google, rn → m
  function unswap(name) {
    return name.replace(/0/g, "o").replace(/1/g, "l").replace(/3/g, "e").replace(/5/g, "s").replace(/rn/g, "m").replace(/vv/g, "w");
  }

  // The brand a site name imitates, if any (official sites excluded by the caller)
  function lookalikeOf(realName) {
    var swapped = unswap(realName);
    var tokens = swapped.split(/[-_]+/).filter(Boolean);
    for (var b = 0; b < BRANDS.length; b++) {
      var brand = BRANDS[b];
      if (brand.length < 5) continue;
      for (var t = 0; t < tokens.length; t++) {
        var tok = tokens[t];
        if (NOT_LOOKALIKE.indexOf(tok) >= 0) continue;
        if (tok === brand) {
          // exact name: a lookalike if letters were swapped, or it sits on a site that is not the brand's
          if (swapped !== realName || (tokens.length === 1 && OFFICIAL[brand])) return brand;
          continue;
        }
        var max = brand.length >= 7 ? 2 : (brand.length >= 6 ? 1 : 0);
        if (max && Math.abs(tok.length - brand.length) <= max && editDistance(tok, brand) <= max) return brand;
      }
    }
    return null;
  }

  // Names under .gov.om, .edu.sa ... are given only to government bodies and schools
  var RESTRICTED_RE = /\.(gov|mil|edu)\.(om|ae|sa|qa|kw|bh|eg|jo|iq|lb|sy|ye|ps|ly|sd|dz|tn|ma|in|pk|bd|ph|lk|np|tr|my|sg|au)$|\.gov\.uk$|\.(gov|mil|edu)$/;
  // Country endings that scammers buy freely; the exact brand name there is treated as an imitation
  var OPEN_CC = ["co", "cm", "cc", "to", "ws", "tk", "ml", "ga", "cf", "gq", "su", "ru", "me", "io", "ai", "pw", "la", "vc", "bz", "nu", "tv"];

  // A word that mixes Latin letters with Cyrillic or Greek ones that look the same (pаypal with a Cyrillic а)
  var WORDISH_RE = /[a-z0-9\u0370-\u03FF\u0400-\u04FF.\-]+/gi;
  var LATIN_RE = /[a-z]/i, GRCY_RE = /[\u0370-\u03FF\u0400-\u04FF]/;

  // A known name glued to filler words with no hyphen: bankmuscatoman.com, myomantel.com, omanpostgcc.com.
  // Only these filler words count, so real names that contain a brand (omanairports.com) are not flagged.
  var GLUE_WORDS = ["oman", "om", "gcc", "uae", "ksa", "my", "the", "online", "app", "web", "portal", "pay", "payment",
    "secure", "login", "signin", "verify", "update", "service", "services", "care", "help", "support", "official",
    "card", "cards", "bank", "express", "track", "tracking", "delivery", "post", "rewards", "reward", "gift", "points",
    "account", "id", "net", "mobile", "customer", "client", "center", "centre", "info", "alert", "alerts", "refund"];
  function gluedBrandOf(name) {
    for (var b = 0; b < BRANDS.length; b++) {
      var brand = BRANDS[b];
      if (brand.length < 6 || name === brand) continue;
      var at = name.indexOf(brand);
      if (at < 0) continue;
      var rest = [name.slice(0, at), name.slice(at + brand.length)].filter(Boolean);
      if (rest.length && rest.every(function (r) { return GLUE_WORDS.indexOf(r) >= 0; })) return brand;
    }
    return null;
  }

  function brandIn(tokens) {
    for (var i = 0; i < tokens.length; i++) if (BRANDS.indexOf(tokens[i]) >= 0) return tokens[i];
    return null;
  }

  // Sites where anyone can publish a page. They are never "the official site" of a company,
  // and the whole sub-domain is the owner (bankmuscat-login.web.app).
  var USER_HOSTS = ["sites.google.com", "groups.google.com", "forms.office.com", "docs.google.com", "drive.google.com", "forms.gle", "storage.googleapis.com",
    "firebasestorage.googleapis.com", "script.google.com", "1drv.ms", "onedrive.live.com", "dropbox.com", "linktr.ee", "paypal.me"];
  var USER_SUFFIXES = ["web.app", "firebaseapp.com", "github.io", "pages.dev", "workers.dev", "vercel.app", "netlify.app",
    "blogspot.com", "wixsite.com", "weebly.com", "notion.site", "glitch.me", "framer.website", "carrd.co", "000webhostapp.com"];
  var OWN_SITES = ["jssrom.github.io"];   // Kashif itself
  function userHostOf(host) {
    if (OWN_SITES.indexOf(host) >= 0) return null;
    for (var h = 0; h < USER_HOSTS.length; h++)
      if (host === USER_HOSTS[h] || host.slice(-USER_HOSTS[h].length - 1) === "." + USER_HOSTS[h]) return USER_HOSTS[h];
    for (var i = 0; i < USER_SUFFIXES.length; i++) {
      var suf = USER_SUFFIXES[i];
      if (host === suf) return host;
      if (host.slice(-suf.length - 1) === "." + suf) {
        var lead = host.slice(0, -suf.length - 1).split(".");
        return lead[lead.length - 1] + "." + suf;
      }
    }
    return null;
  }

  // Links that only pass you on to another site: google.com/url?q=…, l.facebook.com/l.php?u=…, bing.com/ck/a?u=…
  // The name you see is well known; the site that opens is the one inside. Returns that inner address, or null.
  /** @type {[RegExp, RegExp, string[]][]} */
  var REDIRECT_PARAMS = [
    [/^google\.[a-z.]{2,6}$/, /^\/(url|imgres|aclk|interstitial)$/, ["q", "url", "adurl", "imgrefurl"]],
    [/^(l|lm)\.(facebook|instagram|messenger)\.com$/, /^\//, ["u"]], [/^(m\.)?facebook\.com$/, /^\/(l\.php|flx\/warn\/?)$/, ["u"]],
    [/^bing\.com$/, /^\/(ck\/a|alink\/link)$/, ["u", "url"]], [/^(m\.)?youtube\.com$/, /^\/redirect$/, ["q"]],
    [/^linkedin\.com$/, /^\/(redir\/redirect|safety\/go)$/, ["url"]], [/(^|\.)safelinks\.protection\.outlook\.com$/, /^\//, ["url"]],
    [/^duckduckgo\.com$/, /^\/l\/?$/, ["uddg"]], [/^(m\.)?vk\.com$/, /^\/away(\.php)?$/, ["to"]], [/^t\.umblr\.com$/, /^\/redirect$/, ["z"]],
    [/^slack-redir\.net$/, /^\/link$/, ["url"]], [/^(r\.search|search)\.yahoo\.com$/, /^\//, ["RU"]]
  ];
  // No atob() or URL in the iPhone share extension (JavaScriptCore alone), so both are done by hand here
  function fromBase64(v) {
    var abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", out = "", bits = 0, n = 0;
    v = v.replace(/-/g, "+").replace(/_/g, "/");
    for (var i = 0; i < v.length; i++) {
      var d = abc.indexOf(v[i]); if (d < 0) break;
      bits = (bits << 6 | d) & 0xFFFFFF; n += 6;
      if (n >= 8) { n -= 8; out += String.fromCharCode(bits >> n & 255); }
    }
    return out;
  }
  function decode(v) { try { return decodeURIComponent(String(v).replace(/\+/g, " ")); } catch (e) { return String(v); } }
  /** @param {any} v @returns {string | null} */
  function asAddress(v) {
    if (!v) return null;
    var s = String(v).trim();
    if (/^a1[A-Za-z0-9_\-]{8,}$/.test(s)) {       // Bing writes the address in base64 after "a1"
      s = fromBase64(s.slice(2));
    }
    if (!/^https?:\/\//i.test(s)) { if (/^[a-z][a-z0-9+.\-]*:/i.test(s) || !BARE_RE.test(s)) return null; s = "https://" + s; }
    return s;
  }
  function redirectTarget(link) {
    var parts = /^(?:https?:\/\/)?[^/?#\\]+([^?#]*)(?:\?([^#]*))?/i.exec(link); if (!parts) return null;
    var host = hostOf(link), path = parts[1] || "/", query = {}, m;
    (parts[2] || "").split("&").forEach(function (kv) {
      var at = kv.indexOf("="); if (at > 0 && !(kv.slice(0, at) in query)) query[kv.slice(0, at)] = decode(kv.slice(at + 1));
    });
    // AMP copies: google.com/amp/s/site/page, site-name.cdn.ampproject.org/c/s/site/page
    if ((/^google\./.test(host) && (m = /^\/amp\/(?:s\/)?([^/].*)$/.exec(path))) ||
        (/(^|\.)cdn\.ampproject\.org$/.test(host) && (m = /^\/[a-z]\/(?:s\/)?([^/].*)$/.exec(path)))) return asAddress(decode(m[1]));
    // Google Translate pages: verify--bank-top.translate.goog is verify-bank.top
    if ((m = /^([a-z0-9-]+)\.translate\.goog$/.exec(host))) return asAddress(m[1].replace(/--/g, "\u0000").replace(/-/g, ".").replace(/\u0000/g, "-"));
    for (var i = 0; i < REDIRECT_PARAMS.length; i++) {
      var r = REDIRECT_PARAMS[i];
      if (!r[0].test(host) || !r[1].test(path)) continue;
      for (var j = 0; j < r[2].length; j++) { var to = asAddress(query[r[2][j]]); if (to) return to; }
      // Yahoo puts it in the path: /RU=https%3a%2f%2fsite/RK=…
      if ((m = /\/RU=([^/]+)\//.exec(path))) return asAddress(decode(m[1]));
    }
    return null;
  }

  // The link, or the site it passes you on to (followed up to 3 times), analysed
  function analyseLink(link, opts) {
    var via = null, at = link;
    for (var n = 0; n < 3; n++) { var to = redirectTarget(at); if (!to) break; if (!via) via = hostOf(link); at = to; }
    var a = analyseSite(at, opts);
    if (!via) return a;
    a.link = link; a.via = via;
    if (!a.official) a.signs.push({ id: "link-redirect", weight: 1, params: { host: via, real: a.real },
      reason: "الرابط يبدأ بـ «" + via + "» لكنه يحوّلك إلى موقع آخر: «" + a.real + "»" });
    return a;
  }

  /** @returns {any} */
  function analyseSite(link, opts) {
    var host = hostOf(link);
    var signs = [];
    var parts = host.split(".");
    var tld = parts[parts.length - 1];
    var userHost = userHostOf(host);
    var real = userHost || realDomain(host);
    var sub = host.length > real.length ? host.slice(0, host.length - real.length - 1) : "";
    var subLabels = sub ? sub.split(".") : [];
    var subTokens = sub ? sub.split(/[.\-_0-9]+/).filter(Boolean) : [];
    var realName = real.split(".")[0];
    var realTokens = realName.split(/[\-_0-9]+/).filter(Boolean);
    var hostTokens = host.split(/[.\-_0-9]+/).filter(Boolean);
    var official = userHost ? null : OFFICIAL_OWNER[real];
    var restricted = !userHost && RESTRICTED_RE.test("." + real);

    // wa.me, t.me ...: opens a chat with an unknown number or account
    if (CHAT_HOSTS.indexOf(host) >= 0) {
      signs.push({ id: "link-chat", weight: 1, params: { host: host },
        reason: "الرابط (" + host + ") يفتح محادثة مع رقم أو حساب مجهول، وليس موقعًا رسميًا" });
      return { link: link, host: host, real: real, signs: signs, chat: true };
    }

    if (official) {
      // A neutral note only: the rest of the message is still checked, and this never means "safe".
      signs.push({ id: "link-official", weight: 0, params: { real: real },
        reason: "الرابط يذهب إلى «" + real + "»، وهو الموقع الرسمي المعروف. هذا لا يعني أن الرسالة آمنة؛ تأكد من باقي محتواها" });
    } else {
      // A domain name hidden at the start of the link: omanpost.com.evil.top
      var fakeLooksLikeSite = subLabels.some(function (l) {
        return ["com", "net", "org", "gov", "om", "ae", "sa", "qa", "kw", "bh"].indexOf(l) >= 0;
      });
      // "visa.example.com" or "noon.example.com" are ordinary words, not a company name
      var subBrand = brandIn(subTokens.filter(function (x) { return ["visa", "noon", "sohar", "ups"].indexOf(x) < 0; }));
      if (restricted) { /* the name is checked by the country's registry */ }
      else if (fakeLooksLikeSite || subBrand) {
        signs.push({ id: "link-disguise", weight: 4, params: { real: real, fake: sub },
          reason: "الرابط يبدأ بـ «" + sub + "» ليبدو رسميًا، لكن الموقع الحقيقي هو «" + real + "»" });
      }
      // A misspelled or borrowed brand name: paypa1.com, bankmuskat.com, omantell-rewards.com
      var look = restricted || userHost === "paypal.me" ? null : lookalikeOf(realName);
      // The exact name on a country's own ending (vodafone.xx): often a real branch that is not on our list yet
      if (look === realName && tld.length === 2 && OPEN_CC.indexOf(tld) < 0) {
        signs.push({ id: "link-unlisted", weight: 2, params: { real: real, brand: look },
          reason: "«" + real + "» يحمل اسم «" + look + "»، لكنه ليس في قائمتنا للمواقع الرسمية — تأكد منه من تطبيق الشركة أو موقعها المعروف" });
      } else if (look) {
        signs.push({ id: "link-lookalike", weight: 5, params: { real: real, brand: look },
          reason: "اسم الموقع «" + real + "» يقلّد «" + look + "» وليس موقعه الرسمي" });
      } else {
        // A known name glued to other words: omanpost-delivery.top
        var realBrand = restricted || userHost === "paypal.me" ? null : realTokens.length > 1 ? brandIn(realTokens) :
          (userHost || BRANDS.indexOf(realName) >= 0 ? null : gluedBrandOf(realName));
        if (realBrand) {
          signs.push({ id: "link-brand", weight: 3, params: { brand: realBrand, real: real },
            reason: "اسم الموقع «" + real + "» يقلّد اسم «" + realBrand + "» بإضافة كلمات أخرى" });
        }
      }
      if (RISKY_TLDS.indexOf(tld) >= 0 && SHORTENERS.indexOf(host) < 0 && !userHost)
        signs.push({ id: "link-tld", weight: 3, params: { tld: tld }, reason: "امتداد الموقع (." + tld + ") يكثر استخدامه في الاحتيال" });
      // Bait words as whole words of the host name, never inside another word (bankmuscat ≠ bank)
      var NOT_BAIT = /^(accountan(t|ts|cy)|accounting|supporters?|supportive|trackers?|gifted|payments?gateway)$/;
      function baitIn(tokens) {
        return BAIT_WORDS.filter(function (w) {
          return tokens.some(function (t) {
            return !NOT_BAIT.test(t) && (t === w || t === w + "s" || (w.length >= 5 && t.length > w.length && (t.indexOf(w) === 0 || t.slice(-w.length) === w)));
          });
        });
      }
      var bait = restricted ? [] : baitIn(hostTokens);
      // In front of the site's own name (login.example.com) such a word is ordinary, so it counts less
      var baitWeight = !userHost && bait.length && !baitIn(real.split(/[.\-_0-9]+/).filter(Boolean)).length ? 1 : 3;
      if (bait.length)
        signs.push({ id: "link-bait", weight: baitWeight, params: { word: bait[0] }, reason: "اسم الموقع يحتوي كلمات مثل «" + bait[0] + "» لإيهامك أنه رسمي" });
      if ((host.match(/-/g) || []).length >= 2)
        signs.push({ id: "link-hyphens", weight: 2, reason: "اسم الموقع فيه شرطات كثيرة، وهذا شائع في المواقع المزيّفة" });
      if (parts.length >= 5)
        signs.push({ id: "link-deep", weight: 2, reason: "اسم الموقع طويل بأجزاء كثيرة ليخفي الاسم الحقيقي" });
    }

    if (SHORTENERS.indexOf(host) >= 0)
      signs.push({ id: "link-short", weight: 3, params: { host: host }, reason: "رابط مختصر (" + host + ") يخفي الموقع الحقيقي" });
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || /^(\d{8,10}|0x[0-9a-f]{8})$/.test(host))   // also the one-number form 3232235777
      signs.push({ id: "link-ip", weight: 4, reason: "الرابط رقم بدل اسم موقع — لا تستخدمه الجهات الموثوقة" });
    if (host.indexOf("xn--") >= 0)
      signs.push({ id: "link-punycode", weight: 4, reason: "اسم الموقع فيه حروف مقنّعة تشبه حروفًا أخرى" });
    if (/^http:\/\//i.test(link))
      signs.push({ id: "link-http", weight: 1, reason: "الرابط غير مشفّر (http)" });
    if (/^https?:\/\/[^\/]*@/i.test(link))
      signs.push({ id: "link-at", weight: 3, reason: "الرابط فيه علامة @ تخفي الموقع الحقيقي" });
    if (opts && opts.obfuscated)
      signs.push({ id: "link-obfuscated", weight: 3, reason: "الرابط مكتوب بطريقة مموّهة ليفلت من الفلاتر — المواقع الحقيقية لا تفعل ذلك" });
    if (userHost && !official)
      signs.push({ id: "link-userhost", weight: 2, params: { real: real },
        reason: "الرابط على «" + real + "»، موقع يستطيع أي شخص إنشاء صفحة فيه — لا تديره الجهة التي تذكرها الرسالة" });
    return { restricted: restricted, link: link, host: host, real: real, signs: signs, official: official || null };
  }

  K.redirectTarget = redirectTarget; K.fromBase64 = fromBase64; K.SHORTENERS = SHORTENERS; K.RISKY_TLDS = RISKY_TLDS; K.BAIT_WORDS = BAIT_WORDS; K.HOSTCH = HOSTCH; K.URL_RE = URL_RE; K.TOKEN_RE = TOKEN_RE; K.LEAD_RE = LEAD_RE; K.SCHEME_RE = SCHEME_RE; K.BARE_RE = BARE_RE; K.MAX_TOKEN = MAX_TOKEN; K.TLDS = TLDS; K.SENTENCE_WORDS = SENTENCE_WORDS; K.realBareLink = realBareLink; K.cutGluedArabic = cutGluedArabic; K.SPACED_TLDS = SPACED_TLDS; K.LINK_INVISIBLE = LINK_INVISIBLE; K.linkView = linkView; K.findLinks = findLinks; K.extractLinks = extractLinks; K.legacyHostOf = legacyHostOf; K.hostOf = hostOf; K.SECOND_LEVEL = SECOND_LEVEL; K.realDomain = realDomain; K.BRANDS = BRANDS; K.OFFICIAL = OFFICIAL; K.OFFICIAL_OWNER = OFFICIAL_OWNER; K.CHAT_HOSTS = CHAT_HOSTS; K.NOT_LOOKALIKE = NOT_LOOKALIKE; K.editDistance = editDistance; K.unswap = unswap; K.lookalikeOf = lookalikeOf; K.RESTRICTED_RE = RESTRICTED_RE; K.OPEN_CC = OPEN_CC; K.WORDISH_RE = WORDISH_RE; K.LATIN_RE = LATIN_RE; K.GRCY_RE = GRCY_RE; K.GLUE_WORDS = GLUE_WORDS; K.gluedBrandOf = gluedBrandOf; K.brandIn = brandIn; K.USER_HOSTS = USER_HOSTS; K.USER_SUFFIXES = USER_SUFFIXES; K.OWN_SITES = OWN_SITES; K.userHostOf = userHostOf; K.analyseLink = analyseLink;
});
