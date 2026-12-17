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
    /* HQ-direct listings (no partner) are approved as soon as the product is */
    if (!id) return { hq: true };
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
    /* rebuild the injected slice every time so edits (title / price / image) reach the storefront instantly */
    for (let i = arr.length - 1; i >= 0; i--) {
      if (arr[i] && arr[i].b2b) arr.splice(i, 1);
    }
    approved.forEach(function (p) {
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
    renderLive();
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

  /* ---- live channel banner (top of the traveller screens) ---- */
  const LIVE_CSS = [
    ".kp-live{flex:0 0 auto;background:linear-gradient(135deg,#111C38,#1B2F60 60%,#0B1B3B);color:#fff;padding:8px 12px 10px;border-bottom:1px solid rgba(255,255,255,.1);z-index:29}",
    ".kp-live-head{display:flex;align-items:center;gap:6px;font-size:9.6px;letter-spacing:.08em;text-transform:uppercase;color:#C9D6F2;margin-bottom:6px}",
    ".kp-live-head b{font-size:9.6px;font-weight:900;color:#fff;letter-spacing:.12em}",
    ".kp-live-dot{width:7px;height:7px;border-radius:50%;background:#FF4D4D;box-shadow:0 0 0 0 rgba(255,77,77,.7);animation:kpLivePulse 1.5s infinite;flex:0 0 auto}",
    "@keyframes kpLivePulse{70%{box-shadow:0 0 0 7px rgba(255,77,77,0)}100%{box-shadow:0 0 0 0 rgba(255,77,77,0)}}",
    ".kp-live-rail{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}",
    ".kp-live-rail::-webkit-scrollbar{display:none}",
    ".kp-live-c{display:flex;gap:8px;align-items:stretch;flex:0 0 auto;width:min(292px,86vw);text-align:left;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);border-radius:12px;padding:7px;color:#fff}",
    ".kp-live-c:active{transform:scale(.985)}",
    ".kp-live-th{position:relative;width:66px;height:50px;border-radius:8px;overflow:hidden;background:#0A142C;flex:0 0 auto;display:grid;place-items:center;font-size:18px}",
    ".kp-live-th img{width:100%;height:100%;object-fit:cover;display:block}",
    ".kp-live-badge{position:absolute;left:3px;top:3px;font-style:normal;font-size:7.6px;font-weight:900;letter-spacing:.04em;background:#E8112D;color:#fff;border-radius:999px;padding:1.5px 5px;line-height:1.25}",
    ".kp-live-badge.vod{background:#0A7F71}",
    ".kp-live-tx{min-width:0;display:flex;flex-direction:column;justify-content:center;gap:1px}",
    ".kp-live-tx b{font-size:11.4px;font-weight:800;letter-spacing:-.02em;line-height:1.25;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".kp-live-tx span{font-size:9.8px;color:#D6E1F7;line-height:1.3;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".kp-live-tx em{font-style:normal;font-size:10.4px;font-weight:850;color:#FFD166}",
    ".lp-live-sheet{display:flex;flex-direction:column;gap:10px}",
    ".lp-live-hero{position:relative;border-radius:14px;overflow:hidden;background:#0B1B3B}",
    ".lp-live-hero img{width:100%;height:190px;object-fit:cover;display:block}",
    ".lp-live-tag{position:absolute;left:10px;top:10px;font-style:normal;font-size:10px;font-weight:900;letter-spacing:.04em;background:#E8112D;color:#fff;border-radius:999px;padding:3px 8px}",
    ".lp-live-sheet h3{margin:0;font-size:17px;letter-spacing:-.02em;color:#0B1B3B}",
    ".lp-live-sheet p{margin:0;font-size:12.5px;color:#5A6684;line-height:1.55}",
    ".lp-live-deal{background:#E7F7F1;color:#0B7A5E;border-radius:10px;padding:9px 11px;font-size:12.5px;font-weight:750}",
    ".lp-live-price{display:flex;align-items:baseline;gap:8px}",
    ".lp-live-price b{font-size:19px;color:#0B1B3B}",
    ".lp-live-price span{font-size:11.5px;color:#5A6684}",
    ".lp-live-video{width:100%;border-radius:12px;background:#0B1B3B}",
    ".lp-live-go{display:block;text-align:center;text-decoration:none;background:linear-gradient(135deg,#FF5A57,#FF8A6B);color:#fff;font-weight:800;font-size:13px;border-radius:12px;padding:11px}",
    ".lp-live-note{margin:0;font-size:10.5px;color:#8A94AC;text-align:center}"
  ].join("");
  function ensureLiveStyle() {
    if (document.getElementById("kpLiveStyle")) return;
    const s = document.createElement("style");
    s.id = "kpLiveStyle";
    s.textContent = LIVE_CSS;
    document.head.appendChild(s);
  }
  function currentMode() {
    const app = document.getElementById("app");
    let m = (app && app.dataset.mode) || "";
    if (!m) { try { m = new URLSearchParams(location.search).get("mode") || ""; } catch (e) {} }
    return m || "inbound";
  }
  function liveOnAir() {
    const mode = currentMode();
    return db().products.filter(function (p) {
      const l = p.live;
      if (p.status !== "approved" || !partnerApproved(p.partnerId)) return false;
      if (!l || !l.approved || l.status === "standby") return false;
      return (p.channel || "domestic") === mode;
    });
  }
  function wonShort(n) { return "₩" + Math.round(Number(n) || 0).toLocaleString("en-US"); }
  function liveCardHTML(p) {
    const l = p.live || {};
    const img = String(p.image || "");
    const isVod = l.status === "vod";
    return '<button class="kp-live-c" type="button" data-kplive="' + String(p.id).replace(/[^a-zA-Z0-9_]/g, "") + '">' +
      '<span class="kp-live-th">' + (img ? '<img src="' + img.replace(/"/g, "&quot;") + '" alt="">' : "📡") +
      '<i class="kp-live-badge' + (isVod ? " vod" : "") + '">' + (isVod ? "🎬 VOD" : "🔴 LIVE") + "</i></span>" +
      '<span class="kp-live-tx"><b>' + escHTML(l.title || p.titleKo) + "</b>" +
      (l.deal ? "<span>" + escHTML(l.deal) + "</span>" : "") +
      "<em>" + wonShort(p.retail) + (l.status === "live" ? " · 지금 라이브" : " · 다시보기") + "</em></span></button>";
  }
  function escHTML(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function renderLive() {
    const items = liveOnAir();
    let bar = document.getElementById("kpLiveBar");
    if (!items.length) { if (bar && bar.parentNode) bar.parentNode.removeChild(bar); return; }
    ensureLiveStyle();
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "kpLiveBar";
      bar.className = "kp-live";
      bar.setAttribute("aria-label", "Korea Pass live deals");
      const anchor = document.getElementById("modebar") || document.getElementById("topbar");
      const host = document.getElementById("app") || document.body;
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(bar, anchor.nextSibling);
      else host.insertBefore(bar, host.firstChild);
    }
    bar.innerHTML = '<div class="kp-live-head"><i class="kp-live-dot"></i><b>LIVE</b><span>Korea Pass 라이브 특가</span></div>' +
      '<div class="kp-live-rail">' + items.map(liveCardHTML).join("") + "</div>";
  }
  function openLiveSheet(p) {
    const l = p.live || {};
    const img = String(p.image || "");
    const vsrc = l.video && l.video.data ? l.video.data : "";
    const html = '<div class="lp-live-sheet">' +
      (img ? '<div class="lp-live-hero"><img src="' + img.replace(/"/g, "&quot;") + '" alt=""><i class="lp-live-tag">' + (l.status === "vod" ? "🎬 VOD" : "🔴 LIVE") + "</i></div>" : "") +
      "<h3>" + escHTML(l.title || p.titleKo) + "</h3>" +
      (p.descKo ? "<p>" + escHTML(p.descKo) + "</p>" : "") +
      (l.deal ? '<div class="lp-live-deal">🎁 ' + escHTML(l.deal) + "</div>" : "") +
      '<div class="lp-live-price"><b>' + wonShort(p.retail) + "</b><span>" + escHTML(p.region || "") + (p.days ? " · " + p.days + "일" : "") + "</span></div>" +
      (vsrc ? '<video class="lp-live-video" src="' + vsrc.replace(/"/g, "&quot;") + '" controls playsinline></video>' : "") +
      (l.url ? '<a class="lp-live-go" href="' + escHTML(l.url) + '" target="_blank" rel="noopener">' + (l.status === "vod" ? "다시보기 열기" : "라이브 보기") + " ↗</a>" : "") +
      '<p class="lp-live-note">Korea Pass B2B 파트너 라이브 · 샘플 데이터, 실제 결제 없음</p>' +
      "</div>";
    if (window.KP && typeof KP.openSheet === "function") KP.openSheet(l.title || p.titleKo, html);
  }
  function openLive(id) {
    const p = db().products.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    const findCard = function () {
      const btns = Array.prototype.slice.call(document.querySelectorAll("[data-mact='tour']"));
      for (let i = 0; i < btns.length; i++) {
        const box = btns[i].closest("[class*='card']") || btns[i].parentNode;
        if (box && box.textContent && box.textContent.indexOf(p.titleKo) >= 0) return btns[i];
      }
      return null;
    };
    const hit = findCard();
    if (hit) { hit.click(); return; }
    const want = p.channel === "outbound" ? "o_tours" : p.channel === "domestic" ? "d_tours" : "";
    const tab = want ? Array.prototype.slice.call(document.querySelectorAll("[data-mact='tab']")).filter(function (t) { return t.dataset.tab === want; })[0] : null;
    if (tab) {
      tab.click();
      setTimeout(function () {
        const again = findCard();
        if (again) again.click(); else openLiveSheet(p);
      }, 200);
      return;
    }
    openLiveSheet(p);
  }
  document.addEventListener("click", function (e) {
    const el = e.target && e.target.closest ? e.target.closest("[data-kplive]") : null;
    if (!el) return;
    e.preventDefault();
    openLive(el.dataset.kplive);
  });
  document.addEventListener("click", function (e) {
    const el = e.target && e.target.closest ? e.target.closest("[data-mact='mode']") : null;
    if (!el) return;
    setTimeout(renderLive, 80);
  });

  /* ---- boot ---- */
  inject();
  window.addEventListener("storage", function (e) {
    if (!e || !e.key || e.key === KEY) {
      inject();
      if (window.KP && typeof KP.render === "function") KP.render();
    }
  });
  document.addEventListener("koreapass-b2b-changed", function () { inject(); });
  window.B2B_BRIDGE = { inject: inject, mirrorBooking: mirrorBooking, renderLive: renderLive };
})();
