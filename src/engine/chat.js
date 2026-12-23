/*
 * Kashif engine, part 6 of 7: A whole conversation copied or exported from WhatsApp.
 * Loaded before src/engine.js in the page (index.html) and the offline cache (sw.js);
 * in Node, src/engine.js requires it. Each part adds what it defines to K, the engine's shared parts.
 */
// @ts-check
(function (/** @type {any} */ root, /** @type {(K: any) => void} */ part) {
  if (typeof module !== "undefined" && module.exports) module.exports = part;
  else (root.KashifParts = root.KashifParts || {})["chat"] = part;
})(typeof self !== "undefined" ? self : this, function (K) {
  "use strict";
  var normalize = K.normalize;

  // ---------- A whole conversation ----------
  // A chat copied or exported from WhatsApp: "[20/12/2026, 10:15:32] Name: text", "20/12/2026, 10:15 - Name: text",
  // "[10:15 PM, 12/20/2026] Name: text", also with Arabic-Indic digits and direction marks. Returns its messages
  // (sender and text) when there are 3 or more, else null.
  var CHAT_LINE = /^\[?(?:\d{1,4} ?[\/.\-] ?\d{1,2} ?[\/.\-] ?\d{1,4}[,،]? +\d{1,2}:\d{2}(?::\d{2})?(?: ?[AaPpصم]\.?[Mm]?\.?)?|\d{1,2}:\d{2}(?::\d{2})?(?: ?[AaPpصم]\.?[Mm]?\.?)?[,،] *\d{1,4} ?[\/.\-] ?\d{1,2} ?[\/.\-] ?\d{1,4}) *\]? *(?:- *)?([^:\n]{1,40}?): ?/;
  var CHAT_NOTE = /^[\s\u200e\u200f]*(?:<?(?:image|video|audio|sticker|GIF|document|Media|contact card) omitted>?|This message was deleted\.?|You deleted this message\.?|Missed (?:voice|video) call|تم حذف هذه الرسالة\.?|لقد حذفت هذه الرسالة\.?)[\s\u200e\u200f]*$/i;
  function parseChat(text) {
    var src = String(text || "");
    // Same length as the original: direction marks become spaces, Arabic-Indic digits become 0-9
    // (and the narrow or no-break space iPhones put before AM/PM, and a Windows line ending's \r)
    var flat = src.replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\u00a0\u202f\r]/g, " ").replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
                  .replace(/[\u06f0-\u06f9]/g, function (d) { return String(d.charCodeAt(0) - 0x06f0); });
    var msgs = [], pos = 0;
    flat.split("\n").forEach(function (line) {
      var m = CHAT_LINE.exec(line.replace(/^\s+/, ""));
      if (m) msgs.push({ who: m[1].trim(), start: pos + line.indexOf(m[0].trim().charAt(0)) + m[0].trim().length, text: "" });
      if (msgs.length) {
        var last = msgs[msgs.length - 1];
        var body = m ? line.replace(/^\s+/, "").slice(m[0].length) : line;
        last.text += (last.text ? "\n" : "") + src.substr(pos + (line.length - body.length), body.length).replace(/\r$/, "");
      }
      pos += line.length + 1;
    });
    // Empty lines and WhatsApp's own notes ("image omitted", "This message was deleted") are not messages
    msgs = msgs.filter(function (x) { return x.text.trim() && !CHAT_NOTE.test(x.text); });
    if (msgs.length < 3) return null;
    var who = {}; msgs.forEach(function (x) { who[x.who] = 1; });
    return { messages: msgs.map(function (x) { return { who: x.who, text: x.text }; }), senders: Object.keys(who).length };
  }
  // How a long scam starts (a wrong number or a friendly hello from a stranger) and where it goes (money)
  var CHAT_OPENER = /^\W*(hi|hello|hey|good (morning|evening|afternoon)|how are you( doing)?|nice to meet you|مرحبا|السلام عليكم|هلا|اهلا|كيف حالك|صباح الخير|مساء الخير|تشرفنا)\W*$/i;
  var CHAT_MONEY = ["invest", "crypto", "invest-group", "shares", "like-earn", "job", "money", "deposit-first", "gift-card",
                    "recruitment-fee", "upfront-fee", "loan", "money-mule", "safe-account", "fund-recovery"];
  function chatEscalation(chat) {
    var opener = -1, money = -1, who = null;
    chat.messages.slice(0, 80).forEach(function (m, i) {
      var r = K.checkPart(m.text);
      var ids = r.reasons.map(function (x) { return x.id; });
      if (opener < 0 && (ids.indexOf("wrong-number") >= 0 || CHAT_OPENER.test(normalize(m.text).trim()))) { opener = i; who = m.who; }
      else if (opener >= 0 && money < 0 && m.who === who && ids.some(function (id) { return CHAT_MONEY.indexOf(id) >= 0; })) money = i;
    });
    return opener >= 0 && money > opener ? { opener: opener + 1, money: money + 1 } : null;
  }

  K.CHAT_LINE = CHAT_LINE; K.CHAT_NOTE = CHAT_NOTE; K.parseChat = parseChat; K.CHAT_OPENER = CHAT_OPENER; K.CHAT_MONEY = CHAT_MONEY; K.chatEscalation = chatEscalation;
});
