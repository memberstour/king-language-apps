/* Korea Pass — Home & Move views. */
(function () {
  "use strict";
  const K = window.KP;
  const state = K.state, t = K.t, L = K.L, nf = K.nf, won = K.won, money = K.money,
    esc = K.esc, ic = K.ic, sceneSVG = K.sceneSVG, D = K.D;

  let openRoute = null;

  function nextStop() {
    const open = state.plan.filter(function (p) { return !state.done[p.id]; });
    return open[0] || state.plan[0];
  }

  function fxRateLine() {
    const c = K.curByCode(state.fxCur);
    if (c.code === "JPY") return t("fx_rate_dyn", { c: "100 JPY", r: nf(c.rate * 100) });
    return t("fx_rate_dyn", { c: "1 " + c.code, r: nf(c.rate) });
  }
  /* ---------------- HOME ---------------- */
  function homeView() {
    const c = K.curByCode(state.fxCur);
    const outVal = (state.fxKrw / c.rate);
    const nx = nextStop();
    const tiles = [
      { act: "openInterp", ic: "globe", cls: "navy", n: "interp_tile", d: "interp_tile_d" },
      { act: "tripGo", pill: "flights", ic: "plane", cls: "coral", n: "tile_flights", d: "tile_flights_d" },
      { act: "tripGo", pill: "stays", ic: "bed", cls: "amber", n: "tile_stays", d: "tile_stays_d" },
      { act: "tripGo", pill: "cars", ic: "car", cls: "teal", n: "tile_cars", d: "tile_cars_d" },
      { act: "tripGo", pill: "guides", ic: "guide", cls: "violet", n: "tile_guides", d: "tile_guides_d" },
      { act: "tripGo", pill: "tours", ic: "tour", cls: "coral", n: "tile_tours", d: "tile_tours_d" },
      { act: "builderOpen", preset: "tours", theme: "medical", ic: "plus", cls: "navy", n: "tile_themepack", d: "tile_themepack_d" },
      { act: "esim", ic: "sim", cls: "coral", n: "tile_esim", d: "tile_esim_d" },
      { act: "goTopup", ic: "train", cls: "", n: "tile_tmoney", d: "tile_tmoney_d" },
      { act: "goEat", ic: "scooter", cls: "teal", n: "tile_delivery", d: "tile_delivery_d" },
      { act: "goBook", ic: "ticket", cls: "amber", n: "tile_booking", d: "tile_booking_d" },
      { act: "lensTile", ic: "camera", cls: "violet", n: "tile_translate", d: "tile_translate_d" },
      { act: "goWallet", ic: "receipt", cls: "", n: "tile_tax", d: "tile_tax_d" },
      { act: "tripGo", pill: "rail", ic: "train", cls: "teal", n: "tile_rail", d: "tile_rail_d" },
      { act: "goHelp", ic: "alert", cls: "coral", n: "tile_sos", d: "tile_sos_d" }
    ];

    const spots = D.spots.map(function (s) {
      return '<button class="spot" type="button" data-act="spot" data-id="' + s.id + '">' +
        '<span class="spot-scene">' + sceneSVG(s.palette, s.motif) +
        '<span class="spot-flag">' + esc(L(s.tag)) + "</span></span>" +
        '<span class="spot-body"><span class="spot-name">' + esc(L(s.name)) + "</span>" +
        '<span class="spot-tag">' + esc(L(s.tagline)) + "</span></span></button>";
    }).join("");

    return '<div class="view">' +
      '<div class="page-head"><h1>' + esc(t("home_greet")) + "</h1><p>" + esc(t("home_greet_sub")) + "</p></div>" +

      '<div class="hero">' +
        '<img class="hero-photo" src="assets/img/seoul.jpg" alt="서울 광화문" loading="eager" decoding="async" onerror="this.remove()">' +
        '<div class="hero-top"><span class="hero-kicker">' + esc(t("trip_kicker")) + "</span>" +
          '<span class="hero-badge"><i class="pip"></i>' + esc(t("trip_day")) + "</span></div>" +
        '<div class="hero-route" dir="ltr">ICN <span class="arrow">→</span> Seoul</div>' +
        '<div class="hero-sub">' + esc(t("trip_meta")) + "</div>" +
        '<div class="hero-stats">' +
          '<div class="hero-stat"><b>Seoul</b><span>' + esc(t("trip_stat_city")) + "</span></div>" +
          '<div class="hero-stat"><b>3°C</b><span>' + esc(t("trip_stat_weather")) + "</span></div>" +
          '<div class="hero-stat"><b>' + esc(nx ? nx.time : "—") + "</b><span>" + esc(t("trip_stat_next")) + "</span></div>" +
        "</div>" +
      "</div>" +

      /* AI trip builder — the same engine as the Tours tab */
      (window.aiBanner ? window.aiBanner() : "") +

      /* converter */
      '<div class="fx">' +
        '<div class="fx-head"><h3>' + esc(t("fx_title")) + '</h3>' +
          '<span class="auto">' + ic("globe", 11, 2) + esc(t("fx_auto")) + "</span></div>" +
        '<div class="fx-row">' +
          '<div class="fx-field"><label>' + esc(t("fx_pay")) + "</label>" +
            '<div class="fx-line"><span class="sym">₩</span>' +
            '<input id="fxKrw" inputmode="numeric" autocomplete="off" aria-label="' + esc(t("fx_pay")) + '" value="' + nf(state.fxKrw) + '"></div></div>' +
          '<button class="fx-swap" type="button" data-act="fxSwap" aria-label="Swap">' +
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h11l-3-3M17 17H6l3 3"/></svg></button>' +
          '<div class="fx-field"><label>' + esc(t("fx_get")) + "</label>" +
            '<div class="fx-line"><span class="sym">' + c.symbol + "</span>" +
            '<input id="fxOut" inputmode="decimal" autocomplete="off" aria-label="' + esc(t("fx_get")) + '" value="' + money(outVal, c).replace(c.symbol, "") + '"></div>' +
            '<select id="fxCur" aria-label="currency">' + D.currencies.map(function (x) {
              return '<option value="' + x.code + '"' + (x.code === c.code ? " selected" : "") + ">" + x.code + "</option>";
            }).join("") + "</select></div>" +
        "</div>" +
        '<div class="fx-chips">' + [10000, 50000, 100000, 500000].map(function (v) {
          return '<button class="chip' + (Number(state.fxKrw) === v ? " on" : "") + '" type="button" data-act="fxQuick" data-v="' + v + '">₩' + nf(v) + "</button>";
        }).join("") + "</div>" +
        '<div class="fx-rate">' + esc(fxRateLine()) + '</div><div class="fx-rate fx-fee">' + esc(t("fx_fee")) + "</div>" +
      "</div>" +

      /* quick tiles */
      '<section class="section"><div class="section-head"><div><h2>' + esc(t("quick_title")) + "</h2><p>" + esc(t("quick_sub")) + "</p></div></div>" +
        '<div class="tiles">' + tiles.map(function (x) {
          return '<button class="tile" type="button" data-act="' + x.act + '"' + (x.pill ? ' data-pill="' + x.pill + '"' : "") +
            (x.preset ? ' data-preset="' + x.preset + '"' : "") + (x.theme ? ' data-theme="' + x.theme + '"' : "") + ">" +
            '<span class="tile-ic ' + x.cls + '">' + ic(x.ic, 17) + "</span>" +
            '<span class="tile-name">' + esc(t(x.n)) + "</span>" +
            '<span class="tile-d">' + esc(t(x.d)) + "</span></button>";
        }).join("") + "</div></section>" +

      /* spots */
      '<section class="section"><div class="section-head"><div><h2>' + esc(t("spots_title")) + "</h2><p>" + esc(t("spots_sub")) + "</p></div></div>" +
        '<div class="hscroll">' + spots + "</div></section>" +

      /* next */
      (nx ? '<button class="next" type="button" data-act="goWallet">' +
        '<span class="next-ic">' + ic("clock", 19) + "</span>" +
        '<span class="next-body"><span class="next-k">' + esc(t("next_title")) + "</span>" +
        '<span class="next-t">' + esc(L(nx.title)) + "</span>" +
        '<span class="next-s">' + esc(t("day_l", { n: nx.day })) + " · " + esc(nx.time) + " · " + esc(L(nx.note)) + "</span></span>" +
        '<span class="next-go">' + ic("chevron", 18) + "</span></button>" : "") +

      '<div class="card tight" style="display:flex;gap:11px;align-items:center">' +
        '<span class="row-ic teal">' + ic("info", 17) + "</span>" +
        '<div class="row-body"><div class="row-t">' + esc(t("eti1_t")) + '</div><div class="row-s">' + esc(t("eti1_b")) + "</div></div></div>" +

      '<p class="tiny" style="text-align:center;padding:2px 0 4px">' + esc(t("foot_note")) + "</p>" +
      '<button class="adm-entry" type="button" data-act="goAdmin"><span class="adm-entry-ic">' + ic("shield", 15) + '</span>' +
        '<span class="adm-entry-t">' + esc(t("adm_go")) + '</span><span class="adm-entry-s">' + esc(t("adm_sub")) + '</span>' +
        '<span class="adm-entry-go">' + ic("chevron", 15) + '</span></button>' +
      '<a class="adm-entry" href="../b2b/" target="_blank" rel="noopener"><span class="adm-entry-ic">' + ic("users", 15) + '</span>' +
        '<span class="adm-entry-t">B2B 파트너 포털 · 통합 ERP</span><span class="adm-entry-s">입점 심사(KYB) · 상품 승인 · 다통화 정산</span>' +
        '<span class="adm-entry-go">' + ic("chevron", 15) + '</span></a>' +
      "</div>";
  }

  /* ---------------- MOVE ---------------- */
  function tmCard() {
    const rides = Math.max(0, Math.floor(state.balance / 1550));
    return '<div class="tm">' +
      '<div class="tm-top"><span class="tm-brand">T-money · Seoul</span><span class="tm-chip"></span></div>' +
      '<div class="tm-label">' + esc(t("tm_balance")) + "</div>" +
      '<div class="tm-balance">' + won(state.balance) + "</div>" +
      '<div class="tm-foot"><span>' + esc(t("tm_fare")) + "</span><span>" + rides + " " + esc(t("tm_rides")) + "</span></div>" +
      '<div class="tm-actions">' +
        '<button class="btn primary" type="button" data-act="topup">' + ic("plus", 16) + esc(t("tm_charge")) + "</button>" +
        '<button class="btn" type="button" data-act="ride">' + ic("qr", 16) + esc(t("tm_ride")) + "</button>" +
      "</div></div>" +
      (state.balance < 3000 ? '<div class="warn amber" style="margin-top:-6px">' + ic("alert", 16) + "<span>" + esc(t("tm_low")) + "</span></div>" : "");
  }

  function climateBlock() {
    const active = state.climate;
    let html = '<section class="section"><div class="section-head"><div><h2>' + esc(t("climate_title")) + "</h2><p>" + esc(t("climate_sub")) + "</p></div>" +
      (active ? '<span class="badge-ok">' + esc(t("climate_active")) + "</span>" : "") + "</div>";
    if (active) {
      html += '<div class="pass teal"><span class="pass-ic">' + ic("train", 19) + "</span>" +
        '<span class="pass-body"><span class="pass-t">' + esc(t("climate_days", { n: active.days })) + "</span>" +
        '<span class="pass-s">' + esc(t("climate_until", { d: active.until })) + "</span></span>" +
        '<span class="pass-end">' + esc(won(active.price)) + "</span></div>";
    }
    html += '<div class="rows">' + D.climate.map(function (x) {
      const on = active && active.days === x.days;
      return '<button class="row" type="button" data-act="climateBuy" data-days="' + x.days + '">' +
        '<span class="row-ic teal">' + ic("clock", 17) + "</span>" +
        '<span class="row-body"><span class="row-t">' + esc(t("climate_days", { n: x.days })) + "</span>" +
        '<span class="row-s">' + esc(t("climate_note")) + "</span></span>" +
        '<span class="row-end">' + won(x.price) + (on ? "<small>" + esc(t("climate_active")) + "</small>" : "<small>" + esc(t("climate_buy")) + "</small>") + "</span></button>";
    }).join("") + "</div></section>";
    return html;
  }

  function a2cBlock() {
    return '<section class="section"><div class="section-head"><div><h2>' + esc(t("a2c_title")) + "</h2><p>" + esc(t("a2c_sub")) + "</p></div></div>" +
      '<div class="rows">' + D.a2c.map(function (r) {
        const isTaxi = r.id === "taxi";
        return '<div class="row" style="align-items:flex-start">' +
          '<span class="route-line" style="background:' + r.color + ';width:34px;height:34px;border-radius:11px">' + ic(isTaxi ? "pin" : "train", 17) + "</span>" +
          '<span class="row-body"><span class="row-t">' + esc(L(r.name)) + "</span>" +
          '<span class="row-s">' + esc(L(r.badge)) + "</span>" +
          '<span class="row-s" style="margin-top:3px;color:#0F1728;font-weight:650">' + esc(r.time) + " · " + won(r.fare) + "</span></span>" +
          (isTaxi
            ? '<button class="btn btn-sm btn-ghost" type="button" data-act="taxi">' + esc(t("taxi_show")) + "</button>"
            : '<button class="btn btn-sm btn-primary" type="button" data-act="arexBuy" data-id="' + r.id + '" data-fare="' + r.fare + '" data-name="' + esc(L(r.name)) + '">' + esc(t("a2c_buy")) + "</button>") +
          "</div>";
      }).join("") + "</div></section>";
  }

  function taxiBlock() {
    const d = D.taxiDests.filter(function (x) { return x.id === state.taxiDest; })[0] || D.taxiDests[0];
    return '<section class="section"><div class="section-head"><div><h2>' + esc(t("taxi_title")) + "</h2><p>" + esc(t("taxi_sub")) + "</p></div></div>" +
      '<div class="card" style="display:flex;flex-direction:column;gap:11px">' +
        '<div class="field"><label>' + esc(t("taxi_dest")) + "</label>" +
          '<div style="display:flex;gap:6px;align-items:center">' +
            '<span class="row-ic coral" style="width:30px;height:30px">' + ic("pin", 15) + "</span>" +
            '<div style="min-width:0"><div style="font-size:12.6px;font-weight:750;color:#0B1B3B;line-height:1.3">' + esc(d.ko) + "</div>" +
            '<div class="tiny">' + esc(L(d.en)) + "</div></div></div></div>" +
        '<div class="two">' +
          '<div class="kv"><span>' + esc(t("taxi_est")) + "</span><b>" + won(d.fare) + "</b></div>" +
          '<div class="kv"><span>' + esc(t("route_time")) + "</span><b>" + esc(d.time) + "</b></div>" +
        "</div>" +
        '<button class="btn btn-primary btn-block" type="button" data-act="taxi">' + ic("pin", 16) + esc(t("taxi_show")) + "</button>" +
        '<p class="tiny">' + esc(t("taxi_note")) + "</p>" +
      "</div></section>";
  }

  function routesBlock() {
    return '<section class="section"><div class="section-head"><div><h2>' + esc(t("routes_title")) + "</h2><p>" + esc(t("routes_sub")) + "</p></div></div>" +
      '<div class="rows">' + D.routes.map(function (r) {
        const open = openRoute === r.id;
        const head = '<button class="route-head" type="button" data-act="route" data-id="' + r.id + '">' +
          '<span class="route-line" style="background:' + r.color + '">' + esc(r.line) + "</span>" +
          '<span class="row-body"><span class="row-t">' + esc(L(r.from)) + " → " + esc(L(r.to)) + "</span>" +
          '<span class="row-s">' + esc(L(r.mode)) + " · " + esc(r.time) + " · " + won(r.fare) + "</span></span>" +
          '<span class="chev" style="transform:rotate(' + (open ? 90 : 0) + 'deg);transition:transform .2s">' + ic("chevron", 16) + "</span></button>";
        const body = open ? '<div class="route-body"><div class="steps">' + r.steps.map(function (s, i) {
          return '<div class="step"><span class="step-dot"></span><div><div class="step-t">' + (i + 1) + ". " + esc(L(s)) + "</div>" +
            (i === 0 ? '<div class="step-s">' + esc(t("route_fare")) + " " + won(r.fare) + " · " + esc(t("route_transfers", { n: r.transfers })) + "</div>" : "") + "</div></div>";
        }).join("") + "</div></div>" : "";
        return '<div class="route">' + head + body + "</div>";
      }).join("") + "</div></section>";
  }

  function moveView() {
    return '<div class="view">' +
      '<div class="page-head"><h1>' + esc(t("move_title")) + "</h1><p>" + esc(t("move_sub")) + "</p></div>" +
      tmCard() +
      climateBlock() +
      a2cBlock() +
      taxiBlock() +
      routesBlock() +
      "</div>";
  }

  window.renderView = function (tab) {
    if (tab === "home") return homeView();
    if (tab === "trip" && window.tripView) return window.tripView();
    if (tab === "move") return moveView();
    if (tab === "eat" && window.eatView) return window.eatView();
    if (tab === "wallet" && window.walletView) return window.walletView();
    if (tab === "help" && window.helpView) return window.helpView();
    if (tab === "interp" && window.interpView) return window.interpView();
    if (tab === "admin" && window.adminView) return window.adminView();
    return homeView();
  };
  window.setOpenRoute = function (id) { openRoute = id; };
  window.getOpenRoute = function () { return openRoute; };
})();
