/* Korea Pass — Eat & Book, Wallet, Help views and the floating cart bar. */
(function () {
  "use strict";
  const K = window.KP;
  const state = K.state, t = K.t, L = K.L, nf = K.nf, won = K.won, esc = K.esc, ic = K.ic,
    sceneSVG = K.sceneSVG, D = K.D;

  let filter = "all";
  let taxAmt = 50000;

  /* ---------------- cart helpers ---------------- */
  function rest(id) { return D.food.filter(function (r) { return r.id === id; })[0]; }
  function item(rid, mid) {
    const r = rest(rid);
    if (!r) return null;
    return r.menu.filter(function (m) { return m.id === mid; })[0];
  }
  function cartCount() {
    if (!state.cart || !state.cart.items) return 0;
    return Object.keys(state.cart.items).reduce(function (s, k) { return s + state.cart.items[k]; }, 0);
  }
  function cartSubtotal() {
    if (!state.cart || !state.cart.items) return 0;
    return Object.keys(state.cart.items).reduce(function (s, k) {
      const it = item(state.cart.restId, k);
      return s + (it ? it.price * state.cart.items[k] : 0);
    }, 0);
  }
  function deliveryFee() {
    const sub = cartSubtotal();
    if (!sub) return 0;
    return sub >= 30000 ? 0 : 3000;
  }
  function orderStep() {
    if (!state.order) return 0;
    const el = Date.now() - state.order.placedAt;
    return Math.min(3, Math.floor(el / 9000));
  }

  window.KP.cart = { count: cartCount, subtotal: cartSubtotal, fee: deliveryFee, rest: rest, item: item, orderStep: orderStep };

  /* ---------------- EAT ---------------- */
  function orderBanner() {
    if (!state.order) return "";
    const step = orderStep();
    const r = rest(state.order.restId);
    const eta = Math.max(4, 28 - Math.floor((Date.now() - state.order.placedAt) / 60000));
    const steps = ["order_s1", "order_s2", "order_s3", "order_s4"];
    return '<div class="card" style="background:linear-gradient(160deg,#FFF8F4,#FFFFFF);border-color:#FFDFD3">' +
      '<div style="display:flex;align-items:center;justify-content:space-between">' +
        '<span class="badge-live"><i></i>' + esc(t("order_live")) + "</span>" +
        '<span class="tiny" style="font-weight:700">#' + esc(state.order.no) + "</span></div>" +
      '<div class="row-t" style="margin-top:6px;font-size:14px">' + esc(t("order_eta", { n: eta })) + "</div>" +
      '<div class="tiny" style="margin-bottom:9px">' + esc(r ? L(r.name) : "") + " · " + won(state.order.total) + "</div>" +
      '<div class="timeline">' + steps.map(function (s, i) {
        return '<div class="tl-step' + (i <= step ? " done" : "") + '"><span class="tl-dot">' + (i <= step ? ic("check", 10, 3.4) : "") + "</span>" +
          '<div><div class="tl-t">' + esc(t(s)) + "</div>" + (i === 3 ? '<div class="tl-s">' + esc(t("order_at")) + ": " + esc(t("order_addr")) + "</div>" : "") + "</div></div>";
      }).join("") + "</div></div>";
  }

  function restaurantCards() {
    const list = D.food.filter(function (r) { return filter === "all" || r.tags.indexOf(filter) >= 0; });
    if (!list.length) return '<p class="tiny">—</p>';
    return list.map(function (r) {
      return '<button class="food" type="button" data-act="restaurant" data-id="' + r.id + '">' +
        '<span class="food-thumb">' + sceneSVG(r.palette, r.motif) + "</span>" +
        '<span class="food-body"><span class="food-name">' + esc(L(r.name)) + "</span>" +
        '<span class="food-meta"><span class="rating">' + ic("star", 11, 0) + " " + r.rating + "</span> · " + r.reviews + " · " + esc(r.distance) + "</span>" +
        '<span class="food-meta">' + esc(t("del_min", { v: won(r.min) })) + " · " + esc(t("del_eta", { a: r.eta[0], b: r.eta[1] })) + "</span>" +
        '<span class="food-tags">' + r.tags.map(function (tg) {
          return '<span class="tag ' + tg + '">' + esc(t("filter_" + tg)) + "</span>";
        }).join("") + "</span></span>" +
        '<span class="chev" style="align-self:center">' + ic("chevron", 16) + "</span></button>";
    }).join("");
  }

  function reservationCards() {
    return '<div class="rows">' + D.bookings.map(function (b) {
      return '<button class="food" type="button" data-act="book" data-id="' + b.id + '">' +
        '<span class="food-thumb">' + sceneSVG(b.palette, b.motif) + "</span>" +
        '<span class="food-body"><span class="food-name" style="line-height:1.3">' + esc(L(b.name)) + "</span>" +
        '<span class="food-meta">' + esc(L(b.badge)) + " · " + esc(b.dur) + "</span>" +
        '<span class="food-meta" style="color:#0B1B3B;font-weight:750">' + won(b.price) + " " + esc(t("res_pp")) + "</span></span>" +
        '<span class="btn btn-sm btn-ghost" style="align-self:center">' + esc(t("res_book")) + "</span></button>";
    }).join("") + "</div>";
  }

  function dishRows() {
    return D.dishes.map(function (d, i) {
      const spice = "🌶".repeat(0); // no emoji: drawn as dots below
      return '<button class="row" type="button" data-act="dish" data-idx="' + i + '">' +
        '<span class="row-ic" style="background:#FFF1EE;color:#C42B30;font-size:12px;font-weight:800">' + esc(d.ko.slice(0, 1)) + "</span>" +
        '<span class="row-body"><span class="row-t">' + esc(L(d.name)) + "</span>" +
        '<span class="row-s">' + esc(d.roman) + " · " + esc(L(d.desc)) + "</span></span>" +
        '<span class="row-end">' + won(d.price) + "<small>" + spiceDots(d.spice) + "</small></span></button>";
    }).join("");
  }
  function spiceDots(n) {
    let s = "";
    for (let i = 0; i < 5; i++) {
      s += '<i style="display:inline-block;width:4px;height:4px;border-radius:50%;margin-left:2px;background:' +
        (i < n ? "#E4393E" : "#DDE3EE") + '"></i>';
    }
    return s;
  }

  function eatView() {
    const filters = ["all", "chicken", "bbq", "bingsu", "halal", "vegan"];
    return '<div class="view">' +
      '<div class="page-head"><h1>' + esc(t("eat_title")) + "</h1><p>" + esc(t("eat_sub")) + "</p></div>" +
      orderBanner() +

      '<section class="section"><div class="section-head"><div><h2>' + esc(t("del_title")) + "</h2><p>" + esc(t("del_sub")) + "</p></div>" +
        '<span class="badge-ok">' + ic("check", 10, 3) + esc(t("del_badge")) + "</span></div>" +
        '<div class="filters">' + filters.map(function (f) {
          return '<button class="chip' + (filter === f ? " on" : "") + '" type="button" data-act="filter" data-f="' + f + '">' + esc(t("filter_" + f)) + "</button>";
        }).join("") + "</div>" +
        '<div class="rows">' + restaurantCards() + "</div></section>" +

      '<section class="section"><div class="section-head"><div><h2>' + esc(t("res_title")) + "</h2><p>" + esc(t("res_sub")) + "</p></div></div>" +
        reservationCards() + "</section>" +

      '<section class="section"><div class="section-head"><div><h2>' + esc(t("menu_title")) + "</h2><p>" + esc(t("menu_sub")) + "</p></div>" +
        '<button class="link-btn" type="button" data-act="phrases">' + esc(t("phrases_title")) + "</button></div>" +
        '<div class="rows">' + dishRows() + "</div>" +
        '<button class="btn btn-ghost btn-block" type="button" data-act="allergy">' + ic("speaker", 15) + esc(t("allergy_card")) + "</button>" +
      "</section>" +
      "</div>";
  }

  /* ---------------- WALLET ---------------- */
  function passCard(opts) {
    return '<div class="pass ' + opts.tone + '">' +
      '<span class="pass-ic">' + ic(opts.icon, 19) + "</span>" +
      '<span class="pass-body"><span class="pass-t">' + esc(opts.title) + "</span>" +
      '<span class="pass-s">' + esc(opts.sub || "") + "</span>" +
      (opts.code ? '<span class="pass-code">' + esc(opts.code) + "</span>" : "") + "</span>" +
      (opts.act ? '<button class="btn btn-sm ' + (opts.tone === "white" ? "btn-ghost" : "") + '" type="button" data-act="' + opts.act + '" data-kind="' + (opts.kind || "") + '" style="' + (opts.tone === "white" ? "" : "background:rgba(255,255,255,.18);color:#fff;border:1px solid rgba(255,255,255,.2)") + '">' + esc(opts.actLabel || t("show_qr")) + "</button>" : "") +
      "</div>";
  }

  function passesBlock() {
    let html = '<section class="section"><div class="section-head"><div><h2>' + esc(t("wal_passes")) + "</h2></div></div>";
    html += passCard({ tone: "white", icon: "train", title: t("pass_tmoney"), sub: t("tm_balance") + " · " + won(state.balance), act: "topup", actLabel: t("tm_charge"), kind: "tm" });
    if (state.arex > 0) {
      html += passCard({ tone: "navy", icon: "train", title: t("pass_arex"), sub: "ICN → Seoul Station · 43 min", code: "KP-AREX-" + String(state.arex).padStart(2, "0"), act: "qr", kind: "arex" });
    }
    if (state.climate) {
      html += passCard({ tone: "teal", icon: "train", title: t("pass_climate"), sub: t("climate_until", { d: state.climate.until }) + " · " + t("climate_days", { n: state.climate.days }), act: "qr", kind: "climate" });
    }
    state.bookings.forEach(function (b) {
      html += passCard({ tone: "coral", icon: "ticket", title: L(b.name), sub: b.date + " · " + b.time + " · " + t("guests", { n: b.party }), code: b.code, act: "qr", kind: "booking", actLabel: t("show_qr") });
    });
    if (window.TRIP && window.TRIP.passesHTML) {
      const tripHtml = window.TRIP.passesHTML();
      if (tripHtml) html += '<div class="pass-group">' + esc(t("wal_trip")) + "</div>" + tripHtml;
    }
    html += passCard({ tone: "white", icon: "receipt", title: t("pass_taxfree"), sub: t("tax_qr_hint"), act: "qr", kind: "tax" });
    html += "</section>";
    return html;
  }

  function taxRefund(amt) {
    const a = Number(amt) || 0;
    if (a < 30000) return { vat: Math.round(a - a / 1.1), refund: 0 };
    const vat = a - a / 1.1;
    return { vat: Math.round(vat), refund: Math.round(vat * 0.8) };
  }

  function receiptsBlock() {
    const total = state.receipts.reduce(function (s, r) { return s + taxRefund(r.amount).refund; }, 0);
    let html = '<div class="divider"></div><div class="section-head"><b class="card-title">' + esc(t("tax_receipts")) + "</b>" +
      '<span class="tiny" style="font-weight:750;color:#00907F">' + esc(t("tax_total")) + " " + won(total) + "</span></div>";
    if (!state.receipts.length) {
      html += '<p class="tiny">' + esc(t("tax_none")) + "</p>";
    } else {
      html += '<div class="rows" style="gap:6px">' + state.receipts.map(function (rc) {
        const r = taxRefund(rc.amount);
        return '<div class="row" style="padding:8px 10px"><span class="row-ic amber" style="width:28px;height:28px">' + ic("receipt", 14) + "</span>" +
          '<span class="row-body"><span class="row-t" style="font-size:12px">' + esc(rc.store) + "</span>" +
          '<span class="row-s">' + won(rc.amount) + " · +" + won(r.refund) + "</span></span>" +
          '<button class="icon-btn" type="button" data-act="delReceipt" data-id="' + rc.id + '" aria-label="' + esc(t("remove")) + '" style="width:26px;height:26px">' + ic("x", 13, 2.2) + "</button></div>";
      }).join("") + "</div>";
    }
    html += '<div class="two"><div class="field"><label>' + esc(t("tax_store")) + '</label><input class="input" id="rcStore" placeholder="Olive Young" autocomplete="off"></div>' +
      '<div class="field"><label>' + esc(t("tax_amt")) + '</label><input class="input" id="rcAmt" inputmode="numeric" placeholder="45,000" autocomplete="off"></div></div>' +
      '<button class="btn btn-ghost btn-block" type="button" data-act="addReceipt">' + ic("plus", 15) + esc(t("tax_add")) + "</button>" +
      '<button class="btn btn-primary btn-block" type="button" data-act="qr" data-kind="tax">' + ic("qr", 16) + esc(t("tax_qr")) + "</button>";
    return html;
  }

  function taxInputValue() { return state.taxAmt || taxAmt; }

  function taxBlock() {
    const amt = taxInputValue();
    const r = taxRefund(amt);
    return `<section class="section"><div class="section-head"><div><h2>${esc(t("tax_title"))}</h2><p>${esc(t("tax_sub"))}</p></div></div>
      <div class="card" style="display:flex;flex-direction:column;gap:10px">
        <div class="field"><label>${esc(t("tax_amount"))}</label><input class="input big" id="taxAmt" inputmode="numeric" autocomplete="off" value="${nf(amt)}"></div>
        <div class="kv"><span>${esc(t("tax_vat"))}</span><b id="taxVat">${won(r.vat)}</b></div>
        <div class="kv"><span>${esc(t("tax_refund"))}</span><b id="taxOut" style="color:#00907F;font-size:15px">${won(r.refund)}</b></div>
        <p class="tiny">${esc(t("tax_min"))}</p>
        ${receiptsBlock()}
        <p class="tiny">${esc(t("tax_est_note"))}</p>
      </div></section>`;
  }

  function tourPlanBlocks() {
    if (!window.TOURS || !window.TOURS.byId || !window.TOURS.itinHTML) return "";
    const list = (state.passes || []).filter(function (p) {
      return (p.kind === "tour" || p.kind === "mice") && window.TOURS.byId(p.tourId);
    });
    if (!list.length) return "";
    return list.map(function (p) {
      const x = window.TOURS.byId(p.tourId);
      const itin = window.TOURS.itinHTML(x, { compact: true, noEquiv: true });
      if (!itin) return "";
      return '<div class="card it-booked"><div class="it-booked-head">' + ic("tour", 13) +
        '<b>' + esc(L(x.name)) + "</b><span>" + esc(t("it_in_bookings")) + "</span></div>" + itin + "</div>";
    }).join("");
  }

  function planBlock() {
    const days = [1, 2, 3];
    const blocks = days.map(function (d) {
      const items = state.plan.filter(function (p) { return p.day === d; });
      const rows = items.length ? items.map(function (p) {
        const done = !!state.done[p.id];
        return `<div class="itin-item">
          <button class="chk${done ? " on" : ""}" type="button" data-act="stopToggle" data-id="${p.id}" aria-label="${esc(t("stop_done"))}">${done ? ic("check", 12, 3.4) : ""}</button>
          <span class="itin-time">${esc(p.time)}</span>
          <span style="flex:1 1 auto;min-width:0"><span class="itin-t${done ? " done" : ""}" style="display:block">${esc(L(p.title))}</span>
          <span class="itin-s">${esc(L(p.note))}</span></span>
          <button class="icon-btn" type="button" data-act="stopRemove" data-id="${p.id}" aria-label="${esc(t("stop_remove"))}" style="width:24px;height:24px;background:transparent;color:#B7C0D2">${ic("x", 12, 2.2)}</button></div>`;
      }).join("") : `<p class="tiny" style="padding:4px 0 2px">${esc(t("no_items"))}</p>`;
      return `<div class="card tight"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
        <b class="card-title" style="font-size:12.5px">${esc(t("day_l", { n: d }))}</b><span class="tiny">${items.length}</span></div>${rows}</div>`;
    }).join("");
    return `<section class="section"><div class="section-head"><div><h2>${esc(t("plan_title"))}</h2><p>${esc(t("plan_sub"))}</p></div>
      <button class="link-btn" type="button" data-act="addStop">+ ${esc(t("add_stop"))}</button></div>${tourPlanBlocks()}${blocks}</section>`;
  }

  function walletView() {
    return '<div class="view">' +
      '<div class="page-head"><h1>' + esc(t("wal_title")) + "</h1><p>" + esc(t("wal_sub")) + "</p></div>" +
      passesBlock() + taxBlock() + planBlock() +
      "</div>";
  }

  /* ---------------- HELP ---------------- */
  function emergencyRow(num, label, sub, icon, tone, extra) {
    return `<div class="row" style="padding:12px">
      <span class="row-ic ${tone}">${ic(icon, 18)}</span>
      <span class="row-body"><span class="row-t">${esc(label)}</span><span class="row-s">${esc(sub)}</span></span>
      ${extra || ""}
      <a class="btn btn-sm btn-primary" href="tel:${num}">${ic("phone", 14)}${esc(num)}</a></div>`;
  }


  function helpView() {
    const d = D.taxiDests.filter(function (x) { return x.id === state.taxiDest; })[0] || D.taxiDests[0];
    return '<div class="view">' +
      '<div class="page-head" style="flex-direction:row;align-items:center;justify-content:space-between">' +
        '<div><h1>' + esc(t("help_title")) + "</h1><p>" + esc(t("help_sub")) + "</p></div>" +
        '<button class="btn btn-sm btn-ghost" type="button" data-act="backHome">' + ic("home", 14) + esc(t("tab_home")) + "</button></div>" +

      '<section class="section"><div class="section-head"><div><h2>' + esc(t("sos_title")) + "</h2></div></div>" +
        '<div class="rows">' +
        emergencyRow("1330", "1330", t("sos_1330_d"), "help", "teal") +
        emergencyRow("112", "112", t("sos_112_d"), "alert", "coral") +
        emergencyRow("119", "119", t("sos_119_d"), "alert", "coral") +
        "</div>" +
        '<p class="tiny">' + esc(t("sos_note")) + "</p></section>" +

      '<section class="section"><div class="section-head"><div><h2>' + esc(t("loc_title")) + "</h2><p>" + esc(t("loc_sub")) + "</p></div></div>" +
        '<div class="card" style="display:flex;flex-direction:column;gap:10px">' +
          '<div class="detect"><span class="k">' + esc(t("loc_here")) + "</span>" +
            '<span class="v">' + esc(d.ko) + "</span>" +
            '<span class="r">' + esc(L(d.en)) + "</span></div>" +
          '<div class="two">' +
            '<button class="btn btn-primary" type="button" data-act="locShow">' + ic("pin", 15) + esc(t("loc_show")) + "</button>" +
            '<button class="btn btn-ghost" type="button" data-act="locSpeak">' + ic("speaker", 15) + esc(t("loc_speak")) + "</button>" +
          "</div>" +
          '<button class="btn btn-ghost btn-block" type="button" data-act="locUpdate">' + ic("globe", 15) + esc(t("loc_update")) + "</button>" +
          '<p class="tiny">' + esc(t("loc_note")) + "</p>" +
        "</div></section>" +

      '<section class="section"><div class="section-head"><div><h2>' + esc(t("find_title")) + "</h2><p>" + esc(t("find_sub")) + "</p></div></div>" +
        '<div class="rows">' + D.places.map(function (p) {
          const label = p.type === "pharmacy" ? t("find_pharm") : p.type === "hospital" ? t("find_hosp") : p.type === "clinic" ? t("find_clinic") : t("find_cvs");
          return '<div class="row"><span class="row-ic ' + (p.type === "cvs" ? "amber" : "teal") + '">' + ic(p.type === "cvs" ? "bag" : "plus", 17) + "</span>" +
            '<span class="row-body"><span class="row-t">' + esc(L(p.name)) + "</span>" +
            '<span class="row-s">' + esc(label) + " · " + esc(p.dist) + " · " + esc(p.hours) + " · " + esc(L(p.note)) + "</span></span>" +
            '<span class="' + (p.open ? "badge-ok" : "tag") + '">' + (p.open ? esc(t("open_now")) : esc(t("closed"))) + "</span></div>";
        }).join("") + "</div></section>" +

      '<section class="section"><div class="section-head"><div><h2>' + esc(t("eti_title")) + "</h2><p>" + esc(t("eti_sub")) + "</p></div></div>" +
        '<div class="rows">' + [1, 2, 3, 4, 5].map(function (i) {
          return '<div class="card tight"><div class="row-t">' + esc(t("eti" + i + "_t")) + '</div><div class="tiny" style="margin-top:3px;line-height:1.5;color:#4B5568">' + esc(t("eti" + i + "_b")) + "</div></div>";
        }).join("") + "</div></section>" +

      '<p class="tiny" style="text-align:center;padding:2px 0 4px">' + esc(t("foot_note")) + "</p>" +
      "</div>";
  }

  /* ---------------- cart bar ---------------- */
  function renderCartbar() {
    const slot = document.getElementById("cartbarSlot");
    if (!slot) return;
    if (state.tab !== "eat" || !state.cart || !state.cart.items || !cartCount()) { slot.innerHTML = ""; return; }
    const sub = cartSubtotal();
    const fee = deliveryFee();
    slot.innerHTML = '<button class="cartbar" type="button" data-act="cartOpen">' +
      '<span class="row-ic" style="background:rgba(255,255,255,.14);color:#fff;width:32px;height:32px">' + ic("cart", 17) + "</span>" +
      '<span class="cartbar-info"><span class="cartbar-t">' + esc(t("cart")) + " · " + cartCount() + "</span>" +
      '<span class="cartbar-v">' + won(sub + fee) + "</span></span>" +
      '<span class="btn btn-coral">' + esc(t("checkout")) + "</span></button>";
  }

  window.eatView = eatView;
  window.walletView = walletView;
  window.helpView = helpView;
  window.renderCartbar = renderCartbar;
  window.WALLET_PARTS = { passesBlock: passesBlock, taxBlock: taxBlock, planBlock: planBlock };
  window.KP.taxRefund = taxRefund;
  window.KP.setFilter = function (f) { filter = f; };
  window.KP.getFilter = function () { return filter; };
  window.KP.setTaxAmt = function (v) { taxAmt = v; state.taxAmt = v; };
  window.KP.getTaxAmt = function () { return taxInputValue(); };
  window.KP.taxCard = taxRefund;
})();
