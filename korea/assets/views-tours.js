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
  /* language → suggested market */
  const MARKET_BY_LANG = { en: "en", ko: "all", ja: "ja", zh: "zh", es: "eu", fr: "eu", ar: "me", ru: "ru", vi: "sea", th: "sea", id: "sea" };
  function marketForLang() { return MARKET_BY_LANG[(K.LANGS || [])[LI()]] || "all"; }
  function activeMarket() {
    const m = P().toursMarket || "auto";
    return m === "auto" ? marketForLang() : m;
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
    const days = x.itin && x.itin.days ? x.itin.days.length : x.days;
    return '<div class="tour-card">' +
      '<button class="tour-open" type="button" data-act="tourOpen" data-id="' + x.id + '">' +
      '<span class="tour-hero">' + sceneSVG(x.palette, x.motif) +
        (window.PHOTO ? window.PHOTO.img(window.PHOTO.tour(x, "inbound"), L(x.name), "card") : "") +
        '<span class="tour-flag">' + esc(t(th ? th.label : "tours_th_all")) + "</span>" +
        '<span class="tour-days">' + esc(daysLbl(x.days)) + (x.nights ? " · " + esc(nightsLbl(x.nights)) : "") + "</span></span>" +
      '<span class="tour-body">' +
        '<span class="tour-name">' + esc(L(x.name)) + "</span>" +
        '<span class="tour-tag">' + esc(L(x.tag)) + "</span>" +
        '<span class="tour-route">' + ic("pin", 11, 2) + esc(L(x.route)) + "</span>" +
        durBadges(x) +
      "</span></button>" +
      '<div class="tour-acts">' +
        '<span class="tour-price">' + esc(t("from")) + " " + won(x.price) + "<small>" + esc(per) + "</small></span>" +
        '<span class="tour-btns">' +
          (days ? '<button class="btn btn-sm btn-ghost tour-itin" type="button" data-act="tourItin" data-id="' + x.id + '">' + ic("calendar", 13) + esc(t("it_btn")) + "</button>" : "") +
          '<button class="btn btn-sm btn-primary" type="button" data-act="tourOpen" data-id="' + x.id + '">' + esc(t("tour_book")) + "</button>" +
        "</span></div>" +
      "</div>";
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

  /* ---------- detailed itinerary (day-by-day) ---------- */
  const KIND_IC = {
    pu: "car", mv: "arrow", ar: "pin", sg: "pin", gd: "guide", ex: "star", lk: "pin", tk: "pin",
    bf: "eat", lu: "eat", dn: "eat", cf: "eat", ck: "bed", co: "bed", dr: "car", med: "plus",
    golf: "golf", semi: "users", shop: "bag", fl: "plane", tn: "train", spa: "sparkle",
    free: "clock", end: "check", dept: "plane"
  };
  const MEAL_OF = { bf: "it_b", lu: "it_l", dn: "it_d" };
  function itinRow(raw) { return Array.isArray(raw) ? { tm: raw[0], k: raw[1], p: raw[2], n: raw[3] } : (raw || {}); }
  function itinLine(raw) {
    const r = itinRow(raw);
    const key = "it_" + r.k;
    if (!window.STR[key]) return esc(r.p || "");
    const hasN = !(r.n === undefined || r.n === null || r.n === "");
    let s = t(key, { p: "<b>" + esc(r.p || "") + "</b>", n: hasN ? r.n : "" });
    if (!hasN) s = s.replace(/\s*[(（]\s*[)）]/g, "");
    return s;
  }
  function itinDayHTML(d, n) {
    const rows0 = (d.rows || []).map(itinRow);
    const meals = { b: false, l: false, d: false };
    rows0.forEach(function (r) {
      if (r.k === "bf") meals.b = true;
      else if (r.k === "lu") meals.l = true;
      else if (r.k === "dn") meals.d = true;
    });
    const rows = rows0.map(function (r) {
      const cls = "it-row" + (MEAL_OF[r.k] ? " meal" : "") + (r.k === "ck" || r.k === "co" ? " stay" : "");
      return '<div class="' + cls + '"><span class="it-tm">' + esc(r.tm) + "</span>" +
        '<span class="it-dot">' + ic(KIND_IC[r.k] || "pin", 11, 2.2) + "</span>" +
        '<span class="it-txt">' + itinLine(r) + "</span></div>";
    }).join("");
    const chip = function (on, key) { return '<span class="it-chip' + (on ? " on" : "") + '">' + esc(t(key)) + (on ? " ✓" : " —") + "</span>"; };
    const hotel = d.h
      ? '<div class="it-foot-row">' + ic("bed", 12, 2) + '<span class="it-k">' + esc(t("it_hotel")) + '</span><span class="it-v">' + esc(d.h) + (d.rm ? " · " + esc(t("it_rm_" + d.rm)) : "") + "</span></div>"
      : '<div class="it-foot-row none">' + ic("bed", 12, 2) + '<span class="it-k">' + esc(t("it_hotel")) + '</span><span class="it-v">' + esc(t("it_hotel_none")) + "</span></div>";
    const tr = d.tr ? '<div class="it-foot-row">' + ic("car", 12, 2) + '<span class="it-k">' + esc(t("it_transport")) + '</span><span class="it-v">' + esc(t("it_tr_" + d.tr)) + "</span></div>" : "";
    return '<div class="it-day">' +
      '<div class="it-head"><span class="it-n">' + esc(t("it_day", { n: n })) + "</span>" +
        '<span class="it-c">' + esc(L(d.c)) + '</span><span class="it-cnt">' + esc(t("it_stops", { n: (d.rows || []).length })) + "</span></div>" +
      '<div class="it-meals">' + chip(meals.b, "it_b") + chip(meals.l, "it_l") + chip(meals.d, "it_d") + "</div>" +
      '<div class="it-rows">' + rows + "</div>" +
      '<div class="it-foot">' + hotel + tr + "</div></div>";
  }
  function itinIEHTML(it, onlyInc) {
    const items = function (keys, icon) {
      return (keys || []).map(function (k) {
        const key = "inc_" + k;
        return "<li>" + ic(icon, 11, 2.4) + "<span>" + esc(window.STR[key] ? t(key) : key) + "</span></li>";
      }).join("");
    };
    const excKeys = (it.exc || []).map(function (k) { return k; });
    const incKeys = (it.inc || []).map(function (k) { return k; });
    const excHtml = onlyInc ? "" : '<div class="it-ie-col exc"><h5>' + ic("x", 12, 2.4) + esc(t("it_exc")) + "</h5><ul>" +
      excKeys.map(function (k) { const key = "exc_" + k; return "<li>" + ic("x", 11, 2.4) + "<span>" + esc(window.STR[key] ? t(key) : key) + "</span></li>"; }).join("") + "</ul></div>";
    return '<div class="it-ie">' +
      '<div class="it-ie-col"><h5>' + ic("check", 12, 2.6) + esc(t("it_inc")) + "</h5><ul>" +
        incKeys.map(function (k) { const key = "inc_" + k; return "<li>" + ic("check", 11, 2.6) + "<span>" + esc(window.STR[key] ? t(key) : key) + "</span></li>"; }).join("") + "</ul></div>" + excHtml + "</div>";
  }
  function itinHTML(x, opts) {
    opts = opts || {};
    const it = x && x.itin;
    if (!it || !it.days || !it.days.length) return "";
    const body = it.days.map(function (d, i) { return itinDayHTML(d, i + 1); }).join("");
    return '<div class="it-wrap' + (opts.compact ? " compact" : "") + '">' +
      (opts.head === false ? "" : '<div class="it-wrap-head">' + ic("calendar", 13, 2.2) + "<b>" + esc(t("it_title")) + "</b><span>" + esc(daysLbl(it.days.length)) + "</span></div>") +
      body + itinIEHTML(it, !!opts.noExc) +
      (opts.noEquiv ? "" : '<p class="tiny it-equiv">' + esc(t("it_equiv")) + "</p>") +
      "</div>";
  }

  function tourItinSheet(id) {
    const x = tourById(id);
    if (!x) return '<p class="tiny">—</p>';
    const th = themeById(x.theme);
    const per = x.theme === "school" ? t("tour_per_student") : t("tour_per_person");
    return '<div class="sheet-hero" style="height:104px">' + sceneSVG(x.palette, x.motif) +
        (window.PHOTO ? window.PHOTO.img(window.PHOTO.tour(x, "inbound"), L(x.name), "sheet") : "") +
        '<span class="tour-flag">' + esc(t(th ? th.label : "tours_th_all")) + "</span></div>" +
      '<div><div class="card-title" style="font-size:15px">' + esc(L(x.name)) + "</div>" +
        '<div class="tiny" style="margin-top:3px;line-height:1.5">' + esc(L(x.tag)) + "</div></div>" +
      '<div class="badge-row">' + x.dur.map(function (d) { return '<span class="btag">' + esc(t("tours_dur_" + d)) + "</span>"; }).join("") +
        '<span class="btag green">' + esc(daysLbl(x.days)) + (x.nights ? " · " + esc(nightsLbl(x.nights)) : "") + "</span>" +
        '<span class="btag">' + esc(t("tour_glangs")) + ": " + esc(x.glangs.slice(0, 4).join(" · ")) + "</span></div>" +
      '<div class="card tight it-sum">' +
        '<span class="it-sum-route">' + ic("pin", 11, 2) + " " + esc(L(x.route)) + "</span>" +
        '<span class="tour-price" style="font-size:13.5px">' + esc(t("from")) + " " + won(x.price) + "<small>" + esc(per) + "</small></span></div>" +
      itinHTML(x, { head: false }) +
      '<button class="btn btn-coral btn-block" type="button" data-act="tourOpen" data-id="' + x.id + '">' + ic("ticket", 15) + esc(t("it_book_cta")) + "</button>" +
      '<button class="btn btn-ghost btn-block" type="button" data-act="builderOpen" data-preset="tour" data-id="' + x.id + '">' + esc(t("tour_ask_ai")) + "</button>";
  }

  /* ---------- quote sheet ---------- */
  function tourGLangDefault(x) {
    const want = ({ en: "EN", ko: "KO", ja: "JA", zh: "ZH", es: "ES", fr: "FR", ar: "AR", ru: "RU", vi: "VI", th: "TH", id: "ID" })[(K.LANGS || [])[LI()]] || "EN";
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
    return '<div class="sheet-hero" style="height:120px">' + sceneSVG(x.palette, x.motif) +
        (window.PHOTO ? window.PHOTO.img(window.PHOTO.tour(x, "inbound"), L(x.name), "sheet") : "") +
        '<span class="tour-flag">' + esc(t(th ? th.label : "tours_th_all")) + "</span></div>" +
      '<div><div class="card-title" style="font-size:15px">' + esc(L(x.name)) + "</div>" +
        '<div class="tiny" style="margin-top:3px;line-height:1.5">' + esc(L(x.tag)) + "</div></div>" +
      '<div class="badge-row">' + x.dur.map(function (d) { return '<span class="btag">' + esc(t("tours_dur_" + d)) + "</span>"; }).join("") +
        '<span class="btag green">' + esc(daysLbl(x.days)) + (x.nights ? " · " + esc(nightsLbl(x.nights)) : "") + "</span>" +
        x.markets.map(function (m) { return '<span class="btag">' + esc(t("tours_mk_" + m)) + "</span>"; }).join("") + "</div>" +
      '<details class="it-fold"><summary>' + ic("calendar", 13, 2.2) + "<b>" + esc(t("it_fold", { n: x.days })) + "</b>" + ic("chevron", 13, 2.4) + "</summary>" +
        itinHTML(x, { head: false, noEquiv: true }) + "</details>" +
      '<div class="card tight" style="background:#F7F9FD;border-color:#EDF1F8"><div class="tiny h" style="margin-bottom:3px">' + esc(t("tour_highlights")) + "</div>" +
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
      (window.AUTH ? window.AUTH.travelerCard("tour") : "") +
      '<div class="divider"></div>' +
      '<div class="kv"><span>' + won(x.price) + " × " + pax + " " + esc(per) + "</span><b>" + won(x.price * pax) + "</b></div>" +
      (notesTotal(x) ? '<div class="kv" style="margin-top:6px"><span>' + esc(t("tour_notes_total")) + "</span><b>" + won(notesTotal(x)) + "</b></div>" : "") +
      '<div class="total-row"><span>' + esc(t("tour_total")) + "</span><span>" + won(total) + "</span></div>" +
      (window.PAYRAILS ? window.PAYRAILS.block() : "") +
      '<button class="btn btn-coral btn-block" type="button" data-act="tourBook" data-id="' + x.id + '">' + esc(t("tour_quote_btn", { v: won(total) })) + "</button>" +
      '<button class="btn btn-ghost btn-block" type="button" data-act="invoiceTour" data-id="' + x.id + '">' + ic("doc", 15) + esc(t("inv_btn")) + "</button>" +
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
      client: (window.AUTH && window.AUTH.isLoggedIn()) ? window.AUTH.clientName() : "",
      dateOff: P().tourDate || 3, pax: pax, glang: P().tourGLang || tourGLangDefault(x),
      notes: notes, days: x.days, nights: x.nights, total: tourTotal(x),
      invoice: mice ? "INV-2026-" + String(1000 + Math.floor(Math.random() * 8999)) : null
    };
  }
  function bookTour(x, quiet) {
    const pass = makePass(x);
    state.passes.unshift(pass);
    if (window.TRIP && window.TRIP.addPlan) {
      const it = x.itin;
      if (it && it.days && it.days.length) {
        it.days.slice(0, 3).forEach(function (d, i) {
          const r0 = (d.rows && d.rows[0]) || [];
          const noteL = t("it_day", { n: i + 1 }) + " · " + (d.h ? d.h : t("it_hotel_none"));
          window.TRIP.addPlan(i + 1, r0[0] || "09:00", d.c.slice(), [noteL]);
        });
      } else {
        window.TRIP.addPlan(1, "09:00", x.name.slice(), [t(x.theme === "mice" ? "plan_note_mice" : "plan_note_tour")]);
        if (x.nights > 0) window.TRIP.addPlan(2, "09:00", x.name.slice(), [t("plan_note_tour")]);
      }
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
    tourItin: function (el) {
      const x = tourById(el.dataset.id);
      if (!x) return;
      cur = null;
      K.openSheet(t("it_title"), tourItinSheet(x.id));
    },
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
    activeMarket: activeMarket, marketForLang: marketForLang,
    open: openTour, book: bookTour, byId: tourById, themeById: themeById, noteById: noteById,
    total: tourTotal, fmtDate: fmtDate,
    itinHTML: itinHTML, itinSheet: tourItinSheet, itinDays: function (x) { return (x && x.itin && x.itin.days) || []; }
  };
  window.TOUR_ACTS = ACTS;
  if (window.TRIP_ACTS) Object.assign(window.TRIP_ACTS, ACTS);
})();
