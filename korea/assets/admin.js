/* Korea Pass v5 — B2B partner / agency admin console: bookings queue, live tour products, market settlement. */
(function () {
  "use strict";
  const K = window.KP;
  const t = K.t, L = K.L, esc = K.esc, ic = K.ic, nf = K.nf, won = K.won, state = K.state;
  const TD = window.TOUR_DATA;
  const STATUS = ["pending", "confirmed", "assigned"];
  const STATUS_KEY = { pending: "adm_status_pending", confirmed: "adm_status_confirmed", assigned: "adm_status_assigned" };
  const STATUS_TONE = { pending: "amber", confirmed: "teal", assigned: "violet" };

  function A() {
    if (!state.admin || typeof state.admin !== "object") state.admin = { tab: "queue", queue: null, seq: 0 };
    if (!state.admin.tab) state.admin.tab = "queue";
    if (!Array.isArray(state.admin.queue)) state.admin.queue = seedQueue();
    return state.admin;
  }

  function tourById(id) { return (TD.tours || []).filter(function (x) { return x.id === id; })[0]; }
  function marketLabel(id) { return t("tours_mk_" + (id || "all")); }

  /* incoming requests: everything booked in the traveller app + two demo requests */
  function seedQueue() {
    const out = [];
    (state.passes || []).forEach(function (p) {
      if (p.kind !== "tour" && p.kind !== "mice") return;
      const x = tourById(p.tourId);
      out.push({
        id: "REQ-" + String(p.code || "").replace(/[^A-Z0-9]/g, "").slice(-4),
        title: x ? L(x.name) : (p.tourId || t("bk_tour")),
        market: x && x.markets ? x.markets[0] : "all",
        kind: p.kind === "mice" ? "mice" : "tour",
        pax: p.pax || 2, total: Number(p.total) || 0,
        date: p.dateOff || 3, status: p.kind === "mice" ? "confirmed" : "pending"
      });
    });
    out.push({ id: "REQ-9F21", title: "Seoul Medical & K-Beauty 3N4D · Gulf family", market: "me", kind: "mice", pax: 6, total: 6840000, date: 12, status: "pending" });
    out.push({ id: "REQ-7C04", title: "Busan incentive seminar · 40 pax", market: "in", kind: "mice", pax: 40, total: 28600000, date: 21, status: "confirmed" });
    out.push({ id: "REQ-3A88", title: "Jeju golf 2N3D · caddie & van", market: "ru", kind: "tour", pax: 4, total: 5120000, date: 8, status: "pending" });
    return out;
  }
  function syncQueue() {
    const a = A();
    (state.passes || []).forEach(function (p) {
      if (p.kind !== "tour" && p.kind !== "mice") return;
      const id = "REQ-" + String(p.code || "").replace(/[^A-Z0-9]/g, "").slice(-4);
      if (a.queue.some(function (q) { return q.id === id; })) return;
      const x = tourById(p.tourId);
      a.queue.unshift({
        id: id, title: x ? L(x.name) : (p.tourId || t("bk_tour")),
        market: x && x.markets ? x.markets[0] : "all",
        kind: p.kind === "mice" ? "mice" : "tour",
        pax: p.pax || 2, total: Number(p.total) || 0, date: p.dateOff || 3, status: "pending"
      });
    });
  }

  function fmtDate(off) {
    if (window.TRIP && window.TRIP.fmtDate) return window.TRIP.fmtDate(off);
    return new Date(Date.now() + (off || 0) * 86400000).toLocaleDateString("en-GB", { month: "short", day: "numeric" });
  }

  /* ---------- queue ---------- */
  function queueBlock() {
    syncQueue();
    const q = A().queue;
    if (!q.length) return '<div class="card empty-card"><div class="row-t">' + esc(t("adm_empty")) + "</div></div>";
    return '<div class="adm-count">' + esc(t("adm_requests", { n: q.length })) + "</div>" +
      '<div class="rows" style="gap:8px">' + q.map(function (r) {
        const idx = STATUS.indexOf(r.status);
        const next = STATUS[Math.min(STATUS.length - 1, idx + 1)];
        return '<div class="adm-req">' +
          '<div class="adm-req-top"><span class="adm-req-id">' + esc(r.id) + "</span>" +
            '<span class="adm-status ' + (STATUS_TONE[r.status] || "amber") + '">' + esc(t(STATUS_KEY[r.status] || "adm_status_pending")) + "</span></div>" +
          '<div class="adm-req-t">' + esc(r.title) + "</div>" +
          '<div class="adm-req-meta"><span>' + esc(marketLabel(r.market)) + "</span><span>" + esc(t("tour_group_of", { n: r.pax })) + "</span>" +
            "<span>" + esc(fmtDate(r.date)) + "</span><span class=\"b\">" + esc(won(r.total)) + "</span></div>" +
          '<div class="adm-req-acts">' +
            (r.status === "assigned" ? '<span class="badge-ok">' + ic("check", 11, 3) + esc(t("adm_status_assigned")) + "</span>" :
              '<button class="btn btn-sm btn-primary" type="button" data-act="admStatus" data-id="' + esc(r.id) + '" data-v="' + next + '">' + esc(t("adm_advance")) + " · " + esc(t(STATUS_KEY[next])) + "</button>") +
            '<button class="btn btn-sm btn-ghost" type="button" data-act="admInvoice" data-id="' + esc(r.id) + '">' + esc(t("inv_btn")) + "</button>" +
          "</div></div>";
      }).join("") + "</div>";
  }

  /* ---------- add tour product ---------- */
  const DURS = [["day", 1, 0], ["1n2d", 2, 1], ["2n3d", 3, 2], ["jeju", 3, 2], ["nation", 4, 3]];
  function productForm() {
    const them = TD.themes.map(function (x) { return [x.id, t(x.label)]; });
    const mk = [["all", t("tours_mk_all")]].concat(TD.markets.map(function (m) { return [m.id, t(m.label)]; }));
    return '<div class="card adm-form">' +
      '<div class="adm-form-head">' + ic("plus", 15) + "<b>" + esc(t("adm_tab_product")) + "</b></div>" +
      '<label class="adm-field"><span>' + esc(t("adm_p_title")) + '</span><input id="admTitle" type="text" placeholder="' + esc(t("adm_p_title")) + '"></label>' +
      '<label class="adm-field"><span>' + esc(t("adm_p_market")) + '</span><select id="admMarket">' + mk.map(function (m) { return '<option value="' + m[0] + '">' + esc(m[1]) + "</option>"; }).join("") + "</select></label>" +
      '<div class="adm-two">' +
        '<label class="adm-field"><span>' + esc(t("adm_p_dur")) + '</span><select id="admDur">' + DURS.map(function (d) {
          return '<option value="' + d[0] + '">' + esc(t("tours_dur_" + d[0])) + "</option>";
        }).join("") + "</select></label>" +
        '<label class="adm-field"><span>' + esc(t("adm_p_theme")) + '</span><select id="admTheme">' + them.map(function (x) { return '<option value="' + x[0] + '">' + esc(x[1]) + "</option>"; }).join("") + "</select></label>" +
      "</div>" +
      '<label class="adm-field"><span>' + esc(t("adm_p_price")) + '</span><input id="admPrice" inputmode="numeric" type="text" placeholder="189000"></label>' +
      '<label class="adm-field"><span>' + esc(t("adm_p_day1")) + '</span><textarea id="admDay1" rows="3" placeholder="09:30 Gyeongbokgung → 12:30 halal lunch → 15:00 Bukchon → 18:00 Namsan"></textarea></label>' +
      '<button class="btn btn-coral btn-block" type="button" data-act="admSave">' + ic("check", 15) + esc(t("adm_p_save")) + "</button>" +
      '<p class="tiny">' + esc(t("adm_p_note")) + "</p></div>";
  }

  function saveProduct() {
    const $ = function (id) { return document.getElementById(id); };
    const title = (($("admTitle") && $("admTitle").value) || "").trim();
    const price = Number((($("admPrice") && $("admPrice").value) || "").replace(/[^0-9]/g, "")) || 0;
    if (!title || !price) { K.toast(t("adm_p_note")); return; }
    const market = ($("admMarket") && $("admMarket").value) || "all";
    const durId = ($("admDur") && $("admDur").value) || "day";
    const theme = ($("admTheme") && $("admTheme").value) || "culture";
    const day1 = (($("admDay1") && $("admDay1").value) || "").trim();
    const d = DURS.filter(function (x) { return x[0] === durId; })[0] || DURS[0];
    const a = A();
    a.seq = (a.seq || 0) + 1;
    const id = "adm_" + Date.now().toString(36) + a.seq;
    const palettes = [["#0B1B3B", "#3E5FA8", "#DCE6F8"], ["#1F5E4C", "#4E9C82", "#E4F3EA"], ["#7A2F55", "#C46A96", "#F7DDE8"]];
    const tour = {
      id: id, theme: theme, dur: [durId], markets: [market], days: d[1], nights: d[2], price: price,
      glangs: ["EN"], notes: ["invoice"], palette: palettes[a.seq % palettes.length], motif: "city",
      name: [title], tag: [day1 || title], route: ["Seoul"],
      hl: [[day1 || title]],
      itin: {
        days: (function () {
          const arr = [];
          for (let i = 1; i <= d[1]; i++) {
            arr.push({
              c: ["Seoul"], h: "", tr: "van",
              rows: [[i === 1 ? "09:30" : "09:00", "sg", (i === 1 ? (day1 || title) : title), ""]],
              inc: ["van", "guide"], exc: ["tips"]
            });
          }
          return arr;
        })()
      },
      custom: true
    };
    TD.tours.unshift(tour);
    try { localStorage.setItem("koreapass.v5.products", JSON.stringify(TD.tours.filter(function (x) { return x.custom; }).map(function (x) { return { id: x.id, name: x.name, price: x.price, theme: x.theme, dur: x.dur, markets: x.markets, days: x.days, nights: x.nights, tag: x.tag, route: x.route, hl: x.hl, itin: x.itin, palette: x.palette, motif: x.motif, glangs: x.glangs, notes: x.notes, custom: true }; }))); } catch (e) { /* storage optional */ }
    a.tab = "queue";
    K.persist();
    K.render();
    K.toast(t("adm_p_saved"));
  }

  function restoreProducts() {
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem("koreapass.v5.products") || "[]") || []; } catch (e) { saved = []; }
    saved.forEach(function (x) {
      if (!x || !x.id) return;
      if (TD.tours.some(function (y) { return y.id === x.id; })) return;
      TD.tours.unshift(x);
    });
  }

  /* ---------- settlement ---------- */
  function settlement() {
    const rowsMap = {};
    function add(market, total) {
      const k = market && market !== "all" ? market : "all";
      if (!rowsMap[k]) rowsMap[k] = { market: k, count: 0, revenue: 0 };
      rowsMap[k].count += 1;
      rowsMap[k].revenue += Number(total) || 0;
    }
    syncQueue();
    A().queue.forEach(function (r) { add(r.market, r.total); });
    const rows = Object.keys(rowsMap).map(function (k) { return rowsMap[k]; }).sort(function (a, b) { return b.revenue - a.revenue; });
    const totalRev = rows.reduce(function (s, r) { return s + r.revenue; }, 0);
    const totalCnt = rows.reduce(function (s, r) { return s + r.count; }, 0);
    const max = rows.length ? rows[0].revenue : 1;
    const usd = K.curByCode("USD");
    return '<div class="adm-count">' + esc(t("adm_settle_sub")) + "</div>" +
      '<div class="card adm-settle">' +
        '<div class="adm-settle-head"><span>' + esc(t("adm_p_market")) + "</span><span>" + esc(t("adm_settle_bookings")) + "</span><span>" + esc(t("adm_settle_revenue")) + "</span></div>" +
        rows.map(function (r) {
          return '<div class="adm-settle-row"><span class="adm-mk">' + esc(marketLabel(r.market)) + "</span>" +
            '<span class="adm-cnt">' + r.count + "</span>" +
            '<span class="adm-rev">' + esc(won(r.revenue)) + "</span>" +
            '<i class="adm-bar" style="width:' + Math.max(4, Math.round(r.revenue / max * 100)) + '%"></i></div>';
        }).join("") +
        '<div class="adm-settle-total"><span>' + esc(t("adm_settle_total")) + "</span><span>" + totalCnt + "</span><span>" + esc(won(totalRev)) + "</span></div>" +
        '<div class="adm-settle-usd">' + esc(t("inv_currency")) + " · " + esc(K.money(totalRev / usd.rate, usd)) + " USD</div>" +
      "</div>" +
      '<div class="card tight"><div class="tiny h">' + esc(t("adm_live")) + "</div>" +
        '<div class="tiny">' + esc(t("tours_count", { n: TD.tours.length })) + " · " + TD.tours.filter(function (x) { return x.custom; }).length + " " + esc(t("adm_p_save")) + "</div></div>";
  }

  /* ---------- view ---------- */
  function adminView() {
    const a = A();
    const tab = a.tab;
    const tabs = [["queue", "adm_tab_queue"], ["product", "adm_tab_product"], ["settle", "adm_tab_settle"]];
    return '<div class="view adm-view">' +
      '<div class="page-head"><h1>' + esc(t("adm_title")) + "</h1><p>" + esc(t("adm_sub")) + "</p></div>" +
      '<div class="subtabs adm-tabs">' + tabs.map(function (x) {
        return '<button class="subtab' + (tab === x[0] ? " on" : "") + '" type="button" data-act="admTab" data-v="' + x[0] + '">' + esc(t(x[1])) + "</button>";
      }).join("") + "</div>" +
      (tab === "product" ? productForm() : tab === "settle" ? settlement() : queueBlock()) +
      '<a class="adm-entry" href="../b2b/" target="_blank" rel="noopener" style="margin-top:10px"><span class="adm-entry-ic">' + ic("users", 15) + "</span>" +
        '<span class="adm-entry-t">B2B 파트너 포털 · 통합 ERP 열기</span>' +
        '<span class="adm-entry-s">입점 심사(KYB) · 상품 승인 큐 · 오더 · 다통화 정산 · 전자세금계산서/CI 발행</span>' +
        '<span class="adm-entry-go">' + ic("chevron", 15) + "</span></a>" +
      '<button class="btn btn-ghost btn-block" type="button" data-act="admBack">' + esc(t("adm_back")) + "</button>" +
      '<p class="tiny" style="text-align:center">' + esc(t("adm_demo")) + "</p>" +
      "</div>";
  }

  /* ---------- actions ---------- */
  const ACTS = {
    goAdmin: function () { A(); K.setTab("admin"); K.closeSheet(); },
    admBack: function () { K.setTab("home"); },
    admTab: function (el) { A().tab = el.dataset.v; K.persist(); K.render(); },
    admStatus: function (el) {
      const q = A().queue;
      const row = q.filter(function (r) { return r.id === el.dataset.id; })[0];
      if (!row) return;
      row.status = el.dataset.v || "confirmed";
      K.persist();
      K.render();
      K.toast(t(STATUS_KEY[row.status] || "adm_status_confirmed"));
    },
    admSave: function () { saveProduct(); },
    admInvoice: function (el) {
      const row = A().queue.filter(function (r) { return r.id === el.dataset.id; })[0];
      if (!row || !window.INVOICE) return;
      window.INVOICE.open({
        kind: row.kind === "mice" ? t("tours_th_mice") : t("pill_tours"),
        title: row.title, ref: row.id, client: "Korea Pass traveller",
        market: marketLabel(row.market),
        lines: [{ label: row.title + " · " + t("tour_group_of", { n: row.pax }), qty: 1, unit: row.total }],
        total: row.total
      });
    }
  };

  /** Restores admin-created products so they survive a reload, then merges actions into the app router. */
  restoreProducts();

  window.adminView = adminView;
  window.ADMIN = { view: adminView, queue: function () { return A().queue; }, settlement: settlement, saveProduct: saveProduct };
  window.ADMIN_ACTS = ACTS;
  if (window.TRIP_ACTS) Object.assign(window.TRIP_ACTS, ACTS);
})();
