/* Korea Pass B2B — 🔔 알림 · 메시징 센터 (5단계 트리거 · 3종 대상 미리보기 · 템플릿 검수/수정 · 발송 로그)
   register: window.B2B_VIEWS.notify = notifyView; actions in APP.actions (n*). */
(function () {
  "use strict";
  var APP = window.B2B_APP, ST = APP.ST, D = APP.D;
  var N = window.B2B_NOTIFY;
  var esc = APP.esc, ic = APP.ic, kpi = APP.kpi, nf = APP.nf, won = APP.won;
  var CH = N.CHANNELS, AUD = N.AUDIENCES, TRG = N.TRIGGERS;

  var UI = { filter: "all", previewGroup: null, tplEdit: null, failSim: false, lastGroup: null };
  var TEST_LBL = {
    booked: "📩 예약 접수 알림 테스트 쏘기",
    deposit: "💳 예약금 입금 알림 테스트 쏨",   /* replaced below with exact brief label */
    confirmed: "✅ 최종 확정 알림 테스트 쏘기",
    remind: "⏰ D-1 리마인드 알림 테스트 쏘기",
    canceled: "🚫 취소 · 환불 알림 테스트 쏴 보기"
  };
  TEST_LBL.deposit = "💳 예약금 입금 알림 테스트 쏘기";

  function db() { return APP.db(); }
  function session() { return ST.session() || {}; }
  function isAdmin() { return session().role === "admin"; }
  function visibleList(d, s) {
    var list = N.sortedAsc((d.notifications || []));
    if (s.role === "partner" && s.partnerId) {
      list = list.filter(function (n) { return n.partnerId === s.partnerId || n.sellerId === s.partnerId; });
    }
    return list;
  }
  function trigTone(id) {
    var tg = N.triggerOf(id);
    return tg ? tg.tone : "ghost";
  }
  function langLbl(l) {
    return l === "ja" ? "日本語 (JA)" : l === "zh" ? "中文 (ZH)" : "English (EN)";
  }
  function sourceLbl(n) {
    return n.source === "oms" ? "OMS 연동 자동발송"
      : n.source === "store" ? "화이트라벨 스토어 예약"
      : n.source === "corp" ? "기업 폐쇄몰 예약"
      : n.source === "hub" ? "알림 센터 테스트"
      : "데모 시드";
  }
  function statusChip(n) {
    if (n.status === "sent") return '<span class="bchip green">✓ 발송 성공</span>';
    if (n.status === "fallback") return '<span class="bchip amber">⚠️ 알림톡 실패 → SMS 자동전환</span>';
    return '<span class="bchip red">✕ 발송 실패</span>';
  }
  function channelTag(n) {
    if (n.status === "fallback") return '<span class="bnt-ch alitalk fb">SMS 자동전환</span>';
    return '<span class="bnt-ch ' + esc(n.channel) + '">' + esc(shortChannel(n.channel)) + "</span>";
  }
  function shortChannel(ch) {
    return ch === "alitalk" ? "💬 카카오 알림톡" : ch === "email" ? "✉️ 이메일" : ch === "whatsapp" ? "WhatsApp" : ch === "sms" ? "SMS" : ch;
  }
  function fmtDT(ts) { return N.fmtDateTime(ts); }

  /* ---------------- order target for test sends ---------------- */
  function pickTarget(d) {
    var list = (d.orders || []).slice().reverse();
    for (var i = 0; i < list.length; i++) if (list[i].status !== "canceled") return list[i];
    var co = (d.corpOrders || []).slice().reverse();
    for (var j = 0; j < co.length; j++) if (co[j].status !== "canceled") return co[j];
    return { id: "demo", no: "MT-DEMO", title: "데모 투어", customer: "데모 고객", pax: 1, dateISO: ST.iso(3), channel: "domestic", partnerId: null, retail: 300000, wholesale: 240000 };
  }
  function depositOpts(o) {
    return { deposit: { amount: N.defaultDeposit(o), payer: N.custName(o), dueISO: N.defaultDue(o), paid: true } };
  }

  /* ---------------- realistic preview cards ---------------- */
  function kakaoCard(n) {
    var fb = n.status === "fallback";
    return '<div class="bnt-alim' + (fb ? " is-fb" : "") + '">' +
      '<div class="bnt-alim-h"><span class="bnt-k">TALK</span><b>Korea Pass (멤버스투어)</b>' +
      (fb ? '<span class="bnt-verified bad">⚠️ 알림톡 실패 · SMS 전환</span>' : '<span class="bnt-verified">✓ 카카오 검수 승인</span>') + "</div>" +
      '<div class="bnt-alim-b">' + esc(n.body) + "</div>" +
      (fb ? '<div class="bnt-fb">⚠️ 알림톡 발송 실패 → SMS 자동 전환 발송 (문자 20원)</div>' +
        '<div class="bnt-sms"><b>[SMS · Korea Pass]</b> ' + esc(n.body) + "</div>" : "") +
      '<div class="bnt-alim-f"><span>' + (fb ? "SMS 자동전환 발송" : "카카오톡 알림톡") + "</span><span>수신 " + esc(n.to) + " · " + esc(n.toContact) + "</span></div>" +
      "</div>";
  }
  function emailCard(n) {
    var noSafe = String(n.orderNo || "booking").replace(/[^A-Za-z0-9]/g, "");
    var att = n.trigger === "confirmed"
      ? "📎 확정 바우처 PDF 첨부 (voucher_" + esc(noSafe) + ".pdf)"
      : (n.trigger === "deposit" ? "📎 예약금 영수증 PDF 첨부 (receipt_" + esc(noSafe) + ".pdf)" : "📎 예약 안내서 PDF 첨부 (booking_" + esc(noSafe) + ".pdf)");
    return '<div class="bnt-mail">' +
      '<div class="bnt-mail-h"><span class="bnt-mail-ic">✉️</span>' +
      '<div class="bnt-mail-meta"><b>' + esc(n.title) + "</b><span>Korea Pass (멤버스투어) &lt;no-reply@memberstour.kr&gt; → " + esc(n.to) + " &lt;" + esc(n.toContact) + "&gt;</span></div>" +
      '<span class="bchip violet">🌐 ' + esc(langLbl(n.lang)) + "</span></div>" +
      '<div class="bnt-mail-b">' + esc(n.body) + "</div>" +
      '<div class="bnt-mail-att">' + att + "</div>" +
      '<div class="bnt-mail-f"><span>다국어 이메일 자동 발송 · ' + esc(langLbl(n.lang)) + "</span><span>건당 0원 · 수신 " + esc(n.to) + "</span></div>" +
      "</div>";
  }
  function whatsappCard(n) {
    return '<div class="bnt-wa">' +
      '<div class="bnt-wa-h"><span class="bnt-wa-ic">●</span><b>WhatsApp · Korea Pass (멤버스투어)</b><span>' + esc(n.toContact) + "</span></div>" +
      '<div class="bnt-wa-b"><div class="bnt-wa-bubble">' + esc(n.body) + '<span class="bnt-wa-meta">' + esc(N.fmtClock(n.at)) + " ✓✓</span></div></div>" +
      '<div class="bnt-wa-f">WhatsApp Business API · ' + esc(langLbl(n.lang)) + " · 건당 30원 (시뮬레이션)</div>" +
      "</div>";
  }
  function cardBody(n) {
    if (n.channel === "alitalk" || n.channel === "sms") return kakaoCard(n);
    if (n.channel === "email") return emailCard(n);
    if (n.channel === "whatsapp") return whatsappCard(n);
    return '<div class="bnt-alim-b">' + esc(n.body) + "</div>";
  }
  function cardHTML(n) {
    var a = AUD[n.audience] || { label: n.audience, icon: "•", tone: "ghost" };
    return '<div class="bnt-card" data-aud="' + esc(n.audience) + '" data-channel="' + esc(n.channel) + '" data-status="' + esc(n.status) + '" data-nid="' + esc(n.id) + '">' +
      '<div class="bnt-card-h"><span class="bchip ' + a.tone + '">' + a.icon + " " + esc(a.label) + "</span>" +
      '<span class="bnt-ch ' + esc(n.channel) + (n.status === "fallback" ? " fb" : "") + '">' + esc(n.status === "fallback" ? "SMS 자동전환" : shortChannel(n.channel)) + "</span>" +
      statusChip(n) + '<span class="bnt-card-t">' + esc(n.title) + "</span></div>" +
      cardBody(n) +
      '<div class="bnt-card-f"><span>' + esc(fmtDT(n.at)) + "</span><span>" + esc(sourceLbl(n)) + "</span><span>" + (n.cost ? esc(won(n.cost)) : "무료") + "</span></div>" +
      "</div>";
  }
  function cardsHTML(items) {
    return '<div class="bnt-cards">' + items.map(cardHTML).join("") + "</div>";
  }

  /* ---------------- toast + modal ---------------- */
  function toast(html) {
    var el = document.getElementById("bntToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "bntToast";
      el.className = "bnt-toast";
      document.body.appendChild(el);
    }
    el.innerHTML = html;
    el.classList.add("on");
    if (toast._t) clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove("on"); }, 4200);
  }
  function openModal(groupId) {
    var d = db();
    var items = N.groupItems(d.notifications || [], groupId);
    if (!items.length) return;
    var first = items[0];
    var old = document.getElementById("bntModal");
    if (old) old.remove();
    var wrap = document.createElement("div");
    wrap.className = "bnt-modal-bg";
    wrap.id = "bntModal";
    wrap.innerHTML = '<div class="bnt-modal" role="dialog" aria-modal="true" aria-label="발송 미리보기">' +
      '<div class="bnt-modal-h"><b>📨 발송 미리보기</b>' +
      '<span class="bchip ' + trigTone(first.trigger) + '">' + esc(first.triggerLabel) + "</span>" +
      '<span class="bchip ghost">' + esc(first.orderNo) + "</span>" +
      '<span class="btiny">' + esc(fmtDT(first.at)) + " · " + items.length + "건</span>" +
      '<button class="bbtn xs line bnt-modal-x" type="button" data-b="nCloseModal">닫기 ✕</button></div>' +
      cardsHTML(items) + "</div>";
    document.body.appendChild(wrap);
  }
  function closeModal() {
    var m = document.getElementById("bntModal");
    if (m) m.remove();
  }

  /* ---------------- OMS inline panel (order view) ---------------- */
  function omsPanel() {
    if (!UI.lastGroup) return "";
    var d = db();
    var items = N.groupItems(d.notifications || [], UI.lastGroup);
    if (!items.length) return "";
    var first = items[0];
    return '<div class="bcard bnt-oms-panel" id="bntOmsPanel">' +
      '<div class="bcard-h">🔔 방금 자동 발송된 알림 <b class="bbadge">' + items.length + "</b>" +
      '<span class="bchip ' + trigTone(first.trigger) + '">' + esc(first.triggerLabel) + "</span>" +
      '<span class="bchip ghost">' + esc(first.orderNo) + "</span>" +
      '<button class="bbtn xs line" type="button" data-b="nOpenGroup" data-g="' + esc(first.groupId) + '">📨 미리보기</button>' +
      '<button class="bbtn xs line" type="button" data-b="nav" data-v="notify">알림 · 메시징 센터 열기 ↗</button></div>' +
      items.map(function (n) {
        var a = AUD[n.audience] || { label: n.audience, icon: "", tone: "ghost" };
        return '<div class="bnt-oms-row" data-nid="' + esc(n.id) + '"><span class="bchip ' + a.tone + '">' + a.icon + " " + esc(a.label) + "</span>" +
          channelTag(n) + '<span class="bnt-oms-to">' + esc(n.to) + " · " + esc(n.toContact) + "</span>" +
          '<span class="bnt-oms-t">' + esc(n.title) + "</span>" + statusChip(n) + "</div>";
      }).join("") +
      '<div class="btiny">고객·판매사·파트너사 알림이 발송 로그(koreapass.b2b.v1.notifications)에 자동 적재되었습니다.</div>' +
      "</div>";
  }

  /* ---------------- view ---------------- */
  function notifyView() {
    var d = db();
    var s = session();
    var admin = isAdmin();
    var list = visibleList(d, s);
    var st = N.stats(list);
    var allTpl = N.allTemplates(d);
    var approvedTpl = allTpl.filter(function (t) { return t.approved; }).length;
    var pendingTpl = allTpl.length - approvedTpl;
    var target = pickTarget(d);

    /* KPI */
    var kpis = '<div class="bkpis">' +
      kpi("누적 발송 건수", nf(st.total) + "건", "", "성공 " + st.okCount + " · SMS 전환 " + st.fallbackCount + " · 실패 " + st.failedCount) +
      kpi("예약금 입금 알림 건수", st.depositCount + "건", "teal", "② 예약금 입금 확인 트리거") +
      kpi("알림톡 성공률", st.alitalkRate + "%", st.alitalkRate >= 95 ? "green" : "amber", "알림톡 " + st.ch.alitalk.total + "건 중 성공 " + st.ch.alitalk.ok + "건") +
      kpi("예상 발송 비용", won(st.cost), "coral", "알림톡 9원/건 기준 · VAT 별도") +
      "</div>" +
      '<div class="bkpis">' +
      kpi("이메일 성공률", st.emailRate + "%", st.emailRate >= 95 ? "green" : "amber", "해외 고객 다국어 메일 " + st.ch.email.total + "건") +
      kpi("WhatsApp 성공률", st.whatsappRate + "%", st.whatsappRate >= 95 ? "green" : "amber", "WhatsApp " + st.ch.whatsapp.total + "건") +
      kpi("SMS 자동전환", st.fallbackCount + "건", st.fallbackCount ? "amber" : "", "알림톡 실패 시 자동 대체 발송") +
      kpi("카카오 검수 승인", approvedTpl + " / " + allTpl.length, "green", pendingTpl + "건 검수 심사중") +
      "</div>";

    /* quick test */
    var testBtns = TRG.map(function (tg) {
      var primary = tg.id === "deposit";
      return '<button class="bbtn sm ' + (primary ? "primary" : "line") + '" type="button" data-b="nTest" data-t="' + tg.id + '">' + esc(TEST_LBL[tg.id] || tg.label) + "</button>";
    }).join("");
    var quick = '<div class="bcard" id="bntTest">' +
      '<div class="bcard-h">🔔 알림 발송 테스트 · 5단계 트리거 <span class="bchip ghost">대상 3종 동시 발송</span></div>' +
      '<div class="btiny">테스트 대상 오더: <b>' + esc(target.no) + " · " + esc(target.title) + " · " + esc(N.custName(target)) + "</b>" +
      (N.isIntlCustomer(target) ? ' <span class="bchip violet">🌏 해외 고객 → 다국어 이메일 + WhatsApp</span>' : ' <span class="bchip ghost">국내 고객 → 카카오톡 알림톡</span>') + "</div>" +
      (admin
        ? '<div class="bbtn-row2 bnt-testrow">' + testBtns + "</div>"
        : '<div class="bcard-note" style="margin-top:8px">테스트 발송은 본사 최고 관리자 계정에서만 가능합니다. 아래 발송 로그와 템플릿은 내 파트너사 관련 알림만 표시됩니다.</div>') +
      '<div class="bchips">' +
      '<button class="bpick' + (UI.failSim ? " on" : "") + '" type="button" data-b="nFailSim">⚠️ 알림톡 실패 → SMS 자동 전환 시뮬레이션 ' + (UI.failSim ? "ON" : "OFF") + "</button>" +
      '<button class="bpick" type="button" data-b="nPreviewLatest">🔎 최신 발송 미리보기</button>' +
      (!admin ? "" : '<span class="btiny">건당 단가: 알림톡 9원 · SMS 전환 20원 · 이메일 0원 · WhatsApp 30원 (시뮬레이션)</span>') +
      "</div></div>";

    /* 5-step flow */
    var flow = '<div class="bcard" id="bntFlow"><div class="bcard-h">5단계 알림 트리거 <span class="bchip teal">② 예약금 입금 확인 핵심 반영</span>' +
      '<button class="bbtn xs line" type="button" data-b="nFilter" data-v="all" style="margin-left:auto">전체 보기</button></div>' +
      '<div class="bnt-flow">' + TRG.map(function (tg) {
        var cnt = list.filter(function (n) { return n.trigger === tg.id; }).length;
        return '<button class="bnt-step' + (UI.filter === tg.id ? " on" : "") + '" type="button" data-b="nFilter" data-v="' + tg.id + '" data-trigger="' + tg.id + '">' +
          '<span class="bnt-step-top"><span class="bnt-step-no">' + tg.no + "</span>" + (tg.id === "deposit" ? '<span class="bchip green">예약금</span>' : "") + "</span>" +
          "<b>" + esc(tg.label) + "</b>" +
          '<span class="bnt-step-a">' + tg.audiences.map(function (a) { return AUD[a].label; }).join(" · ") + "</span>" +
          '<span class="bnt-step-d">' + esc(tg.desc) + "</span>" +
          '<span class="bnt-step-c">' + cnt + "건</span></button>";
      }).join("") + "</div></div>";

    /* preview */
    var gids = N.groupIdsDesc(list);
    var pg = UI.previewGroup && gids.indexOf(UI.previewGroup) >= 0 ? UI.previewGroup : (gids[0] || null);
    var pItems = pg ? N.groupItems(list, pg) : [];
    var prev;
    if (!pItems.length) {
      prev = '<div class="bcard" id="bntPreview"><div class="bcard-h">📨 발송 미리보기</div>' + APP.emptyBox("아직 발송된 알림이 없습니다. 위 테스트 버튼이나 OMS 예약금 입금 확인으로 알림을 발송해 보세요.") + "</div>";
    } else {
      var f = pItems[0];
      prev = '<div class="bcard" id="bntPreview" data-group="' + esc(pg) + '">' +
        '<div class="bcard-h">📨 발송 미리보기 <span class="bchip ' + trigTone(f.trigger) + '">' + esc(f.triggerNo || "") + " " + esc(f.triggerLabel) + "</span>" +
        '<span class="bchip ghost">' + esc(f.orderNo) + "</span>" +
        '<span class="btiny">' + esc(fmtDT(f.at)) + " · " + pItems.length + "건 · " + esc(sourceLbl(f)) + "</span></div>" +
        cardsHTML(pItems) +
        '<div class="bnt-prev-foot"><button class="bbtn xs line" type="button" data-b="nOpenGroup" data-g="' + esc(pg) + '">🔎 크게 보기</button>' +
        '<span class="btiny">카카오톡 알림톡(노란 카드) · 해외 고객은 다국어 이메일(바우처 PDF 배지) + WhatsApp 카드로 발송됩니다.</span></div></div>';
    }

    /* templates */
    var tplHTML = '<div class="bcard" id="bntTemplates"><div class="bcard-h">📋 템플릿 목록 · 검수 상태 <span class="bchip green">✓ 카카오 검수 승인 ' + approvedTpl + "</span>" +
      (pendingTpl ? '<span class="bchip amber">⏳ 검수 심사중 ' + pendingTpl + "</span>" : "") +
      '<span class="btiny">변수 #{...}는 발송 시점에 실제 값으로 치환됩니다.</span></div>' +
      allTpl.map(function (tpl) {
        var vars = N.templateVars(tpl);
        var open = UI.tplEdit === tpl.id;
        var row = '<div class="bnt-tpl' + (open ? " open" : "") + '" data-tpl="' + esc(tpl.id) + '">' +
          '<div class="bnt-tpl-h">' +
          '<span class="bchip ' + trigTone(tpl.trigger) + '">' + esc(tpl.triggerLabel) + "</span>" +
          '<span class="bchip ' + AUD[tpl.audience].tone + '">' + AUD[tpl.audience].icon + " " + esc(tpl.audienceLabel) + "</span>" +
          "<b>" + esc(tpl.title) + "</b>" +
          (tpl.approved ? '<span class="bchip green">✓ 카카오 검수 승인</span>' : '<span class="bchip amber">⏳ 카카오 검수 심사중</span>') +
          (tpl.edited ? '<span class="bchip violet">수정됨</span>' : "") +
          (admin ? '<button class="bbtn xs line bnt-tpl-btn" type="button" data-b="nTplEdit" data-id="' + esc(tpl.id) + '">✏️ ' + (open ? "닫기" : "보기·수정") + "</button>" : "") +
          "</div>" +
          '<div class="bchips">' + vars.map(function (v) { return '<span class="bnt-var">#{' + esc(v) + "}</span>"; }).join("") + "</div>" +
          (open ? tplEditor(tpl, target) : "") +
          "</div>";
        return row;
      }).join("") + "</div>";

    /* log */
    var flt = list.filter(function (n) { return UI.filter === "all" || n.trigger === UI.filter; }).slice().reverse();
    var shown = flt.slice(0, 90);
    var filterChips = '<div class="bchips">' +
      '<button class="bpick' + (UI.filter === "all" ? " on" : "") + '" type="button" data-b="nFilter" data-v="all">전체 ' + list.length + "</button>" +
      TRG.map(function (tg) {
        var c = list.filter(function (n) { return n.trigger === tg.id; }).length;
        return '<button class="bpick' + (UI.filter === tg.id ? " on" : "") + '" type="button" data-b="nFilter" data-v="' + tg.id + '">' + tg.no + " " + esc(tg.label) + " " + c + "</button>";
      }).join("") + "</div>";
    var logRows = shown.length ? shown.map(function (n) {
      var a = AUD[n.audience] || { label: n.audience, tone: "ghost" };
      return '<button class="bnt-logrow" type="button" data-b="nOpenGroup" data-g="' + esc(n.groupId) + '" data-trigger="' + esc(n.trigger) + '" data-aud="' + esc(n.audience) + '">' +
        '<span class="bnt-lr-time">' + esc(fmtDT(n.at).slice(2)) + "</span>" +
        '<span class="bchip ' + trigTone(n.trigger) + '">' + esc((n.triggerNo || "") + " " + n.triggerLabel) + "</span>" +
        '<span class="bchip ' + a.tone + '">' + esc(a.label) + "</span>" +
        channelTag(n) +
        '<span class="bnt-lr-to">' + esc(n.to) + "</span>" +
        '<span class="bnt-lr-title">' + esc(n.title) + "</span>" +
        '<span class="bnt-lr-e">' + (n.cost ? esc(won(n.cost)) : "무료") + " " + statusChip(n) + "</span></button>";
    }).join("") : APP.emptyBox("조건에 맞는 발송 로그가 없습니다.");
    var logCard = '<div class="bcard" id="bntLog"><div class="bcard-h">🧾 발송 로그 <span class="bchip ghost">' + flt.length + "건</span>" +
      '<span class="btiny">행을 누르면 해당 오더의 3종 알림을 함께 미리볼 수 있습니다.</span></div>' +
      filterChips + '<div class="bnt-log">' + logRows + "</div>" +
      (flt.length > shown.length ? '<div class="btiny">최근 ' + shown.length + "건만 표시합니다(총 " + flt.length + "건).</div>" : "") + "</div>";

    return '<div class="bcard-note top">🔔 <b>알림 · 메시징 시뮬레이터</b> — 예약 접수 · 예약금 입금 · 최종 확정 · D-1 리마인드 · 취소·환불 5단계에서 고객·판매사·파트너사에게 나가는 알림톡/이메일/WhatsApp을 미리 보고 테스트 발송합니다. 실제 발송은 이뤄지지 않으며 모든 기록은 이 브라우저(localStorage · koreapass.b2b.v1)에만 저장됩니다. ' +
      '<b>예약금 입금 알림</b>은 OMS의 <b>💳 예약금 입금 확인</b> 버튼과 즉시 연동됩니다.</div>' +
      kpis + quick + flow + prev + tplHTML + logCard;
  }

  function tplEditor(tpl, target) {
    var sample = N.renderText(tpl.body, N.buildVars(target, depositOpts(target)));
    var langs = tpl.langs ? ["en", "ja", "zh"] : [];
    return '<div class="bnt-tpl-ed" id="tplEd_' + esc(tpl.id) + '">' +
      '<label class="bfield"><span>제목</span><input id="ntpl_' + esc(tpl.id) + '_title" value="' + esc(tpl.title) + '"></label>' +
      '<label class="bfield"><span>본문 (기본 · 국내 고객 카카오 알림톡)</span><textarea id="ntpl_' + esc(tpl.id) + '_body" rows="5">' + esc(tpl.body) + "</textarea></label>" +
      langs.map(function (l) {
        return '<label class="bfield"><span>해외 고객 이메일/WhatsApp · ' + esc(langLbl(l)) + '</span><textarea id="ntpl_' + esc(tpl.id) + "_" + l + '" rows="4">' + esc((tpl.langs && tpl.langs[l]) || "") + "</textarea></label>";
      }).join("") +
      '<div class="bbtn-row2"><button class="bbtn sm primary" type="button" data-b="nTplSave" data-id="' + esc(tpl.id) + '">저장</button>' +
      '<button class="bbtn sm line" type="button" data-b="nTplReset" data-id="' + esc(tpl.id) + '">기본값 복원</button>' +
      '<span class="btiny">수정하면 이 브라우저의 발송 템플릿에 즉시 반영됩니다.</span></div>' +
      '<div class="bcard-note">치환 미리보기 (최근 오더 기준: ' + esc(N.custName(target)) + " · " + esc(target.no) + ')<div class="bnt-tpl-sample">' + esc(sample) + "</div></div>" +
      "</div>";
  }

  /* ---------------- actions ---------------- */
  var A = {};
  A.nFilter = function (el) { UI.filter = el.dataset.v || "all"; APP.render(); };
  A.nFailSim = function () { UI.failSim = !UI.failSim; APP.render(); };
  A.nPreviewLatest = function () {
    var d = db(), list = visibleList(d, session());
    var gids = N.groupIdsDesc(list);
    if (!gids.length) { toast("발송된 알림이 아직 없습니다."); return; }
    UI.previewGroup = gids[0];
    APP.render();
    var el = document.getElementById("bntPreview");
    if (el && el.scrollIntoView) { try { el.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {} }
  };
  A.nTest = function (el) {
    var trigger = el.dataset.t;
    var tg = N.triggerOf(trigger);
    if (!tg) return;
    var d = db();
    var o = pickTarget(d);
    var opts = { source: "hub", failSim: UI.failSim };
    if (trigger === "deposit") { opts.deposit = depositOpts(o).deposit; }
    var res = N.fire(trigger, o, opts);
    ST.save();
    UI.lastGroup = res.groupId;
    UI.previewGroup = res.groupId;
    toast("🔔 " + esc(tg.label) + " 알림 <b>" + res.items.length + "건</b> 발송 완료 — 발송 로그에 적재되었습니다." +
      '<button class="bbtn xs line" type="button" data-b="nToastOpen" data-g="' + esc(res.groupId) + '">미리보기</button>');
    APP.render();
    return res;
  };
  A.nToastOpen = function (el) { openModal(el.dataset.g || UI.lastGroup); };
  A.nOpenGroup = function (el) { openModal(el.dataset.g || (el.closest && el.closest("[data-group]") && el.closest("[data-group]").dataset.group)); };
  A.nCloseModal = function () { closeModal(); };
  A.nTplEdit = function (el) {
    var id = el.dataset.id;
    UI.tplEdit = UI.tplEdit === id ? null : id;
    APP.render();
  };
  A.nTplSave = function (el) {
    var id = el.dataset.id;
    var d = db();
    var g = function (suf) { var x = document.getElementById("ntpl_" + id + suf); return x ? x.value : null; };
    var patch = { title: g("_title"), body: g("_body") };
    if (N.getTemplate(d, id).langs) {
      patch.langs = { en: g("_en"), ja: g("_ja"), zh: g("_zh") };
    }
    N.saveTemplate(d, id, patch);
    ST.save();
    UI.tplEdit = null;
    toast("📋 템플릿이 저장되었습니다.");
    APP.render();
  };
  A.nTplReset = function (el) {
    var id = el.dataset.id;
    N.resetTemplate(db(), id);
    ST.save();
    toast("📋 기본 템플릿으로 복원되었습니다.");
    APP.render();
  };

  Object.assign(APP.actions, A);
  (window.B2B_VIEWS = window.B2B_VIEWS || {}).notify = notifyView;

  window.B2B_NOTIFY_UI = {
    UI: UI, view: notifyView, toast: toast, openModal: openModal, closeModal: closeModal,
    omsPanel: omsPanel, cardHTML: cardHTML, cardsHTML: cardsHTML, statusChip: statusChip, channelTag: channelTag,
    setLastGroup: function (g) { UI.lastGroup = g; },
    lastGroup: function () { return UI.lastGroup; }
  };
})();
