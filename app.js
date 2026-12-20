{
  // Change this to the address where you publish the site (used in the family warning)
  const SITE_URL = "https://jssrom.github.io/kashif/";
  const REPO = "https://github.com/jssrom/kashif";
  // iCloud link of the ready-made iPhone shortcut (fill in after sharing it from the Shortcuts app)
  const SHORTCUT_URL = "";
  const UA = navigator.userAgent || "";
  const IS_IOS = /iP(hone|ad|od)/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
  const IS_ANDROID = /Android/i.test(UA);
  // All libraries are served from this site (vendor/), never from another server.
  const TESSERACT = { workerPath: "vendor/tesseract/worker.min.js", corePath: "vendor/tesseract/core",
                      langPath: "vendor/tesseract/lang", workerBlobURL: false, gzip: true };

  const $ = (id) => document.getElementById(id);
  const msg = $("msg"), statusEl = $("status"), result = $("result");
  const { I18N, LANGS, reasonText, adviceText } = KashifI18n;
  const ICONS = { danger: "!", suspicious: "?", unclear: "i" };

  let lang = "ar";
  let last = null; // { text, source }

  // ---------- Language ----------
  function pickLang() {
    try {
      const p = new URLSearchParams(location.search).get("lang");
      if (p && I18N[p]) { try { localStorage.setItem("kashif-lang", p); } catch (e) {} return p; }
    } catch (e) {}
    try { const saved = localStorage.getItem("kashif-lang"); if (saved && I18N[saved]) return saved; } catch (e) {}
    const nav = (navigator.languages || [navigator.language || "ar"]).map((l) => String(l).toLowerCase().split("-")[0]);
    if (nav.includes("ar")) return "ar";
    for (const l of nav) { const code = l === "fil" ? "tl" : l; if (["ur", "hi", "tl", "bn"].includes(code)) return code; }
    return nav.includes("en") ? "en" : "ar";
  }

  function t(key) { return I18N[lang].ui[key] != null ? I18N[lang].ui[key] : I18N.en.ui[key]; }

  function applyLang() {
    const L = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = L.dir;
    document.title = t("title");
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
    if (last) render(last.text, last.source, false);
  }

  const sel = $("lang");
  LANGS.forEach((code) => { const o = document.createElement("option"); o.value = code; o.textContent = I18N[code].name; sel.appendChild(o); });
  sel.addEventListener("change", () => {
    lang = sel.value;
    try { localStorage.setItem("kashif-lang", lang); } catch (e) {}
    applyLang();
  });

  // ---------- Helpers ----------
  function siteUrl() {
    if (/^https:/.test(location.protocol)) return location.origin + location.pathname;
    return SITE_URL;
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
    return row;
  }

  // ---------- Result ----------
  function render(text, source, scroll = true) {
    last = { text, source };
    const r = Kashif.check(text, { source });
    const [title, sub] = I18N[lang].levels[r.level];
    $("verdict").className = "verdict " + r.level;
    result.className = "result lvl-" + r.level;
    $("vIcon").textContent = ICONS[r.level];
    $("vTitle").textContent = title;
    $("vSub").textContent = sub;

    // Very long messages are only checked up to a limit (protects the page from freezing)
    const tn = $("truncNote");
    tn.hidden = !r.truncated;
    if (r.truncated) tn.textContent = t("truncated").replace("{n}", String(Kashif.MAX_INPUT)).replace("{t}", String(Kashif.MAX_TAIL));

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

    // Strongest reasons first; show the top 3 and keep the rest one tap away
    const why = $("why"), more = $("moreBtn"); why.replaceChildren();
    const TOP = 3;
    const reasons = r.reasons.slice().sort((a, b) => b.weight - a.weight);
    if (reasons.length) reasons.forEach((x, i) => {
      const item = li(reasonText(lang, x));
      if (i >= TOP) { item.className = "extra"; item.hidden = true; }
      why.appendChild(item);
    });
    else why.appendChild(li(t("noReasons")));
    more.hidden = reasons.length <= TOP;
    more.setAttribute("aria-expanded", "false");
    more.textContent = t("showAll").replace("{n}", reasons.length);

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
    }

    // The message with the parts that raised a sign marked
    const hl = $("hlBox"), hlText = $("hlText");
    hlText.replaceChildren();
    if (r.spans && r.spans.length && source !== "qr") {
      let pos = 0;
      const shown = text.length > 1200 ? 1200 : text.length;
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
        row.append(document.createTextNode("📞 "), num, document.createTextNode(" — " + (names ? names.of(p.region) : p.region)));
        box.appendChild(row);
      });
    }
    box.hidden = !box.childNodes.length;

    const todo = $("todo"); todo.replaceChildren();
    r.advice.forEach((a) => todo.appendChild(li(adviceText(lang, a))));
    // The phone's own protection, for this phone
    if (r.level !== "unclear" && (IS_IOS || IS_ANDROID)) todo.appendChild(li(t(IS_IOS ? "tipIos" : "tipAndroid")));

    const warn = Kashif.warningText(text, siteUrl(), I18N[lang].warn);
    $("warnBtn").href = "https://wa.me/?text=" + encodeURIComponent(warn);
    $("warnBtn").dataset.text = warn;
    $("warnBtn").closest(".share").hidden = r.level === "unclear";

    result.hidden = false;
    if (scroll) result.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }

  function runCheck() {
    const text = msg.value.trim();
    if (!text) { setStatus(t("empty")); msg.focus(); return; }
    setStatus("");
    render(text, "text");
  }

  $("checkBtn").addEventListener("click", runCheck);

  // Show all reasons / only the main ones
  $("moreBtn").addEventListener("click", () => {
    const more = $("moreBtn"), open = more.getAttribute("aria-expanded") !== "true";
    document.querySelectorAll("#why li.extra").forEach((x) => { x.hidden = !open; });
    more.setAttribute("aria-expanded", String(open));
    more.textContent = open ? t("showLess") : t("showAll").replace("{n}", $("why").children.length);
  });

  // Check another message: clear everything and go back to the box
  $("againBtn").addEventListener("click", () => {
    msg.value = ""; setStatus("");
    $("result").hidden = true; last = null;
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
    };
    visualViewport.addEventListener("resize", kb);
    visualViewport.addEventListener("scroll", kb);
  }
  msg.addEventListener("input", () => setStatus(""));
  msg.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) runCheck(); });

  $("pasteBtn").addEventListener("click", async () => {
    try {
      const s = await navigator.clipboard.readText();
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
  function lock(on) { busy = on; ["img", "qrImg"].forEach((id) => { const x = $(id); if (x) x.disabled = on; }); }

  // Prepare a screenshot for reading: at most 1600 px wide, and dark-mode screenshots
  // (light text on a dark background, like WhatsApp at night) turned into dark-on-light.
  async function prepareForOcr(file) {
    const bmp = await createImageBitmap(file);
    try {
      const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
      const w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(bmp, 0, 0, w, h);
      const img = ctx.getImageData(0, 0, w, h), d = img.data;
      let sum = 0, n = 0;
      for (let i = 0; i < d.length; i += 4 * 16) { sum += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; n++; }
      if (n && sum / n < 110) {
        for (let i = 0; i < d.length; i += 4) { d[i] = 255 - d[i]; d[i + 1] = 255 - d[i + 1]; d[i + 2] = 255 - d[i + 2]; }
        ctx.putImageData(img, 0, 0);
      }
      return c;
    } finally { if (bmp.close) bmp.close(); }
  }

  async function readImage(file) {
    if (busy) return;
    lock(true);
    try {
      setStatus(t("ocrPrep"));
      await loadScript("vendor/tesseract/tesseract.min.js", "Tesseract");
      const langs = { ar: "ara+eng", ur: "urd+eng", hi: "hin+eng", bn: "ben+eng", tl: "eng", en: "eng+ara" }[lang] || "eng+ara";
      let input = file;
      try { input = await prepareForOcr(file); } catch (e) { /* older browsers: read the file as it is */ }
      const { data } = await Tesseract.recognize(input, langs, {
        ...TESSERACT,
        logger: (m) => {
          if (m.status === "recognizing text") setStatus(t("ocrRead") + " " + Math.round(m.progress * 100) + "%");
          else if (/loading/.test(m.status || "")) setStatus(t("ocrLoad") + " " + Math.round((m.progress || 0) * 100) + "%");
        }
      });
      const text = (data && data.text || "").trim();
      if (!text) { setStatus(t("ocrNone")); return; }
      msg.value = text;
      setStatus(t("ocrDone"));
      render(text, "image");
    } catch (err) { setStatus(t("ocrFail")); }
    finally { lock(false); }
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
  applyLang();

  async function openedWith() {
    const h = location.hash || "";
    let text = "";
    try {
      if (h.startsWith("#text=")) text = decodeURIComponent(h.slice(6).replace(/\+/g, " "));
      else if (h === "#shared" && "caches" in window) {
        const c = await caches.open("kashif-share");
        const img = await c.match("shared-image");
        if (img) {
          const blob = await img.blob(); await c.delete("shared-image"); await c.delete("shared");
          history.replaceState(null, "", location.pathname);
          readImage(blob);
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
    if (h.startsWith("#text=") || h === "#shared" || location.search) history.replaceState(null, "", location.pathname);
    if (text) { msg.value = text.trim(); runCheck(); return; }
    if (h === "#check") { msg.focus(); }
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
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost"))
      navigator.serviceWorker.register("sw.js").catch(() => {});
  } catch (e) {}
}
