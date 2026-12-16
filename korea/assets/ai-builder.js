/* Korea Pass v3 — AI trip builder: one screen that turns market + length + purpose into a
   full itinerary and a combined quote (flight, entry, stay, transport, guide, tour, visa),
   then books every item into My bookings in one tap. Sample data only. */
(function () {
  "use strict";
  const K = window.KP;
  const state = K.state, t = K.t, L = K.L, nf = K.nf, won = K.won, esc = K.esc, ic = K.ic, D = K.D;
  const TD = window.TOUR_DATA;

  function P() { return state.trip; }
  function B() { return P().builder; }
  function byId(arr, id) { return (arr || []).filter(function (x) { return x.id === id; })[0]; }
  function rnd(prefix) { return prefix + "-" + Math.random().toString(36).slice(2, 6).toUpperCase(); }
  function fmtDate(off) { return (window.TRIP && window.TRIP.fmtDate) ? window.TRIP.fmtDate(off) : ""; }
  function LI() { return K.getLangIndex(); }

  const MARKET_CODE = { en: "EN", zh: "ZH", ja: "JA", me: "AR", eu: "EN", ru: "RU", in: "EN", sea: "EN", all: "EN" };
  const DUR_NIGHTS = { "1n2d": 1, "2n3d": 2, nation: 5, long: 30 };
  const BUILDER_NOTES = ["halal", "prayer", "veg", "interp", "van", "invoice"];

  let result = null;
  let thinking = false;
  let timer = null;

  function market() { return (B().market && B().market !== "auto") ? B().market : (window.TOURS ? window.TOURS.marketForLang() : "en"); }
  function purpose() { return B().purpose || "any"; }

  function pickTour() {
    const m = market(), th = purpose();
    const du = (B().dur || "any") === "any" ? "2n3d" : B().dur;
    const durKey = { day: "day", "1n2d": "1n2d", "2n3d": "2n3d", nation: "nation", long: "day" }[du];
    let list = TD.tours.filter(function (x) {
      const mk = m === "all" || x.markets.indexOf("all") >= 0 || x.markets.indexOf(m) >= 0;
      const tmatch = th === "any" || x.theme === th;
      return mk && tmatch;
    });
    if (!list.length) list = TD.tours.filter(function (x) { return th === "any" || x.theme === th; });
    if (th === "any") {
      const culture = list.filter(function (x) { return x.theme === "culture"; });
      if (culture.length) list = culture;
    }
    /* Jeju-only packages need a domestic flight, so they stay out of automatic picks */
    if (du !== "jeju") {
      const mainland = list.filter(function (x) { return x.dur[0] !== "jeju"; });
      if (mainland.length) list = mainland;
    }
    if (du !== "any" && durKey) {
      const hit = list.filter(function (x) { return x.dur.indexOf(durKey) >= 0; });
      if (hit.length) list = hit;
    }
    if (!list.length) list = TD.tours;
    return list[0];
  }

  function guideFor(code) {
    const hit = D.guides.filter(function (g) { return g.langs.indexOf(code) >= 0; });
    return hit[0] || D.guides[0];
  }

  function noteIds(x) {
    const needs = B().needs || {};
    return (x.notes || []).filter(function (id) { return needs[id]; });
  }
  function notesAmount(x) {
    const pax = B().pax || 1;
    return noteIds(x).reduce(function (s, id) {
      const n = byId(TD.notes, id);
      if (!n) return s;
      return s + n.price * (n.per === "pax" ? pax : 1);
    }, 0);
  }

  function compute() {
    const pax = Math.max(1, B().pax || 1);
    const tour = pickTour();
    const du = B().dur || "any";
    const duEff = du === "any" ? "2n3d" : du;
    let nights = DUR_NIGHTS[duEff] !== undefined ? DUR_NIGHTS[duEff] : 0;
    if (duEff === "nation" && tour && tour.nights) nights = tour.nights;
    const days = nights + 1;
    const fl = (window.TRIP ? window.TRIP.options() : [])[0] || null;
    const flightAmt = fl ? fl.price * pax : 0;
    const entryAmt = 22900 * pax;
    const shortStay = D.stays.filter(function (s) { return s.type === "short"; })[0];
    const longStay = D.stays.filter(function (s) { return s.type === "long"; })[0];
    const rooms = Math.max(1, Math.ceil(pax / 2));
    const stay = du === "long"
      ? { id: longStay.id, mode: "long", qty: 1, amt: longStay.price * rooms }
      : nights > 0 ? { id: shortStay.id, mode: "short", qty: nights, amt: shortStay.price * nights * rooms } : null;
    const chauf = D.chauffeurs[0];
    const car = D.carClasses[1] || D.carClasses[0];
    const ktx = D.railRoutes[0];
    let transport;
    if (duEff === "day") transport = { kind: "chauffeur", amt: chauf.price };
    else if (duEff === "long") transport = { kind: "rail", amt: ktx.ktxFare * 2 * pax };
    else transport = { kind: "car", days: nights + 1, amt: car.per * (nights + 1) + (duEff === "nation" ? ktx.ktxFare * 2 * pax : 0), cls: car.id };
    const code = MARKET_CODE[market()] || "EN";
    const g = guideFor(code);
    const guideAmt = days > 1 ? g.full * Math.min(days, 5) : g.half;
    const tourAmt = tour ? tour.price * pax + notesAmount(tour) : 0;
    const total = flightAmt + entryAmt + (stay ? stay.amt : 0) + transport.amt + guideAmt + tourAmt;

    const tname = tour ? L(tour.name) : "";
    const itin = [];
    if (nights === 0) {
      itin.push({ n: 1, title: t("builder_day_tour", { t: tname }), sub: tour ? L(tour.route) : "" });
    } else if (du === "long") {
      itin.push({ n: 1, title: t("plan_note_longstay"), sub: fmtDate(3) });
      itin.push({ n: 2, title: t("builder_day_tour", { t: tname }), sub: tour ? L(tour.route) : "" });
      itin.push({ n: 3, title: t("builder_day_free"), sub: t("builder_day_free") });
    } else {
      itin.push({ n: 1, title: t("builder_day_flight"), sub: fmtDate(3) });
      for (let d = 2; d < days; d++) {
        if (d === 2) itin.push({ n: d, title: t("builder_day_tour", { t: tname }), sub: tour ? L(tour.route) : "" });
        else itin.push({ n: d, title: t("builder_day_free"), sub: t("builder_day_free") });
      }
      itin.push({ n: days, title: t("builder_day_out"), sub: fmtDate(3 + days) });
    }

    const lines = [];
    lines.push({ k: "builder_flight", v: flightAmt, note: fl ? (L(fl.airline.name) + " · " + (window.TRIP.hhmm(fl.dep)) + "–" + window.TRIP.hhmm(fl.arr)) : "" });
    lines.push({ k: "builder_entry", v: entryAmt, note: t("builder_visa_free") });
    if (stay) lines.push({ k: du === "long" ? "builder_stay_long" : "builder_stay", v: stay.amt, vars: { n: nights }, note: L((du === "long" ? longStay : shortStay).name) });
    lines.push({ k: "builder_transport", v: transport.amt, note: transport.kind === "chauffeur" ? L(chauf.name) : transport.kind === "rail" ? "KTX" : L(car.name) });
    lines.push({ k: "builder_guide", v: guideAmt, vars: { n: Math.min(days, 5) }, note: L(g.name) + " · " + g.langs.join("/") });
    if (tour) lines.push({ k: "builder_tour", v: tourAmt, note: L(tour.name) });

    return { tour: tour, nights: nights, days: days, pax: pax, glang: code, flight: fl, stay: stay, transport: transport, guide: g, guideAmt: guideAmt, lines: lines, total: total, itin: itin, rooms: rooms };
  }

  /* ---------- UI ---------- */
  function chip(items, cur, act, key) {
    return '<div class="tour-chips">' + items.map(function (it) {
      return '<button class="pick tour-chip' + (String(cur) === String(it[0]) ? " on" : "") + '" type="button" data-act="' + act + '" data-' + key + '="' + esc(it[0]) + '">' + esc(it[1]) + "</button>";
    }).join("") + "</div>";
  }

  function builderForm() {
    const b = B();
    const mk = [["auto", t("tours_auto")], ["all", t("tours_mk_all")]].concat(TD.markets.map(function (m) { return [m.id, t(m.label)]; }));
    const du = [["any", t("builder_dur_any")], ["day", t("tours_dur_day")], ["1n2d", t("tours_dur_1n2d")], ["2n3d", t("tours_dur_2n3d")], ["nation", t("tours_dur_nation")], ["long", t("builder_dur_long")]];
    const pu = [["any", t("builder_purpose_any")]].concat(TD.themes.map(function (th) { return [th.id, t(th.label)]; }));
    const pax = Math.max(1, b.pax || 1);
    return '<div class="card" style="display:flex;flex-direction:column;gap:12px">' +
        '<div><div class="tiny h">' + esc(t("builder_step_market")) + "</div>" + chip(mk, b.market || "auto", "bMarket", "v") + "</div>" +
        '<div><div class="tiny h">' + esc(t("builder_step_dur")) + "</div>" + chip(du, b.dur || "any", "bDur", "v") + "</div>" +
        '<div><div class="tiny h">' + esc(t("builder_step_purpose")) + "</div>" + chip(pu, b.purpose || "any", "bPurpose", "v") + "</div>" +
        '<div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#F7F9FD;border-color:#EDF1F8">' +
          '<span class="tiny h" style="margin:0">' + esc(t("builder_step_pax")) + "</span>" +
          '<div class="qty" style="padding:5px 8px"><button type="button" data-act="bPax" data-v="-1" aria-label="minus">' + ic("minus", 13, 2.6) + "</button>" +
          '<span style="min-width:26px">' + pax + "</span>" +
          '<button type="button" data-act="bPax" data-v="1" aria-label="plus">' + ic("plus", 13, 2.6) + "</button></div></div>" +
        '<div><div class="tiny h">' + esc(t("builder_step_needs")) + "</div>" +
          '<div class="tour-chips">' + BUILDER_NOTES.map(function (id) {
            const n = byId(TD.notes, id);
            const on = !!(b.needs || {})[id];
            return '<button class="pick tour-chip' + (on ? " on" : "") + '" type="button" data-act="bNeed" data-id="' + id + '">' + esc(t(n.label)) + "</button>";
          }).join("") + "</div></div>" +
      "</div>" +
      '<button class="btn btn-coral btn-block" type="button" data-act="bGenerate">' + esc(t("builder_generate")) + "</button>" +
      '<p class="tiny" style="text-align:center">' + esc(t("builder_note")) + "</p>";
  }

  function builderResult(r) {
    return '<div class="ai-result-head">' + ic("sparkle", 15) + "<b>" + esc(t("builder_plan_title")) + "</b>" +
        '<button class="link-btn" type="button" data-act="bEdit">' + esc(t("builder_rebuild")) + "</button></div>" +
      '<div class="rows" style="gap:6px">' + r.itin.map(function (d) {
        return '<div class="row" style="padding:9px 11px"><span class="stepx-n">' + d.n + "</span>" +
          '<span class="row-body"><span class="row-t" style="font-size:12.2px">' + esc(d.title) + "</span>" +
          '<span class="row-s">' + esc(d.sub) + "</span></span></div>";
      }).join("") + "</div>" +
      '<div class="card tight"><div class="tiny h" style="margin-bottom:4px">' + esc(t("builder_quote_title")) + "</div>" +
        r.lines.map(function (l) {
          return '<div class="kv" style="margin-top:5px"><span>' + esc(t(l.k, l.vars)) + "</span><b>" + won(l.v) + "</b></div>" +
            (l.note ? '<div class="tiny" style="margin-top:-1px">' + esc(l.note) + "</div>" : "");
        }).join("") +
        '<div class="total-row" style="margin-top:7px"><span>' + esc(t("builder_total", { n: r.pax })) + "</span><span>" + won(r.total) + "</span></div>" +
      "</div>" +
      (window.PAYRAILS ? window.PAYRAILS.block() : "") +
      '<button class="btn btn-coral btn-block" type="button" data-act="bBookAll">' + ic("check", 16) + esc(t("builder_book_all")) + "</button>" +
      '<button class="btn btn-ghost btn-block" type="button" data-act="bInvoice">' + ic("doc", 15) + esc(t("inv_btn")) + "</button>";
  }

  function bodyHTML() {
    if (thinking) {
      return '<div class="ai-thinking">' + ic("sparkle", 18) + "<span>" + esc(t("builder_thinking")) + "</span></div>" +
        '<div class="skel"></div><div class="skel" style="width:80%"></div><div class="skel" style="width:90%"></div>';
    }
    return result ? builderResult(result) : header() + builderForm();
  }
  function header() {
    return '<div class="card builder-head"><span class="builder-ic">' + ic("sparkle", 18) + "</span>" +
      '<div><div class="tiny h" style="margin:0">' + esc(t("builder_kicker")) + "</div>" +
      '<div class="card-title" style="font-size:14px">' + esc(t("builder_title")) + "</div>" +
      '<div class="tiny" style="margin-top:3px;line-height:1.5">' + esc(t("builder_home_sub")) + "</div></div></div>";
  }
  function open() {
    thinking = false;
    K.openSheet(t("builder_title"), bodyHTML());
  }
  function refresh() {
    if (K.sheetIsOpen()) K.openSheet(t("builder_title"), bodyHTML());
  }

  /* ---------- book all ---------- */
  function bookAll() {
    const r = result;
    if (!r) return;
    const pax = r.pax, dateOff = 3;
    const passes = [];
    if (r.flight) {
      const f = r.flight, o = byId(D.origins, P().fFrom) || D.origins[0], d = byId(D.dests, P().fTo) || D.dests[0];
      passes.push({ kind: "flight", code: rnd("BP"), fromId: o.id, toId: d.id, air: f.airline.code, no: f.no,
        dateOff: dateOff, dep: f.dep, arr: f.arr, dayPlus: f.dayPlus, seat: "12A", gate: "18", bag: false, pax: pax, total: f.price * pax });
    }
    if (r.stay) {
      passes.push({ kind: "stay", code: rnd("STAY"), stayId: r.stay.id, mode: r.stay.mode, inOff: dateOff,
        qty: r.stay.qty, guests: pax, total: r.stay.amt });
    }
    if (r.transport.kind === "chauffeur") {
      passes.push({ kind: "chauffeur", code: rnd("CHF"), chId: D.chauffeurs[0].id, dateOff: dateOff, time: "09:00", pax: pax, total: r.transport.amt });
    } else if (r.transport.kind === "rail") {
      const rt = D.railRoutes[0];
      passes.push({ kind: "rail", code: rnd("RAIL"), routeId: rt.id, cls: "ktx", dateOff: dateOff, time: rt.times[0],
        pax: pax, first: false, carNo: "3", seatNo: "12A", total: r.transport.amt });
    } else {
      passes.push({ kind: "car", code: rnd("CAR"), classId: r.transport.cls, spotId: "seoul", days: r.transport.days,
        ins: false, dateOff: dateOff, total: r.transport.amt });
    }
    passes.push({ kind: "guide", code: rnd("GUIDE"), guideId: r.guide.id, dateOff: dateOff,
      dur: r.days > 1 ? "full" : "half", group: pax, total: r.guideAmt, meet: "Hotel lobby" });
    if (r.tour) {
      const x = r.tour, mice = x.theme === "mice";
      passes.push({ kind: mice ? "mice" : "tour", code: rnd(mice ? "MICE" : "TOUR"), tourId: x.id, dateOff: dateOff,
        pax: pax, glang: r.glang, notes: noteIds(x), days: x.days, nights: x.nights,
        total: x.price * pax + notesAmount(x), invoice: mice ? "INV-2026-" + String(1000 + Math.floor(Math.random() * 8999)) : null });
    }
    passes.push({ kind: "visa", code: rnd("VISA"), visaId: "keta", regionId: "us", entryOff: dateOff, days: 90 });
    passes.forEach(function (p) { state.passes.unshift(p); });
    if (window.TRIP && window.TRIP.addPlan) {
      r.itin.forEach(function (d) { window.TRIP.addPlan(Math.min(d.n, 3), d.n === 1 ? "13:20" : "09:00", [d.title], [d.sub]); });
    }
    K.persist();
    result = null;
    state.walletTab = "overview";
    K.setTab("wallet");
    K.render();
    K.toast(t("builder_booked", { n: passes.length }));
  }

  /* ---------- actions ---------- */
  const ACTS = {
    builderOpen: function (el) {
      const preset = el.dataset.preset;
      const b = B();
      if (preset === "stay") { b.dur = "long"; b.purpose = "culture"; }
      else if (preset === "visa") { b.dur = "any"; b.purpose = "any"; }
      else if (preset === "tours") {
        b.market = P().toursMarket || "auto";
        b.dur = P().toursDur && P().toursDur !== "all" ? P().toursDur : "any";
        b.purpose = P().toursTheme && P().toursTheme !== "all" ? P().toursTheme : "any";
      } else if (preset === "tour" && el.dataset.id && window.TOURS) {
        const x = window.TOURS.byId(el.dataset.id);
        if (x) {
          b.market = x.markets.indexOf("all") >= 0 ? "all" : x.markets[0];
          b.purpose = x.theme;
          b.dur = x.dur[0];
        }
      }
      if (el.dataset.theme) b.purpose = el.dataset.theme;
      if (el.dataset.market) b.market = el.dataset.market;
      if (el.dataset.dur) b.dur = el.dataset.dur;
      result = null;
      open();
    },
    bMarket: function (el) { B().market = el.dataset.v; K.persist(); result = null; refresh(); },
    bDur: function (el) { B().dur = el.dataset.v; K.persist(); result = null; refresh(); },
    bPurpose: function (el) { B().purpose = el.dataset.v; K.persist(); result = null; refresh(); },
    bPax: function (el) { B().pax = Math.max(1, Math.min(300, (B().pax || 1) + Number(el.dataset.v))); K.persist(); result = null; refresh(); },
    bNeed: function (el) {
      B().needs = B().needs || {};
      const id = el.dataset.id;
      if (B().needs[id]) delete B().needs[id]; else B().needs[id] = true;
      K.persist(); result = null; refresh();
    },
    bGenerate: function () {
      thinking = true; result = null; refresh();
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        thinking = false;
        result = compute();
        timer = null;
        refresh();
        const body = document.getElementById("sheetBody");
        if (body) body.scrollTop = 0;
      }, 620);
    },
    bEdit: function () { result = null; thinking = false; refresh(); },
    bBookAll: function () { bookAll(); },
    bInvoice: function () {
      if (!result || !window.INVOICE) return;
      const A = window.AUTH;
      const doc = {
        kind: t("builder_quote_title"), title: t("builder_plan_title"), ref: "AI-QUOTE",
        client: A && A.isLoggedIn() ? A.clientName(t("interp_you_tag") + " · " + t("builder_step_pax")) : (t("interp_you_tag") + " · " + t("builder_step_pax")), market: marketLabelFor(result),
        lines: result.lines.map(function (l) { return { label: t(l.k, l.vars), qty: 1, unit: l.v }; }),
        total: result.total
      };
      if (A && A.isLoggedIn()) { doc.email = A.email(); if (A.bizNo()) doc.bizNo = A.bizNo(); }
      window.INVOICE.open(doc);
    }
  };

  function marketLabelFor(r) {
    const mk = market();
    return mk ? t("tours_mk_" + mk) : "";
  }

  window.BUILDER = { open: open, compute: compute, preset: function (o) { const b = B(); Object.assign(b, o || {}); result = null; open(); }, get result() { return result; } };
  window.BUILDER_ACTS = ACTS;
  if (window.TRIP_ACTS) Object.assign(window.TRIP_ACTS, ACTS);
})();
