/* Korea Pass — Trip & Stay: flights, stays (short/long), cars & rail, guides, visa. */
(function () {
  "use strict";
  const K = window.KP;
  const state = K.state, t = K.t, L = K.L, nf = K.nf, won = K.won, esc = K.esc, ic = K.ic,
    sceneSVG = K.sceneSVG, D = K.D;

  const LOCALES = ["en-GB", "ko-KR", "ja-JP", "zh-CN", "es-ES", "fr-FR", "ar-SA", "ru-RU", "vi-VN", "th-TH", "id-ID"];
  function LI() { return K.getLangIndex(); }
  function fmtDate(off) {
    const d = new Date(Date.now() + off * 86400000);
    const loc = LOCALES[LI()] || "en-GB";
    try { return d.toLocaleDateString(loc, { month: "short", day: "numeric" }); }
    catch (e) { return d.toLocaleDateString("en-GB", { month: "short", day: "numeric" }); }
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function hhmm(m) { m = ((Math.round(m) % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ":" + pad(m % 60); }
  function durH(h) { const hh = Math.floor(h), mm = Math.round((h - hh) * 60); return hh + "h " + pad(mm) + "m"; }
  function byId(arr, id) { return (arr || []).filter(function (x) { return x.id === id; })[0]; }
  function P() { return state.trip; }
  function rnd(prefix) { return prefix + "-" + Math.random().toString(36).slice(2, 6).toUpperCase(); }
  function num(n) { return parseInt(String(n).replace(/[^0-9]/g, ""), 10) || 0; }

  /* ================= FLIGHTS ================= */
  function origin() { return byId(D.origins, P().fFrom) || D.origins[0]; }
  function dest() { return byId(D.dests, P().fTo) || D.dests[0]; }
  function addonSum() {
    const a = P().fAddons || {};
    return D.flightAddons.reduce(function (s, x) { return s + (a[x.id] ? x.price : 0); }, 0);
  }
  function flightOptions() {
    const o = origin(), d = dest();
    const oIdx = D.origins.indexOf(o);
    const needStop = d.code !== "ICN";
    const base = o.hours + (needStop ? 1.1 : 0);
    const raw = [
      { id: "f0", air: 0, dep: 9 * 60 + 40, dur: base, stops: needStop ? 1 : 0, f: 1 },
      { id: "f1", air: 1, dep: 12 * 60 + 55, dur: base + 2.3, stops: 1, f: 0.8 },
      { id: "f2", air: 2, dep: 17 * 60 + 25, dur: Math.max(1.2, base - 0.4), stops: needStop ? 1 : 0, f: 1.12 },
      { id: "f3", air: 3, dep: 21 * 60 + 50, dur: base, stops: needStop ? 1 : 0, f: 1.29 }
    ];
    let list = raw.map(function (x, i) {
      const air = D.airlines[(x.air + oIdx) % D.airlines.length];
      const price = Math.round(o.fare * x.f / 1000) * 1000;
      return {
        id: x.id, airline: air, no: air.code + (100 + (i + 1) * 7 + oIdx * 3),
        dep: x.dep, arr: x.dep + x.dur * 60, dur: x.dur, stops: x.stops,
        dayPlus: (x.dep + x.dur * 60) >= 1440 ? 1 : 0,
        price: P().fTrip === "one" ? Math.round(price * 0.58 / 1000) * 1000 : price
      };
    });
    if (P().fSort === "direct") {
      const only = list.filter(function (x) { return x.stops === 0; });
      if (only.length) list = only;
    }
    if (P().fSort === "fast") list.sort(function (a, b) { return a.dur - b.dur; });
    else list.sort(function (a, b) { return a.price - b.price; });
    return list;
  }
  function flightTotal(fl) { return fl.price * P().fPax + addonSum(); }

  function segRow(items, cur, act, key) {
    return '<div class="seg">' + items.map(function (it) {
      return '<button class="seg-btn' + (cur === it[0] ? " on" : "") + '" type="button" data-act="' + act + '" data-' + key + '="' + it[0] + '">' + esc(t(it[1])) + "</button>";
    }).join("") + "</div>";
  }
  function chipRow(items, cur, act, key, dataKey) {
    return '<div class="pickrow">' + items.map(function (it) {
      return '<button class="pick' + (String(cur) === String(it[0]) ? " on" : "") + '" type="button" data-act="' + act + '" data-' + key + '="' + it[0] + '">' + esc(it[1]) + "</button>";
    }).join("") + "</div>";
  }
  function qtyRow(val, act) {
    return '<div class="qty" style="padding:5px 8px"><button type="button" data-act="' + act + '" data-v="-1" aria-label="minus">' + ic("minus", 13, 2.6) + "</button>" +
      '<span style="min-width:18px">' + val + "</span>" +
      '<button type="button" data-act="' + act + '" data-v="1" aria-label="plus">' + ic("plus", 13, 2.6) + "</button></div>";
  }

  function flightRow(x) {
    const o = origin(), d = dest();
    return '<button class="fl" type="button" data-act="flSelect" data-id="' + x.id + '">' +
      '<span class="fl-top"><span class="fl-air" style="background:' + x.airline.color + '">' + esc(x.airline.code) + "</span>" +
      '<span class="fl-airname">' + esc(L(x.airline.name)) + "</span>" +
      '<span class="fl-badge">' + (x.stops === 0 ? '<span class="badge-ok">' + esc(t("fl_direct")) + "</span>" : '<span class="tag">' + esc(t("fl_stop1")) + "</span>") + "</span></span>" +
      '<span class="fl-mid">' +
        '<span class="fl-time"><b>' + hhmm(x.dep) + "</b><i>" + esc(o.code) + "</i></span>" +
        '<span class="fl-dur"><small>' + durH(x.dur) + "</small><i class=\"fl-line\"></i><small>" + esc(x.no) + "</small></span>" +
        '<span class="fl-time right"><b>' + hhmm(x.arr) + (x.dayPlus ? "<sup>+1</sup>" : "") + "</b><i>" + esc(d.code) + "</i></span>" +
      "</span>" +
      '<span class="fl-bot"><span class="fl-price">' + won(flightTotal(x)) + "<small>" + esc(t("fl_all_in")) + "</small></span>" +
      '<span class="btn btn-sm btn-primary">' + esc(t("fl_select")) + "</span></span></button>";
  }

  function entryBlock() {
    const items = [{ id: "earr", k: "ent1" }, { id: "keta", k: "ent2" }, { id: "qcode", k: "ent3" }, { id: "esim", k: "ent4" }];
    return '<section class="section"><div class="section-head"><div><h2>' + esc(t("ent_title")) + "</h2><p>" + esc(t("ent_sub")) + "</p></div></div>" +
      '<div class="rows">' + items.map(function (it) {
        const on = !!(state.entryDone || {})[it.id];
        return '<button class="row" type="button" data-act="entToggle" data-id="' + it.id + '"' + (on ? ' style="border-color:#CFF0DF;background:#F5FCF8"' : "") + '>' +
          '<span class="chk' + (on ? " on" : "") + '">' + (on ? ic("check", 12, 3.4) : "") + "</span>" +
          '<span class="row-body"><span class="row-t">' + esc(t(it.k + "_t")) + '</span><span class="row-s">' + esc(t(it.k + "_b")) + "</span></span></button>";
      }).join("") + "</div>" +
      '<button class="btn btn-ghost btn-block" type="button" data-act="tripPill" data-p="visa">' + ic("passport", 15) + esc(t("ent_go_visa")) + "</button></section>";
  }

  function flightsPill() {
    const o = origin(), d = dest(), list = flightOptions(), a = P().fAddons || {};
    return '<div class="card" style="display:flex;flex-direction:column;gap:11px">' +
        '<div class="fx-row">' +
          '<div class="fx-field"><label>' + esc(t("fl_from")) + "</label>" +
            '<select class="inp-sel" id="flFrom" aria-label="' + esc(t("fl_from")) + '">' +
            D.origins.map(function (x) { return '<option value="' + x.id + '"' + (x.id === o.id ? " selected" : "") + ">" + esc(x.code + " · " + L(x.city)) + "</option>"; }).join("") +
            "</select></div>" +
          '<span class="fl-arrow">' + ic("plane", 15) + "</span>" +
          '<div class="fx-field"><label>' + esc(t("fl_to")) + "</label>" +
            '<select class="inp-sel" id="flTo" aria-label="' + esc(t("fl_to")) + '">' +
            D.dests.map(function (x) { return '<option value="' + x.id + '"' + (x.id === d.id ? " selected" : "") + ">" + esc(x.code + " · " + L(x.city)) + "</option>"; }).join("") +
            "</select></div>" +
        "</div>" +
        segRow([["round", "fl_round"], ["one", "fl_oneway"]], P().fTrip, "flTrip", "v") +
        '<div><div class="tiny h">' + esc(t("fl_out")) + "</div>" +
          chipRow([[3, fmtDate(3)], [7, fmtDate(7)], [14, fmtDate(14)]], P().fDate, "flDate", "v") + "</div>" +
        (P().fTrip === "round" ? '<div><div class="tiny h">' + esc(t("fl_back")) + "</div>" +
          chipRow([[P().fDate + 7, fmtDate(P().fDate + 7)], [P().fDate + 10, fmtDate(P().fDate + 10)], [P().fDate + 14, fmtDate(P().fDate + 14)]], P().fRet, "flRet", "v") + "</div>" : "") +
        '<div class="fl-sort"><span class="tiny h" style="margin:0">' + esc(t("fl_sort")) + "</span>" +
          chipRow([["best", t("fl_sort_best")], ["direct", t("fl_sort_direct")], ["fast", t("fl_sort_fast")]], P().fSort, "flSort", "v") + "</div>" +
        '<div class="fl-pax"><span class="tiny h" style="margin:0">' + esc(t("fl_pax")) + "</span>" + qtyRow(P().fPax, "flPax") + "</div>" +
        "</div>" +

      '<div><div class="section-head"><div><h2>' + esc(t("fl_addons")) + "</h2><p>" + esc(t("fl_addons_sub")) + "</p></div></div>" +
        '<div class="pickrow addons">' + D.flightAddons.map(function (x) {
          return '<button class="pick add' + (a[x.id] ? " on" : "") + '" type="button" data-act="flAddon" data-id="' + x.id + '">' +
            (a[x.id] ? ic("check", 12, 3) : ic("plus", 12, 3)) + "<span>" + esc(t("fl_add_" + x.id)) + "</span><b>+" + won(x.price) + "</b></button>";
        }).join("") + "</div></div>" +

      '<section class="section"><div class="section-head"><div><h2>' + esc(o.code + " → " + d.code) + "</h2><p>" +
        esc(t("fl_results", { n: list.length })) + "</p></div>" +
        '<span class="badge-ok">' + esc(P().fTrip === "round" ? t("fl_round") : t("fl_oneway")) + "</span></div>" +
        '<div class="rows" style="gap:8px">' + list.map(flightRow).join("") + "</div>" +
        '<p class="tiny">' + esc(t("fl_fare_note")) + "</p></section>" +
      entryBlock();
  }

  /* ================= STAYS ================= */
  function stayBadges(s) {
    const out = [];
    if (s.type === "long") {
      out.push(s.deposit > 0 ? '<span class="btag amber">' + esc(t("stb_deposit", { v: won(s.deposit) })) + "</span>" : '<span class="btag green">' + esc(t("stb_nodeposit")) + "</span>");
      out.push(s.util ? '<span class="btag green">' + esc(t("stb_utilities")) + "</span>" : '<span class="btag">' + esc(t("stb_util_extra")) + "</span>");
      if (s.foreigner) out.push('<span class="btag navy">' + esc(t("stb_foreigner")) + "</span>");
    }
    return out.join("");
  }
  function stayCard(s) {
    const long = s.type === "long";
    return '<div class="stay-card">' +
      '<div class="stay-hero">' + sceneSVG(s.palette, s.motif) +
        '<span class="stay-flag">' + esc(L(s.kindName)) + "</span>" +
        '<span class="stay-rate">' + ic("star", 10, 0) + " " + s.rating + "</span></div>" +
      '<div class="stay-body">' +
        '<div class="stay-name">' + esc(L(s.name)) + "</div>" +
        '<div class="stay-area">' + ic("pin", 11) + esc(L(s.area)) + "</div>" +
        (stayBadges(s) ? '<div class="badge-row">' + stayBadges(s) + "</div>" : "") +
        '<div class="stay-feats">' + s.feats.map(function (f) { return "<span>· " + esc(L(f)) + "</span>"; }).join("") + "</div>" +
        (long ? '<div class="stay-kv"><span>' + esc(t("st_min")) + " <b>" + (s.minMonths ? esc(t("st_months_n", { n: s.minMonths })) : esc(t("st_weeks_n", { n: s.minWeeks }))) + "</b></span>" +
          '<span>' + esc(t("st_util")) + " <b>" + (s.util ? esc(t("st_incl")) : esc(t("st_extra"))) + "</b></span></div>" : "") +
        (long ? '<div class="stay-tip">' + ic("info", 13) + "<span>" + esc(L(s.tip)) + "</span></div>" : "") +
        '<div class="stay-foot"><span class="stay-price">' + won(s.price) + "<small>/" + esc(long ? t("st_month") : t("st_night")) + "</small></span>" +
        '<button class="btn btn-sm btn-coral" type="button" data-act="stayOpen" data-id="' + s.id + '">' + esc(t("st_book")) + "</button></div>" +
      "</div></div>";
  }
  function staysPill() {
    const long = P().stayMode === "long";
    const list = D.stays.filter(function (s) { return s.type === (long ? "long" : "short"); });
    return segRow([["short", "st_short"], ["long", "st_long"]], P().stayMode, "stayMode", "v") +
      '<button class="ai-inline" type="button" data-act="builderOpen" data-preset="stay">' + ic("sparkle", 14) + esc(t("tour_ask_ai")) + "</button>" +
      '<div class="warn ' + (long ? "green" : "amber") + '">' + ic(long ? "shield" : "bed", 16) +
        "<span><b>" + esc(long ? t("st_long_badge") : t("st_short_badge")) + " · </b>" + esc(long ? t("st_long_sub") : t("st_short_sub")) + "</span></div>" +
      '<div class="rows" style="gap:12px">' + list.map(stayCard).join("") + "</div>" +
      (long ? '<button class="btn btn-ghost btn-block" type="button" data-act="tripPill" data-p="visa">' + ic("passport", 15) + esc(t("st_visa_link")) + "</button>" : "");
  }

  /* ================= CARS ================= */
  function carsPill() {
    const mode = P().carMode;
    if (mode === "chauffeur") {
      return segRow([["rental", "cr_rental"], ["chauffeur", "cr_chauffeur"]], mode, "carMode", "v") +
        '<div class="warn green">' + ic("guide", 16) + "<span><b>" + esc(t("cr_driver_badge")) + " · </b>" + esc(t("cr_driver_note")) + "</span></div>" +
        '<div class="rows" style="gap:9px">' + D.chauffeurs.map(function (c) {
          return '<div class="row" style="align-items:flex-start">' +
            '<span class="row-ic teal">' + ic("car", 17) + "</span>" +
            '<span class="row-body"><span class="row-t">' + esc(L(c.name)) + "</span>" +
            '<span class="row-s">' + esc(L(c.vehicle)) + " · " + esc(c.dur) + " · " + esc(t("cr_up_to", { n: c.pax })) + "</span>" +
            '<span class="row-s" style="margin-top:3px;color:#0B1B3B;font-weight:750">' + won(c.price) + " " + esc(t("cr_per_car")) + "</span></span>" +
            '<button class="btn btn-sm btn-primary" type="button" data-act="chaufOpen" data-id="' + c.id + '">' + esc(t("cr_book")) + "</button></div>";
        }).join("") + "</div>" +
        '<p class="tiny">' + esc(t("cr_demo_note")) + "</p>";
    }
    const spot = byId(D.carSpots, P().carPick) || D.carSpots[0];
    return segRow([["rental", "cr_rental"], ["chauffeur", "cr_chauffeur"]], mode, "carMode", "v") +
      '<div><div class="section-head"><div><h2>' + esc(t("cr_pickup")) + "</h2></div></div>" +
        chipRow(D.carSpots.map(function (s) { return [s.id, L(s.name)]; }), spot.id, "carPick", "v") + "</div>" +
      '<div class="rows" style="gap:9px">' + D.carClasses.map(function (c) {
        return '<div class="row" style="align-items:flex-start">' +
          '<span class="row-ic ' + (c.ev ? "teal" : "amber") + '">' + ic("car", 17) + "</span>" +
          '<span class="row-body"><span class="row-t">' + esc(L(c.name)) + "</span>" +
          '<span class="row-s">' + esc(t("cr_pax", { n: c.pax })) + " · " + esc(t("cr_bags", { n: c.bags })) + (c.ev ? " · " + esc(t("cr_ev")) : "") + "</span>" +
          '<span class="row-s" style="margin-top:3px;color:#0B1B3B;font-weight:750">' + won(c.per) + " " + esc(t("cr_per_day")) + "</span></span>" +
          '<button class="btn btn-sm btn-primary" type="button" data-act="carOpen" data-id="' + c.id + '">' + esc(t("cr_book")) + "</button></div>";
      }).join("") + "</div>" +
      '<div class="card tight"><div class="card-title" style="font-size:12.5px">' + esc(t("cr_idp_title")) + "</div>" +
        '<ul class="checklist">' + ["1", "2", "3", "4"].map(function (n) {
          return "<li>" + ic("check", 13, 3) + "<span>" + esc(t("cr_idp_" + n)) + "</span></li>";
        }).join("") + "</ul></div>" +
      '<p class="tiny">' + esc(t("cr_demo_note")) + "</p>";
  }

  /* ================= RAIL ================= */
  function railPill() {
    return '<div><div class="section-head"><div><h2>' + esc(t("rl_date")) + "</h2><p>" + esc(t("rl_sub")) + "</p></div></div>" +
        chipRow([[3, fmtDate(3)], [4, fmtDate(4)], [5, fmtDate(5)]], P().railDate, "railDate", "v") +
        segRow([["std", "rl_std"], ["first", "rl_first"]], P().railClass, "railClass", "v") + "</div>" +
      '<div class="rows" style="gap:9px">' + D.railRoutes.map(function (r) {
        const srt = !!r.srt;
        const fare = Math.round((P().railClass === "first" ? (srt ? r.srtFare : r.ktxFare) * 1.4 : (srt ? r.srtFare : r.ktxFare)));
        return '<div class="row" style="align-items:flex-start">' +
          '<span class="route-line" style="background:' + (srt ? "#1E4C9A" : "#0B6FB8") + ';width:34px;height:34px;border-radius:11px">' + (srt ? "SRT" : "KTX") + "</span>" +
          '<span class="row-body"><span class="row-t">Seoul → ' + esc(L(r.to)) + "</span>" +
          '<span class="row-s">' + (srt ? "SRT " + esc(r.srt) + " · Suseo" : "KTX " + esc(r.ktx) + " · Seoul Stn.") + " · " + esc(r.times[0]) + "–" + esc(r.times[r.times.length - 1]) + "</span>" +
          '<span class="row-s" style="margin-top:3px;color:#0B1B3B;font-weight:750">' + won(fare) + " " + esc(t("rl_one_way")) + "</span></span>" +
          '<button class="btn btn-sm btn-primary" type="button" data-act="railOpen" data-id="' + r.id + '">' + esc(t("rl_book")) + "</button></div>";
      }).join("") + "</div>" +
      '<div class="warn amber">' + ic("info", 15) + "<span>" + esc(t("rl_tip")) + "</span></div>";
  }

  /* ================= GUIDES ================= */
  function guideCard(g) {
    const spec = byId(D.guideSpecs, g.spec);
    return '<div class="guide">' +
      '<span class="guide-av">' + esc(L(g.name).slice(0, 1)) + "</span>" +
      '<div class="guide-body"><div class="guide-name">' + esc(L(g.name)) + '<span class="guide-rate">' + ic("star", 10, 0) + " " + g.rating + "</span></div>" +
        '<div class="guide-spec">' + esc(spec ? L(spec.label) : "") + " · " + esc(g.langs.join(" / ")) + "</div>" +
        '<div class="guide-about">' + esc(L(g.about)) + "</div>" +
        '<div class="guide-foot"><span>' + won(g.half) + " <small>" + esc(t("gd_half_short")) + "</small> · " + won(g.full) + " <small>" + esc(t("gd_full_short")) + "</small></span>" +
        '<button class="btn btn-sm btn-primary" type="button" data-act="guideOpen" data-id="' + g.id + '">' + esc(t("gd_book")) + "</button></div>" +
      "</div></div>";
  }
  function guidesPill() {
    const langs = [["all", t("gd_all")], ["EN", "EN"], ["JA", "JA"], ["ZH", "ZH"], ["ES", "ES"], ["FR", "FR"]];
    const specs = [["all", t("gd_all")]].concat(D.guideSpecs.map(function (s) { return [s.id, L(s.label)]; }));
    const list = D.guides.filter(function (g) {
      return (P().gLang === "all" || g.langs.indexOf(P().gLang) >= 0) && (P().gSpec === "all" || g.spec === P().gSpec);
    });
    return '<div class="warn green">' + ic("guide", 16) + "<span><b>" + esc(t("gd_badge")) + " · </b>" + esc(t("gd_sub")) + "</span></div>" +
      '<div><div class="tiny h">' + esc(t("gd_lang")) + "</div>" +
        '<div class="filters">' + langs.map(function (x) {
          return '<button class="chip' + (P().gLang === x[0] ? " on" : "") + '" type="button" data-act="gdLang" data-v="' + x[0] + '">' + esc(x[1]) + "</button>";
        }).join("") + "</div></div>" +
      '<div><div class="tiny h">' + esc(t("gd_spec")) + "</div>" +
        '<div class="pickrow">' + specs.map(function (x) {
          return '<button class="chip' + (P().gSpec === x[0] ? " on" : "") + '" type="button" data-act="gdSpec" data-v="' + x[0] + '">' + esc(x[1]) + "</button>";
        }).join("") + "</div></div>" +
      '<div class="rows" style="gap:10px">' + list.map(guideCard).join("") + "</div>" +
      '<p class="tiny">' + esc(t("gd_note")) + "</p>";
  }

  /* ================= VISA ================= */
  function visaDaysLeft(p) { return Math.max(0, p.days + (p.entryOff || 0)); }
  function visaPill() {
    const r = byId(D.visaRegions, P().vsRegion) || D.visaRegions[0];
    const v = byId(D.visaTypes, P().vsPurpose) || D.visaTypes[0];
    const ketaOk = r.keta && v.ketaOk;
    const pass = (state.passes || []).filter(function (p) { return p.kind === "visa"; })[0];

    const result = '<button class="ai-inline" type="button" data-act="builderOpen" data-preset="visa">' + ic("sparkle", 14) + esc(t("tour_ask_ai")) + "</button>" +
      '<div class="card visa-result">' +
        '<div class="visa-top"><span class="visa-code">' + esc(v.code) + "</span>" +
          '<span class="badge-ok">' + esc(ketaOk ? t("vs_free") : t("vs_need")) + "</span></div>" +
        '<div class="visa-name">' + esc(L(v.name)) + "</div>" +
        '<div class="visa-stay"><b>' + nf(v.days) + "</b><span>" + esc(t("vs_days")) + " " + esc(t("vs_stay")) + "</span></div>" +
        '<div class="tiny" style="margin-top:4px;line-height:1.5">' + esc(L(v.about)) + "</div>" +
      "</div>" +

      '<div class="warn ' + (ketaOk ? "green" : "amber") + '">' + ic(ketaOk ? "check" : "alert", 16) +
        "<span><b>" + esc(t("vs_keta_title")) + " · </b>" + esc(L(r.note)) + "</span></div>" +

      '<section class="section"><div class="section-head"><div><h2>' + esc(t("vs_docs")) + "</h2></div></div>" +
        '<ul class="checklist">' + v.docs.map(function (d) { return "<li>" + ic("doc", 13) + "<span>" + esc(L(d)) + "</span></li>"; }).join("") + "</ul></section>" +

      '<section class="section"><div class="section-head"><div><h2>' + esc(t("vs_extend")) + "</h2></div>" +
        '<span class="' + (v.arc ? "badge-ok" : "tag") + '">' + esc(v.arc ? t("vs_arc_yes") : t("vs_arc_no")) + "</span></div>" +
        '<div class="card tight"><div class="tiny" style="line-height:1.55;color:#3D4761">' + esc(L(v.extend)) + "</div></div></section>" +

      '<div class="dday"><div class="dday-l"><span class="tiny h" style="margin:0">' + esc(t("vs_dday_title")) + "</span>" +
        '<div class="dday-big">D-' + (pass ? visaDaysLeft(pass) : v.days) + "</div>" +
        '<div class="tiny">' + esc(pass ? t("vs_dday_pass_note") : t("vs_dday_hint")) + "</div></div>" +
        '<button class="btn btn-sm ' + (pass ? "btn-ghost" : "btn-coral") + '" type="button" data-act="vsDday">' + esc(pass ? t("vs_dday_update") : t("vs_dday_add")) + "</button></div>" +

      '<section class="section"><div class="section-head"><div><h2>' + esc(t("vs_steps_title")) + "</h2><p>" + esc(t("vs_steps_sub")) + "</p></div></div>" +
        segRow([["in", "vs_arrival"], ["out", "vs_departure"]], P().vsSteps, "vsSteps", "v") +
        '<div class="rows" style="gap:8px">' + (P().vsSteps === "out" ? D.exitSteps : D.entrySteps).map(function (s, i) {
          return '<div class="stepx"><span class="stepx-n">' + (i + 1) + "</span>" +
            '<div><div class="stepx-t">' + esc(L(s.t)) + '</div><div class="stepx-b">' + esc(L(s.b)) + "</div></div></div>";
        }).join("") + "</div></section>" +

      '<section class="section"><div class="section-head"><div><h2>' + esc(t("vs_arc_title")) + "</h2><p>" + esc(t("vs_arc_sub")) + "</p></div></div>" +
        '<div class="rows" style="gap:8px">' + D.arcSteps.map(function (s, i) {
          return '<div class="stepx"><span class="stepx-n">' + (i + 1) + "</span>" +
            '<div><div class="stepx-t">' + esc(L(s.t)) + '</div><div class="stepx-b">' + esc(L(s.b)) + "</div></div></div>";
        }).join("") + "</div></section>" +

      '<p class="tiny">' + esc(t("vs_disclaimer")) + "</p>";

    return '<div class="card" style="display:flex;flex-direction:column;gap:10px">' +
        '<div class="field"><label>' + esc(t("vs_nationality")) + "</label>" +
          '<select class="input" id="vsRegion">' + D.visaRegions.map(function (x) {
            return '<option value="' + x.id + '"' + (x.id === r.id ? " selected" : "") + ">" + esc(L(x.name)) + "</option>";
          }).join("") + "</select></div>" +
        '<div><div class="tiny h">' + esc(t("vs_purpose")) + "</div>" +
          '<div class="pickrow purposes">' + D.visaTypes.map(function (x) {
            return '<button class="pick' + (x.id === v.id ? " on" : "") + '" type="button" data-act="vsPurpose" data-v="' + x.id + '">' + esc(L(x.short || x.name)) + "</button>";
          }).join("") + "</div></div>" +
        '<div class="vs-entry"><span class="tiny h" style="margin:0">' + esc(t("vs_entry_date")) + "</span>" +
          chipRow([[0, t("vs_today")], [7, fmtDate(7)], [30, fmtDate(30)]], P().vsEntry, "vsEntry", "v") + "</div>" +
      "</div>" + result;
  }

  /* ================= VIEW ================= */
  const PILLS = ["flights", "stays", "cars", "rail", "guides", "visa"];
  const PILL_ICON = { flights: "plane", stays: "bed", cars: "car", rail: "train", guides: "guide", tours: "tour", visa: "passport" };
  function pillBar() {
    return '<div class="trip-pills">' + PILLS.map(function (p) {
      return '<button class="chip trip-chip' + (P().pill === p ? " on" : "") + '" type="button" data-act="tripPill" data-p="' + p + '">' +
        ic(PILL_ICON[p], 13, 2) + "<span>" + esc(t("pill_" + p)) + "</span></button>";
    }).join("") + "</div>" +
      '<button class="trip-tours' + (P().pill === "tours" ? " on" : "") + '" type="button" data-act="tripPill" data-p="tours">' +
        ic("tour", 15, 2) + "<span>" + esc(t("tours_title")) + "</span>" + ic("chevron", 15, 2) + "</button>";
  }
  function tripView() {
    const body = P().pill === "stays" ? staysPill() : P().pill === "cars" ? carsPill() :
      P().pill === "rail" ? railPill() : P().pill === "guides" ? guidesPill() :
      P().pill === "tours" && window.toursPill ? window.toursPill() :
      P().pill === "visa" ? visaPill() : flightsPill();
    return '<div class="view">' +
      '<div class="page-head"><h1>' + esc(t("trip_title")) + "</h1><p>" + esc(t("trip_sub")) + "</p></div>" +
      pillBar() + body + "</div>";
  }

  /* ================= WALLET PASSES ================= */
  function passTitle(p) {
    if (p.kind === "flight") { const o = byId(D.origins, p.fromId), d = byId(D.dests, p.toId); return (o ? L(o.city) : "") + " → " + (d ? L(d.city) : ""); }
    if (p.kind === "stay") { const s = byId(D.stays, p.stayId); return s ? L(s.name) : ""; }
    if (p.kind === "car") { const c = byId(D.carClasses, p.classId); return c ? L(c.name) : ""; }
    if (p.kind === "chauffeur") { const c = byId(D.chauffeurs, p.chId); return c ? L(c.name) : ""; }
    if (p.kind === "rail") { const r = byId(D.railRoutes, p.routeId); return (p.cls === "srt" ? "SRT" : "KTX") + " · Seoul → " + (r ? L(r.to) : ""); }
    if (p.kind === "guide") { const g = byId(D.guides, p.guideId); return g ? L(g.name) : ""; }
    if (p.kind === "visa") { const v = byId(D.visaTypes, p.visaId); return (v ? v.code : "VISA") + " · " + t("vs_pass_title"); }
    if (p.kind === "tour" || p.kind === "mice") {
      const x = (window.TOUR_DATA || { tours: [] }).tours.filter(function (z) { return z.id === p.tourId; })[0];
      return x ? L(x.name) : t("tour_voucher");
    }
    return "";
  }
  function passSub(p) {
    if (p.kind === "flight") return fmtDate(p.dateOff) + " · " + hhmm(p.dep) + "–" + hhmm(p.arr) + (p.dayPlus ? " +1" : "") + " · " + t("fl_seat") + " " + p.seat;
    if (p.kind === "stay") return fmtDate(p.inOff) + " → " + fmtDate(p.inOff + p.qty * (p.mode === "long" ? 30 : 1)) + " · " + (p.mode === "long" ? p.qty + " " + t("st_month") : p.qty + " " + (p.qty === 1 ? t("st_night") : t("st_nights"))) + " · " + t("guests", { n: p.guests });
    if (p.kind === "car") return fmtDate(p.dateOff) + " · " + p.days + " " + t("cr_days_l") + " · " + (p.ins ? t("cr_ins_short") : t("cr_ins_none"));
    if (p.kind === "chauffeur") return fmtDate(p.dateOff) + " · " + p.time + " · " + t("guests", { n: p.pax });
    if (p.kind === "rail") return fmtDate(p.dateOff) + " · " + p.time + " · " + t("rl_car") + " " + p.carNo + " · " + t("rl_seat") + " " + p.seatNo;
    if (p.kind === "guide") return fmtDate(p.dateOff) + " · " + (p.dur === "full" ? t("gd_full") : t("gd_half")) + " · " + t("guests", { n: p.group });
    if (p.kind === "visa") return "D-" + visaDaysLeft(p) + " · " + p.days + " " + t("vs_days");
    if (p.kind === "tour" || p.kind === "mice") {
      return fmtDate(p.dateOff) + " · " + t("tour_group_of", { n: p.pax }) +
        (p.days > 1 ? " · " + t("tour_days_n", { n: p.days }) : "") + " · " + p.glang + (p.invoice ? " · " + p.invoice : "");
    }
    return "";
  }
  function passTone(p) {
    return { flight: ["navy", "plane"], stay: ["teal", "bed"], car: ["white", "car"], chauffeur: ["white", "car"], rail: ["navy", "train"], guide: ["coral", "guide"], visa: ["teal", "passport"], tour: ["coral", "tour"], mice: ["navy", "users"] }[p.kind] || ["white", "ticket"];
  }
  function passRow(o) {
    const dark = o.tone !== "white";
    return '<div class="pass ' + o.tone + '">' +
      '<span class="pass-ic">' + ic(o.icon, 19) + "</span>" +
      '<span class="pass-body"><span class="pass-t">' + esc(o.title) + "</span>" +
      '<span class="pass-s">' + esc(o.sub || "") + "</span>" +
      (o.code ? '<span class="pass-code">' + esc(o.code) + "</span>" : "") + "</span>" +
      '<button class="btn btn-sm" type="button" data-act="passQR" data-code="' + esc(o.code) + '" style="' +
      (dark ? "background:rgba(255,255,255,.18);color:#fff;border:1px solid rgba(255,255,255,.2)" : "") + '">' + esc(t("show_qr")) + "</button></div>";
  }
  function passesHTML() {
    const list = (state.passes || []);
    if (!list.length) return "";
    return list.map(function (p) {
      const tone = passTone(p);
      return passRow({ tone: tone[0], icon: tone[1], title: passTitle(p), sub: passSub(p), code: p.code });
    }).join("");
  }

  /* ================= SHEETS ================= */
  let sheet = null;
  function sheetTitle(kind, arg) {
    if (kind === "flight") return t("fl_book_title");
    if (kind === "flDone") return t("fl_pass_title");
    if (kind === "stay") { const s = byId(D.stays, arg); return s ? L(s.name) : t("st_book"); }
    if (kind === "car") return t("cr_book_title");
    if (kind === "chauf") return t("cr_book_title");
    if (kind === "rail") return t("rl_book_title");
    if (kind === "guide") { const g = byId(D.guides, arg); return g ? L(g.name) : t("gd_book"); }
    if (kind === "tour") return t("tour_sheet_title");
    if (kind === "tourDone") return t("tour_booked");
    if (kind === "pass") return t("show_qr");
    return "";
  }
  function openTripSheet(kind, arg) {
    sheet = { kind: kind, arg: arg };
    K.openSheet(sheetTitle(kind, arg), sheetHTML(kind, arg));
  }
  function refreshTripSheet() {
    if (!sheet || !K.sheetIsOpen()) return;
    K.openSheet(sheetTitle(sheet.kind, sheet.arg), sheetHTML(sheet.kind, sheet.arg));
  }
  function sheetHTML(kind, arg) {
    if (kind === "flight") return flightSheet(arg);
    if (kind === "flDone") return doneSheet("flight", arg);
    if (kind === "stay") return staySheet(arg);
    if (kind === "car") return carSheet(arg);
    if (kind === "chauf") return chaufSheet(arg);
    if (kind === "rail") return railSheet(arg);
    if (kind === "guide") return guideSheet(arg);
    if (kind === "tour") return window.TOURS ? window.TOURS.sheet(arg) : "";
    if (kind === "tourDone") return window.TOURS ? window.TOURS.done(arg) : "";
    if (kind === "pass") return passSheet(arg);
    return "";
  }

  function flightSheet(id) {
    const o = origin(), d = dest();
    const x = flightOptions().filter(function (f) { return f.id === id; })[0] || flightOptions()[0];
    const a = P().fAddons || {};
    const pax = P().fPax;
    const base = x.price * pax;
    const total = base + addonSum();
    return '<div class="fl-card">' +
        '<div class="fl-top"><span class="fl-air" style="background:' + x.airline.color + '">' + esc(x.airline.code) + "</span>" +
        '<span class="fl-airname">' + esc(L(x.airline.name)) + " · " + esc(x.no) + "</span></div>" +
        '<div class="fl-mid"><span class="fl-time"><b>' + hhmm(x.dep) + "</b><i>" + esc(o.code) + "</i></span>" +
        '<span class="fl-dur"><small>' + durH(x.dur) + '</small><i class="fl-line"></i><small>' + (x.stops ? esc(t("fl_stop1")) : esc(t("fl_direct"))) + "</small></span>" +
        '<span class="fl-time right"><b>' + hhmm(x.arr) + (x.dayPlus ? "<sup>+1</sup>" : "") + "</b><i>" + esc(d.code) + "</i></span></div>" +
        '<div class="fl-ticket-bot">' + esc(fmtDate(P().fDate)) + (P().fTrip === "round" ? " · " + esc(fmtDate(P().fRet)) : "") + " · " + pax + " " + esc(t("fl_pax_unit")) + "</div></div>" +
      (window.AUTH ? window.AUTH.travelerCard("flight") : "") +
      '<div class="row" style="align-items:center;padding:10px 12px"><span class="row-ic">' + ic("users", 16) + "</span>" +
        '<span class="row-body"><span class="row-t">' + esc(t("fl_pax")) + "</span>" +
        '<span class="row-s">' + esc(t("fl_round_trip_note")) + '</span></span>' + qtyRow(pax, "flPax") + "</div>" +
      '<div><div class="tiny h">' + esc(t("fl_addons")) + "</div><div class=\"pickrow addons\">" + D.flightAddons.map(function (z) {
        return '<button class="pick add' + (a[z.id] ? " on" : "") + '" type="button" data-act="flAddon" data-id="' + z.id + '">' +
          (a[z.id] ? ic("check", 12, 3) : ic("plus", 12, 3)) + "<span>" + esc(t("fl_add_" + z.id)) + "</span><b>+" + won(z.price) + "</b></button>";
      }).join("") + "</div></div>" +
      '<div class="card tight"><div class="kv"><span>' + esc(t("fl_base")) + " × " + pax + "</span><b>" + won(base) + "</b></div>" +
        D.flightAddons.filter(function (z) { return a[z.id]; }).map(function (z) {
          return '<div class="kv" style="margin-top:6px"><span>' + esc(t("fl_add_" + z.id)) + "</span><b>" + won(z.price) + "</b></div>";
        }).join("") +
        '<div class="total-row" style="margin-top:6px"><span>' + esc(t("total_l")) + "</span><span>" + won(total) + "</span></div></div>" +
      '<button class="btn btn-coral btn-block" type="button" data-act="flPay">' + esc(t("pay_btn", { v: won(total) })) + "</button>" +
      '<p class="tiny" style="text-align:center">' + esc(t("pay_note")) + "</p>";
  }

  function seatFor(seed) { return (2 + (seed % 28)) + String.fromCharCode(65 + (seed % 6)); }
  function prefSeat(seed) {
    const tr = window.AUTH && window.AUTH.travel ? window.AUTH.travel() : null;
    const pref = tr && tr.seat;
    if (pref === "window") return (2 + (seed % 20)) + (seed % 2 ? "A" : "F");
    if (pref === "aisle") return (2 + (seed % 20)) + (seed % 2 ? "C" : "D");
    return seatFor(seed);
  }

  function staySheet(id) {
    const s = byId(D.stays, id) || D.stays[0];
    const long = s.type === "long";
    const qty = long ? P().stayMonths : P().stayNights;
    const guests = P().stayGuests;
    const total = s.price * qty;
    const outOff = P().stayIn + (long ? qty * 30 : qty);
    return '<div class="sheet-hero" style="height:96px">' + sceneSVG(s.palette, s.motif) + "</div>" +
      '<div><div class="card-title" style="font-size:15px">' + esc(L(s.name)) + "</div>" +
        '<div class="tiny" style="margin-top:2px">' + esc(L(s.kindName)) + " · " + esc(L(s.area)) + " · " + ic("star", 10, 0) + " " + s.rating + "</div></div>" +
      (stayBadges(s) ? '<div class="badge-row">' + stayBadges(s) + "</div>" : "") +
      '<div><div class="tiny h">' + esc(long ? t("st_start") : t("st_checkin")) + "</div>" +
        chipRow([[3, fmtDate(3)], [7, fmtDate(7)], [14, fmtDate(14)]], P().stayIn, "stayIn", "v") + "</div>" +
      '<div class="two">' +
        '<div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px"><span class="tiny h" style="margin:0">' +
          esc(long ? t("st_month") : t("st_night")) + "</span>" + qtyRow(qty, long ? "stayMonths" : "stayNights") + "</div>" +
        '<div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px"><span class="tiny h" style="margin:0">' +
          esc(t("guests_l")) + "</span>" + qtyRow(guests, "stayGuests") + "</div>" +
      "</div>" +
      (long ? '<div class="card tight"><div class="kv"><span>' + esc(t("st_deposit")) + "</span><b>" + (s.deposit ? won(s.deposit) : esc(t("st_none"))) + "</b></div>" +
        '<div class="kv" style="margin-top:6px"><span>' + esc(t("st_util")) + "</span><b>" + (s.util ? esc(t("st_incl")) : esc(t("st_extra"))) + "</b></div>" +
        '<div class="kv" style="margin-top:6px"><span>' + esc(t("st_min")) + "</span><b>" + (s.minMonths ? esc(t("st_months_n", { n: s.minMonths })) : esc(t("st_weeks_n", { n: s.minWeeks }))) + "</b></div>" +
        '<div class="kv" style="margin-top:6px"><span>' + esc(t("st_foreigner")) + "</span><b>" + esc(t("st_ok")) + "</b></div></div>" : "") +
      (window.AUTH ? window.AUTH.travelerCard("stay") : "") +
      '<div class="divider"></div>' +
      '<div class="kv"><span>' + won(s.price) + " × " + qty + " " + esc(long ? t("st_month") : t("st_night")) + "</span><b>" + won(total) + "</b></div>" +
      '<div class="total-row"><span>' + esc(t("total_l")) + "</span><span>" + won(total) + "</span></div>" +
      (long ? '<div class="warn amber">' + ic("passport", 15) + "<span>" + esc(L(s.tip)) + "</span></div>" : "") +
      '<button class="btn btn-coral btn-block" type="button" data-act="stayPay" data-id="' + s.id + '" data-out="' + outOff + '">' + esc(t("st_confirm", { v: won(total) })) + "</button>" +
      '<p class="tiny" style="text-align:center">' + esc(t("st_pay_note")) + "</p>";
  }

  function carSheet(classId) {
    const c = byId(D.carClasses, classId) || D.carClasses[0];
    const spot = byId(D.carSpots, P().carPick) || D.carSpots[0];
    const days = P().carDays, ins = P().carIns;
    const base = c.per * days, insFee = ins ? 18000 * days : 0;
    return '<div class="row" style="align-items:flex-start"><span class="row-ic teal">' + ic("car", 18) + "</span>" +
        '<span class="row-body"><span class="row-t">' + esc(L(c.name)) + "</span>" +
        '<span class="row-s">' + esc(L(spot.name)) + " · " + esc(t("cr_pax", { n: c.pax })) + " · " + esc(t("cr_bags", { n: c.bags })) + "</span></span></div>" +
      '<div class="two">' +
        '<div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px"><span class="tiny h" style="margin:0">' +
          esc(t("cr_days")) + "</span>" + qtyRow(days, "carDays") + "</div>" +
        '<div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px"><span class="tiny h" style="margin:0">' +
          esc(t("cr_from")) + "</span><span style=\"font-size:11.5px;font-weight:750;color:#0B1B3B\">" + esc(fmtDate(3)) + "</span></div>" +
      "</div>" +
      '<button class="row" type="button" data-act="carIns" style="' + (ins ? "border-color:#0B1B3B;background:#F7F9FD" : "") + '">' +
        '<span class="chk' + (ins ? " on" : "") + '">' + (ins ? ic("check", 12, 3.4) : "") + "</span>" +
        '<span class="row-body"><span class="row-t">' + esc(t("cr_insurance")) + '</span><span class="row-s">' + esc(t("cr_insurance_note")) + "</span></span>" +
        '<span class="row-end">' + won(18000) + "<small>/" + esc(t("cr_day")) + "</small></span></button>" +
      '<div class="card tight"><div class="card-title" style="font-size:12px">' + esc(t("cr_idp_title")) + "</div>" +
        '<ul class="checklist tight">' + ["1", "2", "3", "4"].map(function (n) { return "<li>" + ic("check", 12, 3) + "<span>" + esc(t("cr_idp_" + n)) + "</span></li>"; }).join("") + "</ul></div>" +
      (window.AUTH ? window.AUTH.travelerCard("car") : "") +
      '<div class="divider"></div>' +
      '<div class="kv"><span>' + won(c.per) + " × " + days + " " + esc(t("cr_days_l")) + "</span><b>" + won(base) + "</b></div>" +
      (ins ? '<div class="kv" style="margin-top:6px"><span>' + esc(t("cr_insurance")) + "</span><b>" + won(insFee) + "</b></div>" : "") +
      '<div class="total-row"><span>' + esc(t("total_l")) + "</span><span>" + won(base + insFee) + "</span></div>" +
      '<button class="btn btn-coral btn-block" type="button" data-act="carPay" data-id="' + c.id + '">' + esc(t("pay_btn", { v: won(base + insFee) })) + "</button>" +
      '<p class="tiny" style="text-align:center">' + esc(t("cr_demo_note")) + "</p>";
  }

  function chaufSheet(id) {
    const c = byId(D.chauffeurs, id) || D.chauffeurs[0];
    const times = ["09:00", "11:00", "13:00", "15:00", "17:00"];
    const time = P().chTime || times[0];
    return '<div class="row" style="align-items:flex-start"><span class="row-ic amber">' + ic("car", 18) + "</span>" +
        '<span class="row-body"><span class="row-t">' + esc(L(c.name)) + "</span>" +
        '<span class="row-s">' + esc(L(c.vehicle)) + " · " + esc(t("guests", { n: c.pax })) + " · " + esc(c.dur) + "</span></span></div>" +
      '<div><div class="tiny h">' + esc(t("cr_date")) + "</div>" + chipRow([[3, fmtDate(3)], [4, fmtDate(4)], [5, fmtDate(5)]], P().chDate, "chDate", "v") + "</div>" +
      '<div><div class="tiny h">' + esc(t("cr_time")) + "</div>" + chipRow(times.map(function (x) { return [x, x]; }), time, "chTime", "v") + "</div>" +
      '<div class="two"><div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px"><span class="tiny h" style="margin:0">' +
        esc(t("guests_l")) + "</span>" + qtyRow(P().chPax, "chPax") + "</div>" +
        '<div class="card tight"><div class="tiny h">' + esc(t("cr_driver")) + '</div><div style="font-size:11.5px;font-weight:750;color:#0B1B3B">' + esc(t("cr_driver_lang")) + "</div></div></div>" +
      (window.AUTH ? window.AUTH.travelerCard("chauffeur") : "") +
      '<div class="total-row"><span>' + esc(t("total_l")) + "</span><span>" + won(c.price) + "</span></div>" +
      '<button class="btn btn-coral btn-block" type="button" data-act="chaufPay" data-id="' + c.id + '">' + esc(t("pay_btn", { v: won(c.price) })) + "</button>" +
      '<p class="tiny" style="text-align:center">' + esc(t("cr_demo_note")) + "</p>";
  }

  function railSheet(id) {
    const r = byId(D.railRoutes, id) || D.railRoutes[0];
    const cls = P().railClass, srt = !!r.srt;
    const time = P().railTime || r.times[0];
    const fare = Math.round((cls === "first" ? (srt ? r.srtFare : r.ktxFare) * 1.4 : (srt ? r.srtFare : r.ktxFare)));
    return '<div class="row" style="align-items:flex-start"><span class="route-line" style="background:' + (srt ? "#1E4C9A" : "#0B6FB8") + ';width:34px;height:34px;border-radius:11px">' + (srt ? "SRT" : "KTX") + "</span>" +
        '<span class="row-body"><span class="row-t">Seoul → ' + esc(L(r.to)) + "</span>" +
        '<span class="row-s">' + (srt ? "Suseo → " + esc(L(r.to)) + " · " + esc(r.srt) : "Seoul Stn. → " + esc(L(r.to)) + " · " + esc(r.ktx)) + "</span></span></div>" +
      '<div><div class="tiny h">' + esc(t("rl_date")) + "</div>" + chipRow([[P().railDate, fmtDate(P().railDate)]], P().railDate, "railDate", "v") + "</div>" +
      '<div><div class="tiny h">' + esc(t("rl_dep")) + "</div>" +
        '<div class="pickrow">' + r.times.map(function (x) {
          return '<button class="pick' + (time === x ? " on" : "") + '" type="button" data-act="railTime" data-v="' + x + '">' + esc(x) + "</button>";
        }).join("") + "</div></div>" +
      segRow([["std", "rl_std"], ["first", "rl_first"]], cls, "railClass", "v") +
      (window.AUTH ? window.AUTH.travelerCard("rail") : "") +
      '<div class="total-row"><span>' + esc(t("rl_fare")) + " · " + (P().railPax || 1) + " " + esc(t("fl_pax_unit")) + "</span><span>" + won(fare * (P().railPax || 1)) + "</span></div>" +
      '<div class="warn green">' + ic("qr", 15) + "<span>" + esc(t("rl_qr_note")) + "</span></div>" +
      '<button class="btn btn-coral btn-block" type="button" data-act="railPay" data-id="' + r.id + '" data-time="' + esc(time) + '">' + esc(t("pay_btn", { v: won(fare * (P().railPax || 1)) })) + "</button>";
  }

  function guideSheet(id) {
    const g = byId(D.guides, id) || D.guides[0];
    const spec = byId(D.guideSpecs, g.spec);
    const dur = P().gDur || "half";
    const group = P().gGroup;
    const base = dur === "full" ? g.full : g.half;
    const total = base + (group > 4 ? (group - 4) * 10000 : 0);
    return '<div class="row" style="align-items:flex-start"><span class="guide-av">' + esc(L(g.name).slice(0, 1)) + "</span>" +
        '<span class="row-body"><span class="row-t">' + esc(L(g.name)) + "</span>" +
        '<span class="row-s">' + esc(spec ? L(spec.label) : "") + " · " + esc(g.langs.join(" / ")) + " · " + esc(t("gd_tours", { n: g.tours })) + "</span></span></div>" +
      '<div class="tiny" style="line-height:1.5">' + esc(L(g.about)) + "</div>" +
      '<div><div class="tiny h">' + esc(t("gd_date")) + "</div>" + chipRow([[3, fmtDate(3)], [4, fmtDate(4)], [5, fmtDate(5)]], P().gDate, "gdDate", "v") + "</div>" +
      segRow([["half", "gd_half"], ["full", "gd_full"]], dur, "gdDur", "v") +
      '<div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px"><span class="tiny h" style="margin:0">' +
        esc(t("gd_group")) + "</span>" + qtyRow(group, "gdGroup") + "</div>" +
      '<div class="kv"><span>' + (dur === "full" ? esc(t("gd_full")) : esc(t("gd_half"))) + "</span><b>" + won(base) + "</b></div>" +
      (group > 4 ? '<div class="kv" style="margin-top:6px"><span>' + esc(t("gd_extra", { n: group - 4 })) + "</span><b>" + won((group - 4) * 10000) + "</b></div>" : "") +
      (window.AUTH ? window.AUTH.travelerCard("guide") : "") +
      '<div class="total-row"><span>' + esc(t("total_l")) + "</span><span>" + won(total) + "</span></div>" +
      '<div class="warn amber">' + ic("info", 15) + "<span>" + esc(t("gd_meet_note")) + "</span></div>" +
      '<button class="btn btn-coral btn-block" type="button" data-act="guidePay" data-id="' + g.id + '">' + esc(t("pay_btn", { v: won(total) })) + "</button>";
  }

  function passSheet(codeStr) {
    const p = (state.passes || []).filter(function (x) { return x.code === codeStr; })[0];
    if (!p) return '<p class="tiny">—</p>';
    return '<div class="qr-wrap">' + window.SHEETS.qrHTML(codeStr) +
      '<div style="text-align:center"><div style="font-size:13px;font-weight:750">' + esc(passTitle(p)) + "</div>" +
      '<div class="qr-cap" style="margin-top:3px">' + esc(passSub(p)) + "</div>" +
      '<div class="qr-cap" style="margin-top:6px;letter-spacing:.12em">' + esc(codeStr) + "</div></div></div>" +
      '<div class="nfc">' + ic("wallet", 34) + "</div>" +
      '<p class="tiny" style="text-align:center">' + esc(t("tm_nfc")) + "</p>";
  }

  function doneSheet(kind, codeStr) {
    const p = (state.passes || []).filter(function (x) { return x.code === codeStr; })[0];
    if (!p) return "";
    const lines = [];
    if (p.kind === "flight") {
      lines.push([t("fl_boarding"), p.code]);
      lines.push([t("fl_seat"), p.seat]);
      lines.push([t("fl_gate"), p.gate]);
      lines.push([t("fl_bag"), p.bag ? t("fl_add_bag") : t("fl_bag_hand")]);
      if (p.mealKey) lines.push([t("auth_meal"), t("auth_meal_" + p.mealKey)]);
      if (p.client) lines.push([t("auth_su_name"), p.client]);
    }
    return '<div class="warn green">' + ic("check", 18) + "<span><b>" + esc(t("book_done")) + "</b><br>" + esc(t("book_done_sub")) + "</span></div>" +
      '<div class="card" style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:9px">' +
        '<div style="font-size:13px;font-weight:750;color:#0B1B3B">' + esc(passTitle(p)) + "</div>" +
        '<div class="tiny">' + esc(passSub(p)) + "</div>" +
        '<div style="background:#fff;border-radius:10px;padding:6px">' + window.SHEETS.qrHTML(codeStr) + "</div>" +
        '<div class="tiny num" style="letter-spacing:.14em;font-weight:750;color:#0B1B3B">' + esc(codeStr) + "</div>" +
      "</div>" +
      (lines.length ? '<div class="card tight">' + lines.map(function (l) { return '<div class="kv"><span>' + esc(l[0]) + "</span><b>" + esc(l[1]) + "</b></div>"; }).join("") + "</div>" : "") +
      '<button class="btn btn-primary btn-block" type="button" data-act="goWallet">' + ic("wallet", 16) + esc(t("res_wallet")) + "</button>";
  }

  /* ================= itinerary helper ================= */
  function addPlan(day, time, titleArr, noteArr) {
    state.plan.push({ id: "t" + Date.now() + Math.floor(Math.random() * 99), day: day, time: time, title: titleArr, note: noteArr });
  }
  function noteOf(key) { const row = window.STR[key]; return row ? row.slice() : [key]; }

  /* ================= ACTIONS ================= */
  const TRIP_ACTS = {
    tripPill: function (el) { P().pill = el.dataset.p; K.persist(); K.render(); K.closeSheet(); },
    flTrip: function (el) { P().fTrip = el.dataset.v; K.persist(); K.render(); },
    flDate: function (el) { P().fDate = Number(el.dataset.v); P().fRet = Number(el.dataset.v) + 7; K.persist(); K.render(); },
    flRet: function (el) { P().fRet = Number(el.dataset.v); K.persist(); K.render(); },
    flSort: function (el) { P().fSort = el.dataset.v; K.persist(); K.render(); },
    flPax: function (el) { P().fPax = Math.max(1, Math.min(6, P().fPax + Number(el.dataset.v))); K.persist(); K.render(); refreshTripSheet(); },
    flAddon: function (el) {
      const id = el.dataset.id;
      P().fAddons = P().fAddons || {};
      if (P().fAddons[id]) delete P().fAddons[id]; else P().fAddons[id] = true;
      K.persist(); K.render(); refreshTripSheet();
    },
    flSelect: function (el) { openTripSheet("flight", el.dataset.id); },
    flPay: function (el) {
      const fl = flightOptions()[0];
      const chosen = (sheet && sheet.kind === "flight") ? (flightOptions().filter(function (f) { return f.id === sheet.arg; })[0] || fl) : fl;
      const o = origin(), d = dest();
      const seed = (chosen.no + "").split("").reduce(function (s, c) { return s + c.charCodeAt(0); }, 0);
      const pass = {
        kind: "flight", code: rnd("BP"), fromId: o.id, toId: d.id, air: chosen.airline.code, no: chosen.no,
        dateOff: P().fDate, dep: chosen.dep, arr: chosen.arr, dayPlus: chosen.dayPlus,
        seat: prefSeat(seed), gate: String(10 + (seed % 40)), bag: !!(P().fAddons || {}).bag, pax: P().fPax,
        mealKey: (window.AUTH && window.AUTH.isLoggedIn()) ? window.AUTH.mealKey() : "",
        client: (window.AUTH && window.AUTH.isLoggedIn()) ? window.AUTH.passportName() : "",
        total: flightTotal(chosen)
      };
      state.passes.unshift(pass);
      addPlan(1, hhmm(chosen.arr), o.city.map(function (v, i) { return v + " → " + d.city[i]; }), noteOf("plan_note_flight"));
      K.persist(); K.render();
      openTripSheet("flDone", pass.code);
      K.toast(t("book_done"));
    },
    stayMode: function (el) { P().stayMode = el.dataset.v; K.persist(); K.render(); },
    stayOpen: function (el) { P().stayId = el.dataset.id; openTripSheet("stay", el.dataset.id); },
    stayIn: function (el) { P().stayIn = Number(el.dataset.v); refreshTripSheet(); },
    stayNights: function (el) { P().stayNights = Math.max(1, Math.min(14, P().stayNights + Number(el.dataset.v))); refreshTripSheet(); },
    stayMonths: function (el) { P().stayMonths = Math.max(1, Math.min(6, P().stayMonths + Number(el.dataset.v))); refreshTripSheet(); },
    stayGuests: function (el) { P().stayGuests = Math.max(1, Math.min(8, P().stayGuests + Number(el.dataset.v))); refreshTripSheet(); },
    stayPay: function (el) {
      const s = byId(D.stays, el.dataset.id) || D.stays[0];
      const long = s.type === "long";
      const qty = long ? P().stayMonths : P().stayNights;
      const pass = { kind: "stay", code: rnd("STAY"), stayId: s.id, mode: long ? "long" : "short", inOff: P().stayIn, qty: qty, guests: P().stayGuests, total: s.price * qty };
      state.passes.unshift(pass);
      addPlan(1, "15:00", s.name.slice(), noteOf(long ? "plan_note_longstay" : "plan_note_stay"));
      K.persist(); K.render();
      openTripSheet("pass", pass.code);
      K.toast(t("book_done"));
    },
    carMode: function (el) { P().carMode = el.dataset.v; K.persist(); K.render(); },
    carPick: function (el) { P().carPick = el.dataset.v; K.persist(); K.render(); },
    carOpen: function (el) { openTripSheet("car", el.dataset.id); },
    carDays: function (el) { P().carDays = Math.max(1, Math.min(14, P().carDays + Number(el.dataset.v))); refreshTripSheet(); },
    carIns: function () { P().carIns = !P().carIns; refreshTripSheet(); },
    carPay: function (el) {
      const c = byId(D.carClasses, el.dataset.id) || D.carClasses[0];
      const pass = { kind: "car", code: rnd("CAR"), classId: c.id, spotId: P().carPick, days: P().carDays, ins: P().carIns, dateOff: 3, total: c.per * P().carDays + (P().carIns ? 18000 * P().carDays : 0) };
      state.passes.unshift(pass);
      addPlan(1, "16:00", c.name.slice(), noteOf("plan_note_car"));
      K.persist(); K.render();
      openTripSheet("pass", pass.code);
      K.toast(t("book_done"));
    },
    chaufOpen: function (el) { openTripSheet("chauf", el.dataset.id); },
    chDate: function (el) { P().chDate = Number(el.dataset.v); refreshTripSheet(); },
    chTime: function (el) { P().chTime = el.dataset.v; refreshTripSheet(); },
    chPax: function (el) { P().chPax = Math.max(1, Math.min(9, P().chPax + Number(el.dataset.v))); refreshTripSheet(); },
    chaufPay: function (el) {
      const c = byId(D.chauffeurs, el.dataset.id) || D.chauffeurs[0];
      const pass = { kind: "chauffeur", code: rnd("CHF"), chId: c.id, dateOff: P().chDate, time: P().chTime || "09:00", pax: P().chPax, total: c.price };
      state.passes.unshift(pass);
      addPlan(1, P().chTime || "09:00", c.name.slice(), noteOf("plan_note_chauffeur"));
      K.persist(); K.render();
      openTripSheet("pass", pass.code);
      K.toast(t("book_done"));
    },
    railDate: function (el) { P().railDate = Number(el.dataset.v); P().railTime = null; refreshTripSheet(); K.render(); },
    railClass: function (el) { P().railClass = el.dataset.v; K.persist(); K.render(); refreshTripSheet(); },
    railOpen: function (el) { P().railTime = null; openTripSheet("rail", el.dataset.id); },
    railTime: function (el) { P().railTime = el.dataset.v; refreshTripSheet(); },
    railPay: function (el) {
      const r = byId(D.railRoutes, el.dataset.id) || D.railRoutes[0];
      const srt = !!r.srt;
      const cls = P().railClass;
      const fare = Math.round(cls === "first" ? (srt ? r.srtFare : r.ktxFare) * 1.4 : (srt ? r.srtFare : r.ktxFare));
      const pass = {
        kind: "rail", code: rnd("RAIL"), routeId: r.id, cls: srt ? "srt" : "ktx", dateOff: P().railDate,
        time: el.dataset.time || r.times[0], pax: P().railPax || 1, first: cls === "first",
        carNo: String(2 + (r.times.length % 4)), seatNo: seatFor(r.id.length * 7), total: fare * (P().railPax || 1)
      };
      state.passes.unshift(pass);
      addPlan(2, pass.time, r.to.map(function (v) { return t("rl_seoul") + " → " + v; }), noteOf("plan_note_rail"));
      K.persist(); K.render();
      openTripSheet("pass", pass.code);
      K.toast(t("book_done"));
    },
    gdLang: function (el) { P().gLang = el.dataset.v; K.persist(); K.render(); },
    gdSpec: function (el) { P().gSpec = el.dataset.v; K.persist(); K.render(); },
    guideOpen: function (el) { openTripSheet("guide", el.dataset.id); },
    gdDate: function (el) { P().gDate = Number(el.dataset.v); refreshTripSheet(); },
    gdDur: function (el) { P().gDur = el.dataset.v; refreshTripSheet(); },
    gdGroup: function (el) { P().gGroup = Math.max(1, Math.min(10, P().gGroup + Number(el.dataset.v))); refreshTripSheet(); },
    guidePay: function (el) {
      const g = byId(D.guides, el.dataset.id) || D.guides[0];
      const dur = P().gDur || "half";
      const base = dur === "full" ? g.full : g.half;
      const extra = P().gGroup > 4 ? (P().gGroup - 4) * 10000 : 0;
      const pass = { kind: "guide", code: rnd("GUIDE"), guideId: g.id, dateOff: P().gDate, dur: dur, group: P().gGroup, total: base + extra, meet: "Myeongdong Stn. Exit 6" };
      state.passes.unshift(pass);
      addPlan(2, dur === "full" ? "09:00" : "14:00", g.name.slice(), noteOf("plan_note_guide"));
      K.persist(); K.render();
      openTripSheet("pass", pass.code);
      K.toast(t("book_done"));
    },
    vsRegion: function () { /* handled in change listener */ },
    vsPurpose: function (el) { P().vsPurpose = el.dataset.v; K.persist(); K.render(); },
    vsSteps: function (el) { P().vsSteps = el.dataset.v; K.persist(); K.render(); },
    vsEntry: function (el) { P().vsEntry = Number(el.dataset.v); P().vsSteps = "in"; K.persist(); K.render(); },
    entToggle: function (el) {
      state.entryDone = state.entryDone || {};
      const id = el.dataset.id;
      if (state.entryDone[id]) delete state.entryDone[id]; else state.entryDone[id] = true;
      K.persist(); K.render();
    },
    vsDday: function () {
      const v = byId(D.visaTypes, P().vsPurpose) || D.visaTypes[0];
      const r = byId(D.visaRegions, P().vsRegion) || D.visaRegions[0];
      state.passes = (state.passes || []).filter(function (p) { return p.kind !== "visa"; });
      const pass = { kind: "visa", code: rnd("VISA"), visaId: v.id, regionId: r.id, entryOff: P().vsEntry, days: v.days };
      state.passes.unshift(pass);
      K.persist(); K.render();
      K.toast(t("vs_dday_saved"));
    },
    passQR: function (el) { openTripSheet("pass", el.dataset.code); }
  };

  document.addEventListener("change", function (e) {
    const id = e.target.id;
    if (id === "flFrom") { P().fFrom = e.target.value; K.persist(); K.render(); }
    else if (id === "flTo") { P().fTo = e.target.value; K.persist(); K.render(); }
    else if (id === "vsRegion") { P().vsRegion = e.target.value; K.persist(); K.render(); }
  });

  window.tripView = tripView;
  window.TRIP_ACTS = TRIP_ACTS;
  window.TRIP = {
    view: tripView, options: flightOptions, passesHTML: passesHTML,
    passTitle: passTitle, passSub: passSub, fmtDate: fmtDate, hhmm: hhmm, addPlan: addPlan,
    visaDays: function (p) { return visaDaysLeft(p); },
    isDraft: function () { return !!sheet; }
  };
})();
