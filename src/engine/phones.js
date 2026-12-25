/*
 * Kashif engine, part 5 of 7: Phone numbers (calling codes to countries) and what a QR code contains.
 * Loaded before src/engine.js in the page (index.html) and the offline cache (sw.js);
 * in Node, src/engine.js requires it. Each part adds what it defines to K, the engine's shared parts.
 */
// @ts-check
(function (/** @type {any} */ root, /** @type {(K: any) => void} */ part) {
  if (typeof module !== "undefined" && module.exports) module.exports = part;
  else (root.KashifParts = root.KashifParts || {})["phones"] = part;
})(typeof self !== "undefined" ? self : this, function (K) {
  "use strict";
  var linkView = K.linkView;

  // ---------- Phone numbers ----------
  // International calling codes → region (ISO 3166). Longest prefix wins.
  var CALLING = {
    "968": "OM", "971": "AE", "966": "SA", "965": "KW", "974": "QA", "973": "BH", "20": "EG", "962": "JO", "961": "LB", "963": "SY", "964": "IQ", "970": "PS", "967": "YE", "212": "MA",
    "213": "DZ", "216": "TN", "218": "LY", "249": "SD", "222": "MR", "252": "SO", "253": "DJ", "269": "KM", "211": "SS", "220": "GM", "221": "SN", "223": "ML", "224": "GN", "225": "CI",
    "226": "BF", "227": "NE", "228": "TG", "229": "BJ", "230": "MU", "231": "LR", "232": "SL", "233": "GH", "234": "NG", "235": "TD", "236": "CF", "237": "CM", "238": "CV", "239": "ST",
    "240": "GQ", "241": "GA", "242": "CG", "243": "CD", "244": "AO", "245": "GW", "246": "IO", "248": "SC", "250": "RW", "251": "ET", "254": "KE", "255": "TZ", "256": "UG", "257": "BI",
    "258": "MZ", "260": "ZM", "261": "MG", "262": "RE", "263": "ZW", "264": "NA", "265": "MW", "266": "LS", "267": "BW", "268": "SZ", "27": "ZA", "290": "SH", "291": "ER", "297": "AW",
    "298": "FO", "299": "GL", "30": "GR", "31": "NL", "32": "BE", "33": "FR", "34": "ES", "350": "GI", "351": "PT", "352": "LU", "353": "IE", "354": "IS", "355": "AL", "356": "MT",
    "357": "CY", "358": "FI", "359": "BG", "36": "HU", "370": "LT", "371": "LV", "372": "EE", "373": "MD", "374": "AM", "375": "BY", "376": "AD", "377": "MC", "378": "SM", "380": "UA",
    "381": "RS", "382": "ME", "383": "XK", "385": "HR", "386": "SI", "387": "BA", "389": "MK", "39": "IT", "40": "RO", "41": "CH", "420": "CZ", "421": "SK", "423": "LI", "43": "AT",
    "44": "GB", "45": "DK", "46": "SE", "47": "NO", "48": "PL", "49": "DE", "500": "FK", "501": "BZ", "502": "GT", "503": "SV", "504": "HN", "505": "NI", "506": "CR", "507": "PA",
    "508": "PM", "509": "HT", "51": "PE", "52": "MX", "53": "CU", "54": "AR", "55": "BR", "56": "CL", "57": "CO", "58": "VE", "590": "GP", "591": "BO", "592": "GY", "593": "EC",
    "594": "GF", "595": "PY", "596": "MQ", "597": "SR", "598": "UY", "599": "CW", "60": "MY", "61": "AU", "62": "ID", "63": "PH", "64": "NZ", "65": "SG", "66": "TH", "670": "TL",
    "673": "BN", "674": "NR", "675": "PG", "676": "TO", "677": "SB", "678": "VU", "679": "FJ", "680": "PW", "681": "WF", "682": "CK", "683": "NU", "685": "WS", "686": "KI", "687": "NC",
    "688": "TV", "689": "PF", "690": "TK", "691": "FM", "692": "MH", "7": "RU", "81": "JP", "82": "KR", "84": "VN", "850": "KP", "852": "HK", "853": "MO", "855": "KH", "856": "LA",
    "86": "CN", "880": "BD", "886": "TW", "90": "TR", "91": "IN", "92": "PK", "93": "AF", "94": "LK", "95": "MM", "960": "MV", "972": "IL", "975": "BT", "976": "MN", "977": "NP",
    "98": "IR", "992": "TJ", "993": "TM", "994": "AZ", "995": "GE", "996": "KG", "998": "UZ", "1": "US" };
  // +1 is shared: Canada and the Caribbean have their own area codes. +7 6/7… is Kazakhstan.
  var PLUS1 = { CA: "204 226 236 249 250 257 263 289 306 343 354 365 367 368 382 403 416 418 428 431 437 438 450 468 474 506 514 519 548 579 581 584 587 604 613 639 647 672 683 705 709 742 753 778 780 782 807 819 825 867 873 879 902 905 942", JM: "658 876", TT: "868", BS: "242", BB: "246", DO: "809 829 849", AI: "264", AG: "268", VG: "284", VI: "340", KY: "345", BM: "441", GD: "473", TC: "649", MS: "664", SX: "721", LC: "758", DM: "767", VC: "784", PR: "787 939", KN: "869", GU: "671", MP: "670", AS: "684" };
  function regionOf(cc, digits) {
    if (cc === "1") { var area = digits.slice(1, 4); for (var r in PLUS1) if ((" " + PLUS1[r] + " ").indexOf(" " + area + " ") >= 0) return r; }
    if (cc === "7" && /^7[67]/.test(digits)) return "KZ";
    return CALLING[cc];
  }
  // Arab countries: numbers a bank or government body in the region would plausibly use
  var ARAB_CODES = ["968", "971", "966", "965", "974", "973", "20", "962", "961", "963", "964", "970", "967", "212",
    "213", "216", "218", "249", "222", "252", "253", "269"];
  // A country's name in the reader's language (Intl), or its code where the platform has no names
  function regionName(lang, region) {
    try { if (typeof Intl !== "undefined" && Intl.DisplayNames) return new Intl.DisplayNames([lang === "tl" ? "fil" : lang], { type: "region" }).of(region); }
    catch (e) {}
    return region;
  }
  function callingCode(digits) {
    for (var n = 3; n >= 1; n--) if (CALLING[digits.slice(0, n)]) return digits.slice(0, n);
    return null;
  }
  // International numbers (+… or 00…) and WhatsApp links (wa.me/…), with their region
  function findPhones(text) {
    var view = linkView(String(text || "")), src = view.text, out = [], m;
    // "00" counts only at the start of a number, so "45.00 2026-12-20" (an amount and a date) is not a phone number
    var re = /(?:\+\s?|(?:^|[^\d.,:/+\-])00)(\d[\d \-().]{6,18}\d)|(?:wa\.me\/|whatsapp\.com\/send\/?\?phone=)(\d{8,15})/gi;
    while ((m = re.exec(src))) {
      var digits = (m[1] || m[2]).replace(/\D/g, "");
      if (digits.length < 8 || digits.length > 15) continue;
      var cc = callingCode(digits);
      if (!cc) continue;
      var raw = m[2] ? m[0] : m[0].replace(/^[^+\d]+/, "");
      var at = m.index + m[0].length - raw.length;
      out.push({ raw: raw, digits: digits, cc: cc, region: regionOf(cc, digits), arab: ARAB_CODES.indexOf(cc) >= 0,
                 start: view.map[at], end: view.map[Math.min(at + raw.length, view.map.length - 1) - 1] + 1 });
    }
    return out;
  }

  // ---------- QR code contents ----------
  // What a scanned code really does, when it is not a web link
  function params(q) {
    var o = {};
    (q || "").split("&").forEach(function (kv) {
      var i = kv.indexOf("="); if (i < 0) return;
      try { o[kv.slice(0, i).toLowerCase()] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, " ")); }
      catch (e) { o[kv.slice(0, i).toLowerCase()] = kv.slice(i + 1); }
    });
    return o;
  }
  function qrInfo(data) {
    var s = String(data || "").trim(), m;
    // Codes that link a new device to your account: whoever shows you the code gets the account
    if (/^(https?:\/\/wa\.me\/settings\/linked_devices\S*|[12]@[A-Za-z0-9+\/=,_\-]{40,})$/i.test(s)) return { type: "device", app: "WhatsApp" };
    if (/^(tg:\/\/login\?|https?:\/\/t\.me\/login\/)/i.test(s)) return { type: "device", app: "Telegram" };
    if (/^(sgnl:\/\/linkdevice|tsdevice:)/i.test(s)) return { type: "device", app: "Signal" };
    if (/^https:\/\/(www\.)?discord(app)?\.com\/ra\//i.test(s)) return { type: "device", app: "Discord" };
    if ((m = /^(?:upi:\/\/(?:pay|mandate|collect)|(?:phonepe|paytmmp|paytm|gpay|tez|bhim|credpay):\/\/(?:upi\/)?(?:pay|mandate|collect))\/?\?(.*)$/i.exec(s))) {
      var p = params(m[1]);
      return { type: "upi", payee: p.pn || "", address: p.pa || "", amount: p.am || "", currency: p.cu || (p.am ? "INR" : ""), note: p.tn || "" };
    }
    if (/^000201/.test(s) && /6304[0-9A-F]{4}$/i.test(s)) return { type: "merchant" };        // EMV payment code
    if (/^WIFI:/i.test(s)) {
      var f = function (k) { var r = new RegExp("[:;]" + k + ":((?:\\\\.|[^;])*)", "i").exec(s); return r ? r[1].replace(/\\(.)/g, "$1") : ""; };
      return { type: "wifi", network: f("S"), security: f("T") || "nopass", password: !!f("P") };
    }
    if ((m = /^tel:(.+)$/i.exec(s))) return { type: "tel", number: m[1].trim() };
    if ((m = /^(?:sms|smsto|mms|mmsto):([^?:]*)[?:]?(?:body=)?(.*)$/i.exec(s)))
      return { type: "sms", number: m[1].trim(), body: (function () { try { return decodeURIComponent(m[2]); } catch (e) { return m[2]; } })() };
    if ((m = /^mailto:([^?]*)/i.exec(s)) || (m = /^MATMSG:TO:([^;]*)/i.exec(s))) return { type: "mail", to: m[1] };
    if ((m = /^(bitcoin|ethereum|litecoin|tron|usdt|bitcoincash|dogecoin|monero|ripple|solana|bnb|binancecoin):([^?]+)\??(.*)$/i.exec(s)))
      return { type: "crypto", coin: m[1].toLowerCase(), address: m[2], amount: params(m[3]).amount || params(m[3]).value || "" };
    if (/^(bc1[a-z0-9]{20,60}|[13][a-km-zA-HJ-NP-Z1-9]{25,34}|0x[a-fA-F0-9]{40}|T[1-9A-HJ-NP-Za-km-z]{33})$/.test(s))
      return { type: "crypto", coin: "", address: s, amount: "" };
    if (/^geo:/i.test(s)) return { type: "geo" };
    if (/^BEGIN:VCARD/i.test(s)) { var fn = /\nFN[^:]*:(.*)/i.exec(s); return { type: "contact", name: fn ? fn[1].trim() : "" }; }
    if ((m = /^MECARD:(?:.*;)?N:([^;]*)/i.exec(s))) return { type: "contact", name: m[1] };
    if (/^(https?:\/\/|www\.)/i.test(s)) return { type: "url" };
    return { type: "text" };
  }

  K.CALLING = CALLING; K.PLUS1 = PLUS1; K.regionOf = regionOf; K.ARAB_CODES = ARAB_CODES; K.regionName = regionName; K.callingCode = callingCode; K.findPhones = findPhones; K.params = params; K.qrInfo = qrInfo;
});
