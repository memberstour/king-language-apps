/* Korea Pass B2B — B2E corporate closed mall & travel/welfare ERP (admin tab: 기업 전용 · 폐쇄몰).
   Corporate client registry & policy, dedicated closed-mall link + integration guide,
   approval queue for out-of-policy bookings and monthly consolidated corporate settlement. */
(function () {
  "use strict";
  const APP = window.B2B_APP, ST = APP.ST, D = APP.D, CORP = window.B2B_CORP;
  const esc = APP.esc, won = APP.won, ic = APP.ic, kpi = APP.kpi, t = function (k) { return D.t(k); };
  const A = {};

  /* local UI state (does not need to persist) */
  const U = { form: null, guide: "", flash: "", flashAt: 0, fCorp: "", fDept: "", fEmp: "", fCat: "", month: "" };
  const COLORS = ["#0E7C86", "#2F5DA8", "#1F5E4C", "#7A2F55", "#B45309", "#5A3A26", "#0B1B3B"];

  function db() { return APP.db(); }
  function render() { APP.render(); }
  function flash(msg) { U.flash = msg; U.flashAt = Date.now(); }
  function flashHTML() {
    if (!U.flash || Date.now() - U.flashAt > 4500) return "";
    return ' <span class="bchip green">' + esc(U.flash) + "</span>";
  }
  function curMonth() { return U.month || ST.ym(); }

  /* ---------- corporate client card ---------- */
  function polItem(label, val) {
    return '<div><span>' + esc(label) + "</span><b>" + esc(val) + "</b></div>";
  }
  function guidePanel(c, url) {
    const banner = '<a href="' + esc(url) + '" target="_blank" rel="noopener">✈️ ' + esc(c.brand || c.name) + ' 임직원 전용 여행·복지 예약 ↗</a>';
    const snippet = '<a href="' + url + '" target="_blank" rel="noopener">우리 회사 전용 여행 예약</a>';
    const iframe = '<iframe src="' + url + '" width="100%" height="800" frameborder="0" title="' + (c.brand || c.name) + '"></iframe>';
    return '<div class="bc-guide" id="corpGuide_' + esc(c.id) + '">' +
      '<div class="bcard-sub" style="margin-top:0">자사몰 · 폐쇄몰 연동 가이드 (SSO · 링크 · 배너)</div>' +
      '<ol class="bc-steps">' +
      '<li><b>전용 링크 연결</b> — 사내 복지몰·인트라넷 메뉴에 아래 전용 링크를 버튼·배너로 걸거나 iframe으로 삽입합니다. 링크에 들어오면 ' + esc(c.name) + ' 브랜드 색·상호가 그대로 적용됩니다.</li>' +
      '<li><b>임직원 인증 (SSO · 인증코드)</b> — 사내 이메일 도메인 <b>@' + esc(c.emailDomain) + '</b> 또는 폐쇄몰 인증코드 <b>' + esc(c.accessCode) + '</b>로 임직원을 확인합니다. 엔터프라이즈 SSO(SAML · OIDC)는 사내 IdP와 연동해 별도 입력 없이 바로 입장시킵니다.</li>' +
      '<li><b>법인 후불 월말 통합 정산</b> — 예약은 기업 ERP(승인 큐 · 부서별 지출 · 월말 통합 정산)로 자동 접수되고, 세금계산서는 기업별 월 1건으로 발행합니다.</li>' +
      '</ol>' +
      '<div class="bgrid2 tight">' +
      '<div><div class="bc-code-l">배너 링크 HTML</div><pre class="bc-code" id="corpSnippetLink_' + esc(c.id) + '">' + esc(snippet) + '</pre></div>' +
      '<div><div class="bc-code-l">사내몰 iframe 삽입</div><pre class="bc-code" id="corpSnippetFrame_' + esc(c.id) + '">' + esc(iframe) + '</pre></div>' +
      '</div>' +
      '<div class="bc-code-l">배너 미리보기</div>' +
      '<div class="bc-banner" style="--cc:' + esc(c.color) + '">' + banner + "</div>" +
      "</div>";
  }
  function corpClientCard(c) {
    const p = c.policy || {};
    const url = CORP.corpUrl(c, true);
    const rel = CORP.corpUrl(c, false);
    const cabins = (p.cabins || ["economy"]).map(function (x) { return CORP.CABINS[x] || x; }).join(" · ") +
      (p.businessExecOnly ? " (Business 임원실 전용)" : "");
    return '<div class="bc-corp" data-corp="' + esc(c.id) + '" style="--cc:' + esc(c.color) + '">' +
      '<div class="bc-corp-top">' +
      '<span class="bc-corp-dot" aria-hidden="true"></span>' +
      '<div class="bc-corp-name"><b>' + esc(c.name) + "</b><span>" + esc(c.tagline || "") + "</span></div>" +
      '<span class="bchip ghost">' + esc(c.id) + "</span>" +
      '<button class="bbtn xs line bc-edit" type="button" data-b="corpEdit" data-id="' + esc(c.id) + '">✏️ 수정</button>' +
      "</div>" +
      '<div class="bc-polgrid">' +
      polItem("인증코드", c.accessCode) + polItem("사내 이메일", "@" + c.emailDomain) +
      polItem("허용 캐빈", cabins) + polItem("호텔 1박 상한", won(p.hotelCap)) +
      polItem("승인 기준액", won(p.approvalThreshold) + " 초과 시 팀장 승인") +
      polItem("임직원 복지 지원", (p.subsidyPct || 0) + "% · " + (p.billingDay || "익월 10일") + " 정산") +
      polItem("정산 방식", p.note || "법인 후불 월말 통합 정산 · 세금계산서 1건 발행") +
      polItem("담당", c.contact || "-") +
      "</div>" +
      '<div class="bc-linkrow">' +
      '<span class="bc-linklbl">전용 폐쇄몰 링크</span>' +
      '<input id="corpLink_' + esc(c.id) + '" readonly value="' + esc(url) + '" aria-label="corporate closed-mall link">' +
      '<button class="bbtn sm line" type="button" data-b="corpCopy" data-id="' + esc(c.id) + '">' + ic("doc", 13) + "<span>링크 복사</span></button>" +
      '<a class="bbtn sm primary bc-open" id="corpOpen_' + esc(c.id) + '" href="' + esc(rel) + '" target="_blank" rel="noopener">↗ 미리보기</a>' +
      '<button class="bbtn sm line" type="button" data-b="corpGuide" data-id="' + esc(c.id) + '">🔗 자사몰 연동 가이드</button>' +
      "</div>" +
      (U.guide === c.id ? guidePanel(c, url) : "") +
      "</div>";
  }

  /* ---------- corporate client add / edit form ---------- */
  function corpForm() {
    const f = (U.form && U.form !== "new") ? (ST.corpById(U.form) || {}) : {};
    const p = f.policy || { cabins: ["economy"], businessExecOnly: true, hotelCap: 250000, approvalThreshold: 500000, subsidyPct: 10, billingDay: "익월 10일" };
    const color = /^#[0-9a-fA-F]{6}$/.test(f.color || "") ? f.color : "#0E7C86";
    const biz = (p.cabins || []).indexOf("business") >= 0;
    const sw = COLORS.map(function (c) {
      return '<button class="bsup-sw-color' + (String(color).toLowerCase() === c.toLowerCase() ? " on" : "") +
        '" type="button" data-b="corpColorPick" data-c="' + c + '" style="background:' + c + '" aria-label="' + c + '"></button>';
    }).join("");
    return '<div class="bc-form" id="corpForm">' +
      '<div class="bcard-sub" style="margin-top:0">' + (f.id ? "🏢 기업 고객 수정 · " + esc(f.id) : "🏢 새 기업 고객 등록") + "</div>" +
      '<div class="bgrid2 tight">' +
      '<label class="bfield"><span>기업명 (폐쇄몰 상호)</span><input id="cfName" value="' + esc(f.name || "") + '" placeholder="예) (주)에이맨테크 임직원 복지몰"></label>' +
      '<label class="bfield"><span>짧은 브랜드명</span><input id="cfBrand" value="' + esc(f.brand || "") + '" placeholder="예) 에이맨테크"></label>' +
      '<label class="bfield"><span>한 줄 소개</span><input id="cfTagline" value="' + esc(f.tagline || "") + '" placeholder="예) 임직원 복지몰 · 출장·휴가 통합 예약"></label>' +
      '<label class="bfield"><span>담당자 · 연락처</span><input id="cfContact" value="' + esc(f.contact || "") + '" placeholder="예) 복지팀 김하늘 · 02-555-0181"></label>' +
      '<label class="bfield"><span>폐쇄몰 인증코드</span><input id="cfCode" value="' + esc(f.accessCode || "") + '" placeholder="예) AMEN2026"></label>' +
      '<label class="bfield"><span>사내 이메일 도메인</span><input id="cfDomain" value="' + esc(f.emailDomain || "") + '" placeholder="예) amentech.co.kr"></label>' +
      "</div>" +
      '<div class="bsup-colorrow"><span class="btiny">브랜드 컬러</span>' + sw +
      '<input id="cfColor" type="color" value="' + esc(color) + '" aria-label="brand color"></div>' +
      '<div class="bgrid2 tight">' +
      '<label class="bfield"><span>호텔 1박 상한 (원)</span><input id="cfCap" inputmode="numeric" value="' + esc(p.hotelCap || "") + '" placeholder="예) 250000"></label>' +
      '<label class="bfield"><span>승인 기준액 (원) — 초과 시 팀장 승인</span><input id="cfThreshold" inputmode="numeric" value="' + esc(p.approvalThreshold || "") + '" placeholder="예) 500000"></label>' +
      '<label class="bfield"><span>임직원 복지 지원 (%)</span><input id="cfSubsidy" type="number" min="0" max="100" value="' + esc(p.subsidyPct == null ? 10 : p.subsidyPct) + '"></label>' +
      '<label class="bfield"><span>정산일 메모</span><input id="cfBillingDay" value="' + esc(p.billingDay || "익월 10일") + '" placeholder="예) 익월 10일"></label>' +
      '<label class="bfield"><span>부서 목록 (콤마 구분)</span><input id="cfDepts" value="' + esc((f.departments || []).join(", ")) + '" placeholder="예) 경영지원, 개발, 영업"></label>' +
      '<label class="bfield"><span>정산 방식 메모</span><input id="cfNote" value="' + esc(p.note || "법인 후불 월말 통합 정산 · 세금계산서 1건 발행") + '"></label>' +
      "</div>" +
      '<label class="bc-check"><input id="cfCabinBiz" type="checkbox"' + (biz ? " checked" : "") + '><span><b>Business 캐빈 허용</b> (임원실 소속만 자동 승인 · 그 외는 팀장 승인) — Economy는 항상 허용</span></label>' +
      '<div class="bbtn-row2">' +
      '<button class="bbtn primary" type="button" data-b="corpSave">' + ic("check", 15) + "기업 고객 저장</button>" +
      '<button class="bbtn sm ghost" type="button" data-b="corpCancel">' + esc(t("p_cancel")) + "</button>" +
      "</div></div>";
  }
  function readCorpForm() {
    const g = function (id) { const el = document.getElementById(id); return el ? el.value : ""; };
    const numv = function (s) { return Number(String(s || "").replace(/[^0-9]/g, "")) || 0; };
    const depts = g("cfDepts").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    const col = g("cfColor");
    return {
      name: g("cfName").trim(), brand: g("cfBrand").trim() || g("cfName").trim(), tagline: g("cfTagline").trim(),
      color: /^#[0-9a-fA-F]{6}$/.test(col) ? col : "#0E7C86",
      accessCode: g("cfCode").trim().toUpperCase(), emailDomain: g("cfDomain").trim().replace(/^@/, "").toLowerCase(),
      contact: g("cfContact").trim(), departments: depts.length ? depts : ["경영지원"],
      policy: {
        cabins: (document.getElementById("cfCabinBiz") || {}).checked ? ["economy", "business"] : ["economy"],
        businessExecOnly: true, hotelCap: numv(g("cfCap")), approvalThreshold: numv(g("cfThreshold")),
        subsidyPct: Math.max(0, Math.min(100, Number(g("cfSubsidy")) || 0)),
        billingDay: g("cfBillingDay").trim() || "익월 10일",
        note: g("cfNote").trim() || "법인 후불 월말 통합 정산 · 세금계산서 1건 발행"
      }
    };
  }

  /* ---------- ERP: filters, approval queue, reservations ---------- */
  function allCorpOrders() {
    return (db().corpOrders || []).slice().sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
  }
  function filteredOrders() {
    return allCorpOrders().filter(function (o) {
      if (U.fCorp && o.corpId !== U.fCorp) return false;
      if (U.fDept && o.dept !== U.fDept) return false;
      if (U.fEmp && o.employee !== U.fEmp) return false;
      if (U.fCat && o.itemType !== U.fCat) return false;
      return true;
    });
  }
  function selHTML(id, attr, allLabel, opts, cur) {
    return '<label class="bfield bc-f"><span>' + esc(allLabel) + '</span><select id="' + id + '" ' + attr + '="1">' +
      '<option value="">전체</option>' +
      opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (cur === o[0] ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") +
      "</select></label>";
  }
  function filterBar() {
    const dbv = db();
    const raw = allCorpOrders();
    const corpOpts = (dbv.corps || []).map(function (c) { return [c.id, c.brand || c.name]; });
    const deptSet = {};
    raw.forEach(function (o) { deptSet[o.dept] = 1; });
    (dbv.corps || []).forEach(function (c) { if (!U.fCorp || c.id === U.fCorp) (c.departments || []).forEach(function (d) { deptSet[d] = 1; }); });
    const empOpts = [];
    const empSeen = {};
    raw.forEach(function (o) { if (!U.fCorp || o.corpId === U.fCorp) { const k = o.employee + "|" + (o.employeeId || ""); if (!empSeen[k]) { empSeen[k] = 1; empOpts.push([o.employee, o.employee + (o.employeeId ? " (" + o.employeeId + ")" : "")]); } } });
    const catOpts = [["flight", "✈️ 항공"], ["hotel", "🏨 호텔"], ["tour", "🧭 투어·패키지"]];
    return '<div class="bc-filters">' +
      selHTML("corpF_corp", "data-corp-filter=\"Corp\"", "기업", corpOpts, U.fCorp) +
      selHTML("corpF_dept", "data-corp-filter=\"Dept\"", "부서", Object.keys(deptSet).map(function (d) { return [d, d]; }), U.fDept) +
      selHTML("corpF_emp", "data-corp-filter=\"Emp\"", "직원", empOpts, U.fEmp) +
      selHTML("corpF_cat", "data-corp-filter=\"Cat\"", "카테고리", catOpts, U.fCat) +
      ((U.fCorp || U.fDept || U.fEmp || U.fCat) ? '<button class="bbtn xs ghost bc-freset" type="button" data-b="corpFilterReset">초기화</button>' : "") +
      "</div>";
  }
  function corpName(id) {
    const c = ST.corpById(id);
    return c ? (c.brand || c.name) : id;
  }
  function approvalRow(o) {
    const c = ST.corpById(o.corpId);
    return '<div class="bc-approw" data-approval="' + esc(o.id) + '" style="--cc:' + esc((c && c.color) || "#0B1B3B") + '">' +
      '<div class="bc-approw-top">' +
      '<div class="bc-approw-main"><b>' + esc(o.title) + "</b>" +
      '<span>' + esc(corpName(o.corpId)) + " · " + esc(o.employee) + " · " + esc(o.dept) + (o.employeeId ? " (" + esc(o.employeeId) + ")" : "") + " · " + esc(CORP.dLbl(o.dateISO)) + " · " + esc(o.no) + "</span></div>" +
      '<div class="bc-approw-amt"><span>' + o.units + " × " + won(o.unitPrice) + "</span><b>" + won(o.total) + "</b></div>" +
      "</div>" +
      '<div class="bc-flags">' + (o.flags || []).map(function (f) { return '<span class="bc-flag">⚠️ ' + esc(f.msg) + "</span>"; }).join("") +
      '<span class="bchip ghost">' + esc(CORP.PAY_LBL[o.payment] || o.payment) + "</span></div>" +
      '<div class="bbtn-row2">' +
      '<button class="bbtn sm primary" type="button" data-b="corpApprove" data-id="' + esc(o.id) + '">' + ic("check", 14) + "승인</button>" +
      '<button class="bbtn sm red" type="button" data-b="corpReject" data-id="' + esc(o.id) + '">' + ic("x", 14) + "반려</button>" +
      "</div></div>";
  }
  function orderRow(o) {
    const c = ST.corpById(o.corpId);
    return '<div class="bc-orow" data-order-id="' + esc(o.id) + '">' +
      '<span class="bc-orow-ic" style="background:' + esc(((c && c.color) || "#0B1B3B")) + '">' + esc(CORP.CAT_IC[o.itemType] || "🧳") + "</span>" +
      '<div class="bc-orow-main"><b>' + esc(o.title) + "</b>" +
      "<span>" + esc(corpName(o.corpId)) + " · " + esc(o.employee) + " · " + esc(o.dept) + " · " + esc(CORP.dLbl(o.dateISO)) + " · " + esc(o.no) + "</span></div>" +
      '<div class="bc-orow-end"><b>' + won(o.total) + "</b>" +
      '<span class="bchip ' + CORP.approvalTone(o) + '">' + esc(CORP.approvalLabel(o)) + "</span>" +
      APP.statusChip("o", o.status) + "</div></div>";
  }

  /* ---------- monthly consolidated settlement ---------- */
  function barRows(map, labelFn, total) {
    const keys = Object.keys(map).sort(function (a, b) { return map[b] - map[a]; });
    if (!keys.length) return '<div class="btiny">' + esc(t("none")) + "</div>";
    const max = Math.max.apply(null, keys.map(function (k) { return map[k]; }).concat([1]));
    return keys.map(function (k) {
      return '<div class="bhrow"><span class="bhrow-l bc-barl">' + esc(labelFn(k)) + '</span><span class="bhbar-w"><i class="bhbar" style="width:' +
        Math.max(3, Math.round(map[k] / max * 100)) + '%"></i></span><span class="bhrow-v">' + won(map[k]) + "</span></div>";
    }).join("");
  }
  function monthlyCard() {
    const dbv = db();
    const month = curMonth();
    const m = CORP.monthly(dbv, month);
    const tt = m.totals;
    const opts = CORP.months(3).map(function (mm) {
      return '<option value="' + mm + '"' + (mm === month ? " selected" : "") + ">" + CORP.ymLbl(mm) + "</option>";
    }).join("");
    return '<div class="bcard" id="corpMonthly">' +
      '<div class="bcard-h">🧾 법인 후불 월말 통합 정산 · 세금계산서 1건 발행' +
      '<span class="bchip ghost" style="margin-left:auto">정산월</span>' +
      '<select class="bc-monthsel" id="corpMonth" data-corp-month="1" aria-label="정산월">' + opts + "</select></div>" +
      '<div class="bcard-note">승인 완료된 기업 폐쇄몰 예약을 기업별로 묶어 월말에 한 번에 정산합니다. 기업당 세금계산서 1건 · 부서별 지출 합계 자동 집계 · 승인 대기 건은 승인 후 다음 통합 정산에 반영됩니다.</div>' +
      '<div class="bkpis four bc-mkpis">' +
      kpi("통합 정산 합계 (승인분)", won(tt.billable), "coral", tt.billableCount + "건 · " + CORP.ymLbl(month)) +
      kpi("공급가액", won(tt.supply), "", "부가세 제외") +
      kpi("부가세 (10%)", won(tt.vat), "violet", "매입세액 공제용") +
      kpi("세금계산서 발행", m.list.filter(function (r) { return r.billable > 0; }).length + "건", "teal", "기업당 1건 · " + CORP.ymLbl(month) + "분") +
      "</div>" +
      (tt.pending ? '<div class="bc-pendnote">' + ic("alert", 14) + "<span>승인 대기 " + tt.pendingCount + "건 · " + won(tt.pending) + " — 팀장 승인 후 이번 달 통합 정산에 반영됩니다</span></div>" : "") +
      '<div class="bcard-sub">기업별 통합 정산 요약</div>' +
      (m.list.length ? m.list.map(function (r) {
        const c = ST.corpById(r.corpId);
        return '<div class="bset-row bc-mrow" data-mcorp="' + esc(r.corpId) + '" style="--cc:' + esc((c && c.color) || "#0B1B3B") + '">' +
          '<div class="bset-main"><b>' + esc(c ? c.name : r.corpId) + "</b><span>승인분 " + r.billableCount + "건" + (r.pendingCount ? " · 승인 대기 " + r.pendingCount + "건 (" + won(r.pending) + ")" : "") + " · " + esc(c ? (c.policy && c.policy.billingDay || "익월 10일") : "-") + " 입금</span></div>" +
          '<div class="bset-num"><span>합계 (부가세 포함)</span><b>' + won(r.billable) + "</b><small>공급가액 " + won(r.supply) + " · 부가세 " + won(r.vat) + "</small></div>" +
          '<div class="bset-act">' +
          '<button class="bbtn xs line" type="button" data-b="corpTaxDoc" data-id="' + esc(r.corpId) + '">' + ic("doc", 12) + "통합 정산서</button>" +
          (r.billable > 0 ? '<span class="bchip teal">세금계산서 1건</span>' : "") +
          "</div></div>";
      }).join("") : APP.emptyBox("이 달 기업 폐쇄몰 예약이 없습니다")) +
      '<div class="bgrid2 bc-mbgrid">' +
      '<div><div class="bcard-sub">부서별 지출 합계 (승인분)</div>' + barRows(m.byDept, function (k) { return k || "-"; }) + "</div>" +
      '<div><div class="bcard-sub">카테고리별 지출</div>' +
      barRows(m.byCat, function (k) { return CORP.CAT_LBL[k] || k; }) +
      '<div class="bcard-sub">결제수단별</div>' +
      barRows(m.byPay, function (k) { return (CORP.PAY_LBL[k] || k).replace(" (월말 통합 정산)", ""); }) +
      "</div></div></div>";
  }

  /* ---------- view ---------- */
  function corpView() {
    const s = ST.session();
    if (!s || s.role !== "admin") {
      return '<div class="bwarn">' + ic("alert", 16) + "<span>기업 전용 · 폐쇄몰(B2E) ERP는 본사 총괄 관리자 전용입니다.</span></div>";
    }
    const dbv = db();
    const corps = dbv.corps || [];
    const all = allCorpOrders();
    const month = curMonth();
    const m = CORP.monthly(dbv, month);
    const pendingAll = all.filter(CORP.isPending);
    const filtered = filteredOrders();
    const pending = filtered.filter(CORP.isPending);
    const mOrders = all.filter(function (o) { return CORP.monthOf(o) === month && !CORP.isRejected(o); });

    return '<div class="bcard-note top">🏢 <b>기업 전용 · 폐쇄몰 (B2E)</b> — 기업 고객마다 전용 폐쇄몰 링크를 발급하고, 사내 복지몰·자사몰에 연동하면 임직원 예약이 규정 검증을 거쳐 이 ERP로 자동 접수됩니다. 법인 후불은 월말에 기업별 세금계산서 1건으로 통합 정산합니다.</div>' +
      '<div class="bkpis">' +
      kpi("등록 기업", String(corps.length), "teal", "폐쇄몰 고객사") +
      kpi("이번 달 폐쇄몰 예약", String(mOrders.length), "", CORP.ymLbl(month) + " · 승인분 " + m.totals.billableCount + "건") +
      kpi("승인 대기", String(pendingAll.length), pendingAll.length ? "amber" : "", "팀장 승인 필요") +
      kpi("이번 달 통합 정산 (승인분)", won(m.totals.billable), "coral", "세금계산서 1건 발행") +
      "</div>" +
      '<div class="bcard" id="corpClients">' +
      '<div class="bcard-h">🏢 기업 고객 · 폐쇄몰 설정' + flashHTML() +
      '<button class="bbtn sm primary" type="button" data-b="corpNew" style="margin-left:auto">' + ic("plus", 13) + "기업 고객 추가</button></div>" +
      (U.form ? corpForm() : "") +
      (corps.length ? corps.map(corpClientCard).join("") : APP.emptyBox("등록된 기업 고객이 없습니다")) +
      "</div>" +
      '<div class="bcard" id="corpErp">' +
      '<div class="bcard-h">🗂 기업 ERP · 승인 큐 · 예약 관리' + (pendingAll.length ? '<b class="bbadge">' + pendingAll.length + "</b>" : "") +
      '<span class="bchip ghost" style="margin-left:auto">' + filtered.length + "건 표시</span></div>" +
      filterBar() +
      '<div class="bcard-sub">승인 대기 (규정 초과 · 팀장 승인 필요)</div>' +
      '<div id="corpApprovalQueue">' + (pending.length ? pending.map(approvalRow).join("") : APP.emptyBox("승인 대기 예약이 없습니다")) + "</div>" +
      '<div class="bcard-sub">기업 폐쇄몰 예약 목록 (OMS 연동)</div>' +
      '<div id="corpOrders">' + (filtered.length ? filtered.map(orderRow).join("") : APP.emptyBox("조건에 맞는 기업 예약이 없습니다")) + "</div>" +
      "</div>" +
      monthlyCard();
  }

  /* ---------- actions ---------- */
  function copyText(txt) {
    if (!txt) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        const p = navigator.clipboard.writeText(txt);
        if (p && p.catch) p.catch(function () {});
        return true;
      }
    } catch (e) {}
    try {
      const ta = document.createElement("textarea");
      ta.value = txt; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.left = "-9999px"; ta.style.top = "0";
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, ta.value.length);
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) { return false; }
  }
  A.corpNew = function () { U.form = "new"; U.guide = ""; render(); };
  A.corpEdit = function (el) { U.form = el.dataset.id; U.guide = ""; render(); };
  A.corpCancel = function () { U.form = null; render(); };
  A.corpColorPick = function (el) {
    const inp = document.getElementById("cfColor");
    if (inp) inp.value = el.dataset.c || "#0E7C86";
    const box = el.parentNode;
    if (box) box.querySelectorAll(".bsup-sw-color").forEach(function (b) { b.classList.remove("on"); });
    el.classList.add("on");
  };
  A.corpSave = function () {
    const d = readCorpForm();
    if (!d.name || !d.accessCode || !d.emailDomain) { alert("필수 입력: 기업명 · 폐쇄몰 인증코드 · 사내 이메일 도메인"); return; }
    const dbv = db();
    if (U.form && U.form !== "new") {
      const c = ST.corpById(U.form);
      if (!c) return;
      Object.assign(c, d);
      c.updatedAt = Date.now();
      flash("기업 고객 수정 저장 ✓");
    } else {
      const id = ST.nextId("c");
      dbv.corps.push(Object.assign({ id: id, createdAt: Date.now(), demo: false }, d));
      flash("새 기업 고객 등록 ✓");
    }
    U.form = null;
    ST.save(); render();
  };
  A.corpGuide = function (el) { U.guide = U.guide === el.dataset.id ? "" : el.dataset.id; render(); };
  A.corpCopy = function (el) {
    const c = ST.corpById(el.dataset.id);
    if (!c) return;
    const txt = CORP.corpUrl(c, true);
    const ok = copyText(txt);
    const sp = el.querySelector("span") || el;
    const prev = sp.textContent;
    sp.textContent = ok ? "복사됨 ✓" : "복사 실패";
    el.classList.add("copied");
    setTimeout(function () { if (sp.isConnected) { sp.textContent = prev; el.classList.remove("copied"); } }, 1800);
    if (!ok) alert("링크를 복사할 수 없습니다. 링크를 길게 눌러 복사하세요: " + txt);
  };
  A.corpFilterReset = function () { U.fCorp = ""; U.fDept = ""; U.fEmp = ""; U.fCat = ""; render(); };
  A.corpApprove = function (el) {
    const o = (db().corpOrders || []).filter(function (x) { return x.id === el.dataset.id; })[0];
    if (!o) return;
    CORP.approveOrder(o, "본사 총괄 관리자");
    flash("승인 완료 · " + o.no + " (" + o.employee + ")");
    render();
  };
  A.corpReject = function (el) {
    const o = (db().corpOrders || []).filter(function (x) { return x.id === el.dataset.id; })[0];
    if (!o) return;
    if (!confirm(o.no + " · " + o.employee + " 예약을 반려합니까?\n반려된 예약은 월말 통합 정산에서 제외됩니다.")) return;
    CORP.rejectOrder(o, "본사 총괄 관리자");
    flash("반려 · " + o.no);
    render();
  };
  A.corpTaxDoc = function (el) {
    const c = ST.corpById(el.dataset.id);
    if (!c) return;
    const dbv = db();
    const month = curMonth();
    const m = CORP.monthly(dbv, month);
    const r = m.rows[c.id];
    const orders = (dbv.corpOrders || []).filter(function (o) {
      return o.corpId === c.id && CORP.monthOf(o) === month && CORP.isBillable(o);
    });
    if (!orders.length) { alert("이 달 승인된 정산 대상 예약이 없습니다."); return; }
    const year = month.split("-")[0], mm = month.split("-")[1];
    const docNo = "CP-TAX-" + year + mm + "-" + c.id.replace(/^c_0*/, "");
    const body = '<div class="bp-parties"><div><span>공급자 (Supplier)</span><b>MEMBERSTOUR Co., Ltd. · Korea Pass</b><p>Korea Pass B2E Desk · Seoul</p></div>' +
      '<div><span>공급받는자 (Corporate Buyer)</span><b>' + esc(c.name) + "</b><p>" + esc(c.contact || "-") + " · @" + esc(c.emailDomain) + "</p></div></div>" +
      '<table class="bp-table"><thead><tr><th>이용일</th><th>구분</th><th>상품</th><th>직원 · 부서</th><th class="n">수량</th><th class="n">금액</th></tr></thead><tbody>' +
      orders.map(function (o) {
        return "<tr><td>" + esc(CORP.dLbl(o.dateISO)) + "</td><td>" + esc(CORP.CAT_LBL[o.itemType] || o.itemType) + "</td><td>" + esc(o.title) + "</td><td>" +
          esc(o.employee) + " · " + esc(o.dept) + '</td><td class="n">' + o.units + '</td><td class="n b">' + esc(won(o.total)) + "</td></tr>";
      }).join("") +
      "</tbody></table>" +
      '<div class="bp-sum">' +
      '<div class="bp-sum-row"><span>공급가액 합계</span><span>' + esc(won(r.supply)) + "</span></div>" +
      '<div class="bp-sum-row"><span>부가세 (10%)</span><span>' + esc(won(r.vat)) + "</span></div>" +
      '<div class="bp-sum-row grand"><span>합계 (세액 포함)</span><span>' + esc(won(r.billable)) + "</span></div></div>" +
      '<p class="bp-p">' + esc(c.name) + " " + esc(CORP.ymLbl(month)) + "분 법인 후불 월말 통합 정산입니다. 승인 완료된 예약 " + orders.length + "건을 기업별 세금계산서 <b>1건</b>으로 발행하며, " +
      esc((c.policy && c.policy.billingDay) || "익월 10일") + " 입금 기준입니다. 승인 대기 예약은 승인 후 다음 정산월에 반영됩니다.</p>" +
      '<div class="bcard-sub">부서별 지출 합계</div>' +
      '<table class="bp-table"><thead><tr><th>부서</th><th class="n">지출 합계</th></tr></thead><tbody>' +
      Object.keys(r.byDept).sort(function (a, b) { return r.byDept[b] - r.byDept[a]; }).map(function (d) {
        return "<tr><td>" + esc(d) + '</td><td class="n b">' + esc(won(r.byDept[d])) + "</td></tr>";
      }).join("") + "</tbody></table>";
    APP.openDoc(APP.paper("법인 월말 통합 정산서 · 세금계산서 (1건)", docNo, body,
      "본 요청서는 " + esc(c.name) + " 귀하의 " + esc(CORP.ymLbl(month)) + "분 법인 후불 통합 정산 및 전자세금계산서 1건 발행 요청서입니다."));
  };

  /* ---------- filter & month selects ---------- */
  document.addEventListener("change", function (e) {
    const el = e.target;
    if (!el || !el.dataset) return;
    if (el.dataset.corpFilter) {
      const map = { Corp: "fCorp", Dept: "fDept", Emp: "fEmp", Cat: "fCat" };
      U[map[el.dataset.corpFilter]] = el.value || "";
      render();
    } else if (el.dataset.corpMonth != null) {
      U.month = el.value || "";
      render();
    }
  });

  /* ---------- register ---------- */
  window.B2B_VIEWS = window.B2B_VIEWS || {};
  window.B2B_VIEWS.corp = corpView;
  Object.assign(APP.actions, A);
  window.B2B_CORP_UI = { U: U };
})();
