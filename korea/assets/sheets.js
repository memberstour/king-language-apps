/* Korea Pass — bottom-sheet content for every flow. */
(function () {
  "use strict";
  const K = window.KP;
  const state = K.state, t = K.t, L = K.L, nf = K.nf, won = K.won, esc = K.esc, ic = K.ic,
    sceneSVG = K.sceneSVG, D = K.D;

  let topupSel = 10000, topupMethod = "visa", payMethod = "visa";
  let addDay = 1, bookDate = "Dec 16", bookTime = null, bookParty = 2, bookId = null;

  /* ---------- QR ---------- */
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return Math.abs(h) || 7;
  }
  function qrHTML(seed) {
    const N = 21, h = hashStr(String(seed));
    let out = "";
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        let on;
        const inTL = x < 7 && y < 7, inTR = x > N - 8 && y < 7, inBL = x < 7 && y > N - 8;
        if (inTL || inTR || inBL) {
          const fx = inTL ? x : x - (N - 7), fy = inBL ? y - (N - 7) : y;
          const d = Math.max(Math.abs(fx - 3), Math.abs(fy - 3));
          on = d === 3 || d <= 1;
        } else {
          const n = Math.sin(h + x * 78.233 + y * 37.719) * 43758.5453;
          on = (n - Math.floor(n)) > 0.46;
        }
        out += '<i class="' + (on ? "b" : "") + '"></i>';
      }
    }
    return '<div class="qr" aria-hidden="true">' + out + "</div>";
  }

  /* ---------- language ---------- */
  function langSheet() {
    return '<div class="rows">' + K.LANG_META.map(function (m, i) {
      const on = K.getLangIndex() === i;
      return '<button class="row" type="button" data-act="setLang" data-i="' + i + '" style="' + (on ? "border-color:#0B1B3B" : "") + '">' +
        '<span class="row-ic" style="font-size:10px;font-weight:800">' + esc(m.code) + "</span>" +
        '<span class="row-body"><span class="row-t">' + esc(m.name) + "</span>" +
        '<span class="row-s">' + esc(K.LANGS[i].toUpperCase()) + "</span></span>" +
        (on ? '<span class="badge-ok">' + ic("check", 10, 3) + "</span>" : "") + "</button>";
    }).join("") + "</div>" +
      '<p class="tiny" style="text-align:center">' + esc(t("lang_auto")) + "</p>";
  }

  /* ---------- spot ---------- */
  function spotSheet(id) {
    const s = D.spots.filter(function (x) { return x.id === id; })[0];
    if (!s) return "";
    return '<div class="sheet-hero">' + sceneSVG(s.palette, s.motif) + "</div>" +
      '<div><div class="card-title" style="font-size:16px">' + esc(L(s.name)) + "</div>" +
      '<div class="tiny" style="margin-top:2px">' + esc(L(s.tagline)) + "</div></div>" +
      '<div class="row-t" style="font-size:13px;font-weight:600;color:#3D4761;line-height:1.55">' + esc(L(s.body)) + "</div>" +
      '<div class="card tight" style="background:#F7F9FD;border-color:#EDF1F8">' +
        '<div class="kv"><span>' + esc(t("route_time")) + "</span><b>" + esc(s.meta[0]) + "</b></div>" +
        '<div class="kv" style="margin-top:6px"><span>' + esc(t("trip_stat_city")) + "</span><b>" + esc(s.meta[1]) + "</b></div>" +
        '<div class="kv" style="margin-top:6px"><span>' + esc(t("open_now")) + "</span><b>" + esc(s.meta[2]) + "</b></div>" +
      "</div>" +
      '<div class="warn amber">' + ic("info", 16) + "<span><b>" + esc(t("spot_tip")) + " · </b>" + esc(L(s.tip)) + "</span></div>" +
      '<div><div class="tiny" style="font-weight:750;color:#0B1B3B;margin-bottom:6px">' + esc(t("spot_choose_day")) + "</div>" +
      '<div class="pickrow">' + [1, 2, 3].map(function (d) {
        return '<button class="pick" type="button" data-act="addSpot" data-id="' + s.id + '" data-day="' + d + '">' + esc(t("day_l", { n: d })) + "</button>";
      }).join("") + "</div></div>";
  }

  /* ---------- top up ---------- */
  const TOPUPS = [10000, 20000, 30000, 50000];
  function topupSheet() {
    return '<div class="tm" style="margin-top:2px"><div class="tm-top"><span class="tm-brand">T-money · Seoul</span><span class="tm-chip"></span></div>' +
      '<div class="tm-label">' + esc(t("tm_balance")) + "</div><div class=\"tm-balance\">" + won(state.balance) + "</div>" +
      '<div class="tm-foot"><span>' + esc(t("tm_fare")) + "</span><span>" + esc(t("tm_nfc")) + "</span></div></div>" +
      '<div><div class="tiny" style="font-weight:750;color:#0B1B3B;margin-bottom:6px">' + esc(t("topup_amount")) + "</div>" +
      '<div class="pickrow">' + TOPUPS.map(function (v) {
        return '<button class="pick price' + (topupSel === v ? " on" : "") + '" type="button" data-act="topupSel" data-v="' + v + '"><b>+ ₩' + nf(v) + "</b></button>";
      }).join("") + "</div></div>" +
      '<div><div class="tiny" style="font-weight:750;color:#0B1B3B;margin-bottom:6px">' + esc(t("topup_method")) + "</div>" +
      '<div class="rows" style="gap:6px">' + [["visa", "pay_visa"], ["apple", "pay_apple"], ["alipay", "pay_alipay"]].map(function (m) {
        const on = topupMethod === m[0];
        return '<button class="row" type="button" data-act="topupMethod" data-v="' + m[0] + '" style="padding:9px 11px;' + (on ? "border-color:#0B1B3B;background:#F7F9FD" : "") + '">' +
          '<span class="row-ic" style="width:28px;height:28px">' + ic(m[0] === "visa" ? "wallet" : m[0] === "apple" ? "key" : "globe", 14) + "</span>" +
          '<span class="row-body"><span class="row-t" style="font-size:12px">' + esc(t(m[1])) + "</span></span>" +
          (on ? '<span class="badge-ok">' + ic("check", 10, 3) + "</span>" : "") + "</button>";
      }).join("") + "</div></div>" +
      '<button class="btn btn-coral btn-block" type="button" data-act="topupPay">' + esc(t("pay_btn", { v: won(topupSel) })) + "</button>" +
      '<p class="tiny" style="text-align:center">' + esc(t("pay_note")) + "</p>";
  }

  /* ---------- QR sheets ---------- */
  function qrSheet(kind) {
    let title = t("tm_qr_title"), sub = t("tm_qr_hint"), code = "TM-" + String(hashStr("tm" + state.balance)).slice(0, 6);
    if (kind === "arex") { title = t("pass_arex"); sub = "ICN T1 → Seoul Station · Platform 8"; code = "AREX-" + String(state.arex).padStart(2, "0") + "-8F3A"; }
    if (kind === "climate") { title = t("pass_climate"); sub = t("climate_note"); code = "CC-" + (state.climate ? state.climate.days : 1) + "D-22A7"; }
    if (kind === "tax") { title = t("tax_qr"); sub = t("tax_qr_hint"); code = "TAX-REFUND"; }
    if (kind === "booking") {
      const b = state.bookings[state.bookings.length - 1];
      title = b ? L(b.name) : t("pass_booking");
      sub = b ? b.date + " · " + b.time + " · " + t("guests", { n: b.party }) : "";
      code = b ? b.code : "KP-00000";
    }
    return '<div class="qr-wrap">' + qrHTML(code + title) +
      '<div style="text-align:center"><div style="font-size:13px;font-weight:750">' + esc(title) + "</div>" +
      '<div class="qr-cap" style="margin-top:3px">' + esc(sub) + "</div>" +
      '<div class="qr-cap" style="margin-top:6px;letter-spacing:.12em;font-variant-numeric:tabular-nums">' + esc(code) + "</div></div>" +
      "</div>" +
      '<div class="nfc">' + ic("wallet", 34) + "</div>" +
      '<p class="tiny" style="text-align:center">' + esc(t("tm_nfc")) + "</p>";
  }

  /* ---------- climate ---------- */
  function climateSheet(days) {
    const c = D.climate.filter(function (x) { return x.days === days; })[0] || D.climate[0];
    return '<div class="pass teal" style="padding:18px">' +
      '<span class="pass-ic">' + ic("train", 20) + "</span>" +
      '<span class="pass-body"><span class="pass-t">' + esc(t("climate_days", { n: c.days })) + "</span>" +
      '<span class="pass-s">' + esc(t("climate_note")) + "</span></span>" +
      '<span class="pass-end" style="font-size:16px;font-weight:800">' + won(c.price) + "</span></div>" +
      '<div class="card tight"><div class="kv"><span>' + esc(t("topup_method")) + "</span><b>" + esc(t("pay_visa")) + "</b></div></div>" +
      '<button class="btn btn-primary btn-block" type="button" data-act="climatePay" data-days="' + c.days + '">' + esc(t("pay_btn", { v: won(c.price) })) + "</button>" +
      '<p class="tiny" style="text-align:center">' + esc(t("pay_note")) + "</p>";
  }

  /* ---------- taxi ---------- */
  function taxiSheet() {
    return '<p class="tiny" style="font-weight:750;color:#0B1B3B;margin-bottom:2px">' + esc(t("taxi_pick")) + "</p>" +
      '<div class="rows">' + D.taxiDests.map(function (d) {
        const on = state.taxiDest === d.id;
        return '<button class="row" type="button" data-act="taxiDest" data-id="' + d.id + '" style="' + (on ? "border-color:#0B1B3B;background:#F7F9FD" : "") + '">' +
          '<span class="row-ic coral">' + ic("pin", 16) + "</span>" +
          '<span class="row-body"><span class="row-t" style="font-size:12.2px">' + esc(d.ko) + "</span>" +
          '<span class="row-s">' + esc(L(d.en)) + " · " + esc(d.time) + " · " + won(d.fare) + "</span></span>" +
          (on ? '<span class="badge-ok">' + ic("check", 10, 3) + "</span>" : "") + "</button>";
      }).join("") + "</div>" +
      '<button class="btn btn-coral btn-block" type="button" data-act="taxiCard">' + ic("pin", 16) + esc(t("taxi_show")) + "</button>";
  }

  function taxiCardSheet() {
    const d = D.taxiDests.filter(function (x) { return x.id === state.taxiDest; })[0] || D.taxiDests[0];
    return '<div style="background:#0B1B3B;border-radius:18px;padding:22px 18px;color:#fff;text-align:center">' +
      '<div style="font-size:9.6px;letter-spacing:.16em;text-transform:uppercase;color:#9FB4DE">' + esc(t("taxi_show")) + "</div>" +
      '<div style="font-size:23px;font-weight:800;line-height:1.35;margin-top:10px;letter-spacing:-.02em">' + esc(d.ko) + "</div>" +
      '<div style="font-size:11.5px;color:#A9BAE0;margin-top:9px">' + esc(L(d.en)) + "</div>" +
      '<div style="display:flex;justify-content:center;gap:14px;margin-top:14px;font-size:11.5px;color:#C9D6EE">' +
      "<span>" + esc(t("taxi_est")) + " <b style=\"color:#fff\">" + won(d.fare) + "</b></span>" +
      "<span>" + esc(d.time) + "</span></div></div>" +
      '<div style="display:flex;gap:8px;justify-content:center;align-items:center;padding:4px 0">' +
      '<div style="background:#fff;border-radius:12px;padding:8px">' + qrHTML("taxi" + d.id + d.ko) + "</div></div>" +
      '<button class="btn btn-primary btn-block" type="button" data-act="taxiSpeak" data-ko="' + esc(d.ko) + '">' + ic("speaker", 16) + esc(t("taxi_speak")) + "</button>" +
      '<p class="tiny" style="text-align:center">' + esc(t("taxi_note")) + "</p>";
  }

  /* ---------- eSIM ---------- */
  const esimPlans = [
    { id: "e1", d: 3, gb: "5 GB", price: 12900 },
    { id: "e2", d: 5, gb: "10 GB", price: 19900 },
    { id: "e3", d: 10, gb: "Unlimited", price: 32900 }
  ];
  function esimSheet() {
    return '<div class="warn green">' + ic("check", 16) + "<span>" + esc(t("del_badge")) + " · eSIM </span></div>" +
      '<div class="rows">' + esimPlans.map(function (p) {
        return '<div class="row"><span class="row-ic teal">' + ic("sim", 17) + "</span>" +
          '<span class="row-body"><span class="row-t">' + p.d + " days · " + p.gb + "</span>" +
          '<span class="row-s">Incheon T1/T2 pickup or QR install</span></span>' +
          '<span class="row-end">' + won(p.price) + "</span></div>";
      }).join("") + "</div>" +
      '<button class="btn btn-primary btn-block" type="button" data-act="esimBuy">' + esc(t("pay_btn", { v: won(12900) })) + " · 3 days</button>" +
      '<p class="tiny" style="text-align:center">' + esc(t("pay_note")) + "</p>";
  }

  function esimDoneSheet() {
    return '<div class="qr-wrap">' + qrHTML("esim" + Date.now()) +
      '<div style="text-align:center"><div style="font-size:13px;font-weight:750">eSIM · 3 days · 5 GB</div>' +
      '<div class="qr-cap" style="margin-top:3px">Scan to install · Incheon T1 counter 24h</div>' +
      '<div class="qr-cap" style="margin-top:6px;letter-spacing:.14em">KP-ESIM-3D5G</div></div></div>' +
      '<p class="tiny" style="text-align:center">' + esc(t("a2c_bought")) + "</p>";
  }

  /* ---------- rail ---------- */
  function railSheet() {
    return '<div class="rows">' + D.routes.map(function (r) {
      return '<div class="row" style="align-items:flex-start">' +
        '<span class="route-line" style="background:' + r.color + ';width:32px;height:32px;border-radius:10px">' + esc(r.line) + "</span>" +
        '<span class="row-body"><span class="row-t">' + esc(L(r.from)) + " → " + esc(L(r.to)) + "</span>" +
        '<span class="row-s">' + esc(L(r.mode)) + " · " + esc(r.time) + " · " + won(r.fare) + "</span>" +
        '<span class="row-s" style="margin-top:2px">' + esc(L(r.steps[1] || r.steps[0])) + "</span></span>" +
        '<button class="btn btn-sm btn-ghost" type="button" data-act="railBuy" data-id="' + r.id + '">' + esc(t("a2c_buy")) + "</button></div>";
    }).join("") + "</div>" +
      '<p class="tiny" style="text-align:center">' + esc(t("demo_note")) + "</p>";
  }

  /* ---------- restaurant / cart / pay ---------- */
  function restaurantSheet(id) {
    const r = K.cart.rest(id);
    if (!r) return "";
    const inCart = state.cart && state.cart.restId === id;
    return '<div class="sheet-hero" style="height:96px">' + sceneSVG(r.palette, r.motif) + "</div>" +
      '<div><div class="card-title" style="font-size:15px">' + esc(L(r.name)) + "</div>" +
      '<div class="food-meta" style="margin-top:3px"><span class="rating">' + ic("star", 11, 0) + " " + r.rating + "</span> · " + r.reviews + " · " + esc(r.distance) + " · " + esc(t("del_eta", { a: r.eta[0], b: r.eta[1] })) + "</div>" +
      '<div class="tiny" style="margin-top:4px">' + esc(L(r.note)) + "</div></div>" +
      '<div class="warn green" style="padding:8px 10px">' + ic("check", 15) + "<span>" + esc(t("del_badge")) + " · " + esc(t("del_min", { v: won(r.min) })) + "</span></div>" +
      '<div class="rows" style="gap:8px">' + r.menu.map(function (m) {
        const q = inCart && state.cart.items[m.id] ? state.cart.items[m.id] : 0;
        return '<div class="row" style="align-items:center">' +
          '<span class="row-body"><span class="row-t">' + esc(L(m.name)) + "</span>" +
          '<span class="row-s">' + esc(L(m.desc)) + "</span></span>" +
          (q ? '<span class="qty"><button type="button" data-act="qtyMinus" data-mid="' + m.id + '" aria-label="minus">' + ic("minus", 12, 2.6) + "</button><span>" + q + "</span><button type=\"button\" data-act=\"qtyAdd\" data-mid=\"" + m.id + '" aria-label="plus">' + ic("plus", 12, 2.6) + "</button></span>"
             : '<button class="btn btn-sm btn-ghost" type="button" data-act="qtyAdd" data-mid="' + m.id + '">' + won(m.price) + " · " + esc(t("add_to_cart")) + "</button>") +
          "</div>";
      }).join("") + "</div>";
  }

  function cartSheet() {
    if (!state.cart || !state.cart.items || !K.cart.count()) return '<p class="tiny">' + esc(t("cart_empty")) + "</p>";
    const r = K.cart.rest(state.cart.restId);
    const sub = K.cart.subtotal(), fee = K.cart.fee();
    return '<div class="tiny" style="font-weight:750;color:#0B1B3B">' + esc(r ? L(r.name) : "") + "</div>" +
      '<div class="rows" style="gap:6px">' + Object.keys(state.cart.items).map(function (mid) {
        const it = K.cart.item(state.cart.restId, mid), q = state.cart.items[mid];
        if (!it) return "";
        return '<div class="row" style="padding:9px 11px"><span class="row-body"><span class="row-t" style="font-size:12px">' + esc(L(it.name)) + "</span>" +
          '<span class="row-s">' + won(it.price * q) + "</span></span>" +
          '<span class="qty"><button type="button" data-act="qtyMinus" data-mid="' + mid + '" aria-label="minus">' + ic("minus", 12, 2.6) + "</button><span>" + q + "</span>" +
          '<button type="button" data-act="qtyAdd" data-mid="' + mid + '" aria-label="plus">' + ic("plus", 12, 2.6) + "</button></span></div>";
      }).join("") + "</div>" +
      '<div class="divider"></div>' +
      '<div class="kv"><span>' + esc(t("subtotal")) + "</span><b>" + won(sub) + "</b></div>" +
      '<div class="kv"><span>' + esc(t("fee")) + "</span><b>" + (fee ? won(fee) : esc(t("free"))) + "</b></div>" +
      '<div class="total-row"><span>' + esc(t("total_l")) + "</span><span>" + won(sub + fee) + "</span></div>" +
      '<button class="btn btn-coral btn-block" type="button" data-act="payOpen">' + esc(t("checkout")) + "</button>" +
      '<p class="tiny" style="text-align:center">' + esc(t("tax_min")) + "</p>";
  }

  function paySheet() {
    const total = K.cart.subtotal() + K.cart.fee();
    return '<div class="card tight" style="background:#0B1B3B;color:#fff;border:0">' +
      '<div style="font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#9FB4DE">' + esc(t("total_l")) + "</div>" +
      '<div style="font-size:26px;font-weight:800;letter-spacing:-.02em">' + won(total) + "</div></div>" +
      '<div class="rows" style="gap:6px">' + (window.PAYRAILS ? window.PAYRAILS.list : []).map(function (m) {
        const on = (state.payRail || "mc") === m.id;
        return '<button class="row" type="button" data-act="payRail" data-v="' + m.id + '" style="' + (on ? "border-color:#0B1B3B;background:#F7F9FD" : "") + '">' +
          '<span class="row-ic">' + ic(m.icon, 16) + "</span><span class=\"row-body\"><span class=\"row-t\" style=\"font-size:12px\">" + esc(t(m.label)) + "</span></span>" +
          (on ? '<span class="badge-ok">' + ic("check", 10, 3) + "</span>" : "") + "</button>";
      }).join("") + "</div>" +
      '<button class="btn btn-coral btn-block" type="button" data-act="payNow">' + esc(t("pay_now", { v: won(total) })) + "</button>" +
      '<p class="tiny" style="text-align:center">' + esc(t("pay_note")) + "</p>";
  }

  function orderSheet() {
    const o = state.order;
    if (!o) return "";
    const steps = ["order_s1", "order_s2", "order_s3", "order_s4"];
    const step = K.cart.orderStep();
    return '<div class="warn green">' + ic("check", 17) + "<span><b>" + esc(t("order_ok")) + "</b><br>" + esc(t("order_no", { no: o.no })) + " · " + won(o.total) + "</span></div>" +
      '<div class="card tight"><div class="timeline">' + steps.map(function (s, i) {
        return '<div class="tl-step' + (i <= step ? " done" : "") + '"><span class="tl-dot">' + (i <= step ? ic("check", 10, 3.4) : "") + "</span>" +
          '<div><div class="tl-t">' + esc(t(s)) + "</div>" + (i === 0 ? '<div class="tl-s">' + esc(new Date(o.placedAt).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })) + "</div>" : "") + "</div></div>";
      }).join("") + "</div></div>" +
      '<div class="card tight"><div class="tiny" style="font-weight:750;color:#0B1B3B">' + esc(t("order_at")) + "</div>" +
      '<div class="tiny" style="margin-top:2px">' + esc(t("order_addr")) + "</div></div>" +
      '<button class="btn btn-primary btn-block" type="button" data-act="closeSheet">' + esc(t("order_track")) + "</button>";
  }

  /* ---------- booking ---------- */
  function bookingSheet(id) {
    if (id) bookId = id;
    const b = D.bookings.filter(function (x) { return x.id === bookId; })[0] || D.bookings[0];
    if (!bookTime) bookTime = b.slots[0];
    const total = b.price * bookParty;
    return '<div class="sheet-hero" style="height:96px">' + sceneSVG(b.palette, b.motif) + "</div>" +
      '<div><div class="card-title" style="font-size:15px">' + esc(L(b.name)) + "</div>" +
      '<div class="tiny" style="margin-top:3px">' + esc(L(b.about)) + "</div></div>" +
      '<div class="food-tags"><span class="tag navy">' + esc(L(b.badge)) + "</span><span class=\"tag\">" + esc(b.dur) + "</span></div>" +
      '<div><div class="tiny" style="font-weight:750;color:#0B1B3B;margin-bottom:6px">' + esc(t("date_l")) + "</div>" +
      '<div class="pickrow">' + ["Dec 15", "Dec 16", "Dec 17", "Dec 18"].map(function (d) {
        return '<button class="pick' + (bookDate === d ? " on" : "") + '" type="button" data-act="bookDate" data-v="' + d + '">' + d.replace("Dec ", "") + " Dec</button>";
      }).join("") + "</div></div>" +
      '<div><div class="tiny" style="font-weight:750;color:#0B1B3B;margin-bottom:6px">' + esc(t("time_l")) + "</div>" +
      '<div class="pickrow">' + b.slots.map(function (s) {
        return '<button class="pick' + (bookTime === s ? " on" : "") + '" type="button" data-act="bookTime" data-v="' + s + '">' + esc(s) + "</button>";
      }).join("") + "</div></div>" +
      '<div><div class="tiny" style="font-weight:750;color:#0B1B3B;margin-bottom:6px">' + esc(t("party")) + "</div>" +
      '<div class="qty" style="padding:5px 8px"><button type="button" data-act="bookParty" data-v="-1" aria-label="minus">' + ic("minus", 13, 2.6) + "</button>" +
      "<span style=\"min-width:18px\">" + bookParty + "</span>" +
      '<button type="button" data-act="bookParty" data-v="1" aria-label="plus">' + ic("plus", 13, 2.6) + "</button></div></div>" +
      (window.AUTH ? window.AUTH.travelerCard("booking") : "") +
      '<div class="divider"></div>' +
      '<div class="kv"><span>' + esc(t("price_l")) + " × " + bookParty + "</span><b>" + won(total) + "</b></div>" +
      '<div class="total-row"><span>' + esc(t("total_l")) + "</span><span>" + won(total) + "</span></div>" +
      '<button class="btn btn-coral btn-block" type="button" data-act="bookConfirm">' + esc(t("res_confirm")) + "</button>" +
      '<p class="tiny" style="text-align:center">' + esc(t("res_payvenue")) + "</p>";
  }

  function bookingDoneSheet(b) {
    return '<div class="warn green">' + ic("check", 18) + "<span><b>" + esc(t("res_done")) + "</b></span></div>" +
      '<div class="card" style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px">' +
      '<div style="font-size:13px;font-weight:750;color:#0B1B3B">' + esc(L(b.name)) + "</div>" +
      '<div class="tiny">' + esc(b.date) + " · " + esc(b.time) + " · " + esc(t("guests", { n: b.party })) + "</div>" +
      '<div style="background:#fff;border-radius:10px;padding:6px">' + qrHTML(b.code) + "</div>" +
      '<div class="tiny" style="letter-spacing:.14em;font-weight:750;color:#0B1B3B">' + esc(t("res_code")) + " " + esc(b.code) + "</div></div>" +
      '<button class="btn btn-primary btn-block" type="button" data-act="goWallet">' + ic("wallet", 16) + esc(t("res_wallet")) + "</button>";
  }

  /* ---------- plan ---------- */
  function addStopSheet() {
    return '<div><div class="tiny" style="font-weight:750;color:#0B1B3B;margin-bottom:6px">' + esc(t("spot_choose_day")) + "</div>" +
      '<div class="pickrow">' + [1, 2, 3].map(function (d) {
        return '<button class="pick' + (addDay === d ? " on" : "") + '" type="button" data-act="addDay" data-d="' + d + '">' + esc(t("day_l", { n: d })) + "</button>";
      }).join("") + "</div></div>" +
      '<div class="rows">' + D.spots.map(function (s) {
        return '<button class="row" type="button" data-act="addSpot" data-id="' + s.id + '" data-day="' + addDay + '">' +
          '<span class="row-ic scene-thumb" style="width:34px;height:34px">' + sceneSVG(s.palette, s.motif) + "</span>" +
          '<span class="row-body"><span class="row-t">' + esc(L(s.name)) + "</span>" +
          '<span class="row-s">' + esc(L(s.tagline)) + "</span></span>" +
          '<span class="chev">' + ic("plus", 15) + "</span></button>";
      }).join("") + "</div>";
  }

  /* ---------- phrases / dishes / allergy ---------- */
  function phrasesSheet() {
    const cats = ["order", "allergy", "pay", "travel"];
    return cats.map(function (c) {
      return '<div><div class="tiny" style="font-weight:750;color:#0B1B3B;margin:2px 0 6px">' + esc(t("cat_" + c)) + "</div>" +
        '<div class="rows" style="gap:6px">' + D.phrases.filter(function (p) { return p.cat === c; }).map(function (p) {
          return '<button class="row" type="button" data-act="speak" data-ko="' + esc(p.ko) + '" style="padding:9px 11px">' +
            '<span class="row-body"><span class="row-t">' + esc(p.ko) + "</span>" +
            '<span class="row-s">' + esc(p.roman) + " · " + esc(L(p.en)) + "</span></span>" +
            '<span class="row-ic" style="background:#E7FAF7;color:#00907F;width:28px;height:28px">' + ic("speaker", 14) + "</span></button>";
        }).join("") + "</div></div>";
    }).join("");
  }

  function dishSheet(idx) {
    const d = D.dishes[idx];
    if (!d) return "";
    return '<div class="detect"><span class="k">' + esc(t("lens_detected")) + "</span>" +
      '<span class="v">' + esc(d.ko) + "</span><span class=\"r\">" + esc(d.roman) + "</span></div>" +
      '<div><div class="tiny" style="font-weight:750;color:#0B1B3B">' + esc(L(d.name)) + "</div>" +
      '<div class="tiny" style="margin-top:3px">' + esc(L(d.desc)) + "</div></div>" +
      '<div class="kv"><span>' + esc(t("price_l")) + "</span><b>" + won(d.price) + "</b></div>" +
      '<div class="kv"><span>' + esc(t("spice")) + "</span><b>" + esc(t("lens_spice", { n: d.spice })) + "</b></div>" +
      '<div class="ing">' + d.tags.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>" +
      '<button class="btn btn-primary btn-block" type="button" data-act="speak" data-ko="' + esc(d.ko) + " " + esc(t("add_to_cart")) + '">' + ic("speaker", 16) + esc(t("speak")) + "</button>" +
      '<button class="btn btn-ghost btn-block" type="button" data-act="goEat">' + esc(t("ai_open_eat")) + "</button>";
  }

  function allergySheet() {
    return '<div class="detect" style="background:#7A1C1C"><span class="k">' + esc(t("allergy_card")) + "</span>" +
      '<span class="v">' + esc(t("allergy_body")) + "</span>" +
      '<span class="r">' + esc(t("allergy_body")) + "</span></div>" +
      '<div class="warn amber">' + ic("info", 16) + "<span>" + esc(t("loc_note")) + "</span></div>" +
      '<button class="btn btn-coral btn-block" type="button" data-act="speak" data-ko="' + esc(t("allergy_body")) + '">' + ic("speaker", 16) + esc(t("speak")) + "</button>";
  }

  /* ---------- location ---------- */
  function locationSheet() {
    const d = D.taxiDests.filter(function (x) { return x.id === state.taxiDest; })[0] || D.taxiDests[0];
    return '<div style="background:#0B1B3B;border-radius:18px;padding:28px 18px;color:#fff;text-align:center">' +
      '<div style="font-size:9.6px;letter-spacing:.16em;text-transform:uppercase;color:#9FB4DE">' + esc(t("loc_here")) + "</div>" +
      '<div style="font-size:25px;font-weight:800;line-height:1.4;margin-top:12px">' + esc(d.ko) + "</div>" +
      '<div style="font-size:11.5px;color:#A9BAE0;margin-top:10px">' + esc(L(d.en)) + "</div>" +
      '<div style="font-size:10.5px;color:#8FA6CE;margin-top:14px">35.5640° N · 126.9850° E</div></div>' +
      '<div class="two"><button class="btn btn-primary" type="button" data-act="locSpeak">' + ic("speaker", 15) + esc(t("loc_speak")) + "</button>" +
      '<button class="btn btn-ghost" type="button" data-act="locUpdate">' + ic("globe", 15) + esc(t("loc_update")) + "</button></div>" +
      '<p class="tiny" style="text-align:center">' + esc(t("loc_note")) + "</p>";
  }

  function call1330Sheet() {
    return '<div class="card" style="display:flex;flex-direction:column;gap:9px">' +
      '<div class="row-t">1330 · Korea Travel Hotline</div>' +
      '<div class="tiny">' + esc(t("sos_1330_d")) + "</div>" +
      '<div class="tiny">' + esc(t("sos_note")) + "</div></div>" +
      '<a class="btn btn-primary btn-block" href="tel:1330">' + ic("phone", 16) + "1330</a>" +
      '<button class="btn btn-ghost btn-block" type="button" data-act="speak" data-ko="안녕하세요, 영어 통역 도와주실 수 있나요?">' + ic("speaker", 16) + esc(t("speak")) + "</button>";
  }

  window.SHEETS = {
    langSheet: langSheet, spotSheet: spotSheet, topupSheet: topupSheet, qrSheet: qrSheet,
    climateSheet: climateSheet, taxiSheet: taxiSheet, taxiCardSheet: taxiCardSheet,
    esimSheet: esimSheet, esimDoneSheet: esimDoneSheet, railSheet: railSheet,
    restaurantSheet: restaurantSheet, cartSheet: cartSheet, paySheet: paySheet, orderSheet: orderSheet,
    bookingSheet: bookingSheet, bookingDoneSheet: bookingDoneSheet, addStopSheet: addStopSheet,
    phrasesSheet: phrasesSheet, dishSheet: dishSheet, allergySheet: allergySheet,
    locationSheet: locationSheet, call1330Sheet: call1330Sheet,
    getTopup: function () { return { amount: topupSel, method: topupMethod }; },
    setTopupAmount: function (v) { topupSel = v; },
    setTopupMethod: function (v) { topupMethod = v; },
    setPayMethod: function (v) { payMethod = v; },
    getBook: function () { return { id: bookId, date: bookDate, time: bookTime, party: bookParty }; },
    setBookDate: function (v) { bookDate = v; },
    setBookTime: function (v) { bookTime = v; },
    addParty: function (n) { bookParty = Math.max(1, Math.min(8, bookParty + n)); },
    setAddDay: function (d) { addDay = d; },
    setBookId: function (id) { bookId = id; bookTime = null; },
    qrHTML: qrHTML
  };
})();
