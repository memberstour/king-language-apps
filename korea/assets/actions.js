/* Korea Pass — actions, flows, timers and boot. */
(function () {
  "use strict";
  const K = window.KP;
  const state = K.state, t = K.t, L = K.L, nf = K.nf, won = K.won, esc = K.esc,
    openSheet = K.openSheet, closeSheet = K.closeSheet, toast = K.toast, D = K.D, S = window.SHEETS;

  const $ = function (id) { return document.getElementById(id); };
  let sheetKind = null, sheetArg = null;
  let pendingAdd = null;

  function show(kind, title, html, arg) {
    sheetKind = kind; sheetArg = arg === undefined ? null : arg;
    openSheet(title, html);
  }
  function reopen(kind, title, html, arg) {
    if (sheetKind === kind) show(kind, title, html, arg);
  }
  function refreshSheet() {
    if (!K.sheetIsOpen()) return;
    if (sheetKind === "restaurant") {
      const rr = K.cart.rest(sheetArg);
      show("restaurant", rr ? L(rr.name) : t("del_title"), S.restaurantSheet(sheetArg), sheetArg);
    }
    else if (sheetKind === "cart") show("cart", t("cart_title"), S.cartSheet());
    else if (sheetKind === "booking") {
      const bb = D.bookings.filter(function (x) { return x.id === sheetArg; })[0];
      show("booking", bb ? L(bb.name) : t("res_title"), S.bookingSheet(sheetArg), sheetArg);
    }
    else if (sheetKind === "topup") show("topup", t("topup_title"), S.topupSheet());
    else if (sheetKind === "pay") show("pay", t("pay_title"), S.paySheet());
    else if (sheetKind === "taxi") show("taxi", t("taxi_title"), S.taxiSheet());
    else if (sheetKind === "addStop") show("addStop", t("add_stop"), S.addStopSheet());
    else if (sheetKind === "climate") show("climate", t("climate_title"), S.climateSheet(sheetArg));
  }

  /* ---------- cart ---------- */
  function ensureCart(rid) {
    if (!state.cart || state.cart.restId !== rid) state.cart = { restId: rid, items: {} };
    return state.cart;
  }
  function addItem(rid, mid) {
    if (state.cart && state.cart.restId !== rid && Object.keys(state.cart.items || {}).length) {
      pendingAdd = { rid: rid, mid: mid };
      const r = K.cart.rest(state.cart.restId);
      show("cartNew", t("cart_new_title"),
        '<div class="warn amber">' + K.ic("cart", 16) + "<span>" + esc(t("cart_new_body", { r: r ? L(r.name) : "" })) + "</span></div>" +
        '<div class="two"><button class="btn btn-ghost" type="button" data-act="cartKeep">' + esc(t("cart_keep")) + "</button>" +
        '<button class="btn btn-coral" type="button" data-act="cartNew">' + esc(t("cart_new_yes")) + "</button></div>");
      return;
    }
    const c = ensureCart(rid);
    c.items[mid] = (c.items[mid] || 0) + 1;
    K.persist(); K.render(); refreshSheet();
  }
  function minusItem(mid) {
    if (!state.cart || !state.cart.items[mid]) return;
    state.cart.items[mid] -= 1;
    if (state.cart.items[mid] <= 0) delete state.cart.items[mid];
    if (!Object.keys(state.cart.items).length) state.cart = null;
    K.persist(); K.render();
    if (state.cart) refreshSheet();
    else if (sheetKind === "cart") closeSheet();
  }
  function cartTotal() { return K.cart.subtotal() + K.cart.fee(); }

  /* ---------- order number ---------- */
  function orderNo() {
    return "KP-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  }
  function code6() {
    return "KP-" + Math.random().toString(36).slice(2, 7).toUpperCase();
  }

  /* ---------- dates ---------- */
  function untilDate(days) {
    return new Date(Date.now() + days * 86400000).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  /* ---------- main click router ---------- */
  const ACTIONS = {
    tab: function (el) { K.setTab(el.dataset.tab); },

    langBtn: function () { show("lang", t("lang_title"), S.langSheet()); },
    setLang: function (el) { K.setLang(Number(el.dataset.i)); closeSheet(); },

    goTopup: function () { K.setTab("move"); show("topup", t("topup_title"), S.topupSheet()); },
    topup: function () { show("topup", t("topup_title"), S.topupSheet()); },
    topupSel: function (el) { S.setTopupAmount(Number(el.dataset.v)); refreshSheet(); },
    topupMethod: function (el) { S.setTopupMethod(el.dataset.v); refreshSheet(); },
    topupPay: function (el) {
      const sel = S.getTopup();
      el.disabled = true;
      el.textContent = t("paying");
      setTimeout(function () {
        state.balance += sel.amount;
        K.persist(); K.render();
        closeSheet();
        toast(t("topup_done", { v: won(state.balance) }));
      }, 820);
    },

    ride: function () {
      if (state.balance < 1550) { toast(t("tm_low")); show("topup", t("topup_title"), S.topupSheet()); return; }
      state.balance -= 1550;
      K.persist(); K.render();
      show("qr", t("tm_qr_title"), S.qrSheet("tm"));
    },
    qr: function (el) { show("qr", t("show_qr"), S.qrSheet(el.dataset.kind)); },

    climateBuy: function (el) { show("climate", t("climate_title"), S.climateSheet(Number(el.dataset.days)), Number(el.dataset.days)); },
    climatePay: function (el) {
      const days = Number(el.dataset.days);
      const c = D.climate.filter(function (x) { return x.days === days; })[0] || D.climate[0];
      state.climate = { days: c.days, price: c.price, until: untilDate(c.days) };
      K.persist(); K.render(); closeSheet();
      toast(t("climate_active") + " · " + t("climate_until", { d: state.climate.until }));
    },

    arexBuy: function (el) {
      state.arex += 1;
      K.persist(); K.render();
      toast(t("a2c_bought"));
      show("qr", t("pass_arex"), S.qrSheet("arex"));
    },
    rail: function () { show("rail", t("routes_title"), S.railSheet()); },
    railBuy: function () { toast(t("a2c_bought")); closeSheet(); },

    esim: function () { show("esim", t("tile_esim"), S.esimSheet()); },
    esimBuy: function () { show("esimDone", t("tile_esim"), S.esimDoneSheet()); toast(t("a2c_bought")); },

    taxi: function () { show("taxi", t("taxi_title"), S.taxiSheet()); },
    taxiDest: function (el) { state.taxiDest = el.dataset.id; K.persist(); refreshSheet(); K.render(); },
    taxiCard: function () { show("taxiCard", t("taxi_show"), S.taxiCardSheet()); },
    taxiSpeak: function (el) { window.speakKo(el.dataset.ko); },

    route: function (el) {
      const id = el.dataset.id;
      window.setOpenRoute(window.getOpenRoute() === id ? null : id);
      K.render();
    },

    goEat: function () { K.setTab("eat"); closeSheet(); },
    goBook: function () { K.setTab("eat"); closeSheet(); },
    goWallet: function () { K.setTab("wallet"); closeSheet(); },
    goHelp: function () { K.setTab("help"); closeSheet(); },
    backHome: function () { K.setTab("home"); },
    goMove: function () { K.setTab("move"); closeSheet(); },
    tripGo: function (el) { K.setTripPill(el.dataset.pill || "flights"); closeSheet(); },

    filter: function (el) { K.setFilter(el.dataset.f); K.render(); },

    spot: function (el) {
      const s = D.spots.filter(function (x) { return x.id === el.dataset.id; })[0];
      show("spot", s ? L(s.name) : t("spots_title"), S.spotSheet(el.dataset.id), el.dataset.id);
    },

    restaurant: function (el) {
      const r = K.cart.rest(el.dataset.id);
      show("restaurant", r ? L(r.name) : t("del_title"), S.restaurantSheet(el.dataset.id), el.dataset.id);
    },
    qtyAdd: function (el) { addItem(sheetArg || (state.cart && state.cart.restId), el.dataset.mid); },
    qtyMinus: function (el) { minusItem(el.dataset.mid); },
    cartKeep: function () { pendingAdd = null; closeSheet(); show("cart", t("cart_title"), S.cartSheet()); },
    cartNew: function () {
      if (pendingAdd) {
        state.cart = { restId: pendingAdd.rid, items: {} };
        state.cart.items[pendingAdd.mid] = 1;
        const rid = pendingAdd.rid;
        pendingAdd = null;
        K.persist(); K.render();
        show("restaurant", t("del_title"), S.restaurantSheet(rid), rid);
      }
    },
    cartOpen: function () { show("cart", t("cart_title"), S.cartSheet()); },
    payOpen: function () { show("pay", t("pay_title"), S.paySheet()); },
    payMethod: function (el) { S.setPayMethod(el.dataset.v); refreshSheet(); },
    payNow: function (el) {
      const total = cartTotal();
      const rid = state.cart ? state.cart.restId : null;
      const items = state.cart ? Object.assign({}, state.cart.items) : {};
      el.disabled = true;
      el.textContent = t("paying");
      setTimeout(function () {
        state.order = { no: orderNo(), placedAt: Date.now(), restId: rid, total: total, items: items };
        state.cart = null;
        K.persist(); K.render();
        show("order", t("order_ok"), S.orderSheet());
        toast(t("order_ok"));
      }, 900);
    },

    book: function (el) { S.setBookId(el.dataset.id); show("booking", t("res_title"), S.bookingSheet(el.dataset.id), el.dataset.id); },
    bookDate: function (el) { S.setBookDate(el.dataset.v); refreshSheet(); },
    bookTime: function (el) { S.setBookTime(el.dataset.v); refreshSheet(); },
    bookParty: function (el) { S.addParty(Number(el.dataset.v)); refreshSheet(); },
    bookConfirm: function () {
      const sel = S.getBook();
      const b = D.bookings.filter(function (x) { return x.id === sel.id; })[0];
      if (!b) return;
      const booking = {
        id: b.id, code: code6(), name: b.name, date: sel.date, time: sel.time,
        party: sel.party, price: b.price * sel.party, palette: b.palette, motif: b.motif,
        client: (window.AUTH && window.AUTH.isLoggedIn()) ? window.AUTH.clientName() : ""
      };
      state.bookings.push(booking);
      K.persist(); K.render();
      show("bookingDone", t("res_done"), S.bookingDoneSheet(booking));
      toast(t("res_done"));
    },

    dish: function (el) { show("dish", t("dishes_title"), S.dishSheet(Number(el.dataset.idx))); },
    phrases: function () { show("phrases", t("phrases_title"), S.phrasesSheet()); },
    speak: function (el) { window.speakKo(el.dataset.ko); },
    allergy: function () { show("allergy", t("allergy_card"), S.allergySheet()); },

    addStop: function () { show("addStop", t("add_stop"), S.addStopSheet()); },
    addDay: function (el) { S.setAddDay(Number(el.dataset.d)); refreshSheet(); },
    addSpot: function (el) {
      const id = el.dataset.id, day = Number(el.dataset.day);
      const s = D.spots.filter(function (x) { return x.id === id; })[0];
      if (!s) return;
      const times = ["09:30", "12:00", "15:00", "18:00"];
      const count = state.plan.filter(function (p) { return p.day === day; }).length;
      state.plan.push({
        id: "u" + Date.now() + Math.floor(Math.random() * 99), day: day,
        time: el.dataset.time || times[count % 4], title: s.name.slice(), note: s.tagline.slice()
      });
      K.persist(); K.render(); closeSheet();
      toast(t("spot_added", { d: day }));
    },
    stopToggle: function (el) {
      const id = el.dataset.id;
      if (state.done[id]) delete state.done[id]; else state.done[id] = true;
      K.persist(); K.render();
    },
    stopRemove: function (el) {
      state.plan = state.plan.filter(function (p) { return p.id !== el.dataset.id; });
      delete state.done[el.dataset.id];
      K.persist(); K.render(); toast(t("plan_removed"));
    },

    addReceipt: function () {
      const store = ($("rcStore") && $("rcStore").value || "").trim();
      const amt = Number((($("rcAmt") && $("rcAmt").value) || "").replace(/[^0-9]/g, ""));
      if (!store || !amt) { toast(t("tax_none")); return; }
      state.receipts.push({ id: "r" + Date.now(), store: store, amount: amt });
      K.persist(); K.render(); toast(t("toast_added"));
    },
    delReceipt: function (el) {
      state.receipts = state.receipts.filter(function (r) { return r.id !== el.dataset.id; });
      K.persist(); K.render();
    },

    locShow: function () { show("loc", t("loc_title"), S.locationSheet()); },
    locSpeak: function () {
      const d = D.taxiDests.filter(function (x) { return x.id === state.taxiDest; })[0] || D.taxiDests[0];
      window.speakKo(d.ko);
    },
    locUpdate: function () {
      if (!navigator.geolocation) { toast(t("loc_denied")); return; }
      toast(t("loc_updating"));
      navigator.geolocation.getCurrentPosition(function (pos) {
        state.loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        K.persist();
        toast(t("loc_updated"));
      }, function () { toast(t("loc_denied")); }, { timeout: 6000, maximumAge: 60000 });
    },
    chat1330: function () { show("help1330", "1330", S.call1330Sheet()); },

    fxQuick: function (el) { state.fxKrw = Number(el.dataset.v); K.persist(); K.render(); },
    fxSwap: function () {
      const codes = D.currencies.map(function (c) { return c.code; });
      const i = codes.indexOf(state.fxCur);
      state.fxCur = codes[(i + 1) % codes.length];
      K.persist(); K.render();
    },

    aiAddSpot: function (el) {
      const id = el.dataset.id, day = Number(el.dataset.day);
      const s = D.spots.filter(function (x) { return x.id === id; })[0];
      if (!s) return;
      state.plan.push({
        id: "a" + Date.now() + Math.floor(Math.random() * 99), day: day,
        time: el.dataset.time || "10:00", title: s.name.slice(), note: s.tagline.slice()
      });
      K.persist(); K.render();
      toast(t("ai_added"));
    },

    closeSheet: function () { closeSheet(); sheetKind = null; sheetArg = null; }
  };

  /* Trip & Stay actions live in views-trip.js and are merged in here. */
  Object.assign(ACTIONS, window.TRIP_ACTS || {});

  document.addEventListener("click", function (e) {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const act = el.dataset.act;
    if (!Object.prototype.hasOwnProperty.call(ACTIONS, act)) return;
    e.preventDefault();
    ACTIONS[act](el);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && K.sheetIsOpen()) closeSheet();
  });

  /* ---------- live inputs ---------- */
  document.addEventListener("input", function (e) {
    const id = e.target.id;
    if (id === "fxKrw") {
      const v = Number(e.target.value.replace(/[^0-9]/g, "")) || 0;
      state.fxKrw = v;
      const c = K.curByCode(state.fxCur);
      const out = $("fxOut");
      if (out) out.value = (v / c.rate).toLocaleString("en-US", { minimumFractionDigits: c.dec, maximumFractionDigits: c.dec });
      K.persist();
    } else if (id === "fxOut") {
      const c = K.curByCode(state.fxCur);
      const v = Number(e.target.value.replace(/[^0-9.]/g, "")) || 0;
      state.fxKrw = Math.round(v * c.rate);
      const krw = $("fxKrw");
      if (krw) krw.value = nf(state.fxKrw);
      K.persist();
    } else if (id === "taxAmt") {
      const v = Number(e.target.value.replace(/[^0-9]/g, "")) || 0;
      K.setTaxAmt(v);
      const r = K.taxRefund(v);
      const out = $("taxOut");
      if (out) out.textContent = won(r.refund);
      const vat = $("taxVat");
      if (vat) vat.textContent = won(r.vat);
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target.id === "fxCur") {
      state.fxCur = e.target.value;
      K.persist(); K.render();
    }
  });

  /* ---------- order progress ticker ---------- */
  let lastStep = -1, announced = false;
  setInterval(function () {
    if (!state.order) { lastStep = -1; announced = false; return; }
    const s = K.cart.orderStep();
    if (s !== lastStep) {
      lastStep = s;
      if (state.tab === "eat" && !K.sheetIsOpen()) K.render();
      if (s === 3 && !announced) { announced = true; toast(t("order_s4")); }
    }
  }, 1500);

  /* ---------- boot ---------- */
  K.applyChrome();
  K.render();

  // currency select in the home view is rendered per view; keep the label honest after a language change
  const origRender = K.render;
  window.KP.render = function () {
    origRender();
    if (window.renderAI) window.renderAI();
  };
})();
