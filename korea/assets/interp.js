/* Korea Pass v5 — live two-way AI interpreter, survival phrases and auto-translated team chat. */
(function () {
  "use strict";
  const K = window.KP;
  const t = K.t, L = K.L, esc = K.esc, ic = K.ic, state = K.state;
  const LANGS = K.LANGS;
  const BCP = { en: "en-US", ko: "ko-KR", ja: "ja-JP", zh: "zh-CN", es: "es-ES", fr: "fr-FR", ar: "ar-SA", ru: "ru-RU", vi: "vi-VN", th: "th-TH", id: "id-ID", hi: "hi-IN", el: "el-GR", he: "he-IL" };
  const PHRASES = ["interp_ask_taxi", "interp_ask_food", "interp_ask_med", "interp_ask_tax"];
  const CAT_KEYS = ["interp_cat_taxi", "interp_cat_food", "interp_cat_med", "interp_cat_tax"];
  const CAT_IC = ["car", "eat", "plus", "receipt"];
  const ROLES = [["guide", "interp_role_guide", "guide"], ["driver", "interp_role_driver", "car"], ["med", "interp_role_med", "plus"]];
  const REPLIES = { guide: "interp_rep_guide", driver: "interp_rep_driver", med: "interp_rep_med" };
  const HINTS = [
    ["taxi", "cab", "driver", "address", "take me", "chauffeur", "conductor", "택시", "기사", "タクシー", "運転手", "出租车", "司机", "taksi", "sopir", "такси", "водител", "تاكسي", "سائق", "tài xế", "คนขับ", "टैक्सी", "ταξί", "מונית"],
    ["halal", "pork", "vegan", "할랄", "돼지", "하ラル", "ハラル", "豚肉", "清真", "猪肉", "حلال", "халяль", "халал", "thịt lợn", "หมู", "babí", "babi", "हलाल", "सूअर", "χαλάλ", "χοιριν", "חלאל", "חזיר"],
    ["fever", "doctor", "hospital", "clinic", "sick", "열", "아파", "병원", "医者", "病院", "发烧", "医院", "fiebre", "médico", "fièvre", "حمى", "طبيب", "жар", "врач", "sốt", "bác sĩ", "ไข้", "หมอ", "demam", "dokter", "डॉक्टर", "अस्पताल", "फार्मेसी", "बुखार", "γιατρ", "νοσοκομ", "φαρμακ", "πυρετ", "רופא", "מרקחת", "חום"],
    ["tax", "refund", "택스", "환급", "면세", "免税", "退税", "iva", "détaxe", "ضريبة", "ндс", "thuế", "ภาษี", "pajak", "टैक्स", "रिफंड", "φορο", "επιστροφ", "מס", "החזר"]
  ];

  function I() {
    if (!state.interp || typeof state.interp !== "object") {
      state.interp = { mode: "you", result: null, listening: null, role: "guide", chat: { guide: [], driver: [], med: [] } };
    }
    const s = state.interp;
    if (!s.chat) s.chat = { guide: [], driver: [], med: [] };
    ROLES.forEach(function (r) { if (!Array.isArray(s.chat[r[0]])) s.chat[r[0]] = []; });
    if (!s.role) s.role = "guide";
    return s;
  }
  function koOf(key) { const row = window.STR[key]; return row ? row[1] : key; }
  function lang() { return LANGS[K.getLangIndex()] || "en"; }

  /* ---------- translation (prototype phrasebook) ---------- */
  function detect(text) {
    const s = String(text || "").toLowerCase();
    for (let i = 0; i < HINTS.length; i++) {
      for (let j = 0; j < HINTS[i].length; j++) {
        if (s.indexOf(String(HINTS[i][j]).toLowerCase()) >= 0) return i;
      }
    }
    return -1;
  }
  function translate(text, which) {
    const idx = detect(text);
    if (which === "ko") {
      const hit = PHASES_KO().indexOf(String(text).trim());
      const i = hit >= 0 ? hit : (detect(text) >= 0 ? detect(text) : -1);
      if (i >= 0) return { you: L(window.STR[PHRASES[i]]), ko: koOf(PHRASES[i]), matched: true, idx: i };
      return { you: text, ko: text, matched: false, idx: -1 };
    }
    if (idx >= 0) return { you: text, ko: koOf(PHRASES[idx]), matched: true, idx: idx };
    return { you: text, ko: "잠시만요. 통역이 필요합니다. 도와주세요.", matched: false, idx: -1 };
  }
  function PHASES_KO() { return PHRASES.map(koOf); }

  function say(text, langCode) {
    if (!("speechSynthesis" in window)) { K.toast(t("no_audio")); return; }
    try {
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = BCP[langCode] || "en-US";
      u.rate = 0.94;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
      K.toast(t("playing"));
    } catch (e) { K.toast(t("no_audio")); }
  }

  function listen(which) {
    const s = I();
    s.listening = which;
    s.mode = which;
    K.render();
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    let done = false;
    if (SR) {
      try {
        const rec = new SR();
        rec.lang = which === "ko" ? "ko-KR" : (BCP[lang()] || "en-US");
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        rec.onresult = function (e) {
          if (done) return;
          done = true;
          let txt = "";
          try { txt = e.results[0][0].transcript; } catch (err) { txt = ""; }
          I().listening = null;
          handle(txt, which);
        };
        rec.onerror = function () { if (done) return; done = true; simulate(which); };
        rec.onend = function () { if (done) return; done = true; if (I().listening) simulate(which); };
        rec.start();
        /* a browser that never answers (no mic, blocked permission) falls back to the demo */
        setTimeout(function () { if (!done && I().listening) { done = true; simulate(which); } }, 1200);
        return;
      } catch (e) { /* fall through to the simulated recogniser */ }
    }
    simulate(which);
  }

  /* simulated recogniser: replays one of the four survival sentences */
  function simulate(which) {
    setTimeout(function () {
      const pick = Math.floor(Math.random() * PHRASES.length);
      const txt = which === "ko" ? koOf(PHRASES[pick]) : L(window.STR[PHRASES[pick]]);
      I().listening = null;
      handle(txt, which, pick);
    }, 700);
  }

  function handle(text, which, forceIdx) {
    const txt = String(text || "").trim();
    if (!txt) { K.render(); return; }
    const s = I();
    if (typeof forceIdx === "number" && PHRASES[forceIdx]) {
      s.result = { you: which === "ko" ? txt : L(window.STR[PHRASES[forceIdx]]), ko: koOf(PHRASES[forceIdx]), matched: true, idx: forceIdx };
      s.result.you = which === "ko" ? L(window.STR[PHRASES[forceIdx]]) : txt;
    } else {
      s.result = translate(txt, which);
    }
    s.result.src = which;
    K.persist();
    K.render();
    say(which === "ko" ? s.result.you : s.result.ko, which === "ko" ? lang() : "ko");
  }

  /* ---------- view ---------- */
  function micCard(which, label, hint, icon) {
    const s = I();
    const on = s.listening === which;
    return '<button class="mic-card' + (on ? " on" : "") + '" type="button" data-act="interpMic" data-k="' + which + '">' +
      '<span class="mic-ic">' + ic(icon, 22) + "</span>" +
      '<span class="mic-t">' + esc(label) + "</span>" +
      '<span class="mic-s">' + esc(on ? t("interp_listen") : hint) + "</span>" +
      (on ? '<span class="mic-wave"><i></i><i></i><i></i></span>' : "") + "</button>";
  }

  function resultCard() {
    const s = I();
    const r = s.result;
    if (!r) return '<div class="card tight interp-empty">' + ic("globe", 18) + "<span>" + esc(t("interp_say_hint")) + "</span></div>";
    const fromKo = r.src === "ko";
    const heard = fromKo ? r.ko : r.you;
    const back = fromKo ? r.you : r.ko;
    return '<div class="card interp-result">' +
      '<div class="ir-src"><span class="ir-k">' + esc(t("interp_heard")) + '</span><p dir="auto">' + esc(heard) + "</p></div>" +
      '<div class="ir-ko"><span class="ir-k">' + esc(fromKo ? t("interp_result_you") : t("interp_result_ko")) + '</span><p dir="auto">' + esc(back) + "</p></div>" +
      (r.matched ? "" : '<p class="tiny ir-note">' + esc(t("interp_note")) + "</p>") +
      '<div class="ir-acts">' +
        '<button class="btn btn-sm btn-ghost" type="button" data-act="interpSay" data-k="ko" data-i="' + (r.idx >= 0 ? r.idx : 0) + '">' + ic("speaker", 13) + esc(t("interp_play_ko")) + "</button>" +
        '<button class="btn btn-sm btn-ghost" type="button" data-act="interpSay" data-k="you" data-i="' + (r.idx >= 0 ? r.idx : 0) + '">' + ic("speaker", 13) + esc(t("interp_play_you")) + "</button>" +
        '<button class="btn btn-sm btn-primary" type="button" data-act="interpShow" data-i="' + (r.idx >= 0 ? r.idx : 0) + '">' + esc(t("interp_show")) + "</button>" +
      "</div></div>";
  }

  function phraseBlock() {
    return '<section class="section"><div class="section-head"><div><h2 style="font-size:14px">' + esc(t("interp_phr")) + "</h2><p>" + esc(t("interp_phr_sub")) + "</p></div></div>" +
      '<div class="phr-list">' + PHRASES.map(function (key, i) {
        return '<div class="phr-card"><div class="phr-top"><span class="phr-ic">' + ic(CAT_IC[i], 15) + "</span><span class=\"phr-cat\">" + esc(t(CAT_KEYS[i])) + "</span></div>" +
          '<p class="phr-you" dir="auto">' + esc(L(window.STR[key])) + "</p>" +
          '<p class="phr-ko" dir="ltr">' + esc(koOf(key)) + "</p>" +
          '<div class="phr-acts">' +
            '<button class="btn btn-sm btn-ghost" type="button" data-act="interpSay" data-k="ko" data-i="' + i + '">' + ic("speaker", 12) + esc(t("interp_play_ko")) + "</button>" +
            '<button class="btn btn-sm btn-primary" type="button" data-act="interpShow" data-i="' + i + '">' + esc(t("interp_show")) + "</button>" +
          "</div></div>";
      }).join("") + "</div></section>";
  }

  function chatBlock() {
    const s = I();
    const role = s.role;
    const msgs = s.chat[role] || [];
    const reply = REPLIES[role];
    const hello = msgs.length ? "" : '<div class="chat-msg them"><span class="cm-who">' + esc(t(ROLES.filter(function (r) { return r[0] === role; })[0][1])) + "</span>" +
      '<p class="cm-t" dir="auto">' + esc(L(window.STR[reply])) + "</p>" +
      '<p class="cm-ko" dir="ltr">' + esc(koOf(reply)) + "</p></div>";
    return '<section class="section"><div class="section-head"><div><h2 style="font-size:14px">' + esc(t("interp_chat")) + "</h2><p>" + esc(t("interp_chat_sub")) + "</p></div></div>" +
      '<div class="chat-card">' +
        '<div class="chat-roles">' + ROLES.map(function (r) {
          return '<button class="chat-role' + (role === r[0] ? " on" : "") + '" type="button" data-act="interpRole" data-v="' + r[0] + '">' + ic(r[2], 13) + esc(t(r[1])) + "</button>";
        }).join("") + "</div>" +
        '<div class="chat-body">' + hello + msgs.map(function (m) {
          return '<div class="chat-msg ' + (m.me ? "me" : "them") + '">' +
            '<span class="cm-who">' + esc(m.me ? t("interp_you_tag") : t(ROLES.filter(function (r) { return r[0] === role; })[0][1])) + "</span>" +
            '<p class="cm-t" dir="auto">' + esc(m.text) + "</p>" +
            '<p class="cm-ko" dir="ltr">' + esc(m.ko) + "</p></div>";
        }).join("") + "</div>" +
        '<div class="chat-input"><input id="interpInput" type="text" autocomplete="off" aria-label="' + esc(t("interp_type_ph")) + '" placeholder="' + esc(t("interp_type_ph")) + '">' +
          '<button class="chat-send" type="button" data-act="interpSend">' + ic("arrow", 16) + "</button></div>" +
        '<p class="tiny" style="text-align:center">' + esc(t("interp_note")) + "</p>" +
      "</div></section>";
  }

  function interpView() {
    const s = I();
    return '<div class="view interp-view">' +
      '<div class="page-head"><h1>' + esc(t("interp_title")) + "</h1><p>" + esc(t("interp_sub")) + "</p></div>" +
      '<div class="mic-grid">' +
        micCard("you", t("interp_speak_you"), t("interp_say_hint"), "speaker") +
        micCard("ko", t("interp_speak_ko"), t("interp_say_hint"), "speaker") +
      "</div>" +
      resultCard() +
      '<form class="interp-type" onsubmit="return false"><input id="interpTypeIn" type="text" autocomplete="off" placeholder="' + esc(t("interp_type_ph")) + '" aria-label="' + esc(t("interp_type_ph")) + '">' +
        '<button class="btn btn-sm btn-primary" type="button" data-act="interpType">' + esc(t("interp_send")) + "</button></form>" +
      phraseBlock() +
      chatBlock() +
      '<p class="tiny" style="text-align:center">' + esc(t("interp_note")) + "</p>" +
      "</div>";
  }

  /* ---------- actions ---------- */
  const ACTS = {
    openInterp: function () { K.setTab("interp"); K.closeSheet(); },
    interpMic: function (el) { listen(el.dataset.k === "ko" ? "ko" : "you"); },
    interpType: function () {
      const box = document.getElementById("interpTypeIn");
      const v = box ? box.value.trim() : "";
      if (!v) return;
      handle(v, I().mode === "ko" ? "ko" : "you");
    },
    interpSay: function (el) {
      const i = Number(el.dataset.i) || 0;
      const key = PHRASES[i];
      if (!key) return;
      if (el.dataset.k === "ko") say(koOf(key), "ko");
      else say(L(window.STR[key]), lang());
    },
    interpShow: function (el) {
      const i = Number(el.dataset.i) || 0;
      const key = PHRASES[i];
      if (!key) return;
      K.openSheet(t("interp_show"), '<div class="show-card"><div class="show-cat">' + esc(t(CAT_KEYS[i])) + "</div>" +
        '<p class="show-ko" dir="ltr">' + esc(koOf(key)) + "</p>" +
        '<p class="show-you" dir="auto">' + esc(L(window.STR[key])) + "</p>" +
        '<button class="btn btn-primary btn-block" type="button" data-act="interpSay" data-k="ko" data-i="' + i + '">' + ic("speaker", 15) + esc(t("interp_play_ko")) + "</button></div>");
    },
    interpRole: function (el) { I().role = el.dataset.v; K.persist(); K.render(); },
    interpSend: function () {
      const box = document.getElementById("interpInput");
      const v = box ? box.value.trim() : "";
      if (!v) return;
      const s = I();
      const role = s.role;
      const tr = translate(v, lang() === "ko" ? "ko" : "you");
      s.chat[role].push({ me: true, text: v, ko: tr.ko });
      K.persist();
      K.render();
      const input = document.getElementById("interpInput");
      if (input) input.value = "";
      setTimeout(function () {
        const key = REPLIES[role];
        I().chat[role].push({ me: false, text: L(window.STR[key]), ko: koOf(key) });
        K.persist();
        if (state.tab === "interp") K.render();
      }, 1100);
    },
    interpClear: function () { state.interp = null; K.persist(); K.render(); }
  };

  window.interpView = interpView;
  window.INTERP = { view: interpView, listen: listen, handle: handle, translate: translate, phrases: PHRASES };
  window.INTERP_ACTS = ACTS;
  if (window.TRIP_ACTS) Object.assign(window.TRIP_ACTS, ACTS);
})();
