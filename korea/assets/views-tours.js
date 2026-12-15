/* Korea Pass v3 — Tours & theme packages: market / length / theme filters, package cards,
   group quote sheet, tour voucher. Sample data only. */
(function () {
  "use strict";
  const K = window.KP;
  const state = K.state, t = K.t, L = K.L, nf = K.nf, won = K.won, esc = K.esc, ic = K.ic,
    sceneSVG = K.sceneSVG, D = K.D;
  const TD = window.TOUR_DATA;

  const LOCALES = ["en-GB", "ko-KR", "ja-JP", "zh-CN", "es-ES", "fr-FR"];
  function LI() { return K.getLangIndex(); }
  function P() { return state.trip; }
  function rnd(prefix) { return prefix + "-" + Math.random().toString(36).slice(2, 6).toUpperCase(); }
  function byId(arr, id) { return (arr || []).filter(function (x) { return x.id === id; })[0]; }
  function fmtDate(off) {
    if (window.TRIP && window.TRIP.fmtDate) return window.TRIP.fmtDate(off);
    const d = new Date(Date.now() + off * 86400000);
    return d.toLocaleDateString("en-GB", { month: "short", day: "numeric" });
  }
  /* language → suggested market: en, ko, ja, zh, es, fr */
  const MARKET_FOR_LANG = ["en", "all", "ja", "zh", "eu", "eu"];
  function activeMarket() {
    const m = P().toursMarket || "auto";
    return m === "auto" ? (MARKET_FOR_LANG[LI()] || "all") : m;
  }
  function themeById(id) { return byId(TD.themes, id); }
  function noteById(id) { return byId(TD.notes, id); }
  function tourById(id) { return byId(TD.tours, id); }

  function matchTour(x, market, dur, theme) {
    const mk = market === "all" || x.markets.indexOf("all") >= 0 || x.markets.indexOf(market) >= 0;
    const dr = dur === "all" || x.dur.indexOf(dur) >= 0;
    const th = theme === "all" || x.theme === theme;
    return mk && dr && th;
  }
  function tourList(market, dur, theme) {
    const m = market === undefined ? activeMarket() : market;
    const d = dur === undefined ? (P().toursDur || "all") : dur;
    const th = theme === undefined ? (P().toursTheme || "all") : theme;
    return TD.tours.filter(function (x) { return matchTour(x, m, d, th); });
  }

  function chipRow(items, cur, act, key) {
    return '<div class="tour-chips">' + items.map(function (it) {
      return '<button class="pick tour-chip' + (String(cur) === String(it[0]) ? " on" : "") + '" type="button" data-act="' + act + '" data-' + key + '="' + esc(it[0]) + '">' +
        esc(it[1]) + "</button>";
    }).join("") + "</div>";
  }

  function daysLbl(n) { return n === 1 ? t("tour_day_one") : t("tour_days_n", { n: n }); }
  function nightsLbl(n) { return n === 1 ? t("tour_night_one") : t("tour_nights_n", { n: n }); }
  function durBadges(x) {
    return '<div class="badge-row">' + x.dur.map(function (d) {
      return '<span class="btag' + (d === "jeju" ? " green" : d === "nation" ? " amber" : "") + '">' + esc(t("tours_dur_" + d)) + "</span>";
    }).join("") + "</div>";
  }

  function tourCard(x) {
    const th = themeById(x.theme);
    const per = x.theme === "school" ? t("tour_per_student") : t("tour_per_person");
    return '<button class="tour-card" type="button" data-act="tourOpen" data-id="' + x.id + '">' +
      '<span class="tour-hero">' + sceneSVG(x.palette, x.motif) +
        '<span class="tour-flag">' + esc(t(th ? th.label : "tours_th_all")) + "</span>" +
        '<span class="tour-days">' + esc(daysLbl(x.days)) + (x.nights ? " · " + esc(nightsLbl(x.nights)) : "") + "</span></span>" +
      '<span class="tour-body">' +
        '<span class="tour-name">' + esc(L(x.name)) + "</span>" +
        '<span class="tour-tag">' + esc(L(x.tag)) + "</span>" +
        '<span class="tour-route">' + ic("pin", 11, 2) + esc(L(x.route)) + "</span>" +
        durBadges(x) +
        '<span class="tour-foot"><span class="tour-price">' + esc(t("from")) + " " + won(x.price) + "<small>" + esc(per) + "</small></span>" +
        '<span class="btn btn-sm btn-primary">' + esc(t("tour_book")) + "</span></span>" +
      "</span></button>";
  }

  /* ---------- AI banner ---------- */
  function aiBanner() {
    return '<button class="ai-banner" type="button" data-act="builderOpen" data-preset="tours">' +
      '<span class="ai-banner-ic">' + ic("sparkle", 18) + "</span>" +
      '<span class="ai-banner-body"><span class="ai-banner-k">' + esc(t("builder_kicker")) + "</span>" +
      '<span class="ai-banner-t">' + esc(t("builder_title")) + "</span>" +
      '<span class="ai-banner-s">' + esc(t("builder_home_sub")) + "</span></span>" +
      '<span class="ai-banner-go">' + ic("chevron", 17) + "</span></button>";
  }

  /* ---------- tours pill ---------- */
  function toursPill() {
    const market = activeMarket();
    const mkItems = [["all", t("tours_mk_all")]].concat(TD.markets.map(function (m) { return [m.id, t(m.label)]; }));
    const durItems = [["all", t("tours_dur_all")]].concat(TD.durs.map(function (d) { return [d.id, t(d.label)]; }));
    const thItems = [["all", t("tours_th_all")]].concat(TD.themes.map(function (th) { return [th.id, t(th.label)]; }));
    const list = tourList();
    const auto = (P().toursMarket || "auto") === "auto";

    return aiBanner() +
      '<div class="card tour-filters">' +
        '<div class="tour-filter-head"><span class="card-title" style="font-size:12.5px">' + esc(t("tours_count", { n: list.length })) + "</span>" +
          (auto ? '<span class="tour-auto">' + ic("sparkle", 11, 2) + esc(t("tours_for_you")) + "</span>" :
            '<button class="link-btn" type="button" data-act="toursReset">' + esc(t("tours_reset")) + "</button>") + "</div>" +
        '<div><div class="tiny h">' + esc(t("tours_filter_market")) + "</div>" +
          chipRow(mkItems, market, "toursMarket", "v") + "</div>" +
        '<div><div class="tiny h">' + esc(t("tours_filter_dur")) + "</div>" + chipRow(durItems, P().toursDur || "all", "toursDur", "v") + "</div>" +
        '<div><div class="tiny h">' + esc(t("tours_filter_theme")) + "</div>" + chipRow(thItems, P().toursTheme || "all", "toursTheme", "v") + "</div>" +
      "</div>" +
      (list.length ? '<div class="tour-list">' + list.map(tourCard).join("") + "</div>" :
        '<div class="card empty-card"><div class="row-t">' + esc(t("tours_none")) + "</div>" +
        '<button class="btn btn-ghost btn-block" type="button" data-act="toursReset" style="margin-top:9px">' + esc(t("tours_reset")) + "</button></div>");
  }

  /* ---------- quote sheet ---------- */
  function tourGLangDefault(x) {
    const want = ["EN", "KO", "ZH", "JA", "AR", "RU", "HI", "VI", "TH", "ID", "ES", "FR", "DE"][LI()] || "EN";
    return x.glangs.indexOf(want) >= 0 ? want : x.glangs[0];
  }
  function noteOn(id) { return !!(P().tourNotes || {})[id]; }
  function notesTotal(x) {
    const pax = P().tourPax || 1;
    return (x.notes || []).reduce(function (s, id) {
      const n = noteById(id);
      if (!n || !noteOn(id)) return s;
      return s + n.price * (n.per === "pax" ? pax : 1);
    }, 0);
  }
  function tourTotal(x) { return x.price * (P().tourPax || 1) + notesTotal(x); }

  function tourSheet(id) {
    const x = tourById(id);
    if (!x) return '<p class="tiny">—</p>';
    const th = themeById(x.theme);
    const pax = P().tourPax || 1;
    const per = x.theme === "school" ? t("tour_per_student") : t("tour_per_person");
    const glang = P().tourGLang || tourGLangDefault(x);
    const total = tourTotal(x);
    return '<div class="sheet-hero" style="height:104px">' + sceneSVG(x.palette, x.motif) +
        '<span class="tour-flag">' + esc(t(th ? th.label : "tours_th_all")) + "</span></div>" +
      '<div><div class="card-title" style="font-size:15px">' + esc(L(x.name)) + "</div>" +
        '<div class="tiny" style="margin-top:3px;line-height:1.5">' + esc(L(x.tag)) + "</div></div>" +
      '<div class="badge-row">' + x.dur.map(function (d) { return '<span class="btag">' + esc(t("tours_dur_" + d)) + "</span>"; }).join("") +
        '<span class="btag green">' + esc(daysLbl(x.days)) + (x.nights ? " · " + esc(nightsLbl(x.nights)) : "") + "</span>" +
        x.markets.map(function (m) { return '<span class="btag">' + esc(t("tours_mk_" + m)) + "</span>"; }).join("") + "</div>" +
      '<div class="card tight" style="background:#F7F9FD;border-color:#EDF1F8"><div class="tiny h" style="margin-bottom:3px">' + esc(t("tour_included")) + "</div>" +
        '<ul class="checklist tight">' + x.hl.map(function (h) { return "<li>" + ic("check", 12, 3) + "<span>" + esc(L(h)) + "</span></li>"; }).join("") + "</ul>" +
        '<div class="tiny" style="margin-top:6px">' + ic("pin", 11, 2) + " " + esc(L(x.route)) + "</div></div>" +
      '<div><div class="tiny h">' + esc(t("tour_date")) + "</div>" +
        chipRow([[3, fmtDate(3)], [7, fmtDate(7)], [14, fmtDate(14)], [30, fmtDate(30)]], P().tourDate || 3, "tourDate", "v") + "</div>" +
      '<div class="two"><div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
          '<span class="tiny h" style="margin:0">' + esc(t("guests_l")) + "</span>" +
          '<div class="qty" style="padding:5px 8px"><button type="button" data-act="tourPax" data-v="-1" aria-label="minus">' + ic("minus", 13, 2.6) + "</button>" +
          '<span style="min-width:22px">' + pax + "</span>" +
          '<button type="button" data-act="tourPax" data-v="1" aria-label="plus">' + ic("plus", 13, 2.6) + "</button></div></div>" +
        '<div class="card tight"><div class="tiny h">' + esc(t("tours_filter_dur")) + '</div><div class="tiny" style="font-weight:750;color:#0B1B3B">' + esc(daysLbl(x.days)) + (x.nights ? " · " + esc(nightsLbl(x.nights)) : "") + "</div></div></div>" +
      '<div><div class="tiny h">' + esc(t("tour_glangs")) + "</div>" +
        chipRow(x.glangs.map(function (g) { return [g, g]; }), glang, "tourGLang", "v") + "</div>" +
      (x.notes && x.notes.length ? '<div><div class="tiny h">' + esc(t("tour_requests")) + '</div><div class="rows" style="gap:6px">' +
        x.notes.map(function (idn) {
          const n = noteById(idn);
          if (!n) return "";
          const on = noteOn(idn);
          return '<button class="row" type="button" data-act="tourNote" data-id="' + idn + '" style="padding:9px 10px;' + (on ? "border-color:#0B1B3B;background:#F7F9FD" : "") + '">' +
            '<span class="chk' + (on ? " on" : "") + '">' + (on ? ic("check", 12, 3.4) : "") + "</span>" +
            '<span class="row-body"><span class="row-t" style="font-size:12px">' + esc(t(n.label)) + "</span></span>" +
            '<span class="row-end">' + (n.price ? "+" + won(n.price) + (n.per === "pax" ? ' <span style="font-size:9.6px;color:#8A93A8;font-weight:600">/ ' + esc(t("tour_per_person")) + "</span>" : "") : '<span style="font-size:10px;color:#8A93A8">' + esc(t("tour_n_included")) + "</span>") + "</span></button>";
        }).join("") + "</div></div>" : "") +
      '<div class="divider"></div>' +
      '<div class="kv"><span>' + won(x.price) + " × " + pax + " " + esc(per) + "</span><b>" + won(x.price * pax) + "</b></div>" +
      (notesTotal(x) ? '<div class="kv" style="margin-top:6px"><span>' + esc(t("tour_notes_total")) + "</span><b>" + won(notesTotal(x)) + "</b></div>" : "") +
      '<div class="total-row"><span>' + esc(t("tour_total")) + "</span><span>" + won(total) + "</span></div>" +
      '<button class="btn btn-coral btn-block" type="button" data-act="tourBook" data-id="' + x.id + '">' + esc(t("tour_quote_btn", { v: won(total) })) + "</button>" +
      '<button class="btn btn-ghost btn-block" type="button" data-act="builderOpen" data-preset="tour" data-id="' + x.id + '">' + esc(t("tour_ask_ai")) + "</button>" +
      '<p class="tiny" style="text-align:center">' + esc(t("tour_pay_note")) + "</p>";
  }

  function tourDone(codeStr) {
    const p = (state.passes || []).filter(function (x) { return x.code === codeStr; })[0];
    if (!p) return "";
    const x = tourById(p.tourId);
    const lines = [
      [t("tour_date"), fmtDate(p.dateOff)],
      [t("tour_pax"), t("tour_group_of", { n: p.pax })],
      [t("tour_glangs"), p.glang]
    ];
    if (p.days > 1) lines.push([daysLbl(p.days), x ? L(x.route) : ""]);
    if (p.invoice) lines.push([t("tour_invoice_no"), p.invoice]);
    if (p.notes && p.notes.length) lines.push([t("tour_requests"), p.notes.map(function (idn) { const n = noteById(idn); return n ? t(n.label) : idn; }).join(" · ")]);
    return '<div class="warn green">' + ic("check", 18) + "<span><b>" + esc(t("tour_booked")) + "</b><br>" + esc(t("tour_voucher_sub")) + "</span></div>" +
      '<div class="card" style="display:flex;flex-direction:column;align-items:center;gap:9px;text-align:center">' +
        '<div style="font-size:13px;font-weight:750;color:#0B1B3B">' + esc(x ? L(x.name) : t("tour_voucher")) + "</div>" +
        '<div class="tiny">' + esc(t("tour_voucher")) + "</div>" +
        '<div style="background:#fff;border-radius:10px;padding:6px">' + window.SHEETS.qrHTML(codeStr) + "</div>" +
        '<div class="tiny num" style="letter-spacing:.14em;font-weight:750;color:#0B1B3B">' + esc(codeStr) + "</div></div>" +
      '<div class="card tight">' + lines.map(function (l) { return '<div class="kv"><span>' + esc(l[0]) + "</span><b>" + esc(l[1]) + "</b></div>"; }).join("") + "</div>" +
      '<button class="btn btn-primary btn-block" type="button" data-act="goWallet">' + ic("wallet", 16) + esc(t("res_wallet")) + "</button>";
  }

  /* ---------- booking ---------- */
  function makePass(x) {
    const pax = P().tourPax || 1;
    const notes = Object.keys(P().tourNotes || {}).filter(function (k) { return P().tourNotes[k] && (x.notes || []).indexOf(k) >= 0; });
    const mice = x.theme === "mice";
    return {
      kind: mice ? "mice" : "tour", code: rnd(mice ? "MICE" : "TOUR"), tourId: x.id,
      dateOff: P().tourDate || 3, pax: pax, glang: P().tourGLang || tourGLangDefault(x),
      notes: notes, days: x.days, nights: x.nights, total: tourTotal(x),
      invoice: mice ? "INV-2026-" + String(1000 + Math.floor(Math.random() * 8999)) : null
    };
  }
  function bookTour(x, quiet) {
    const pass = makePass(x);
    state.passes.unshift(pass);
    if (window.TRIP && window.TRIP.addPlan) {
      window.TRIP.addPlan(1, "09:00", x.name.slice(), [t(x.theme === "mice" ? "plan_note_mice" : "plan_note_tour")]);
      if (x.nights > 0) window.TRIP.addPlan(2, "09:00", x.name.slice(), [t("plan_note_tour")]);
    }
    K.persist(); K.render();
    if (!quiet) {
      K.openSheet(t("tour_booked"), tourDone(pass.code));
      K.toast(t("tour_booked"));
    }
    return pass;
  }

  /* ---------- sheet hooks ---------- */
  function openTour(id) {
    const x = tourById(id);
    if (!x) return;
    P().tourGLang = tourGLangDefault(x);
    const mk = activeMarket();
    const pre = {};
    if (x.notes.indexOf("halal") >= 0 && mk === "me") pre.halal = true;
    if (x.notes.indexOf("prayer") >= 0 && mk === "me") pre.prayer = true;
    if (x.notes.indexOf("veg") >= 0 && mk === "in") pre.veg = true;
    if (x.notes.indexOf("interp") >= 0 && (x.theme === "medical" || x.theme === "beauty")) pre.interp = true;
    if (x.notes.indexOf("invoice") >= 0 && x.theme === "mice") pre.invoice = true;
    P().tourNotes = pre;
    P().tourPax = Math.max(P().tourPax || 2, 2);
    K.openSheet(t("tour_sheet_title"), tourSheet(id));
  }
  function refreshTourSheet() {
    if (!K.sheetIsOpen()) return;
    if (cur && cur.kind === "tour") K.openSheet(t("tour_sheet_title"), tourSheet(cur.id));
  }
  let cur = null;

  /* ---------- actions ---------- */
  const ACTS = {
    toursMarket: function (el) {
      P().toursMarket = el.dataset.v; K.persist(); K.render();
    },
    toursDur: function (el) { P().toursDur = el.dataset.v; K.persist(); K.render(); },
    toursTheme: function (el) { P().toursTheme = el.dataset.v; K.persist(); K.render(); },
    toursReset: function () { P().toursMarket = "auto"; P().toursDur = "all"; P().toursTheme = "all"; K.persist(); K.render(); },
    toursGo: function (el) {
      if (el.dataset.market) P().toursMarket = el.dataset.market;
      if (el.dataset.dur) P().toursDur = el.dataset.dur;
      if (el.dataset.theme) P().toursTheme = el.dataset.theme;
      P().pill = "tours";
      K.persist(); K.setTab("trip"); K.render();
      const m = document.getElementById("main");
      if (m) m.scrollTop = 0;
    },
    tourOpen: function (el) { cur = { kind: "tour", id: el.dataset.id }; openTour(el.dataset.id); },
    tourDate: function (el) { P().tourDate = Number(el.dataset.v); K.persist(); refreshTourSheet(); },
    tourPax: function (el) { P().tourPax = Math.max(1, Math.min(120, (P().tourPax || 1) + Number(el.dataset.v))); K.persist(); refreshTourSheet(); },
    tourGLang: function (el) { P().tourGLang = el.dataset.v; K.persist(); refreshTourSheet(); },
    tourNote: function (el) {
      P().tourNotes = P().tourNotes || {};
      const id = el.dataset.id;
      if (P().tourNotes[id]) delete P().tourNotes[id]; else P().tourNotes[id] = true;
      K.persist(); refreshTourSheet();
    },
    tourBook: function (el) {
      const x = tourById(el.dataset.id);
      if (!x) return;
      cur = null;
      bookTour(x);
    }
  };

  window.toursPill = toursPill;
  window.aiBanner = aiBanner;
  window.TOURS = {
    view: toursPill, list: tourList, sheet: tourSheet, done: tourDone,
    activeMarket: activeMarket, marketForLang: function () { return MARKET_FOR_LANG[LI()] || "all"; },
    open: openTour, book: bookTour, byId: tourById, themeById: themeById, noteById: noteById,
    total: tourTotal, fmtDate: fmtDate
  };
  window.TOUR_ACTS = ACTS;
  if (window.TRIP_ACTS) Object.assign(window.TRIP_ACTS, ACTS);
})();
