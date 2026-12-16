/* Korea Pass v5 — B2B quote / invoice (print-ready A4) and global payment rails. */
(function () {
  "use strict";
  const K = window.KP;
  const t = K.t, L = K.L, esc = K.esc, ic = K.ic, nf = K.nf, won = K.won, D = K.D;
  const state = K.state;

  /* ---------- payment rails ---------- */
  const RAILS = [
    { id: "mc", label: "pay_mc", icon: "wallet" },
    { id: "alipay", label: "pay_alipay", icon: "globe" },
    { id: "wechat", label: "pay_wechat", icon: "globe" },
    { id: "apple", label: "pay_apple", icon: "key" },
    { id: "paypal", label: "pay_paypal", icon: "globe" },
    { id: "wire", label: "pay_wire", icon: "receipt" }
  ];
  if (!state.payRail) state.payRail = "mc";
  function railLabel(id) {
    const r = RAILS.filter(function (x) { return x.id === id; })[0] || RAILS[0];
    return t(r.label);
  }
  function railChips(compact) {
    return '<div class="rail-chips">' + RAILS.map(function (r) {
      const on = (state.payRail || "mc") === r.id;
      return '<button class="rail-chip' + (on ? " on" : "") + '" type="button" data-act="payRail" data-v="' + r.id + '">' +
        ic(r.icon, 14, 2) + "<span>" + esc(t(r.label)) + "</span></button>";
    }).join("") + "</div>" + (compact ? "" :
      '<p class="tiny rail-note">' + esc(t("pay_rail_sub")) + " · " + esc(t("pay_rail_note")) + "</p>");
  }
  function railBlock() {
    return '<div class="rail-block"><div class="tiny h">' + esc(t("pay_rail")) + "</div>" + railChips() + "</div>";
  }

  /* ---------- invoice ---------- */
  const INV_CUR = ["USD", "CNY", "JPY", "AED", "EUR", "INR"];
  let curCode = "USD";
  let docCur = null;
  let layer = null;

  function moneyIn(krw, code) {
    const c = K.curByCode(code);
    const v = (Number(krw) || 0) / c.rate;
    return c.symbol + v.toLocaleString("en-US", { minimumFractionDigits: c.dec, maximumFractionDigits: c.dec });
  }
  function stamp(off) {
    const d = new Date(Date.now() + (off || 0) * 86400000);
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  }
  function docNo() {
    state.invSeq = (state.invSeq || 137) + 1;
    try { K.persist(); } catch (e) { /* storage optional */ }
    return "MT-" + new Date().getFullYear() + "-" + String(state.invSeq).padStart(4, "0");
  }

  function ensureLayer() {
    if (layer) return layer;
    layer = document.createElement("div");
    layer.id = "invLayer";
    layer.className = "inv-layer hidden";
    layer.setAttribute("role", "dialog");
    layer.setAttribute("aria-modal", "true");
    document.body.appendChild(layer);
    return layer;
  }

  function paper(doc) {
    const rows = doc.lines.map(function (l) {
      return "<tr><td class=\"c-item\">" + esc(l.label) + "</td><td class=\"c-num\">" + esc(l.qty == null ? "1" : String(l.qty)) + "</td>" +
        "<td class=\"c-num\">" + esc(moneyIn(l.unit || 0, curCode)) + "</td><td class=\"c-num b\">" + esc(moneyIn((l.unit || 0) * (l.qty == null ? 1 : l.qty), curCode)) + "</td></tr>";
    }).join("");
    const total = doc.lines.reduce(function (s, l) { return s + (l.unit || 0) * (l.qty == null ? 1 : l.qty); }, 0);
    const supply = Math.round(total / 1.1);
    const vat = total - supply;
    return '<div class="inv-paper" dir="' + (K.isRTL() ? "rtl" : "ltr") + '">' +
      '<header class="inv-head">' +
        '<div class="inv-brand"><span class="inv-mark">K</span><div><b>MEMBERSTOUR</b><i>Korea Pass</i></div></div>' +
        '<div class="inv-kind"><b>' + esc(t("inv_title")) + "</b><span>" + esc(doc.kind || "") + "</span></div>" +
      "</header>" +
      '<div class="inv-meta">' +
        '<div><span>' + esc(t("inv_no")) + "</span><b>" + esc(doc.no) + "</b></div>" +
        '<div><span>' + esc(t("inv_date")) + "</span><b>" + esc(stamp(0)) + "</b></div>" +
        '<div><span>' + esc(t("inv_due")) + "</span><b>" + esc(stamp(14)) + "</b></div>" +
        '<div><span>' + esc(t("inv_ref")) + "</span><b>" + esc(doc.ref || "—") + "</b></div>" +
      "</div>" +
      '<div class="inv-parties">' +
        '<div><span>' + esc(t("inv_from")) + "</span><b>Memberstour Co., Ltd.</b><p>Korea Pass B2B desk<br>Seoul, Korea · b2b@memberstour.com</p></div>" +
        '<div><span>' + esc(t("inv_to")) + "</span><b>" + esc(doc.client || "Korea Pass traveller") + "</b><p>" + esc(doc.market || "") +
        (doc.email || doc.bizNo ? "<br>" + esc([doc.email || "", doc.bizNo || ""].filter(Boolean).join(" · ")) : "") + "</p></div>" +
      "</div>" +
      '<table class="inv-table"><thead><tr><th>' + esc(t("inv_item")) + "</th><th>" + esc(t("inv_qty")) + "</th><th>" + esc(t("inv_unit")) + "</th><th>" + esc(t("inv_amount")) + "</th></tr></thead>" +
        "<tbody>" + rows + "</tbody></table>" +
      '<div class="inv-totals">' +
        '<div class="inv-cur"><span>' + esc(t("inv_currency")) + '</span><b class="cur-now">' + esc(curCode) + "</b><div class=\"cur-chips\">" + INV_CUR.map(function (c) {
          return '<button class="cur-chip' + (c === curCode ? " on" : "") + '" type="button" data-act="invCur" data-v="' + c + '">' + c + "</button>";
        }).join("") + "</div></div>" +
        '<div class="inv-sum"><div><span>' + esc(t("inv_subtotal")) + "</span><b>" + esc(moneyIn(supply, curCode)) + "</b></div>" +
          "<div><span>" + esc(t("inv_vat")) + "</span><b>" + esc(moneyIn(vat, curCode)) + "</b></div>" +
          '<div class="grand"><span>' + esc(t("inv_total")) + "</span><b>" + esc(moneyIn(total, curCode)) + "</b></div>" +
          '<div class="krw">₩' + nf(total) + "</div></div>" +
      "</div>" +
      '<div class="inv-notes"><div><span>' + esc(t("inv_bank")) + "</span><p>" + esc(t("inv_bank_line")) + "</p></div>" +
        "<p>" + esc(t("inv_vat_note")) + "</p></div>" +
      '<footer class="inv-foot"><span>' + esc(t("inv_footer")) + "</span><span>" + esc(t("inv_note")) + "</span></footer>" +
    "</div>";
  }

  function render() {
    if (!docCur) return;
    const el = ensureLayer();
    el.innerHTML = '<div class="inv-scrim" data-act="invClose"></div>' +
      '<div class="inv-shell">' +
        '<div class="inv-bar">' +
          '<button class="btn btn-sm btn-ghost" type="button" data-act="invClose">' + esc(t("inv_back")) + "</button>" +
          '<button class="btn btn-sm btn-coral" type="button" data-act="invPrint">' + ic("receipt", 14) + esc(t("inv_print")) + "</button>" +
        "</div>" + paper(docCur) + "</div>";
    el.classList.remove("hidden");
    document.body.classList.add("inv-open");
  }

  function open(doc) {
    docCur = Object.assign({ no: docNo(), lines: [] }, doc);
    if (!docCur.lines.length) docCur.lines = [{ label: doc.title || t("inv_title"), qty: 1, unit: doc.total || 0 }];
    render();
  }
  function close() {
    if (layer) layer.classList.add("hidden");
    document.body.classList.remove("inv-open");
  }
  function printNow() {
    try { window.print(); } catch (e) { K.toast(t("inv_print")); }
  }

  function withClient(doc) {
    const A = window.AUTH;
    if (A && A.isLoggedIn()) {
      if (!doc.client || doc.client === "Korea Pass traveller") doc.client = A.clientName("Korea Pass traveller");
      doc.email = A.email();
      if (A.bizNo()) doc.bizNo = A.bizNo();
    }
    return doc;
  }

  /* ---------- builders ---------- */
  function fromTour(id) {
    const TD = window.TOUR_DATA;
    const x = window.TOURS ? window.TOURS.byId(id) : (TD.tours || []).filter(function (v) { return v.id === id; })[0];
    if (!x) return;
    const P = state.trip;
    const pax = P.tourPax || 2;
    const lines = [{ label: (x.name ? L(x.name) : x.id) + " · " + t("tour_per_person"), qty: pax, unit: x.price }];
    ((x.notes || [])).forEach(function (nid) {
      const n = window.TOURS ? window.TOURS.noteById(nid) : null;
      if (!n || !(P.tourNotes || {})[nid] || !n.price) return;
      lines.push({ label: (t(n.label) || nid) + (n.per === "pax" ? "" : ""), qty: n.per === "pax" ? pax : 1, unit: n.price });
    });
    const total = lines.reduce(function (s, l) { return s + l.unit * l.qty; }, 0);
    open(withClient({
      kind: x.theme === "mice" ? t("tours_th_mice") : t("pill_tours"),
      title: L(x.name), ref: "REF-" + String(x.id).toUpperCase().replace(/_/g, "-").slice(0, 10), client: "Korea Pass traveller",
      market: (window.TOURS ? t("tours_mk_" + window.TOURS.activeMarket()) : ""), lines: lines, total: total
    }));
  }

  function fromPass(code) {
    const pass = (state.passes || []).filter(function (p) { return p.code === code; })[0];
    if (!pass) return;
    const TRIP = window.TRIP || {};
    const title = TRIP.passTitle ? TRIP.passTitle(pass) : pass.code;
    const sub = TRIP.passSub ? TRIP.passSub(pass) : "";
    open(withClient({
      kind: t("bk_tour"), title: title, ref: pass.code, client: "Korea Pass traveller",
      market: sub, lines: [{ label: title + (sub ? " · " + sub : ""), qty: 1, unit: Number(pass.total) || 0 }],
      total: Number(pass.total) || 0
    }));
  }

  function fromBuilder(res) {
    if (!res) return;
    open(withClient({
      kind: t("builder_quote_title"), title: t("builder_plan_title"), ref: "AI-QUOTE", client: "Korea Pass traveller",
      market: "", lines: [], total: res.total
    }));
  }

  /* ---------- actions ---------- */
  const ACTS = {
    invoiceTour: function (el) { fromTour(el.dataset.id); },
    invoicePass: function (el) { fromPass(el.dataset.code); },
    invoiceBuilder: function () { if (window.BUILDER && window.BUILDER.result) fromBuilder(window.BUILDER.result); },
    invCur: function (el) { curCode = el.dataset.v; render(); },
    invPrint: function () { printNow(); },
    invClose: function () { close(); },
    payRail: function (el) {
      state.payRail = el.dataset.v;
      K.persist();
      K.toast(t("pay_rail_saved") + " · " + railLabel(state.payRail));
      if (typeof window.refreshOpenSheets === "function") window.refreshOpenSheets();
      else K.render();
    }
  };

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && layer && !layer.classList.contains("hidden") && !K.sheetIsOpen()) close();
  });

  window.PAYRAILS = { list: RAILS, chips: railChips, block: railBlock, label: railLabel };
  window.INVOICE = { open: open, close: close, print: printNow, fromTour: fromTour, fromPass: fromPass, fromBuilder: fromBuilder, rails: RAILS, railChips: railChips, railBlock: railBlock, railLabel: railLabel };
  window.INV_ACTS = ACTS;
  if (window.TRIP_ACTS) Object.assign(window.TRIP_ACTS, ACTS);
})();
