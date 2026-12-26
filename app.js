{
  // Change this to the address where you publish the site (used in the family warning)
  const SITE_URL = "https://jssrom.github.io/kashif/";
  const REPO = "https://github.com/jssrom/kashif";
  // iCloud link of the ready-made iPhone shortcut (fill in after sharing it from the Shortcuts app)
  const SHORTCUT_URL = "";
  // Where "Report this message" can send a report. Empty: people copy it (or use GitHub). Set one to add a button.
  const REPORT_EMAIL = "";        // e.g. "reports@example.com"
  const REPORT_WHATSAPP = "";     // international digits only, e.g. "96890000000"
  const UA = navigator.userAgent || "";
  const IS_IOS = /iP(hone|ad|od)/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
  const IS_ANDROID = /Android/i.test(UA);
  // Inside the Android app the page is served from files in the app, under this address reserved by Google
  const IN_APP = location.hostname === "appassets.androidplatform.net";
  // All libraries are served from this site (vendor/), never from another server.
  const TESSERACT = { workerPath: "vendor/tesseract/worker.min.js", corePath: "vendor/tesseract/core",
                      langPath: "vendor/tesseract/lang", workerBlobURL: false, gzip: true };

  const $ = (id) => document.getElementById(id);
  const msg = $("msg"), statusEl = $("status"), result = $("result");
  const { I18N, LANGS, reasonText, adviceText } = KashifI18n;
  // Each verdict has its own shape, so it reads without colour too: octagon (stop), triangle (warning), circle (note)
  const SVGNS = "http://www.w3.org/2000/svg";
  const SHAPES = { danger: "M16 2.5h16L45.5 16v16L32 45.5H16L2.5 32V16z", suspicious: "M24 3.5c1.4 0 2.6.7 3.3 1.9l18 31.4c1.5 2.6-.4 5.7-3.3 5.7H6c-2.9 0-4.8-3.1-3.3-5.7l18-31.4A3.8 3.8 0 0 1 24 3.5z",
                   unclear: "M24 2.5a21.5 21.5 0 1 1 0 43 21.5 21.5 0 0 1 0-43z" };
  const GLYPHS = { danger: "M24 13v13M24 33.5v.5", suspicious: "M24 17v11M24 34.5v.5", unclear: "M24 21.5v12.5M24 14.5v.5" };
  function svgEl(paths, size) {
    const s = document.createElementNS(SVGNS, "svg");
    s.setAttribute("viewBox", "0 0 48 48"); s.setAttribute("width", size); s.setAttribute("height", size); s.setAttribute("aria-hidden", "true");
    paths.forEach(([d, cls]) => { const p = document.createElementNS(SVGNS, "path"); p.setAttribute("d", d); p.setAttribute("class", cls); s.appendChild(p); });
    return s;
  }
  function verdictIcon(level) { return svgEl([[SHAPES[level], "sh"], [GLYPHS[level], "gl"]], 52); }
  // A small line icon (same style as the rest of the page)
  function lineIcon(d) { const s = svgEl([[d, "li"]], 16); s.setAttribute("viewBox", "0 0 24 24"); s.classList.add("lic"); return s; }
  const PHONE_ICON = "M6.5 3.5h3l1.5 4.5-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4.5 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z";

  let lang = "ar";
  let last = null; // { text, source, me }: me is the reader's own name in a checked chat
  let lastResult = null;   // the result on screen, for the report

  // ---------- Language ----------
  const CANONICAL = Object.fromEntries(LANGS.map((l) => [l, SITE_URL + "?lang=" + l]));
  function pickLang() {
    try {
      // Taken from Kashif's own list, never from the address itself
      const p = LANGS[LANGS.indexOf(new URLSearchParams(location.search).get("lang"))];
      if (p) { try { localStorage.setItem("kashif-lang", p); } catch (e) {} return p; }
    } catch (e) {}
    try { const saved = LANGS[LANGS.indexOf(localStorage.getItem("kashif-lang"))]; if (saved) return saved; } catch (e) {}
    const nav = (navigator.languages || [navigator.language || "ar"]).map((l) => String(l).toLowerCase().split("-")[0]);
    // The first of the phone's languages that Kashif speaks, in the order the person chose
    for (const l of nav) { const code = LANGS[LANGS.indexOf(l === "fil" ? "tl" : l)]; if (code) return code; }
    return "ar";
  }

  function t(key) { return I18N[lang].ui[key] != null ? I18N[lang].ui[key] : I18N.en.ui[key]; }

  function applyLang() {
    const L = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = L.dir;
    document.title = t("title");
    const meta = document.querySelector('meta[name="description"]'); if (meta) meta.content = t("metaDesc");
    // On a language's own address (?lang=en) that address is the canonical one
    let given = null; try { given = new URLSearchParams(location.search).get("lang"); } catch (e) {}
    const can = document.querySelector('link[rel="canonical"]');
    if (can && given) can.href = CANONICAL[lang] || SITE_URL;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (k === "brand") { el.textContent = lang === "ar" || lang === "ur" ? (lang === "ur" ? "کاشف" : "كاشف") : "Kashif"; return; }
      const v = t(k); if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $("how").innerHTML = "";
    t("how").forEach(([h, d]) => {
      const div = document.createElement("div"), b = document.createElement("b"), p = document.createElement("p");
      b.textContent = h; p.textContent = d; div.append(b, p); $("how").appendChild(div);
    });
    const steps = $("iosSteps"); steps.replaceChildren();
    (t("iosSteps") || []).forEach((x) => { const li2 = document.createElement("li"); li2.textContent = x; steps.appendChild(li2); });
    $("iosBox").hidden = !IS_IOS;
    if (SHORTCUT_URL) { $("iosLink").href = SHORTCUT_URL; $("iosLink").hidden = false; }
    $("lang").value = lang;
    $("guidesLink").href = guideBase();
    if (typeof setupFast === "function") setupFast();
    if (typeof setupAlerts === "function") setupAlerts();
    fillOcrLangs();
    if (last) render(last.text, last.source, false, last.me);
  }

  const sel = $("lang");
  LANGS.forEach((code) => { const o = document.createElement("option"); o.value = code; o.textContent = I18N[code].name; sel.appendChild(o); });
  sel.addEventListener("change", () => {
    lang = LANGS[LANGS.indexOf(sel.value)] || lang;
    try { localStorage.setItem("kashif-lang", lang); } catch (e) {}
    // The iPhone app keeps no website data, so it remembers the language itself
    try { window.webkit.messageHandlers.kashifLang.postMessage(lang); } catch (e) {}
    // Each language has its own address (?lang=en), so it can be shared and found in that language
    try { history.replaceState(null, "", location.pathname + "?lang=" + lang); } catch (e) {}
    applyLang();
  });

  // ---------- Helpers ----------
  function siteUrl() {
    if (/^https:/.test(location.protocol) && !IN_APP) return location.origin + location.pathname;
    return SITE_URL;
  }
  // The address to share: the site in the language being used, so the person who opens it reads the same language
  function shareUrl() { return siteUrl() + "?lang=" + lang; }
  // This page's address with nothing but its language: no message, no #paste or #shared
  function address() {
    let p = null; try { p = new URLSearchParams(location.search).get("lang"); } catch (e) {}
    return location.pathname + (p ? "?lang=" + lang : "");
  }
  // The guides in the reader's language, or in English when that language has none yet
  function guideBase(l) {
    const G = self.KashifGuides, code = l || lang;
    return G && G.bases[code] ? G.bases[code] : code === "ar" ? "guides/" : "guides/en/";
  }
  function setStatus(s) { statusEl.textContent = s || ""; }
  function li(text) { const el = document.createElement("li"); el.textContent = text; return el; }
  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  // A link shown with the real site highlighted: omanpost.com.[secure-pay.top]
  function linkLine(l) {
    const row = el("div", "lk");
    const cut = l.host.length - l.real.length;
    if (cut > 0) row.appendChild(el("span", "fake", l.host.slice(0, cut)));
    row.appendChild(el("span", cut > 0 ? "real" : "", l.real));
    if (cut > 0) row.appendChild(el("small", "", t("realLabel") + ": " + l.real));
    if (l.via) row.appendChild(el("small", "", t("viaLabel").replace("{host}", "\u2066" + l.via + "\u2069")));
    return row;
  }

  // ---------- Result ----------
  let cutText = null;   // the text of a picture too long to be read to its end (the note stays after a language change)
  function render(text, source, scroll = true, me = null) {
    // The same message shown again (another language, "that's me" in a chat): help that was open stays open
    const openCase = last && last.text === text && !scroll && !$("clickedBody").hidden ? (document.querySelector('.copt[aria-pressed="true"]') || { dataset: { case: "" } }).dataset.case : null;
    last = { text, source, me };
    hush();
    const r = Kashif.check(text, me ? { source, me } : { source });
    const [title, sub] = I18N[lang].levels[r.level];
    $("verdict").className = "verdict " + r.level;
    result.className = "result lvl-" + r.level;
    const vIcon = $("vIcon");
    vIcon.replaceChildren(verdictIcon(r.level));
    vIcon.classList.remove("pop"); void vIcon.offsetWidth; vIcon.classList.add("pop");   // replay the reveal on every check
    $("vTitle").textContent = title;
    $("vSub").textContent = sub;

    // Very long messages are only checked up to a limit (protects the page from freezing)
    const tn = $("truncNote");
    const cut = source === "image" && cutText === text;
    tn.hidden = !r.truncated && !cut;
    if (cut) tn.textContent = t("imageCut");
    else if (r.truncated) tn.textContent = t("truncated").replace("{n}", String(Kashif.MAX_TOTAL)).replace("{t}", String(Kashif.MAX_TAIL));

    // A clear warning when nothing was found: no signs does not mean safe
    const uw = $("uWarn");
    uw.hidden = r.level !== "unclear";
    if (!uw.hidden) {
      $("uwTitle").textContent = t("unclearTitle");
      $("uwBody").textContent = t("unclearBody");
      $("uwEnd").textContent = t("unclearEnd");
      const qs = $("uwQs"); qs.replaceChildren();
      t("unclearQs").forEach((q) => qs.appendChild(li(q)));
    }

    // The summary at the top fits one phone screenshot: verdict, the 3 strongest reasons and the first step.
    // Any other signs follow in their own box.
    const TOP = 3;
    const reasons = r.reasons.slice().sort((a, b) => b.weight - a.weight);
    const vTop = $("vTop"); vTop.replaceChildren();
    reasons.slice(0, TOP).forEach((x) => vTop.appendChild(li(reasonText(lang, x))));
    vTop.hidden = !reasons.length;
    const why = $("why"); why.replaceChildren();
    reasons.slice(TOP).forEach((x) => why.appendChild(li(reasonText(lang, x))));
    why.hidden = $("whyHead").hidden = reasons.length <= TOP;
    const first = r.level !== "unclear" && r.advice[0];
    $("vAct").hidden = !first;
    if (first) $("vActText").textContent = adviceText(lang, first);
    $("vSite").textContent = siteUrl().replace(/^https?:\/\//, "").replace(/\/$/, "");

    // A guide page that explains this kind of scam: in the reader's language, else English, else Arabic
    const gl = $("guideLink"), G = self.KashifGuides;
    let guide = null;
    if (G && r.level !== "unclear") for (const x of reasons) { guide = G.guides.find((g) => g.ids.includes(x.id)); if (guide) break; }
    gl.hidden = !guide;
    if (guide) {
      const gLang = guide.langs.includes(lang) ? lang : guide.langs.includes("en") && lang !== "ar" ? "en" : "ar";
      gl.href = G.bases[gLang] + guide.slug + "/";
      gl.hreflang = gLang;
      gl.textContent = t(gLang === lang ? "guideLink" : "guideLinkOther").replace("{title}", guide.title[gLang]);
      gl.style.setProperty("--scam", 'url("icons/scams/' + guide.slug + '.svg")');
    }

    // The message with the parts that raised a sign marked
    const hl = $("hlBox"), hlText = $("hlText");
    hlText.replaceChildren();
    if (r.spans && r.spans.length && source !== "qr") {
      // In a long message, start a little before the first sign
      const from = r.spans[0].start > 900 ? r.spans[0].start - 200 : 0;
      let pos = from;
      const shown = Math.min(text.length, from + 1200);
      if (from) hlText.appendChild(document.createTextNode("…"));
      r.spans.forEach((sp) => {
        if (sp.start >= shown) return;
        if (sp.start > pos) hlText.appendChild(document.createTextNode(text.slice(pos, sp.start)));
        const m = document.createElement("mark");
        m.className = "m-" + r.level;
        m.textContent = text.slice(Math.max(sp.start, pos), Math.min(sp.end, shown));
        // Links and other Latin-only parts keep their own left-to-right order inside Arabic text
        if (!/[\u0600-\u06FF]/.test(m.textContent) && /[a-z]/i.test(m.textContent)) { m.dir = "ltr"; if (m.textContent.length <= 30) m.classList.add("nw"); }
        hlText.appendChild(m);
        pos = Math.max(pos, Math.min(sp.end, shown));
      });
      if (pos < shown) hlText.appendChild(document.createTextNode(text.slice(pos, shown)));
      if (shown < text.length) hlText.appendChild(document.createTextNode("…"));
      hl.hidden = false;
    } else hl.hidden = true;

    // "This result is wrong": opens a GitHub issue. The message is never pre-filled.
    const verdictName = I18N[lang].levels[r.level][0];
    const tpl = r.level === "unclear" ? "new-scam.md" : "false-alarm.md";
    $("wrongBtn").href = REPO + "/issues/new?template=" + tpl + "&body=" +
      encodeURIComponent(String(t("wrongBody")).replace("{verdict}", verdictName));

    const box = $("links"); box.replaceChildren();
    if (source === "qr" || r.qr) {
      const q = el("div", "qrbox");
      // What the code really does (payment, Wi-Fi, call…), then its details, then the raw content
      q.appendChild(el("b", "", r.qr ? t("qr_" + r.qr.type) || t("qrFound") : t("qrFound")));
      const ROWS = { upi: [["qrPayee", "payee"], ["qrAddress", "address"], ["qrAmount", "amount", "currency"], ["qrNote", "note"]],
        crypto: [["qrCoin", "coin"], ["qrAddress", "address"], ["qrAmount", "amount"]], wifi: [["qrNetwork", "network"]],
        tel: [["qrNumber", "number"]], sms: [["qrNumber", "number"], ["qrBody", "body"]], mail: [["qrAddress", "to"]], contact: [["qrName", "name"]] };
      ((r.qr && ROWS[r.qr.type]) || []).forEach(([label, key, extra]) => {
        const v = r.qr[key]; if (!v) return;
        const row = el("div", "qrrow"); row.append(el("span", "", t(label) + ": "));
        const val = el("bdi", "", v + (extra && r.qr[extra] ? " " + r.qr[extra] : "")); row.appendChild(val);
        q.appendChild(row);
      });
      q.appendChild(el("div", "lk", text));
      box.appendChild(q);
    }
    if (r.links.length) {
      box.appendChild(el("b", "", t("linksLabel")));
      r.links.forEach((l) => box.appendChild(linkLine(l)));
    }
    // Phone numbers with their country (named in the reader's language)
    if (r.phones && r.phones.length) {
      box.appendChild(el("b", "", t("phonesTitle")));
      let names = null;
      try { names = new Intl.DisplayNames([lang === "tl" ? "fil" : lang], { type: "region" }); } catch (e) {}
      r.phones.forEach((p) => {
        const row = el("div", "phone" + (p.arab ? "" : " far"));
        const num = el("bdi", "", p.number); num.dir = "ltr";
        row.append(lineIcon(PHONE_ICON), num, document.createTextNode(" — " + regionLabel(names, p.region)));
        box.appendChild(row);
      });
    }
    box.hidden = !box.childNodes.length;
    // The box holds the other signs, the guide link and the links; hide it when it has none of them
    $("whyBox").hidden = why.hidden && gl.hidden && box.hidden;

    const todo = $("todo"); todo.replaceChildren();
    r.advice.forEach((a) => todo.appendChild(li(adviceText(lang, a))));
    // The phone's own protection, for this phone
    if (r.level !== "unclear" && (IS_IOS || IS_ANDROID)) todo.appendChild(li(t(IS_IOS ? "tipIos" : "tipAndroid")));

    const warn = Kashif.warningText(text, shareUrl(), I18N[lang].warn);
    $("warnBtn").href = "https://wa.me/?text=" + encodeURIComponent(warn);
    $("warnBtn").dataset.text = warn;
    $("warnBtn").closest(".share").hidden = r.level === "unclear";

    // A whole conversation was checked; or only a phone number
    const vChat = $("vChat");
    vChat.hidden = !r.chat;
    if (r.chat) vChat.textContent = t("chatNote").replace("{n}", r.chat.messages).replace("{k}", r.chat.senders);
    // Which message raised it, and who sent it
    const flag = r.chat && r.chat.flagged;
    $("vFlag").hidden = !flag;
    if (flag) {
      $("vFlagWho").textContent = t("chatFlag").replace("{n}", flag.number).replace("{who}", "\u2068" + flag.who + "\u2069");
      $("vFlagText").textContent = flag.text.length > 220 ? flag.text.slice(0, 220) + "…" : flag.text;
    }
    // The reader's own messages are not the sender's: they can say which name is theirs
    const names = r.chat ? r.chat.names : [], meBox = $("chatMe"), meList = $("chatMeNames");
    meBox.hidden = names.length < 2 || names.length > 8;
    meList.replaceChildren();
    if (!meBox.hidden) names.forEach((n) => {
      const b = el("button", "chip-btn", n); b.type = "button"; b.dir = "auto";
      b.setAttribute("aria-pressed", String(n === me));
      b.addEventListener("click", () => { render(text, source, false, n === me ? null : n); const x = document.querySelector('#chatMeNames [aria-pressed="true"]') || meList.firstChild; if (x) x.focus(); });
      meList.appendChild(b);
    });
    const vPhone = $("vPhone"), phoneOnly = r.phones && r.phones.length === 1 && text.replace(/[\s+\-().\d]/g, "").length <= 3;
    vPhone.hidden = !phoneOnly;
    if (phoneOnly) {
      let country = r.phones[0].region;
      try { country = new Intl.DisplayNames([lang === "tl" ? "fil" : lang], { type: "region" }).of(country); } catch (e) {}
      vPhone.textContent = t("phoneOnly").replace("{country}", country);
    }
    // Report: closed, and filled again from this message when opened
    $("reportOpen").setAttribute("aria-expanded", "false"); $("reportBody").hidden = true; $("reportStatus").textContent = "";
    lastResult = r;

    // The easy view: the result in one sentence
    $("easyLine").textContent = t("easySay")[r.level];
    updateSpeak();

    // "Already tapped or replied?": steps for what happened. Shown for every result: Kashif can miss a scam,
    // and the person it was missed for needs this help most
    $("clickedOpen").setAttribute("aria-expanded", String(openCase !== null));
    $("clickedBody").hidden = openCase === null; $("clickedSteps").hidden = true;
    document.querySelectorAll(".copt").forEach((b) => b.setAttribute("aria-pressed", "false"));
    if (openCase) showCase(openCase);

    // Once, on a phone: point to the faster way (sharing the message straight to Kashif)
    let tipShown = true;
    try { tipShown = !!localStorage.getItem("kashif-tip"); } catch (e) {}
    $("shareNudge").hidden = tipShown || !(IS_ANDROID || IS_IOS) || IN_APP;
    if (!$("shareNudge").hidden) { try { localStorage.setItem("kashif-tip", "1"); } catch (e) {} }

    result.hidden = false;
    rememberSeen();
    if (scroll) result.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }

  // Hide the previous result, so it is never taken for the result of a new picture that could not be read
  function clearResult() { result.hidden = true; last = null; hush(); }

  // ---------- The easy view: bigger text and a short result, for people who find the full page hard ----------
  let easy = false;
  function setEasy(on, save) {
    easy = on;
    document.documentElement.classList.toggle("easy", on);
    $("easyBtn").setAttribute("aria-pressed", String(on));
    if (save) try { if (on) localStorage.setItem("kashif-easy", "1"); else localStorage.removeItem("kashif-easy"); } catch (e) {}
    if (!on) hush();
  }
  $("easyBtn").addEventListener("click", () => setEasy(!easy, true));

  // Reading the RESULT aloud (never the message), and only with a voice that is on this device: some browsers
  // also offer voices that work by sending the text to a server, and those are not used
  const speech = window.speechSynthesis;
  function localVoice() {
    if (!speech || !window.SpeechSynthesisUtterance) return null;
    const codes = lang === "tl" ? ["fil", "tl"] : [lang];
    return speech.getVoices().find((v) => v.localService === true && codes.includes(String(v.lang).toLowerCase().split(/[-_]/)[0])) || null;
  }
  function hush() { try { if (speech) speech.cancel(); } catch (e) {} }
  function updateSpeak() { $("speakBtn").hidden = !localVoice(); }
  if (speech && speech.addEventListener) speech.addEventListener("voiceschanged", updateSpeak);
  $("speakBtn").addEventListener("click", () => {
    const v = localVoice(); if (!v || !lastResult) return;
    if (speech.speaking) { hush(); return; }
    const u = new SpeechSynthesisUtterance([I18N[lang].levels[lastResult.level][0], t("easySay")[lastResult.level],
      $("vAct").hidden ? "" : t("firstStep") + " " + $("vActText").textContent].filter(Boolean).join(". "));
    u.voice = v; u.lang = v.lang; u.rate = 0.9;
    speech.speak(u);
  });

  // ---------- After a scam: what to do now ----------
  $("clickedOpen").addEventListener("click", () => {
    const open = $("clickedOpen").getAttribute("aria-expanded") !== "true";
    $("clickedOpen").setAttribute("aria-expanded", String(open));
    $("clickedBody").hidden = !open;
  });
  // Numbers in the hotline list become links: a phone call, except where the official channel is a text or WhatsApp
  const HOT_LINKS = { "330330": "sms:330330", "97283939": "https://wa.me/96597283939" };
  function withLinks(text) {
    const li2 = document.createElement("li");
    String(text).split(/(\b\d{3,8}\b)/).forEach((part, i) => {
      if (i % 2 === 0) { if (part) li2.appendChild(document.createTextNode(part)); return; }
      const a = document.createElement("a"); a.textContent = part; a.dir = "ltr";
      a.href = HOT_LINKS[part] || "tel:" + part;
      if (/^https:/.test(a.href)) { a.target = "_blank"; a.rel = "noopener"; }
      li2.appendChild(a);
    });
    return li2;
  }
  function showCase(name) {
    document.querySelectorAll(".copt").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.case === name)));
    const list = $("clickedList"); list.replaceChildren();
    (t("cases")[name] || []).forEach((s) => list.appendChild(li(s)));
    const hot = $("hotlines"); hot.replaceChildren();
    (t("hotlines") || []).forEach((s) => hot.appendChild(withLinks(s)));
    $("clickedSteps").hidden = false;
  }
  document.querySelectorAll(".copt").forEach((b) => b.addEventListener("click", () => showCase(b.dataset.case)));

  // The country's name, or its code if this browser cannot name it
  function regionLabel(names, region) { try { return (names && names.of(region)) || region; } catch (e) { return region; } }

  // ---------- Reporting a message, with no GitHub account needed ----------
  // The report: the message with personal details hidden and its links made unclickable, plus the result
  function reportText() {
    const text = last ? last.text : "";
    const r = lastResult || Kashif.check(text);
    return "Kashif " + Kashif.version + " · " + I18N.en.levels[r.level][0] + "\n" +
      "Signs: " + (r.reasons.map((x) => x.id).join(", ") || "none") + "\n\n" + Kashif.reportText(text, r);
  }
  function updateReportLinks() {
    const s = $("reportText").value;
    $("reportMail").hidden = !REPORT_EMAIL;
    if (REPORT_EMAIL) $("reportMail").href = "mailto:" + REPORT_EMAIL + "?subject=" + encodeURIComponent("Kashif report") + "&body=" + encodeURIComponent(s);
    $("reportWa").hidden = !REPORT_WHATSAPP;
    if (REPORT_WHATSAPP) $("reportWa").href = "https://wa.me/" + REPORT_WHATSAPP + "?text=" + encodeURIComponent(s);
    const tpl = lastResult && lastResult.level === "unclear" ? "new-scam.md" : "false-alarm.md";
    $("reportGh").href = REPO + "/issues/new?template=" + tpl + "&body=" + encodeURIComponent(s.slice(0, 4000));
  }
  $("reportOpen").addEventListener("click", () => {
    const open = $("reportOpen").getAttribute("aria-expanded") !== "true";
    $("reportOpen").setAttribute("aria-expanded", String(open));
    $("reportBody").hidden = !open;
    if (open) { $("reportText").value = reportText(); updateReportLinks(); }
  });
  $("reportText").addEventListener("input", updateReportLinks);
  $("reportCopy").addEventListener("click", async () => {
    const s = $("reportText").value;
    try { await navigator.clipboard.writeText(s); $("reportStatus").textContent = t("reportCopied"); }
    catch (e) { $("reportText").select(); $("reportStatus").textContent = t("copyManual") || t("reportCopied"); }
  });

  // ---------- New this month ----------
  function setupAlerts() {
    const A = self.KashifAlerts, box = $("alerts");
    if (!A || !A.items || !A.items.length) { box.hidden = true; return; }
    const [y, m] = A.month.split("-").map(Number);
    let label = A.month;
    try { label = new Intl.DateTimeFormat(lang === "tl" ? "fil" : lang, { month: "long", year: "numeric" }).format(new Date(y, m - 1, 1)); } catch (e) {}
    $("alertsMonth").textContent = label;
    const ul = $("alertsList"); ul.replaceChildren();
    A.items.forEach((it) => {
      const tx = it.text[lang] || it.text.en;
      const item = document.createElement("li");
      item.append(el("b", "", tx[0]), el("p", "", tx[1]));
      if (it.guide && self.KashifGuides) {
        const g = self.KashifGuides.guides.find((x) => x.slug === it.guide);
        if (g) {
          const gl = g.langs.includes(lang) ? lang : g.langs.includes("en") && lang !== "ar" ? "en" : "ar";
          const a2 = el("a", "", t("alertsGuide")); a2.href = self.KashifGuides.bases[gl] + g.slug + "/"; a2.hreflang = gl;
          item.appendChild(a2);
        }
      }
      ul.appendChild(item);
    });
    box.hidden = false;
  }

  // ---------- Sharing Kashif ----------
  function openWhatsApp(text) { window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener"); }
  document.querySelectorAll("[data-share]").forEach((b) => b.addEventListener("click", async () => {
    const url = shareUrl();
    if (b.dataset.share === "family") { openWhatsApp(t("familyText").replace("{url}", url)); return; }
    const text = t("shareText");
    if (navigator.share) { try { await navigator.share({ title: lang === "ar" ? "كاشف" : lang === "ur" ? "کاشف" : "Kashif", text, url }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
    openWhatsApp(text + "\n" + url);
  }));

  // ---------- The faster way on phones: share a message straight to Kashif ----------
  function setupFast() {
    const fast = $("fast");
    if (!(IS_ANDROID || IS_IOS)) { fast.hidden = true; return; }
    const installed = IN_APP || matchMedia("(display-mode: standalone)").matches;
    const steps = IS_IOS ? [t("fastIos1"), t("fastIos2")] : installed ? [t("fastAndroid2")] : [t("fastAndroid1"), t("fastAndroid2")];
    const ol = $("fastSteps"); ol.replaceChildren();
    steps.forEach((s) => ol.appendChild(li(s)));
    $("fastIosBtn").hidden = !IS_IOS;
    fast.hidden = false;
  }
  $("fastIosBtn").addEventListener("click", () => { const d = $("iosBox"); d.open = true; d.scrollIntoView({ block: "start" }); });
  document.querySelectorAll(".nudge-go").forEach((x) => x.addEventListener("click", (e) => {
    e.preventDefault(); $("fast").scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }));

  // Return visits get a smaller header. Only a yes/no flag is stored, never a message.
  try { if (localStorage.getItem("kashif-seen")) document.querySelector("header").classList.add("compact"); } catch (e) {}
  function rememberSeen() { try { localStorage.setItem("kashif-seen", "1"); } catch (e) {} }

  function runCheck() {
    const text = msg.value.trim();
    if (!text) { clearResult(); setStatus(t("empty")); msg.focus(); return; }
    setStatus("");
    render(text, "text");
  }

  $("checkBtn").addEventListener("click", runCheck);

  // Check another message: clear everything and go back to the box
  $("againBtn").addEventListener("click", () => {
    msg.value = ""; setStatus(""); lastImage = null;
    clearResult();
    msg.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    msg.focus({ preventScroll: true });
  });

  // Auto-check when a message is pasted into the box (typing still needs the button)
  msg.addEventListener("paste", () => {
    setTimeout(() => {
      if (msg.value.trim().length < 12) return;
      msg.blur();                       // closes the phone keyboard so the result is visible
      runCheck();
      setStatus(t("autoChecked"));
    }, 0);
  });

  // Keep the check button just above the on-screen keyboard (iPhone does not resize the page)
  if (window.visualViewport) {
    const kb = () => {
      const v = window.visualViewport;
      const h = Math.max(0, window.innerHeight - v.height - v.offsetTop);
      document.documentElement.style.setProperty("--kb", h > 80 ? h + "px" : "0px");
      document.documentElement.classList.toggle("kb-open", h > 80);
    };
    visualViewport.addEventListener("resize", kb);
    visualViewport.addEventListener("scroll", kb);
  }
  // An edited message has no result yet: the old one is hidden, so it is never taken for the new text's result
  msg.addEventListener("input", () => { setStatus(""); if (last && msg.value.trim() !== last.text.trim()) clearResult(); });
  msg.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) runCheck(); });

  $("pasteBtn").addEventListener("click", async () => {
    try {
      // The Android app hands over the clipboard itself (its built-in browser has no paste permission)
      const s = IN_APP && self.KashifApp ? self.KashifApp.clipboard() : await navigator.clipboard.readText();
      if (!s) { setStatus(t("pasteEmpty")); return; }
      msg.value = s; runCheck();
    } catch (e) { setStatus(t("pasteDenied")); msg.focus(); }
  });

  $("copyWarn").addEventListener("click", async () => {
    const s = $("warnBtn").dataset.text || "";
    try { await navigator.clipboard.writeText(s); setStatus(t("copied")); }
    catch (e) {
      // Fallback: a temporary box, so the message the user checked is never overwritten
      const ta = document.createElement("textarea");
      ta.value = s; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e2) {}
      ta.remove();
      setStatus(t(ok ? "copied" : "copyManual"));
    }
  });

  // ---------- Load a library from the CDN only when needed ----------
  const loading = {};
  function loadScript(src, globalName) {
    if (window[globalName]) return Promise.resolve();
    if (loading[src]) return loading[src];
    loading[src] = new Promise((ok, fail) => {
      const s = document.createElement("script");
      s.src = src; s.onload = ok;
      s.onerror = () => { delete loading[src]; fail(new Error("load " + src)); };
      document.head.appendChild(s);
    });
    return loading[src];
  }

  // ---------- Screenshot reading (on the device, Tesseract.js) ----------
  // One scan at a time: a second picture while one is being read is ignored
  let busy = false;
  function lock(on) { busy = on; ["img", "qrImg", "ocrLang"].forEach((id) => { const x = $(id); if (x) x.disabled = on; }); }

  // Prepare a screenshot for reading: small pictures enlarged and big photos shrunk (src/ocr-prep.js),
  // a long (scrolling) screenshot cut into parts instead of being shrunk, and each part turned grey with
  // a stronger contrast, dark mode made dark-on-light. Each part is made only when it is needed.
  const PART_H = 2400, PART_OVERLAP = 120, MAX_PARTS = 12;
  async function openForOcr(file) {
    const bmp = await createImageBitmap(file);
    const k = KashifOcr.scaleFor(bmp.width), w = Math.max(1, Math.round(bmp.width * k)), H = Math.max(1, Math.round(bmp.height * k));
    const count = Math.min(MAX_PARTS, H <= PART_H ? 1 : Math.ceil((H - PART_OVERLAP) / (PART_H - PART_OVERLAP)));
    const complete = count < MAX_PARTS || count * (PART_H - PART_OVERLAP) + PART_OVERLAP >= H;
    function part(i) {
      const top = i * (PART_H - PART_OVERLAP), h = Math.min(PART_H, H - top);
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(bmp, 0, top / k, bmp.width, h / k, 0, 0, w, h);
      const img = ctx.getImageData(0, 0, w, h);
      KashifOcr.prepPixels(img.data);
      ctx.putImageData(img, 0, 0);
      return c;
    }
    return { count, complete, part, close: () => { if (bmp.close) bmp.close(); } };
  }

  // Reading a screenshot shows its step (1 loading the reader, 2 reading, 3 checking), a bar and a Cancel button
  let ocrRun = null;
  function showProg(step, label, pct) {
    $("ocrProg").hidden = false;
    $("ocrStep").textContent = t("ocrStep").replace("{n}", step) + " · " + label;
    const v = Math.max(0, Math.min(100, Math.round(pct)));
    $("ocrBar").style.width = v + "%";
    $("ocrBarWrap").setAttribute("aria-valuenow", String(v));
  }
  function hideProg() { $("ocrProg").hidden = true; $("ocrBar").style.width = "0%"; }
  $("ocrCancel").addEventListener("click", () => {
    if (!ocrRun) return;
    ocrRun.cancelled = true;
    if (ocrRun.worker) ocrRun.worker.terminate().catch(() => {});
    hideProg(); setStatus(t("ocrCancelled"));
  });

  // The picture's language: the page's own, unless the reader picks another (an English page, an Urdu message)
  const OCR_LANGS = { ar: "ara+eng", ur: "urd+eng", hi: "hin+eng", bn: "ben+eng", tl: "eng", en: "eng" };
  let ocrLang = "auto", lastImage = null;
  try { const v = localStorage.getItem("kashif-ocr"); if (v && LANGS.includes(v)) ocrLang = LANGS[LANGS.indexOf(v)]; } catch (e) {}
  function fillOcrLangs() {
    const s = $("ocrLang"); s.replaceChildren();
    [["auto", t("ocrAuto").replace("{lang}", I18N[lang].name)]].concat(LANGS.map((l) => [l, I18N[l].name])).forEach(([v, label]) => { const o = document.createElement("option"); o.value = v; o.textContent = label; s.appendChild(o); });
    s.value = ocrLang;
  }
  $("ocrLang").addEventListener("change", () => {
    ocrLang = LANGS[LANGS.indexOf($("ocrLang").value)] || "auto";
    try { if (ocrLang === "auto") localStorage.removeItem("kashif-ocr"); else localStorage.setItem("kashif-ocr", ocrLang); } catch (e) {}
    // The last picture is read again in the new language
    if (lastImage && !busy) readImage(lastImage.file, lastImage.caption);
  });

  // caption: text that was shared together with the picture; it is checked with the text in the picture
  async function readImage(file, caption = "") {
    if (busy) return;
    lock(true);
    lastImage = { file, caption };
    clearResult();
    // The picture could not be read, but its caption can still be checked
    const captionOnly = (status) => {
      if (caption) { msg.value = caption; render(caption, "text"); }
      setStatus(status);
    };
    let worker = null, pic = null;
    const run = ocrRun = { cancelled: false, worker: null };
    try {
      setStatus(t("ocrPrep"));
      showProg(1, t("ocrLoad"), 2);
      await loadScript("vendor/tesseract/tesseract.min.js", "Tesseract");
      await loadScript("src/ocr-prep.js", "KashifOcr");
      if (run.cancelled) return;
      const langs = ocrLang !== "auto" ? OCR_LANGS[ocrLang] : lang === "en" ? "eng+ara" : OCR_LANGS[lang] || "eng+ara";
      try { pic = await openForOcr(file); } catch (e) { /* older browsers: read the file as it is */ }
      const count = pic ? pic.count : 1;
      let done = 0;
      worker = await Tesseract.createWorker(langs, 1, {
        ...TESSERACT,
        logger: (m) => {
          if (run.cancelled) return;
          if (m.status === "recognizing text") showProg(2, t("ocrRead"), (done + m.progress) / count * 100);
          else if (/loading/.test(m.status || "")) showProg(1, t("ocrLoad"), (m.progress || 0) * 100);
        }
      });
      run.worker = worker;
      if (run.cancelled) return;
      const texts = [];
      for (; done < count; done++) {
        const { data } = await worker.recognize(pic ? pic.part(done) : file);
        texts.push(data && data.text || "");
      }
      if (run.cancelled) return;
      showProg(3, t("ocrCheck"), 100);
      const read = KashifOcr.cleanOcr(KashifOcr.joinParts(texts));
      if (!read) { captionOnly(t("ocrNone")); return; }
      const text = [caption, read].filter(Boolean).join("\n");
      msg.value = text;
      setStatus(t("ocrDone"));
      cutText = pic && !pic.complete ? text : null;
      render(text, "image");
    } catch (err) { if (!run.cancelled) captionOnly(t("ocrFail")); }
    finally {
      if (pic) pic.close();
      // Also after Cancel: the reader may have finished loading only after the button was pressed
      if (worker) worker.terminate().catch(() => {});
      if (ocrRun === run) { ocrRun = null; hideProg(); }
      lock(false);
    }
  }

  $("img").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (file) readImage(file);
  });

  // ---------- QR codes (on the device: BarcodeDetector, or jsQR) ----------
  async function decodeQr(file) {
    if ("BarcodeDetector" in window) {
      try {
        const formats = await BarcodeDetector.getSupportedFormats();
        if (formats.includes("qr_code")) {
          const bmp = await createImageBitmap(file);
          try {
            const codes = await new BarcodeDetector({ formats: ["qr_code"] }).detect(bmp);
            if (codes.length) return codes[0].rawValue;
          } finally { if (bmp.close) bmp.close(); }
        }
      } catch (e) { /* fall back to jsQR */ }
    }
    await loadScript("vendor/jsqr/jsQR.js", "jsQR");
    const bmp = await createImageBitmap(file);
    try {
    // Try the full image, then smaller sizes: large photos decode better scaled down
    for (const max of [1600, 1000, 600]) {
      const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
      const w = Math.round(bmp.width * k), h = Math.round(bmp.height * k);
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(bmp, 0, 0, w, h);
      const found = jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: "attemptBoth" });
      if (found && found.data) return found.data;
    }
    return null;
    } finally { if (bmp.close) bmp.close(); }
  }

  $("qrImg").addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file || busy) return;
    lock(true);
    clearResult();
    try {
      setStatus(t("qrReading"));
      const data = await decodeQr(file);
      if (!data) { setStatus(t("qrNone")); return; }
      setStatus("");
      msg.value = data;
      render(data, "qr");
    } catch (err) { setStatus(t("qrFail")); }
    finally { lock(false); }
  });

  // ---------- Opened with a message: shortcut (#text=), Android share (#shared), icon shortcuts ----------
  lang = pickLang();
  let wantEasy = false; try { wantEasy = localStorage.getItem("kashif-easy") === "1"; } catch (e) {}
  setEasy(wantEasy, false);
  applyLang();

  // The message in an address, also when it was not written the standard way: "50% off" has a bare % that
  // decodeURIComponent() refuses, and the message must not disappear for that
  function readParam(s) {
    s = s.replace(/\+/g, " ");
    try { return decodeURIComponent(s); } catch (e) {}
    return s.replace(/(?:%[0-9a-f]{2})+/gi, (m) => { try { return decodeURIComponent(m); } catch (e) { return m; } });
  }

  async function openedWith() {
    const h = location.hash || "";
    let text = "";
    try {
      // Android app: the message is handed over directly, never through an address
      if (IN_APP && self.KashifApp) {
        text = self.KashifApp.message();
        // A picture shared to the app: the app itself serves it to this page, once
        if (self.KashifApp.hasImage && self.KashifApp.hasImage()) {
          const res = await fetch("shared-image");
          if (res.ok) { readImage(await res.blob(), text.trim()); return; }
        }
      }
      if (text) { /* from the app */ }
      else if (h.startsWith("#text=")) text = readParam(h.slice(6));
      else if (h === "#shared" && "caches" in window) {
        const c = await caches.open("kashif-share");
        const img = await c.match("shared-image");
        if (img) {
          const blob = await img.blob(), withText = await c.match("shared");
          const caption = withText ? (await withText.text()).trim() : "";
          await c.delete("shared-image"); await c.delete("shared");
          history.replaceState(null, "", address());
          readImage(blob, caption);
          return;
        }
        const r = await c.match("shared");
        if (r) { text = await r.text(); await c.delete("shared"); }
      } else {
        // old links that carried the message in ?text= (served from the cache by sw.js)
        const p = new URLSearchParams(location.search);
        text = [p.get("title"), p.get("text"), p.get("url")].filter(Boolean).join("\n").trim();
      }
    } catch (e) {}
    // Remove the message from the address bar and history
    if (h.startsWith("#text=") || h === "#shared" || /[?&](text|title|url)=/.test(location.search)) history.replaceState(null, "", address());
    if (text) { msg.value = text.trim(); runCheck(); return; }
    if (h === "#check") { msg.focus(); }
    // The iPhone shortcut copies the message and opens #paste: the message itself is never in the address,
    // because browsers keep the address in their history
    if (h === "#paste") {
      history.replaceState(null, "", address());
      clearResult();
      setStatus(t("pasteTap"));
      const b = $("pasteBtn"); b.scrollIntoView({ block: "center" }); b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse"); b.focus({ preventScroll: true });
    }
    if (h === "#qr") { const q = $("qrBtn"); q.scrollIntoView({ block: "center" }); q.classList.add("pulse"); }
  }
  openedWith();
  window.addEventListener("hashchange", openedWith);

  // ---------- "Install app" button (Android Chrome and others that support it) ----------
  let installEvent = null;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvent = e; $("installBtn").hidden = false; });
  window.addEventListener("appinstalled", () => { $("installBtn").hidden = true; installEvent = null; });
  $("installBtn").addEventListener("click", async () => {
    if (!installEvent) return;
    installEvent.prompt();
    try { await installEvent.userChoice; } catch (e) {}
    installEvent = null; $("installBtn").hidden = true;
  });

  // ---------- Works offline once opened ----------
  try {
    if (!IN_APP && "serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost"))
      navigator.serviceWorker.register("sw.js").catch(() => {});
  } catch (e) {}
}
