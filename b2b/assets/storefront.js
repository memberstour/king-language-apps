/* Korea Pass B2B — white-label partner storefront (store.html?p=partnerId).
   Reads the shared localStorage ERP store (same origin): partner brand, linked products and margins.
   A booking here creates an OMS order that keeps HQ supply (정산) and partner margin (수익) apart. */
(function () {
  "use strict";
  const ST = window.B2B_STORE, SC = window.B2B_SUPPLY;
  const root = document.getElementById("wlRoot");
  const pid = (String(new URLSearchParams(location.search).get("p") || "")).trim();
  const CH_EMOJI = { inbound: "🌏", domestic: "🇰🇷", outbound: "✈️" };

  let p = null, store = null;
  let cur = null;   /* { pr, link, calc } — product being booked */
  let last = null;  /* last created order → success panel */

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function won(n) { return ST.won(n); }
  function isoToday() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function linkedItems() {
    const db = ST.load();
    return SC.catalog(db).filter(function (pr) { return !!SC.linkOf(p, pr.id); });
  }
  function cover(pr) {
    const src = String(pr.image).indexOf("data:") === 0 ? pr.image : "../korea/" + pr.image;
    return '<img src="' + esc(src) + '" alt="">';
  }
  function defaultDate(pr) {
    const today = isoToday();
    const ds = (pr.departures || []).filter(function (d) { return d >= today; }).sort();
    return ds[0] || ST.iso(7);
  }

  function headHTML(brand, tagline) {
    const initial = String(brand || "S").trim().charAt(0) || "S";
    return '<header class="wl-head"><div class="wl-head-in">' +
      '<span class="wl-logo" aria-hidden="true">' + esc(initial) + "</span>" +
      '<div class="wl-brand"><b>' + esc(brand) + "</b>" + (tagline ? "<i>" + esc(tagline) + "</i>" : "") + "</div>" +
      '<span class="wl-powered">KOREA PASS B2B · 제휴 스토어</span>' +
      "</div></header>";
  }
  function stateHTML(icon, title, msg, brand, tagline) {
    return '<div class="wl-wrap">' + headHTML(brand || "Korea Pass B2B", "") +
      '<main class="wl-main"><div class="wl-state"><div class="wl-state-ic">' + icon + "</div><h1>" + esc(title) + "</h1><p>" + esc(msg) + "</p></div></main></div>";
  }

  function doneHTML(o) {
    return '<div class="wl-done" id="wlDone">' +
      '<h2><span class="wl-done-ic">✓</span>예약이 접수되었습니다</h2>' +
      '<div class="wl-done-sub"><b>' + esc(o.no) + "</b> · " + esc(o.title) + " · " + esc(o.customer) + " · " + o.pax + "인 · " + esc(o.dateISO) + " 이용</div>" +
      '<div class="wl-break">' +
        "<div><span>고객 결제가</span><b>" + won(o.retail) + "</b></div>" +
        "<div><span>본사 공급가 (정산)</span><b>" + won(o.wholesale) + "</b></div>" +
        '<div><span>파트너 마진 (수익)</span><b class="wl-teal">' + won(o.margin) + "</b></div>" +
      "</div>" +
      '<div class="wl-done-row"><button class="wl-btn-line" type="button" data-wlclose="1">계속 둘러보기</button>' +
        '<a class="wl-btn-line" href="./" target="_blank" rel="noopener">B2B 파트너 포털 열기 ↗</a></div>' +
      '<p class="wl-note">이 예약은 Korea Pass B2B OMS에 자동 접수되었습니다 · 프로토타입 데모(실제 결제 없음)</p>' +
      "</div>";
  }

  function cardHTML(pr) {
    const link = SC.linkOf(p, pr.id);
    const c = SC.calc(pr, link);
    const m = SC.metrics(pr);
    const days = pr.days || 1;
    return '<article class="wl-card" data-wlp="' + esc(pr.id) + '">' +
      '<div class="wl-cover">' + (pr.image ? cover(pr) : esc(CH_EMOJI[pr.channel] || "🧳")) + "</div>" +
      '<div class="wl-body">' +
        '<div class="wl-tags">' + (m.hot ? '<span class="wl-tag hot">🔥 인기</span>' : "") +
          '<span class="wl-tag">' + esc(days + "일" + (days > 1 ? " " + (days - 1) + "박" : "0박")) + "</span>" +
          (pr.badges || []).slice(0, 2).map(function (b) { return '<span class="wl-tag">' + esc(b) + "</span>"; }).join("") + "</div>" +
        '<div class="wl-title">' + esc(pr.titleKo) + "</div>" +
        '<p class="wl-desc">' + esc(pr.descKo || pr.titleEn || "") + "</p>" +
        '<div class="wl-meta"><span>📍 ' + esc(pr.region || "-") + "</span>" + (pr.route ? "<span>🧭 " + esc(pr.route) + "</span>" : "") + "</div>" +
        '<div class="wl-foot"><div class="wl-price"><span>1인 판매가 (부가세 포함)</span><b>' + won(c.sell) + "</b></div>" +
          '<button class="wl-book" type="button" data-wlbook="' + esc(pr.id) + '">예약하기</button></div>' +
      "</div></article>";
  }

  function modalHTML() {
    if (!cur) return "";
    const pr = cur.pr, c = cur.calc;
    return '<div class="wl-modal" id="wlModal"><div class="wl-backdrop" data-wlclose="1"></div>' +
      '<div class="wl-sheet" role="dialog" aria-modal="true" aria-label="예약">' +
      '<button class="wl-x" type="button" data-wlclose="1" aria-label="닫기">✕</button>' +
      "<h3>" + esc(pr.titleKo) + "</h3>" +
      '<div class="wl-sheet-sub">' + esc(pr.region || "") + " · " + (pr.days || 1) + "일 · 1인 " + won(c.sell) + "</div>" +
      '<label class="wl-field"><span>예약자 이름</span><input id="wlName" type="text" autocomplete="name" placeholder="예) 홍길동"></label>' +
      '<div class="wl-row2">' +
        '<label class="wl-field"><span>인원</span><input id="wlPax" type="number" min="1" max="30" inputmode="numeric" value="2"></label>' +
        '<label class="wl-field"><span>이용일</span><input id="wlDate" type="date" value="' + esc(defaultDate(pr)) + '"></label>' +
      "</div>" +
      '<label class="wl-field"><span>요청사항 (선택)</span><input id="wlNote" type="text" placeholder="예) 공항 픽업 요청"></label>' +
      '<div class="wl-sum"><span>1인 판매가</span><b>' + won(c.sell) + "</b></div>" +
      '<div class="wl-total"><span>합계</span><b id="wlTotal">' + won(c.sell * 2) + "</b></div>" +
      '<div class="wl-err" id="wlErr"></div>' +
      '<button class="wl-book" type="button" id="wlGo" data-wlgo="1">예약 확정 · <span id="wlGoTxt">' + won(c.sell * 2) + "</span></button>" +
      '<p class="wl-note">프로토타입 데모입니다 · 실제 결제가 이뤄지지 않습니다</p>' +
      "</div></div>";
  }

  function refreshTotal() {
    if (!cur) return;
    const el = document.getElementById("wlPax");
    const pax = Math.max(1, Math.min(30, Math.floor(Number((el && el.value) || 1) || 1)));
    const total = cur.calc.sell * pax;
    const tEl = document.getElementById("wlTotal"); if (tEl) tEl.textContent = won(total);
    const gEl = document.getElementById("wlGoTxt"); if (gEl) gEl.textContent = won(total);
  }

  function render() {
    const db = ST.load();
    p = pid ? ST.partnerById(pid) : null;
    if (!p) {
      document.title = "스토어를 찾을 수 없음 · Korea Pass B2B";
      root.innerHTML = stateHTML("🔍", "스토어를 찾을 수 없습니다", "파트너 전용 링크가 올바르지 않거나 삭제된 스토어입니다.", "Korea Pass B2B");
      return;
    }
    store = SC.storeOf(p);
    if (p.status !== "approved") {
      document.title = "준비 중 · " + (store.brand || p.company);
      root.innerHTML = stateHTML("🔒", "본사 KYB 승인 후 스토어가 열립니다", "입점 심사(KYB)가 완료되면 이 링크로 판매를 시작할 수 있습니다.", store.brand || p.company, store.tagline);
      return;
    }
    document.documentElement.style.setProperty("--wl", store.color);
    document.title = (store.brand || p.company) + " · 예약 스토어";
    const list = linkedItems();
    root.innerHTML = '<div class="wl-wrap">' +
      headHTML(store.brand || p.company, store.tagline) +
      '<main class="wl-main">' +
      (last ? doneHTML(last) : "") +
      '<section class="wl-hero"><div class="wl-hero-t">' +
        "<h1>" + esc(store.brand || p.company) + " 공식 예약 스토어</h1>" +
        "<p>Korea Pass 본사 승인 상품을 " + esc(store.brand || p.company) + " 브랜드 가격으로 바로 예약하세요. 예약·바우처·정산은 Korea Pass B2B ERP가 처리합니다.</p>" +
        '</div><span class="wl-hero-tag">✔ 본사 승인 상품 · 실시간 동기화</span></section>' +
      (list.length
        ? '<div class="wl-grid" id="wlGrid">' + list.map(cardHTML).join("") + "</div>"
        : '<div class="wl-state"><div class="wl-state-ic">🛍</div><h1>판매 준비 중입니다</h1><p>파트너가 본사 승인 상품을 아직 스토어에 연동하지 않았습니다. 잠시 후 다시 확인해 주세요.</p></div>') +
      '<p class="wl-foot-note">' + esc(store.brand || p.company) + " × MEMBERSTOUR · Korea Pass B2B 화이트라벨 스토어 · 샘플 데이터, 실제 결제 없음</p>" +
      "</main></div>" + modalHTML();
  }

  function submitBooking() {
    if (!cur) return;
    const name = String((document.getElementById("wlName") || {}).value || "").trim();
    const pax = Math.max(1, Math.min(30, Math.floor(Number((document.getElementById("wlPax") || {}).value) || 1)));
    const date = (document.getElementById("wlDate") || {}).value || defaultDate(cur.pr);
    const note = String((document.getElementById("wlNote") || {}).value || "").trim();
    const err = document.getElementById("wlErr");
    if (!name) { if (err) err.textContent = "예약자 이름을 입력해 주세요."; return; }
    if (!date) { if (err) err.textContent = "이용일을 선택해 주세요."; return; }
    const db = ST.load();
    /* re-validate right before writing: partner approved, product still live & linked */
    const pp = ST.partnerById(pid);
    if (!pp || pp.status !== "approved") { cur = null; render(); return; }
    const pr = ST.productById(cur.pr.id);
    const link = pr ? SC.linkOf(pp, pr.id) : null;
    const live = !!(pr && pr.status === "approved" && SC.partnerApproved(pr.partnerId));
    if (!pr || !link || !live) { if (err) err.textContent = "이 상품은 현재 예약할 수 없습니다. 본사 승인 상태를 확인해 주세요."; return; }
    const c = SC.calc(pr, link, db);
    const st = SC.storeOf(pp);
    const order = {
      id: ST.nextId("o"), no: ST.docNo(),
      partnerId: pp.id, resellerId: pp.id, supplierId: pr.partnerId || null,
      productId: pr.id, channel: pr.channel, source: "whitelabel", store: st.brand || pp.company,
      title: pr.titleKo, customer: name, pax: pax, dateISO: date,
      passport: "-", flight: "-", requests: note,
      unitSupply: c.sup, unitSell: c.sell, unitMargin: c.sell - c.sup,
      retail: c.sell * pax, wholesale: c.sup * pax, margin: (c.sell - c.sup) * pax,
      cost: (Number(pr.cost) || 0) * pax,
      status: "new", driver: "", guide: "", settled: false, createdAt: Date.now()
    };
    db.orders.push(order);
    /* ① 예약 접수 → 고객·판매사·파트너사 알림 3종 자동 적재 */
    if (window.B2B_NOTIFY) window.B2B_NOTIFY.fire("booked", order, { source: "store" });
    last = order;
    cur = null;
    ST.save();
    render();
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  document.addEventListener("click", function (e) {
    const el = e.target && e.target.closest ? e.target.closest("[data-wlbook],[data-wlclose],[data-wlgo]") : null;
    if (!el) return;
    e.preventDefault();
    if (el.hasAttribute("data-wlbook")) {
      const pr = ST.productById(el.getAttribute("data-wlbook"));
      const link = pr && p && SC.linkOf(p, pr.id);
      if (!pr || !link) return;
      cur = { pr: pr, link: link, calc: SC.calc(pr, link) };
      last = null;
      render();
      return;
    }
    if (el.hasAttribute("data-wlgo")) { submitBooking(); return; }
    if (el.hasAttribute("data-wlclose")) {
      if (cur) { cur = null; render(); }
      else if (last) { last = null; render(); }
    }
  });
  document.addEventListener("input", function (e) {
    if (e.target && e.target.id === "wlPax") refreshTotal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && cur) { cur = null; render(); }
  });
  window.addEventListener("storage", function (e) {
    if (!e || !e.key || e.key === ST.KEY) { ST.reload(); if (!cur) render(); }
  });
  document.addEventListener("koreapass-b2b-changed", function () { ST.reload(); if (!cur) render(); });

  ST.load();
  render();
})();
