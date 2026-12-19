/* Korea Pass B2B — B2E corporate closed-mall storefront (corp.html?c=corpId).
   Employee access gate → corporate policy check → flight / hotel / tour booking →
   corporate order stored in the shared ERP store (db.corpOrders) and synced to the B2B portal. */
(function () {
  "use strict";
  const ST = window.B2B_STORE, CORP = window.B2B_CORP;
  const root = document.getElementById("cpRoot");
  const cid = String(new URLSearchParams(location.search).get("c") || "").trim();
  const SKEY = "koreapass.corp.session.v1";

  let corp = null;
  let session = null;   /* { name, empId, employeeId, email, dept } */
  let tab = "all";      /* all | flight | hotel | tour */
  let scope = "all";    /* flight scope: all | 국내 | 국제 */
  let cur = null;       /* booking modal: { item } */
  let last = null;      /* last created corporate order → confirmation */

  const DEMO = {
    c_0001: { name: "김민준", empId: "A1024", dept: "개발" },
    c_0002: { name: "정우성", empId: "H2210", dept: "해외영업" }
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function won(n) { return ST.won(n); }
  function val(id) { const el = document.getElementById(id); return el ? String(el.value || "").trim() : ""; }
  function isoToday() { return CORP.addDays(0); }

  /* ---------- verified employee session (per corp, per tab) ---------- */
  function loadSessions() {
    try { return JSON.parse(sessionStorage.getItem(SKEY) || "{}") || {}; } catch (e) { return {}; }
  }
  function saveSession(s) {
    const all = loadSessions();
    if (s) all[cid] = s; else delete all[cid];
    try { sessionStorage.setItem(SKEY, JSON.stringify(all)); } catch (e) {}
  }
  function loadSession() { return cid ? (loadSessions()[cid] || null) : null; }

  /* ---------- shared chrome ---------- */
  function headHTML(c, s) {
    const initial = String(c.brand || c.name || "C").trim().charAt(0) || "C";
    return '<header class="cp-head"><div class="cp-head-in">' +
      '<span class="cp-logo" aria-hidden="true">' + esc(initial) + "</span>" +
      '<div class="cp-brand"><b>' + esc(c.name) + "</b>" + (c.tagline ? "<i>" + esc(c.tagline) + "</i>" : "") + "</div>" +
      (s
        ? '<span class="cp-user">👤 ' + esc(s.name) + " · " + esc(s.dept) + (s.employeeId ? " (" + esc(s.employeeId) + ")" : "") + "</span>" +
          '<button class="cp-head-btn" type="button" data-cp="logout">나가기</button>'
        : '<span class="cp-powered">🔒 기업 전용 폐쇄몰 · B2E</span>') +
      "</div></header>";
  }
  function statePage(icon, title, msg) {
    return '<div class="cp-wrap">' + headHTML({ name: "Korea Pass B2E", brand: "K", tagline: "" }, null) +
      '<main class="cp-main"><div class="cp-state"><div class="cp-state-ic">' + icon + "</div><h1>" + esc(title) + "</h1><p>" + esc(msg) + "</p>" +
      '<a class="cp-btn-sm" href="./">Korea Pass B2B 포털로 이동 ↗</a></div></main></div>';
  }

  /* ---------- access gate ---------- */
  function gatePage(c) {
    return '<div class="cp-wrap">' + headHTML(c, null) +
      '<main class="cp-main">' +
      '<section class="cp-gate">' +
      '<div class="cp-gate-ic">🔐</div>' +
      "<h1>" + esc(c.name) + "</h1>" +
      '<p class="cp-gate-sub">' + esc(c.tagline || "") + " · 임직원 전용 폐쇄몰입니다. 사번(또는 사내 이메일)과 인증코드로 입장하세요.</p>" +
      '<div class="cp-gate-grid">' +
      '<label class="cp-field"><span>이름</span><input id="cpName" type="text" placeholder="예) 김민준" autocomplete="name"></label>' +
      '<label class="cp-field"><span>부서</span><select id="cpDept">' + (c.departments || []).map(function (d) { return "<option>" + esc(d) + "</option>"; }).join("") + "</select></label>" +
      '<label class="cp-field"><span>사번 또는 사내 이메일</span><input id="cpEmpId" type="text" placeholder="예) A1024 · 이름@' + esc(c.emailDomain) + '" autocomplete="off"></label>' +
      '<label class="cp-field"><span>폐쇄몰 인증코드</span><input id="cpCode" type="text" placeholder="사내 공지 인증코드" autocomplete="off"></label>' +
      "</div>" +
      '<div class="cp-err" id="cpErr"></div>' +
      '<button class="cp-btn" type="button" data-cp="verify">인증하고 입장</button>' +
      '<button class="cp-btn ghost" type="button" data-cp="demoFill">⚡ 데모 정보 자동 입력 (사번 · 인증코드)</button>' +
      '<p class="cp-note">사내 이메일(@' + esc(c.emailDomain) + ")로도 인증할 수 있습니다 · 데모 인증코드 " + esc(c.accessCode) +
      " · 샘플 데이터 기반 시연용으로 실제 결제·정산이 이뤄지지 않습니다</p>" +
      "</section>" +
      '<p class="cp-foot-note">' + esc(c.name) + " × MEMBERSTOUR · Korea Pass B2E 기업 전용 폐쇄몰</p>" +
      "</main></div>";
  }
  function demoFill() {
    const d = DEMO[cid] || { name: "홍길동", empId: "E1001", dept: (corp.departments || ["경영지원"])[0] };
    const n = document.getElementById("cpName"); if (n) n.value = d.name;
    const e = document.getElementById("cpEmpId"); if (e) e.value = d.empId;
    const c = document.getElementById("cpCode"); if (c) c.value = corp.accessCode || "";
    const dp = document.getElementById("cpDept");
    if (dp) {
      const dept = (corp.departments || []).indexOf(d.dept) >= 0 ? d.dept : (corp.departments || [])[0];
      if (dept) dp.value = dept;
    }
    const err = document.getElementById("cpErr"); if (err) err.textContent = "";
  }
  function verify() {
    const err = document.getElementById("cpErr");
    const name = val("cpName"), empId = val("cpEmpId"), code = val("cpCode"), dept = val("cpDept");
    if (!name) { if (err) err.textContent = "이름을 입력해 주세요."; return; }
    if (!empId) { if (err) err.textContent = "사번 또는 사내 이메일을 입력해 주세요."; return; }
    let employeeId = empId, email = "";
    if (empId.indexOf("@") >= 0) {
      const dom = empId.split("@").pop().toLowerCase();
      if (dom !== String(corp.emailDomain || "").toLowerCase()) {
        if (err) err.textContent = "사내 이메일(@" + corp.emailDomain + ")로 인증해 주세요.";
        return;
      }
      email = empId.toLowerCase();
      employeeId = empId.split("@")[0];
    } else {
      if (!code) { if (err) err.textContent = "폐쇄몰 인증코드를 입력해 주세요."; return; }
      if (code.toUpperCase() !== String(corp.accessCode || "").toUpperCase()) {
        if (err) err.textContent = "인증코드가 올바르지 않습니다. 사내 공지의 인증코드를 확인해 주세요.";
        return;
      }
    }
    saveSession({ name: name, empId: empId, employeeId: employeeId, email: email, dept: dept || (corp.departments || [])[0] || "" });
    session = loadSession();
    render();
  }

  /* ---------- catalog cards ---------- */
  function policyChips(c) {
    const p = c.policy || {};
    const cab = (p.cabins || ["economy"]).map(function (x) { return CORP.CABINS[x] || x; }).join(" · ");
    const arr = [
      ["허용 캐빈", cab + (p.businessExecOnly ? " (임원실)" : "")],
      ["호텔 1박 상한", won(p.hotelCap)],
      ["승인 기준액", won(p.approvalThreshold) + " 초과 시 팀장 승인"],
      ["임직원 복지 지원", (p.subsidyPct || 0) + "%"],
      ["정산", "법인 후불 · 월말 통합 정산"],
      ["세금계산서", "기업별 월 1건 (" + (p.billingDay || "익월 10일") + ")"]
    ];
    return '<section class="cp-policy" aria-label="우리 회사 여행·복지 규정">' +
      arr.map(function (x) { return '<span class="cp-pchip"><i>' + esc(x[0]) + "</i><b>" + esc(x[1]) + "</b></span>"; }).join("") +
      "</section>";
  }
  function cardBadge(item, opts) {
    const b = CORP.badge(corp, item, opts || { dept: session && session.dept, total: item.price });
    return '<span class="cp-pb ' + b.cls + '" data-pb="' + esc(item.id) + '">' + esc(b.text) + "</span>";
  }
  function flightCard(f) {
    return '<article class="cp-card" data-item="' + esc(f.id) + '">' +
      '<div class="cp-cover"><img src="' + esc(CORP.imgSrc(f.image)) + '" alt="" loading="lazy">' +
      '<span class="cp-cover-tag">' + esc(f.scope) + " · " + esc(f.trip) + "</span>" +
      '<span class="cp-cover-cabin' + (f.cabin === "business" ? " biz" : "") + '">' + esc(CORP.CABINS[f.cabin]) + "</span></div>" +
      '<div class="cp-body">' +
      '<div class="cp-tags"><span class="cp-tag">' + esc(f.airline) + " " + esc(f.flightNo) + "</span>" + (f.badge ? '<span class="cp-tag hot">' + esc(f.badge) + "</span>" : "") + "</div>" +
      '<div class="cp-title">' + esc(f.title) + "</div>" +
      '<div class="cp-sub">' + esc(f.depart) + " → " + esc(f.arrive) + " · " + esc(f.duration) + " · " + esc(f.trip) + "</div>" +
      cardBadge(f, { dept: session && session.dept, total: f.price }) +
      '<div class="cp-foot"><div class="cp-price"><span>' + esc(f.unitLabel) + "</span><b>" + won(f.price) + "</b></div>" +
      '<button class="cp-book" type="button" data-cpbook="' + esc(f.id) + '">예약하기</button></div>' +
      "</div></article>";
  }
  function hotelCard(h) {
    return '<article class="cp-card" data-item="' + esc(h.id) + '">' +
      '<div class="cp-cover"><img src="' + esc(CORP.imgSrc(h.image)) + '" alt="" loading="lazy">' +
      '<span class="cp-cover-tag">' + esc(h.scope) + " · " + esc(h.city) + "</span>" +
      '<span class="cp-cover-cabin rate">★ ' + esc(h.rating) + "</span></div>" +
      '<div class="cp-body">' +
      '<div class="cp-tags">' + (h.perks || []).slice(0, 3).map(function (x) { return '<span class="cp-tag">' + esc(x) + "</span>"; }).join("") + "</div>" +
      '<div class="cp-title">' + esc(h.name) + "</div>" +
      '<div class="cp-sub">' + esc(h.area) + " · " + esc(h.room) + "</div>" +
      cardBadge(h, { dept: session && session.dept, total: h.price }) +
      '<div class="cp-foot"><div class="cp-price"><span>1박 법인 특가</span><b>' + won(h.price) + "</b></div>" +
      '<button class="cp-book" type="button" data-cpbook="' + esc(h.id) + '">예약하기</button></div>' +
      "</div></article>";
  }
  function tourCard(t) {
    return '<article class="cp-card" data-item="' + esc(t.id) + '">' +
      '<div class="cp-cover">' + (t.image ? '<img src="' + esc(CORP.imgSrc(t.image)) + '" alt="" loading="lazy">' : "<span>🧭</span>") +
      '<span class="cp-cover-tag">' + esc(t.scope) + " · " + esc(t.city || "투어") + "</span>" +
      '<span class="cp-cover-cabin rate">' + esc(t.days + "일" + (t.nights ? " " + t.nights + "박" : "")) + "</span></div>" +
      '<div class="cp-body">' +
      '<div class="cp-tags">' + (t.tags || []).map(function (x) { return '<span class="cp-tag">' + esc(x) + "</span>"; }).join("") +
      '<span class="cp-tag hot">Korea Pass 승인 상품</span></div>' +
      '<div class="cp-title">' + esc(t.title) + "</div>" +
      '<div class="cp-sub">' + esc(t.subtitle) + "</div>" +
      cardBadge(t, { dept: session && session.dept, total: t.price }) +
      '<div class="cp-foot"><div class="cp-price"><span>1인</span><b>' + won(t.price) + "</b></div>" +
      '<button class="cp-book" type="button" data-cpbook="' + esc(t.id) + '">예약하기</button></div>' +
      "</div></article>";
  }
  function section(icn, title, sub, cards) {
    return '<section class="cp-sec"><div class="cp-sec-h"><h2>' + icn + " " + esc(title) + "</h2><span>" + esc(sub) + "</span></div>" +
      '<div class="cp-grid">' + cards + "</div></section>";
  }

  /* ---------- booking modal ---------- */
  function defaultDate(item) {
    if (item.type === "tour" && item.departures && item.departures.length) {
      const today = isoToday();
      const ds = item.departures.filter(function (d) { return d >= today; }).sort();
      if (ds.length) return ds[0];
    }
    return CORP.addDays(7);
  }
  function modalHTML() {
    if (!cur) return "";
    const item = cur.item;
    const isHotel = item.type === "hotel";
    const calc = CORP.calcTotal(item, isHotel ? { nights: 1, rooms: 1 } : { pax: 1 });
    const b = CORP.badge(corp, item, { dept: session.dept, total: calc.total });
    return '<div class="cp-modal" id="cpModal"><div class="cp-backdrop" data-cpclose="1"></div>' +
      '<div class="cp-sheet" role="dialog" aria-modal="true" aria-label="예약">' +
      '<button class="cp-x" type="button" data-cpclose="1" aria-label="닫기">✕</button>' +
      '<div class="cp-sheet-kind">' + esc(CORP.CAT_IC[item.type]) + " " + esc(CORP.CAT_LBL[item.type]) + "</div>" +
      "<h3>" + esc(CORP.orderTitle(item)) + "</h3>" +
      '<div class="cp-sheet-sub">' + esc(item.subtitle) + " · " + esc(item.unitLabel || "1인") + " " + won(item.price) + "</div>" +
      '<div class="cp-pb big ' + b.cls + '" id="cpPb">' + esc(b.text) + "</div>" +
      '<div class="cp-row2">' +
      '<label class="cp-field"><span>예약자(임직원)</span><input id="cpBName" type="text" value="' + esc(session.name) + '" autocomplete="name"></label>' +
      '<label class="cp-field"><span>부서</span><select id="cpBDept">' + (corp.departments || []).map(function (d) { return "<option" + (d === session.dept ? " selected" : "") + ">" + esc(d) + "</option>"; }).join("") + "</select></label>" +
      "</div>" +
      '<div class="cp-row2">' +
      '<label class="cp-field"><span>' + (isHotel ? "체크인" : (item.type === "flight" ? "출발일" : "이용일")) + '</span><input id="cpBDate" type="date" value="' + esc(defaultDate(item)) + '"></label>' +
      (isHotel
        ? '<label class="cp-field"><span>박 수</span><input id="cpBNights" type="number" min="1" max="30" value="1"></label>'
        : "") +
      '<label class="cp-field"><span>' + (isHotel ? "객실 수" : "인원") + '</span><input id="cpBPax" type="number" min="1" max="30" value="1"></label>' +
      "</div>" +
      '<label class="cp-field"><span>결제수단</span><select id="cpBPay">' + CORP.PAY.map(function (p) { return '<option value="' + p.id + '"' + (p.id === "corp" ? " selected" : "") + ">" + esc(p.label) + "</option>"; }).join("") + "</select></label>" +
      '<label class="cp-field"><span>요청사항 (선택)</span><input id="cpBNote" type="text" placeholder="예) 공항 셔틀 신청 · 조식 2인"></label>' +
      '<div class="cp-sum"><span>' + esc(item.unitLabel || "1인") + " " + won(item.price) + ' × <b id="cpQty">' + calc.units + '</b></span><b id="cpSub">' + won(calc.total) + "</b></div>" +
      '<div class="cp-total"><span>합계 (부가세 포함)</span><b id="cpTotal">' + won(calc.total) + "</b></div>" +
      '<p class="cp-note">' + esc((corp.policy && corp.policy.note) || "법인 후불 월말 통합 정산 · 세금계산서 1건 발행") +
      " · 임직원 복지 지원 " + ((corp.policy && corp.policy.subsidyPct) || 0) + "% 참고</p>" +
      '<div class="cp-err" id="cpErr"></div>' +
      '<button class="cp-btn" type="button" data-cp="cpgo">예약 확정 · <span id="cpGoTxt">' + won(calc.total) + "</span></button>" +
      '<p class="cp-note center">프로토타입 데모입니다 · 실제 결제가 이뤄지지 않습니다</p>' +
      "</div></div>";
  }
  function modalQ() {
    const item = cur.item;
    const isHotel = item.type === "hotel";
    const paxV = Math.max(1, Math.floor(Number((document.getElementById("cpBPax") || {}).value) || 1));
    const nightsV = isHotel ? Math.max(1, Math.floor(Number((document.getElementById("cpBNights") || {}).value) || 1)) : 0;
    const q = isHotel ? { pax: 1, nights: nightsV, rooms: paxV } : { pax: paxV };
    const dept = (document.getElementById("cpBDept") || {}).value || "";
    return { q: q, dept: dept, calc: CORP.calcTotal(item, q) };
  }
  function refreshModal() {
    if (!cur) return;
    const m = modalQ();
    const b = CORP.badge(corp, cur.item, { dept: m.dept, total: m.calc.total });
    const pb = document.getElementById("cpPb");
    if (pb) { pb.className = "cp-pb big " + b.cls; pb.textContent = b.text; }
    const qty = document.getElementById("cpQty"); if (qty) qty.textContent = String(m.calc.units);
    const sub = document.getElementById("cpSub"); if (sub) sub.textContent = won(m.calc.total);
    const tot = document.getElementById("cpTotal"); if (tot) tot.textContent = won(m.calc.total);
    const go = document.getElementById("cpGoTxt"); if (go) go.textContent = won(m.calc.total);
  }
  function submitBooking() {
    if (!cur) return;
    const item = cur.item;
    const err = document.getElementById("cpErr");
    const name = val("cpBName");
    const dateISO = val("cpBDate");
    if (!name) { if (err) err.textContent = "예약자(임직원) 이름을 입력해 주세요."; return; }
    if (!dateISO) { if (err) err.textContent = "이용일을 선택해 주세요."; return; }
    /* re-validate right before writing */
    const c = ST.corpById(cid);
    if (!c) { cur = null; render(); return; }
    const live = CORP.itemById(item.id);
    if (!live) { if (err) err.textContent = "이 상품은 현재 예약할 수 없습니다."; return; }
    const m = modalQ();
    const order = CORP.buildOrder(c, {
      item: live, employee: name, dept: m.dept, employeeId: session.employeeId || "",
      dateISO: dateISO, pax: m.q.pax, nights: m.q.nights || 0, rooms: m.q.rooms || 0,
      payment: val("cpBPay") || "corp", requests: val("cpBNote")
    });
    last = order;
    cur = null;
    render();
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  function doneHTML(o) {
    const pending = CORP.isPending(o);
    const apText = pending
      ? "⚠️ 팀장 승인 대기 — " + ((o.flags && o.flags[0] && o.flags[0].msg) || "팀장 승인 필요")
      : "✓ 출장 규정 이내 — 자동 승인 완료";
    const supply = Math.round(o.total / 1.1), vat = o.total - supply;
    return '<div class="cp-done" id="cpDone">' +
      '<h2><span class="cp-done-ic">✓</span>예약이 접수되었습니다' + (pending ? " · 팀장 승인 대기" : "") + "</h2>" +
      '<div class="cp-done-sub"><b>' + esc(o.no) + "</b> · " + esc(o.title) + " · " + esc(o.employee) + " · " + esc(o.dept) + " · " +
      esc(CORP.dLbl(o.dateISO)) + " 이용" + (o.nights ? " · " + o.nights + "박" : "") + " · " + o.pax + "인</div>" +
      '<div class="cp-done-status ' + (pending ? "warn" : "ok") + '">' + esc(apText) + "</div>" +
      '<div class="cp-break">' +
      "<div><span>결제수단</span><b>" + esc(CORP.PAY_LBL[o.payment] || o.payment) + "</b></div>" +
      "<div><span>합계 (부가세 포함)</span><b>" + won(o.total) + "</b></div>" +
      "<div><span>공급가액 / 부가세</span><b>" + won(supply) + " / " + won(vat) + "</b></div>" +
      "<div><span>통합 정산</span><b>" + esc(CORP.ymLbl(o.month)) + "월분 · 세금계산서 1건</b></div>" +
      "</div>" +
      '<p class="cp-done-note">' + (pending
        ? "규정을 초과한 예약입니다. 본사 기업 ERP의 승인 큐에 등록되었으며, 팀장 승인 후 " + esc(CORP.ymLbl(o.month)) + "월분 법인 후불 통합 정산에 반영됩니다."
        : "법인 후불 월말 통합 정산(" + esc(CORP.ymLbl(o.month)) + "월분)에 자동 반영됩니다. 세금계산서는 기업별 월 1건으로 발행됩니다.") + "</p>" +
      '<div class="cp-done-row"><button class="cp-btn-sm" type="button" data-cpclose="1">계속 둘러보기</button>' +
      '<a class="cp-btn-sm" href="./" target="_blank" rel="noopener">Korea Pass B2B ERP 열기 ↗</a></div>' +
      "</div>";
  }

  /* ---------- closed mall ---------- */
  function mallPage(c, s, db) {
    const flights = CORP.FLIGHTS;
    const hotels = CORP.HOTELS;
    const tours = CORP.tours();
    const counts = { all: flights.length + hotels.length + tours.length, flight: flights.length, hotel: hotels.length, tour: tours.length };
    const TABS = [["all", "전체"], ["flight", "✈️ 항공권"], ["hotel", "🏨 호텔"], ["tour", "🧭 투어·패키지"]];
    const SCOPES = [["all", "전체"], ["국내", "국내"], ["국제", "국제"]];
    const fl = flights.filter(function (f) { return tab !== "flight" || scope === "all" || f.scope === scope; });
    let secs = "";
    if (tab === "all" || tab === "flight") {
      secs += section("✈️", "항공권 · 국내·국제 출장/휴가", "기업 전용 항공 요금 · 카빈/승인 규정 자동 확인", fl.map(flightCard).join(""));
    }
    if (tab === "all" || tab === "hotel") {
      secs += section("🏨", "호텔 · 법인 특가", "1박 상한 자동 확인 · 조식·공항 셔틀 포함 특가", hotels.map(hotelCard).join(""));
    }
    if (tab === "all" || tab === "tour") {
      secs += section("🧭", "투어·패키지", "Korea Pass 본사 승인 상품 · 임직원 복지 예약", tours.length ? tours.map(tourCard).join("") : '<div class="cp-empty">등록된 승인 상품이 없습니다</div>');
    }
    return '<div class="cp-wrap">' + headHTML(c, s) +
      '<main class="cp-main">' +
      '<section class="cp-hero"><div class="cp-hero-t">' +
      "<h1>" + esc(s.name) + "님, " + esc(c.brand || c.name) + " 전용 여행·복지 예약</h1>" +
      "<p>항공 · 호텔 · 투어를 예약하면 우리 회사 출장·복지 규정을 자동으로 확인하고, 법인 후불은 월말 통합 정산(세금계산서 1건)으로 접수됩니다.</p>" +
      '</div><span class="cp-hero-tag">✔ 규정 자동 검증 · 법인 후불 통합 정산</span></section>' +
      policyChips(c) +
      (last ? doneHTML(last) : "") +
      '<div class="cp-tabs" role="tablist">' + TABS.map(function (t) {
        return '<button class="cp-tab' + (tab === t[0] ? " on" : "") + '" type="button" role="tab" aria-selected="' + (tab === t[0]) + '" data-cp="tab" data-v="' + t[0] + '">' +
          esc(t[1]) + ' <em>' + counts[t[0]] + "</em></button>";
      }).join("") + "</div>" +
      (tab === "flight" ? '<div class="cp-scopes"><span>노선</span>' + SCOPES.map(function (x) {
        return '<button class="cp-scope' + (scope === x[0] ? " on" : "") + '" type="button" data-cp="scope" data-v="' + esc(x[0]) + '">' + esc(x[1]) + "</button>";
      }).join("") + "</div>" : "") +
      secs +
      '<p class="cp-foot-note">' + esc(c.name) + " × MEMBERSTOUR · Korea Pass B2E 기업 전용 폐쇄몰 · 샘플 데이터, 실제 결제 없음</p>" +
      "</main></div>" + modalHTML();
  }

  /* ---------- render ---------- */
  function render() {
    const db = ST.load();
    corp = cid ? ST.corpById(cid) : null;
    if (!corp) {
      document.title = "기업 전용 몰을 찾을 수 없습니다 · Korea Pass B2E";
      root.innerHTML = statePage("🔍", "기업 전용 몰을 찾을 수 없습니다", "기업 전용 링크(?c=기업ID)가 올바르지 않거나 삭제된 폐쇄몰입니다. 사내 복지몰 담당자에게 전용 링크를 다시 확인해 주세요.");
      return;
    }
    document.documentElement.style.setProperty("--cp", /^#[0-9a-fA-F]{6}$/.test(corp.color || "") ? corp.color : "#0B1B3B");
    document.title = corp.name + " · 기업 전용 폐쇄몰";
    session = loadSession();
    if (!session) { root.innerHTML = gatePage(corp); return; }
    root.innerHTML = mallPage(corp, session, db);
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    const el = e.target && e.target.closest ? e.target.closest("[data-cpbook],[data-cpclose],[data-cp]") : null;
    if (!el) return;
    e.preventDefault();
    if (el.hasAttribute("data-cpbook")) {
      const item = CORP.itemById(el.getAttribute("data-cpbook"));
      if (!item) return;
      cur = { item: item };
      last = null;
      render();
      return;
    }
    if (el.hasAttribute("data-cpclose")) {
      if (cur) cur = null; else if (last) last = null;
      render();
      return;
    }
    const act = el.getAttribute("data-cp");
    if (act === "verify") verify();
    else if (act === "demoFill") demoFill();
    else if (act === "logout") { saveSession(null); session = null; cur = null; last = null; tab = "all"; scope = "all"; render(); }
    else if (act === "cpgo") submitBooking();
    else if (act === "tab") { tab = el.getAttribute("data-v") || "all"; render(); }
    else if (act === "scope") { scope = el.getAttribute("data-v") || "all"; render(); }
  });
  document.addEventListener("input", function (e) {
    const id = e.target && e.target.id;
    if (id === "cpBPax" || id === "cpBNights") refreshModal();
  });
  document.addEventListener("change", function (e) {
    const id = e.target && e.target.id;
    if (id === "cpBPax" || id === "cpBNights" || id === "cpBDept" || id === "cpBPay") refreshModal();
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
