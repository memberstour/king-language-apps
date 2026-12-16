/* Korea Pass v3 — My bookings: one at-a-glance dashboard over every pass, dining booking and
   delivery order, with QR passes, itinerary and tax refund in sub-tabs. */
(function () {
  "use strict";
  const K = window.KP;
  const state = K.state, t = K.t, L = K.L, nf = K.nf, won = K.won, esc = K.esc, ic = K.ic, D = K.D;
  function TRIP() { return window.TRIP || {}; }
  function fmtDate(off) { return TRIP().fmtDate ? TRIP().fmtDate(off) : ""; }

  const CATS = {
    flight: { label: "bk_flight", icon: "plane", tone: "coral", order: 1 },
    visa: { label: "bk_visa", icon: "passport", tone: "teal", order: 2 },
    stay: { label: "bk_stay", icon: "bed", tone: "teal", order: 3 },
    car: { label: "bk_car", icon: "car", tone: "", order: 4 },
    rail: { label: "bk_rail", icon: "train", tone: "amber", order: 5 },
    tour: { label: "bk_tour", icon: "tour", tone: "violet", order: 6 },
    guide: { label: "bk_guide", icon: "guide", tone: "violet", order: 7 },
    dining: { label: "bk_dining", icon: "ticket", tone: "amber", order: 8 },
    delivery: { label: "bk_delivery", icon: "receipt", tone: "", order: 9 }
  };

  function catOf(p) {
    if (p.kind === "chauffeur") return "car";
    if (p.kind === "mice") return "tour";
    return CATS[p.kind] ? p.kind : "tour";
  }

  /* every reservation the app holds, in one list */
  function allItems() {
    const out = [];
    (state.passes || []).forEach(function (p) {
      out.push({
        cat: catOf(p), kind: p.kind, key: p.code,
        title: TRIP().passTitle ? TRIP().passTitle(p) : p.code,
        sub: TRIP().passSub ? TRIP().passSub(p) : "",
        total: Number(p.total) || 0, off: p.dateOff || p.inOff || 3,
        end: (p.dateOff || p.inOff || 3) + (p.kind === "stay" ? (p.qty || 1) * (p.mode === "long" ? 30 : 1) : p.kind === "car" ? (p.days || 1) : p.kind === "tour" || p.kind === "mice" ? Math.max(0, (p.days || 1) - 1) : 0),
        act: "passQR", attrs: ' data-code="' + esc(p.code) + '"'
      });
    });
    (state.bookings || []).forEach(function (b) {
      out.push({
        cat: "dining", kind: "booking", key: b.code, title: L(b.name),
        sub: b.date + " · " + b.time + " · " + t("guests", { n: b.party }),
        total: Number(b.price) || 0, off: 3, end: 3, act: "qr", attrs: ' data-kind="booking"'
      });
    });
    if (state.order) {
      out.push({
        cat: "delivery", kind: "order", key: state.order.no, title: t("order_ok") + " · " + state.order.no,
        sub: won(state.order.total), total: Number(state.order.total) || 0, off: 3, end: 3, act: "goEat", attrs: ""
      });
    }
    return out;
  }
  function sumTotal(list) { return list.reduce(function (s, x) { return s + x.total; }, 0); }
  function visaPass() { return (state.passes || []).filter(function (p) { return p.kind === "visa"; })[0]; }

  function dashboard(list) {
    const vp = visaPass();
    const offs = list.map(function (x) { return x.off; });
    const ends = list.map(function (x) { return x.end; });
    const from = offs.length ? Math.min.apply(null, offs) : 3;
    const to = ends.length ? Math.max.apply(null, ends) : 3;
    return '<div class="sum-card">' +
      '<div class="sum-top"><span class="sum-k">' + esc(t("bk_trip_ready")) + "</span>" +
        '<span class="sum-visa">' + ic("passport", 12) + esc(t("bookings_visa")) + " " +
        (vp && TRIP().visaDays ? "D-" + TRIP().visaDays(vp) : "—") + "</span></div>" +
      '<div class="sum-stats">' +
        '<div class="sum-stat"><b>' + list.length + "</b><span>" + esc(t("bk_confirmed")) + "</span></div>" +
        '<div class="sum-stat"><b>' + esc(won(sumTotal(list))) + "</b><span>" + esc(t("bookings_total")) + "</span></div>" +
        '<div class="sum-stat"><b>' + esc(fmtDate(from)) + " – " + esc(fmtDate(to)) + "</b><span>" + esc(t("bookings_dates")) + "</span></div>" +
      "</div></div>";
  }

  function row(x) {
    const cat = CATS[x.cat] || CATS.tour;
    return '<div class="bk-row">' +
      '<span class="row-ic ' + cat.tone + '">' + ic(cat.icon, 16) + "</span>" +
      '<span class="bk-body"><span class="bk-t">' + esc(x.title) + "</span>" +
      '<span class="bk-s">' + esc(x.sub) + "</span>" +
      '<span class="bk-meta"><span class="badge-ok">' + esc(t("bk_confirmed")) + "</span>" +
      (x.total ? '<span class="bk-amt">' + esc(won(x.total)) + "</span>" : "") + "</span></span>" +
      '<span class="bk-acts"><button class="btn btn-sm btn-ghost" type="button" data-act="' + x.act + '"' + x.attrs + ">" + esc(x.act === "passQR" ? t("bookings_show_qr") : t("show_qr")) + "</button>" +
      (x.act === "passQR" && x.total ? '<button class="btn btn-sm btn-ghost bk-inv" type="button" data-act="invoicePass" data-code="' + esc(x.key) + '" aria-label="' + esc(t("inv_btn")) + '">' + ic("doc", 13) + "</button>" : "") + "</span></div>";
  }

  function interpRow() {
    return '<button class="interp-row" type="button" data-act="openInterp">' +
      '<span class="interp-row-ic">' + ic("globe", 17) + "</span>" +
      '<span class="interp-row-body"><span class="interp-row-t">' + esc(t("interp_title")) + "</span>" +
      '<span class="interp-row-s">' + esc(t("interp_sub")) + "</span></span>" +
      '<span class="interp-row-go">' + ic("chevron", 16) + "</span></button>";
  }

  function overview() {
    const list = allItems();
    if (!list.length) {
      return '<div class="card empty-card"><div class="card-title" style="font-size:13.5px">' + esc(t("bookings_none")) + "</div>" +
        '<button class="btn btn-coral btn-block" type="button" data-act="builderOpen" data-preset="tours" style="margin-top:10px">' + ic("sparkle", 15) + esc(t("builder_cta")) + "</button></div>" + interpRow();
    }
    const order = ["flight", "visa", "stay", "car", "rail", "tour", "guide", "dining", "delivery"];
    const groups = order.map(function (c) {
      const rows = list.filter(function (x) { return x.cat === c; });
      if (!rows.length) return "";
      const cat = CATS[c];
      return '<div class="bk-group"><div class="bk-group-head">' + ic(cat.icon, 13) + "<b>" + esc(t(cat.label)) + "</b><span>" + rows.length + "</span></div>" +
        rows.map(row).join("") + "</div>";
    }).join("");
    return dashboard(list) + interpRow() + groups +
      '<button class="btn btn-ghost btn-block" type="button" data-act="builderOpen" data-preset="tours">' + ic("sparkle", 15) + esc(t("tour_ask_ai")) + "</button>";
  }

  function tabs(active) {
    const items = [["overview", "bookings_tab_all"], ["passes", "bookings_tab_passes"], ["plan", "bookings_tab_plan"], ["tax", "bookings_tab_tax"]];
    return '<div class="subtabs">' + items.map(function (it) {
      return '<button class="subtab' + (active === it[0] ? " on" : "") + '" type="button" data-act="walletTab" data-v="' + it[0] + '">' + esc(t(it[1])) + "</button>";
    }).join("") + "</div>";
  }

  function bookingsView() {
    const tab = state.walletTab || "overview";
    const parts = window.WALLET_PARTS || {};
    let body = "";
    if (tab === "passes") body = parts.passesBlock ? parts.passesBlock() : "";
    else if (tab === "plan") body = parts.planBlock ? parts.planBlock() : "";
    else if (tab === "tax") body = parts.taxBlock ? parts.taxBlock() : "";
    else body = overview();
    return '<div class="view">' +
      '<div class="page-head"><h1>' + esc(t("bookings_title")) + "</h1><p>" + esc(t("bookings_sub")) + "</p></div>" +
      (window.AUTH ? window.AUTH.loginBanner() : "") +
      tabs(tab) + body + "</div>";
  }

  const ACTS = {
    walletTab: function (el) {
      state.walletTab = el.dataset.v;
      K.persist(); K.render();
      const m = document.getElementById("main");
      if (m) m.scrollTop = 0;
    }
  };
  if (window.TRIP_ACTS) Object.assign(window.TRIP_ACTS, ACTS);
  window.walletView = bookingsView;
  window.BOOKINGS = { view: bookingsView, items: allItems, total: function () { return sumTotal(allItems()); } };
})();
