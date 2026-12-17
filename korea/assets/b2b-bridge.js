/* Korea Pass B2B bridge — live link between the partner ERP (/b2b/) and the traveller screens.
   1) injects APPROVED partner products (and only those) into the storefront product lists
   2) mirrors consumer bookings into the ERP order book (OMS)
   Runs after all Korea Pass scripts; safe no-op when nothing is stored yet. */
(function () {
  "use strict";
  const KEY = "koreapass.b2b.v1";
  const PALETTES = [
    ["#0B1B3B", "#3E5FA8", "#DCE6F8"], ["#0E4B72", "#3E93BE", "#CDEAF4"],
    ["#1F5E4C", "#4E9C82", "#E4F3EA"], ["#7A2F55", "#C46A96", "#F7DDE8"],
    ["#5A3A26", "#A7754E", "#F0DFC8"]
  ];

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || "null") || {}; } catch (e) { return {}; }
  }
  function db() { const d = read(); d.partners = d.partners || []; d.products = d.products || []; return d; }
  function partnerApproved(id) {
    const p = db().partners.filter(function (x) { return x.id === id; })[0];
    return p && p.status === "approved" ? p : null;
  }

  /* ---- conversion: canonical product → consumer shapes ---- */
  function depLabel(p) {
    return (p.departures && p.departures.length) ? "출발일 " + p.departures.length + "회 · 사전 예약" : "매일 출발";
  }
  function commonOf(p) {
    return {
      b2b: true, partnerId: p.partnerId,
      days: p.days || 1, nights: p.nights || 0,
      palette: PALETTES[(String(p.id).length + String(p.titleKo || "").length) % PALETTES.length],
      motif: ["city", "wave", "mountain", "gate"][(p.titleKo || "x").charCodeAt(0) % 4]
    };
  }
  function toModeTour(p) { /* domestic & outbound list shape */
    const c = commonOf(p);
    return Object.assign(c, {
      id: p.id, region: p.region || "파트너", themes: ["파트너"],
      title: p.titleKo, sub: p.descKo || p.titleEn || "",
      route: p.route || p.region || "", dep: depLabel(p),
      badges: (p.badges || []).slice(0, 3), price: p.retail,
      inc: [], exc: [],
      hl: (p.itin || []).map(function (d) { return d.c; }),
      notes: [],
      itin: { days: (p.itin || []).map(function (d) {
        return { c: d.c, h: d.h || "", tr: "van",
          rows: (d.rows || []).map(function (r) { return [r[0], r[1], r[2], Number(r[3]) || 0]; }) };
      }) }
    });
  }
  function toInboundTour(p) { /* v5 TOUR_DATA shape (multi-language arrays) */
    const c = commonOf(p);
    return Object.assign(c, {
      id: p.id, theme: "culture", dur: ["nation"], markets: ["all"], glangs: ["EN"],
      price: p.retail, notes: ["invoice"],
      name: [p.titleKo, p.titleEn || p.titleKo], tag: [p.descKo || "", p.descEn || ""],
      route: [p.route || ""], hl: [[p.descKo || p.titleKo]],
      itin: { days: (p.itin || []).map(function (d) {
        return { c: [d.c], h: d.h || "", tr: "van",
          rows: (d.rows || []).map(function (r) { return [r[0], r[1], r[2], ""]; }),
          inc: [], exc: [] };
      }) },
      custom: true
    });
  }
  function toStay(p) { /* domestic stays / outbound hotels shape */
    const c = commonOf(p);
    return Object.assign(c, {
      id: p.id, name: p.titleKo, area: p.region || "파트너", type: "파트너 숙소",
      price: p.retail, unit: "1박 (2인)", rating: "8.8",
      tags: (p.badges || []).slice(0, 3), note: p.descKo || ""
    });
  }
  function toTransportGroup(list, catIds, title, note) { /* domestic transports group */
    const items = list.filter(function (p) { return catIds.indexOf(p.category) >= 0; });
    if (!items.length) return null;
    return {
      id: "b2b_partner", name: title, sub: "파트너 입점 상품 — B2B 포털에서 승인", icon: "users", tone: "violet",
      note: note, b2b: true,
      routes: items.map(function (p) {
        return { id: p.id, label: p.titleKo, sub: (p.descKo || "").slice(0, 40) || p.region || "", price: p.retail, times: ["09:00", "13:00", "18:00"], b2b: true };
      })
    };
  }

  /* ---- inject / remove ---- */
  function injectList(arr, approved, conv) {
    if (!arr) return;
    /* remove injected entries that are no longer approved */
    for (let i = arr.length - 1; i >= 0; i--) {
      if (arr[i] && arr[i].b2b) {
        const still = approved.some(function (p) { return p.id === arr[i].id; });
        if (!still) arr.splice(i, 1);
      }
    }
    approved.forEach(function (p) {
      if (arr.some(function (x) { return x && x.id === p.id; })) return;
      arr.unshift(conv(p));
    });
  }
  function inject() {
    const approved = db().products.filter(function (p) { return p.status === "approved" && partnerApproved(p.partnerId); });
    const MD = window.MODE_DATA || {};
    const dom = MD.domestic || {}, out = MD.outbound || {};
    const TD = window.TOUR_DATA;

    injectList(dom.tours, approved.filter(function (p) { return p.channel === "domestic" && p.category === "tour"; }), toModeTour);
    injectList(out.tours, approved.filter(function (p) { return p.channel === "outbound" && p.category === "tour"; }), toModeTour);
    injectList(dom.stays, approved.filter(function (p) { return p.channel === "domestic" && p.category === "stay"; }), toStay);
    injectList(out.hotels, approved.filter(function (p) { return p.channel === "outbound" && p.category === "stay"; }), toStay);

    /* domestic partner services (car / guide / ticket) appear as a partner group in 교통 */
    if (dom.transports) {
      for (let i = dom.transports.length - 1; i >= 0; i--) if (dom.transports[i] && dom.transports[i].b2b) dom.transports.splice(i, 1);
      const g = toTransportGroup(approved.filter(function (p) { return p.channel === "domestic"; }), ["car", "guide", "ticket"], "파트너 차량 · 가이드 · 티켓", "B2B 포털에서 승인된 파트너 상품입니다");
      if (g) dom.transports.push(g);
    }
    if (TD && TD.tours) {
      injectList(TD.tours, approved.filter(function (p) { return p.channel === "inbound" && p.category === "tour"; }), toInboundTour);
    }
  }

  /* ---- mirror consumer bookings into the ERP order book ---- */
  function dLblToISO(lbl) {
    const m = String(lbl || "").match(/(\d+)월\s*(\d+)일/);
    if (!m) return null;
    const now = new Date();
    let d = new Date(now.getFullYear(), Number(m[1]) - 1, Number(m[2]));
    if (d < new Date(now.getFullYear(), now.getMonth(), now.getDate())) d = new Date(now.getFullYear() + 1, Number(m[1]) - 1, Number(m[2]));
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function paxOf(item) {
    const meta = item.meta || [];
    for (let i = 0; i < meta.length; i++) {
      const m = String(meta[i][1] || "").match(/(\d+)/);
      if (meta[i][0] === "인원" || meta[i][0] === "수량") return Number(m ? m[1] : 1) || 1;
    }
    return 1;
  }
  function dateOf(item) {
    const meta = item.meta || [];
    for (let i = 0; i < meta.length; i++) {
      if (["이용일", "출발일", "체크인"].indexOf(meta[i][0]) >= 0) return dLblToISO(meta[i][1]);
    }
    return null;
  }
  function mirrorBooking(item, channel) {
    const d = db();
    if (!d.products) return;
    const pr = d.products.filter(function (p) { return p.status === "approved" && (p.titleKo === item.title || p.id === item.b2bId); })[0];
    const pt = pr ? d.partners.filter(function (x) { return x.id === pr.partnerId; })[0] : null;
    d.orders = d.orders || [];
    const pax = paxOf(item);
    const wholesale = pr ? pr.wholesale * pax : Math.round((item.amount || 0) * 0.8);
    const no = "MT-" + new Date().getFullYear() + "-" + String(400 + d.orders.length);
    d.orders.push({
      id: "o" + Date.now() + Math.floor(Math.random() * 90),
      no: no, partnerId: pr ? pr.partnerId : null, productId: pr ? pr.id : null,
      channel: channel, source: "app", title: item.title,
      customer: item.client || "", pax: pax, dateISO: dateOf(item) || "",
      passport: item.b2bPassport || "", flight: "", requests: (item.sub || "").slice(0, 60),
      retail: item.amount || 0, wholesale: wholesale, cost: pr ? pr.cost * pax : Math.round(wholesale * 0.7),
      status: "new", driver: "", guide: "", settled: false
    });
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
  }

  /* ---- boot ---- */
  inject();
  window.addEventListener("storage", function (e) {
    if (!e || !e.key || e.key === KEY) {
      inject();
      if (window.KP && typeof KP.render === "function") KP.render();
    }
  });
  window.B2B_BRIDGE = { inject: inject, mirrorBooking: mirrorBooking };
})();
