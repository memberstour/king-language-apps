/* Korea Pass B2B — 알림 · 메시징 코어 (예약 접수 → 예약금 입금 → 최종 확정 → D-1 리마인드 → 취소·환불).
   판매사 · 파트너사 · 고객 3종 대상에게 카카오 알림톡 / SMS 자동전환 / 다국어 이메일 / WhatsApp 발송 기록을
   같은 localStorage 저장소(koreapass.b2b.v1).notifications 에 적재한다. 순수 함수 + 저장소 어댑터. */
window.B2B_NOTIFY = (function () {
  "use strict";
  var ST = window.B2B_STORE;

  /* ---------- channels (건당 단가는 시뮬레이션) ---------- */
  var CHANNELS = {
    alitalk: { id: "alitalk", label: "카카오톡 알림톡", short: "알림톡", cost: 9 },
    sms: { id: "sms", label: "SMS 자동전환", short: "SMS", cost: 20 },
    email: { id: "email", label: "다국어 이메일", short: "이메일", cost: 0 },
    whatsapp: { id: "whatsapp", label: "WhatsApp", short: "WhatsApp", cost: 30 }
  };
  var AUDIENCES = {
    customer: { id: "customer", label: "고객", icon: "👤", tone: "teal" },
    seller: { id: "seller", label: "판매사", icon: "🏢", tone: "violet" },
    partner: { id: "partner", label: "파트너사", icon: "🤝", tone: "amber" }
  };
  var TRIGGERS = [
    { id: "booked", no: "①", label: "예약 접수", tone: "teal",
      desc: "고객 접수 안내 · 판매사 수배 확인 요청 · 파트너사 내 링크 신규 예약 실적",
      audiences: ["customer", "seller", "partner"] },
    { id: "deposit", no: "②", label: "예약금 입금 확인", tone: "green",
      desc: "고객 예약금 영수증·잔금 기한 · 판매사 예약금 확보·수배/출발 준비 개시 · 파트너사 마진/커미션 확정 대기",
      audiences: ["customer", "seller", "partner"] },
    { id: "confirmed", no: "③", label: "최종 확정", tone: "violet",
      desc: "고객 확정 바우처 PDF·집합 안내 · 파트너사 최종 확정 및 정산 예정 반영",
      audiences: ["customer", "partner"] },
    { id: "remind", no: "④", label: "출발 1일 전 리마인드", tone: "amber",
      desc: "고객 집합 장소·담당/가이드 연락처 · 판매사 최종 인원·특이사항 재확인",
      audiences: ["customer", "seller"] },
    { id: "canceled", no: "⑤", label: "취소 · 환불", tone: "red",
      desc: "고객 취소·환불 규정/예약금 반환 안내 · 판매사/파트너사 취소 통보",
      audiences: ["customer", "seller", "partner"] }
  ];
  function triggerOf(id) {
    for (var i = 0; i < TRIGGERS.length; i++) if (TRIGGERS[i].id === id) return TRIGGERS[i];
    return null;
  }

  /* ---------- default templates (검수 승인 상태 · 변수 #{...}) ---------- */
  var TPL_LIST = [
    {
      id: "booked_customer", trigger: "booked", audience: "customer", approved: true,
      title: "고객 · 예약 접수 안내",
      body: "안녕하세요 #{고객명}님, Korea Pass 예약이 접수되었습니다. 🎫\n\n• 상품: #{상품명}\n• 이용일: #{이용일} · #{인원}\n• 예약번호: #{예약번호}\n\n담당자가 수배를 확인한 뒤 예약금 입금 안내를 보내드립니다. 감사합니다.\n— Korea Pass (멤버스투어)",
      langs: {
        en: "Hello #{고객명},\nYour Korea Pass booking has been received. 🎫\n\n• Product: #{상품명}\n• Date: #{이용일} · #{인원}\n• Booking No.: #{예약번호}\n\nOur team will check availability and send you deposit instructions shortly.\n— Korea Pass (MEMBERSTOUR)",
        ja: "こんにちは #{고객명}様\nKorea Pass のご予約を承りました。🎫\n\n• 商品: #{상품명}\n• ご利用日: #{이용일} · #{인원}\n• 予約番号: #{예약번호}\n\n担当者が手配を確認後、予約金のお支払い案内をお送りします。\n— Korea Pass (MEMBERSTOUR)",
        zh: "您好，#{고객명}：\n您的 Korea Pass 预订已收到。🎫\n\n• 产品：#{상품명}\n• 出行日期：#{이용일} · #{인원}\n• 预订编号：#{예약번호}\n\n工作人员确认资源后，将立即发送定金支付指引。\n— Korea Pass (MEMBERSTOUR)"
      }
    },
    {
      id: "booked_seller", trigger: "booked", audience: "seller", approved: true,
      title: "판매사 · 수배 확인 요청",
      body: "🔔 신규 예약 접수 — 수배 확인 요청\n• 예약번호: #{예약번호}\n• 상품: #{상품명}\n• 이용일: #{이용일} · #{인원}\n• 고객: #{고객명}\n• 채널: #{채널} / 판매처: #{판매처}\n예약금 안내 전 수배 가능 여부를 확인해 주세요."
    },
    {
      id: "booked_partner", trigger: "booked", audience: "partner", approved: true,
      title: "파트너사 · 내 링크 신규 예약 실적 알림",
      body: "📈 내 링크 신규 예약 실적 알림\n• 예약번호: #{예약번호}\n• 상품: #{상품명}\n• 인원: #{인원} · 이용일: #{이용일}\n• 공급가: #{공급가} · 예상 마진: #{예상마진}\n• 판매처: #{판매처}\n예약금 입금 확인 후 최종 확정 단계에서 다시 안내드립니다."
    },
    {
      id: "deposit_customer", trigger: "deposit", audience: "customer", approved: true,
      title: "고객 · 예약금 입금 영수증 · 잔금 기한 안내",
      body: "안녕하세요 #{고객명}님, 💳 예약금 입금이 확인되었습니다.\n\n• 예약번호: #{예약번호}\n• 상품: #{상품명}\n• 예약금 입금액: #{예약금} (입금자: #{입금자})\n• 잔금: #{잔금}\n• 잔금 기한: #{잔금기한}까지\n\n기한 내 잔금 미입금 시 예약이 자동 취소될 수 있습니다. 잔금 입금 후 최종 확정 바우처를 보내드립니다.\n— Korea Pass (멤버스투어)",
      langs: {
        en: "Hello #{고객명},\n💳 Your deposit has been received.\n\n• Booking No.: #{예약번호}\n• Product: #{상품명}\n• Deposit received: #{예약금} (payer: #{입금자})\n• Balance due: #{잔금}\n• Payment deadline: #{잔금기한}\n\nThe balance must be paid by the deadline or the booking may be cancelled automatically. Your final voucher will follow once the balance is settled.\n— Korea Pass (MEMBERSTOUR)",
        ja: "こんにちは #{고객명}様\n💳 予約金のご入金を確認いたしました。\n\n• 予約番号: #{예약번호}\n• 商品: #{상품명}\n• 入金済み予約金: #{예약금}（入金者: #{입금자}）\n• 残金: #{잔금}\n• 残金のお支払期限: #{잔금기한}\n\n期限までに残金のお支払いがない場合、予約は自動的にキャンセルされることがあります。\n— Korea Pass (MEMBERSTOUR)",
        zh: "您好，#{고객명}：\n💳 您的定金已到账。\n\n• 预订编号：#{예약번호}\n• 产品：#{상품명}\n• 已收定金：#{예약금}（付款人：#{입금자}）\n• 尾款：#{잔금}\n• 尾款截止日：#{잔금기한}\n\n请于截止日前支付尾款，逾期预订可能自动取消。尾款结清后我们将发送最终凭证。\n— Korea Pass (MEMBERSTOUR)"
      }
    },
    {
      id: "deposit_seller", trigger: "deposit", audience: "seller", approved: true,
      title: "판매사 · 예약금 확보 · 수배/출발 준비 개시",
      body: "✅ 예약금 확보 완료 — 수배/출발 준비 개시\n• 예약번호: #{예약번호}\n• 상품: #{상품명} · 이용일: #{이용일}\n• 예약금: #{예약금} (입금자 #{입금자})\n• 잔금: #{잔금} · 기한: #{잔금기한}\n기사·가이드·차량 배차와 출발 준비를 진행해 주세요."
    },
    {
      id: "deposit_partner", trigger: "deposit", audience: "partner", approved: true,
      title: "파트너사 · 예약금 입금 완료 · 마진/커미션 확정 대기",
      body: "💰 예약금 입금 완료 — 예상 마진/커미션 확정 대기\n• 예약번호: #{예약번호}\n• 상품: #{상품명} · #{인원}\n• 공급가(정산 예정): #{공급가}\n• 예상 마진/커미션: #{예상마진}\n• 정산 반영: 최종 확정 후 #{정산월}월분\n최종 확정 시 정산 예정 금액이 확정됩니다."
    },
    {
      id: "confirmed_customer", trigger: "confirmed", audience: "customer", approved: true,
      title: "고객 · 최종 확정 바우처 PDF · 집합 안내",
      body: "안녕하세요 #{고객명}님, 🎉 예약이 최종 확정되었습니다!\n\n• 예약번호: #{예약번호}\n• 상품: #{상품명}\n• 이용일: #{이용일} · #{인원}\n• 집합 장소: #{집합장소}\n• 집합 시간: #{집합시간}\n• 담당/가이드: #{담당자}\n\n📎 확정 바우처 PDF가 첨부되어 있습니다. 현장에서 바우처 QR을 제시해 주세요.\n— Korea Pass (멤버스투어)",
      langs: {
        en: "Hello #{고객명},\n🎉 Your booking is confirmed!\n\n• Booking No.: #{예약번호}\n• Product: #{상품명}\n• Date: #{이용일} · #{인원}\n• Meeting point: #{집합장소}\n• Meeting time: #{집합시간}\n• Guide / contact: #{담당자}\n\n📎 Your confirmed voucher PDF is attached. Please show the QR code at the venue.\n— Korea Pass (MEMBERSTOUR)",
        ja: "こんにちは #{고객명}様\n🎉 ご予約が確定いたしました！\n\n• 予約番号: #{예약번호}\n• 商品: #{상품명}\n• ご利用日: #{이용일} · #{인원}\n• 集合場所: #{집합장소}\n• 集合時間: #{집합시간}\n• 担当/ガイド: #{담당자}\n\n📎 確定バウチャーPDFを添付しています。当日はQRコードをご提示ください。\n— Korea Pass (MEMBERSTOUR)",
        zh: "您好，#{고객명}：\n🎉 您的预订已最终确认！\n\n• 预订编号：#{예약번호}\n• 产品：#{상품명}\n• 出行日期：#{이용일} · #{인원}\n• 集合地点：#{집합장소}\n• 集合时间：#{집합시간}\n• 导游/联系人：#{담당자}\n\n📎 已附上确认凭证 PDF，请在现场出示二维码。\n— Korea Pass (MEMBERSTOUR)"
      }
    },
    {
      id: "confirmed_partner", trigger: "confirmed", audience: "partner", approved: true,
      title: "파트너사 · 최종 확정 및 정산 예정 반영",
      body: "📌 최종 확정 및 정산 예정 반영\n• 예약번호: #{예약번호}\n• 상품: #{상품명} · 이용일: #{이용일}\n• 정산 예정액(공급가): #{공급가}\n• 반영 월: #{정산월}월분\n확정 바우처가 고객에게 발송되었습니다."
    },
    {
      id: "remind_customer", trigger: "remind", audience: "customer", approved: true,
      title: "고객 · 출발 1일 전 리마인드 (집합 장소 · 담당/가이드 연락처)",
      body: "⏰ 내일 출발입니다! 출발 1일 전 안내\n\n• 예약번호: #{예약번호} · #{상품명}\n• 이용일: #{이용일} · #{인원}\n• 집합 장소: #{집합장소}\n• 집합 시간: #{집합시간}\n• 담당/가이드: #{담당자}\n\n신분증과 바우처(QR)를 꼭 챙겨 주세요. 즐거운 여행되세요!\n— Korea Pass (멤버스투어)",
      langs: {
        en: "⏰ See you tomorrow! Day-before reminder\n\n• Booking No.: #{예약번호} · #{상품명}\n• Date: #{이용일} · #{인원}\n• Meeting point: #{집합장소}\n• Meeting time: #{집합시간}\n• Guide / contact: #{담당자}\n\nPlease bring your ID and voucher (QR). Have a wonderful trip!\n— Korea Pass (MEMBERSTOUR)",
        ja: "⏰ 明日はいよいよご出発です！前日リマインダー\n\n• 予約番号: #{예약번호} · #{상품명}\n• ご利用日: #{이용일} · #{인원}\n• 集合場所: #{집합장소}\n• 集合時間: #{집합시간}\n• 担当/ガイド: #{담당자}\n\n身分証明書とバウチャー（QR）をご持参ください。\n— Korea Pass (MEMBERSTOUR)",
        zh: "⏰ 明天出发！出行前一天提醒\n\n• 预订编号：#{예약번호} · #{상품명}\n• 出行日期：#{이용일} · #{인원}\n• 集合地点：#{집합장소}\n• 集合时间：#{집합시간}\n• 导游/联系人：#{담당자}\n\n请携带身份证件和凭证二维码。祝您旅途愉快！\n— Korea Pass (MEMBERSTOUR)"
      }
    },
    {
      id: "remind_seller", trigger: "remind", audience: "seller", approved: true,
      title: "판매사 · 최종 인원 · 특이사항 재확인",
      body: "⏰ 출발 1일 전 최종 인원 · 특이사항 재확인\n• 예약번호: #{예약번호} · #{상품명}\n• 이용일: #{이용일} · 총 #{인원}\n• 고객: #{고객명}\n• 특이사항: #{요청사항}\n• 배정 기사: #{기사} / 가이드: #{가이드}\n누락된 배차·입장권이 없는지 확인해 주세요."
    },
    {
      id: "canceled_customer", trigger: "canceled", audience: "customer", approved: true,
      title: "고객 · 취소 · 환불 규정/예약금 반환 안내",
      body: "🚫 예약이 취소되었습니다.\n\n• 예약번호: #{예약번호} · #{상품명}\n• 이용 예정일: #{이용일}\n• 취소·환불 규정: #{환불규정}\n• 예약금 반환: #{예약금반환} (영업일 3~5일 내 환불)\n문의 사항은 Korea Pass 채널로 연락해 주세요.\n— Korea Pass (멤버스투어)",
      langs: {
        en: "🚫 Your booking has been cancelled.\n\n• Booking No.: #{예약번호} · #{상품명}\n• Original date: #{이용일}\n• Cancellation policy: full refund up to 7 days before, 50% up to 3 days before, deposit non-refundable thereafter\n• Deposit refund: #{예약금반환} (3–5 business days)\n— Korea Pass (MEMBERSTOUR)",
        ja: "🚫 ご予約はキャンセルされました。\n\n• 予約番号: #{예약번호} · #{상품명}\n• ご利用予定日: #{이용일}\n• キャンセル規定: 7日前まで全額返金・3日前まで50%・以降は予約金の返金不可\n• 予約金の返金: #{예약금반환}（3〜5営業日）\n— Korea Pass (MEMBERSTOUR)",
        zh: "🚫 您的预订已取消。\n\n• 预订编号：#{예약번호} · #{상품명}\n• 原定日期：#{이용일}\n• 取消规则：出行前7天100%退款 · 前3天50% · 之后定金不退\n• 定金退还：#{예약금반환}（3–5个工作日）\n— Korea Pass (MEMBERSTOUR)"
      }
    },
    {
      id: "canceled_seller", trigger: "canceled", audience: "seller", approved: true,
      title: "판매사 · 취소 통보",
      body: "🚫 예약 취소 통보\n• 예약번호: #{예약번호} · #{상품명}\n• 고객: #{고객명} · 이용일: #{이용일}\n• 환불 규정: #{환불규정}\n• 예약금 반환: #{예약금반환}\n배정된 차량·가이드·입장권을 해제해 주세요."
    },
    {
      id: "canceled_partner", trigger: "canceled", audience: "partner", approved: false,
      title: "파트너사 · 취소 통보",
      body: "🚫 예약 취소 통보\n• 예약번호: #{예약번호} · #{상품명}\n• 이용일: #{이용일} · #{인원}\n• 정산 예정에서 제외 처리됩니다.\n배정 해제 부탁드립니다."
    }
  ];
  var TPL = {};
  TPL_LIST.forEach(function (t) { TPL[t.id] = t; });
  function templateIds() { return TPL_LIST.map(function (t) { return t.id; }); }

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function won(n) { return "₩" + Math.round(Number(n) || 0).toLocaleString("en-US"); }
  function nf(n) { return Math.round(Number(n) || 0).toLocaleString("en-US"); }
  function isoDay(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function dLbl(iso) {
    var p = String(iso || "").split("-");
    return p.length === 3 ? p[0] + "." + p[1] + "." + p[2] : (iso || "-");
  }
  function addDaysISO(iso, days) {
    var p = String(iso || "").split("-").map(Number);
    if (p.length !== 3 || !p[0]) return ST.iso(days || 0);
    var d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + Number(days || 0));
    return isoDay(d);
  }
  function fmtDateTime(ts) {
    var d = new Date(Number(ts) || Date.now());
    var ymd = d.getFullYear() + "." + String(d.getMonth() + 1).padStart(2, "0") + "." + String(d.getDate()).padStart(2, "0");
    var hm = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    return ymd + " " + hm;
  }
  function fmtClock(ts) {
    var d = new Date(Number(ts) || Date.now());
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }
  function hash(str) {
    return String(str || "KX").split("").reduce(function (a, c) { return (a * 31 + c.charCodeAt(0)) % 99991; }, 7);
  }
  var CH_LBL = { inbound: "방한 인바운드", domestic: "국내 여행", outbound: "해외 아웃바운드" };
  function chLabel(ch) { return CH_LBL[ch] || ch || "-"; }

  /* ---------- order / recipient helpers ---------- */
  function isCorp(o) { return !!(o && o.corpId); }
  function orderTotal(o) {
    if (!o) return 0;
    if (o.retail != null) return Number(o.retail) || 0;
    return Number(o.total) || 0;
  }
  function orderWholesale(o) {
    if (!o) return 0;
    if (o.wholesale != null) return Number(o.wholesale) || 0;
    return Math.round(orderTotal(o) * 0.8);
  }
  function orderMargin(o) {
    if (!o) return 0;
    if (o.margin != null) return Number(o.margin) || 0;
    return Math.max(0, orderTotal(o) - orderWholesale(o));
  }
  function custName(o) {
    if (!o) return "고객";
    return isCorp(o) ? (o.employee || "임직원") : (o.customer || "고객");
  }
  function langOf(o) {
    if (!o) return "ko";
    var l = String(o.lang || "").toLowerCase();
    if (l === "en" || l === "ja" || l === "zh") return l;
    return o.channel === "inbound" ? "en" : "ko";
  }
  function isIntlCustomer(o) {
    if (!o || isCorp(o)) return false;
    if (o.channel === "inbound") return true;
    var l = String(o.lang || "").toLowerCase();
    return !!(l && l !== "ko");
  }
  function partnerOf(o) {
    if (!o) return null;
    if (isCorp(o)) return null;
    var pid = o.supplierId || o.partnerId;
    return pid ? ST.partnerById(pid) : null;
  }
  function sellerPartnerOf(o) {
    if (!o || isCorp(o)) return null;
    return o.resellerId ? ST.partnerById(o.resellerId) : null;
  }
  function partnerNameOf(o) {
    if (isCorp(o)) {
      var c = ST.corpById(o.corpId);
      return c ? c.name : "기업 고객";
    }
    var p = partnerOf(o);
    return p ? p.company : "Korea Pass 운영팀";
  }
  function sellerName(o) {
    if (isCorp(o)) return "Korea Pass 본사 판매 데스크";
    var sp = sellerPartnerOf(o);
    return sp ? sp.company : "Korea Pass 본사 판매 데스크";
  }
  function notifPartnerId(o) {
    if (!o) return null;
    if (isCorp(o)) return o.corpId || null;
    return o.supplierId || o.partnerId || null;
  }
  function notifSellerId(o) {
    if (!o || isCorp(o)) return null;
    return o.resellerId || null;
  }
  function defaultDeposit(o) {
    var total = orderTotal(o);
    if (total <= 0) return 0;
    if (isCorp(o)) return Math.min(total, Math.max(10000, Math.round(total * 0.1 / 1000) * 1000));
    return Math.min(total, Math.max(10000, Math.round(total * 0.1 / 1000) * 1000));
  }
  function defaultDue(o) {
    var dateISO = (o && o.dateISO) || ST.iso(4);
    var d = addDaysISO(dateISO, -3);
    var today = ST.iso(0);
    if (d <= today) d = ST.iso(2);
    return d;
  }
  function meetingPlace(o) {
    var t = String((o && o.title) || "");
    if (isCorp(o)) {
      if (o.itemType === "hotel") return "호텔 프런트 데스크 (체크인 시 사번 제시)";
      if (o.itemType === "flight") return "공항 해당 터미널 출국장 (항공사 카운터)";
      return "투어 집결지 (바우처 QR 제시)";
    }
    if (o.channel === "inbound") return "인천국제공항 T1 도착층 5번 출구 (Arrivals Hall Exit 5)";
    if (o.channel === "outbound") return t.indexOf("발리") >= 0 ? "인천국제공항 T2 출국장 3번 카운터" : "인천국제공항 T1 출국장 2번 카운터";
    if (t.indexOf("제주") >= 0) return "제주국제공항 국내선 1층 3번 출구";
    return "서울역 KTX 대합실 1층 안내데스크";
  }
  function contactOf(o) {
    if (o && o.guide && String(o.guide).trim() && o.guide !== "-") return o.guide;
    if (o && o.driver && String(o.driver).trim() && o.driver !== "-") return o.driver;
    return isCorp(o) ? "Korea Pass 기업지원팀 02-555-0100" : "Korea Pass 고객지원 02-555-0100";
  }
  function customerPhone(o) {
    var h = hash((o && (o.no || o.id)) || "KP");
    return "010-" + String(2000 + (h % 7000)).slice(0, 4) + "-" + String(1000 + (h * 7 % 9000)).slice(0, 4);
  }
  function slugAscii(s) {
    var out = String(s || "guest").toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/^\.+|\.+$/g, "");
    return out || "guest";
  }
  function customerEmail(o) {
    return slugAscii(custName(o)).slice(0, 22) + "@example.com";
  }
  function customerWhatsapp(o) {
    var h = hash((o && (o.no || o.id)) || "KP");
    return "+1 415-555-" + String(100 + (h % 900)).slice(0, 4);
  }
  function recipientContact(o, aud, ch) {
    if (aud === "customer") {
      if (ch === "email") return customerEmail(o);
      if (ch === "whatsapp") return customerWhatsapp(o);
      return isCorp(o) ? customerPhone(o) : customerPhone(o);
    }
    if (aud === "seller") {
      var sp = sellerPartnerOf(o);
      return sp ? (sp.phone || sp.email || "02-555-0101") : "sales@memberstour.kr";
    }
    if (isCorp(o)) {
      var c = ST.corpById(o.corpId);
      return c && c.contact ? c.contact : "corp@memberstour.kr";
    }
    var p = partnerOf(o);
    return p ? (p.phone || p.email || "02-555-0102") : "ops@memberstour.kr";
  }
  function recipientName(o, aud) {
    if (aud === "customer") return custName(o);
    if (aud === "seller") return sellerName(o);
    return partnerNameOf(o);
  }

  /* ---------- variables & rendering ---------- */
  function buildVars(o, opts) {
    opts = opts || {};
    var lang = langOf(o);
    var dep = opts.deposit || (o && o.deposit) || {};
    var total = orderTotal(o);
    var depAmt = dep.amount != null ? Number(dep.amount) || 0 : defaultDeposit(o);
    var depPaid = dep.paid != null ? !!dep.paid : !!((o && o.deposit && o.deposit.paid) || opts.deposit);
    if (opts.deposit && opts.deposit.paid == null) depPaid = true;
    var bal = Math.max(0, total - depAmt);
    var dateISO = (o && o.dateISO) || ST.iso(4);
    var pax = (o && o.pax) ? o.pax : 1;
    var paxLbl = lang === "en" ? pax + (pax === 1 ? " pax" : " pax") : pax + "명";
    var flightTime = (String((o && o.flight) || "").match(/(\d{1,2}:\d{2})/) || [])[1] || "";
    if (flightTime && flightTime.length === 4) flightTime = "0" + flightTime;
    var req = o && o.requests && String(o.requests).trim() && o.requests !== "-" ? o.requests : "없음";
    return {
      "고객명": custName(o),
      "예약번호": (o && o.no) || "-",
      "상품명": (o && o.title) || "-",
      "이용일": dLbl(dateISO),
      "인원": paxLbl,
      "예약금": depPaid ? won(depAmt) : "미입금",
      "입금자": dep.payer || custName(o),
      "잔금": won(bal),
      "잔금기한": dLbl(dep.dueISO || defaultDue(o)),
      "공급가": won(orderWholesale(o)),
      "예상마진": won(orderMargin(o)),
      "집합장소": meetingPlace(o),
      "집합시간": flightTime || "09:00",
      "담당자": contactOf(o),
      "기사": (o && o.driver) || "미배정",
      "가이드": (o && o.guide) || "미배정",
      "요청사항": req,
      "정산월": String(dateISO).slice(0, 7).replace("-", "."),
      "환불규정": "출발 7일 전까지 100% 환불 · 3일 전까지 50% · 이후 예약금 환불 불가",
      "예약금반환": depPaid ? "예약금 전액 (" + won(depAmt) + ") 반환" : "예약금 미입금 — 반환 대상 없음",
      "채널": chLabel(o && o.channel),
      "판매처": sellerName(o),
      "파트너사": partnerNameOf(o),
      "고객연락처": isIntlCustomer(o) ? customerWhatsapp(o) : customerPhone(o)
    };
  }
  function renderText(text, vars) {
    return String(text == null ? "" : text).replace(/#\{([^}]+)\}/g, function (m, k) {
      var v = vars && vars[k];
      return v == null ? "—" : String(v);
    });
  }
  function templateVars(tpl) {
    var found = [], seen = {};
    var src = [tpl.body || ""];
    if (tpl.langs) Object.keys(tpl.langs).forEach(function (k) { src.push(tpl.langs[k] || ""); });
    src.join("\n").replace(/#\{([^}]+)\}/g, function (m, k) {
      if (!seen[k]) { seen[k] = true; found.push(k); }
      return m;
    });
    return found;
  }

  /* ---------- templates (defaults + per-browser overrides) ---------- */
  function getTemplate(db, id) {
    var base = TPL[id];
    if (!base) return null;
    var ov = (db && db.notifyTemplates && db.notifyTemplates[id]) || null;
    var out = {
      id: base.id, trigger: base.trigger, triggerLabel: (triggerOf(base.trigger) || {}).label || base.trigger,
      audience: base.audience, audienceLabel: (AUDIENCES[base.audience] || {}).label || base.audience,
      title: (ov && ov.title != null && String(ov.title).trim()) ? ov.title : base.title,
      body: (ov && ov.body != null) ? ov.body : base.body,
      langs: null,
      approved: base.approved, edited: !!(ov && ov.editedAt), editedAt: (ov && ov.editedAt) || null
    };
    if (base.langs) {
      out.langs = {};
      Object.keys(base.langs).forEach(function (l) {
        out.langs[l] = (ov && ov.langs && ov.langs[l] != null) ? ov.langs[l] : base.langs[l];
      });
    }
    return out;
  }
  function allTemplates(db) {
    return TPL_LIST.map(function (t) { return getTemplate(db, t.id); });
  }
  function saveTemplate(db, id, patch) {
    if (!TPL[id]) return null;
    if (!db.notifyTemplates) db.notifyTemplates = {};
    var cur = getTemplate(db, id);
    var rec = {
      title: patch.title != null ? String(patch.title) : cur.title,
      body: patch.body != null ? String(patch.body) : cur.body,
      editedAt: Date.now()
    };
    if (cur.langs) {
      rec.langs = {};
      Object.keys(cur.langs).forEach(function (l) {
        rec.langs[l] = patch.langs && patch.langs[l] != null ? String(patch.langs[l]) : cur.langs[l];
      });
    }
    db.notifyTemplates[id] = rec;
    return getTemplate(db, id);
  }
  function resetTemplate(db, id) {
    if (db.notifyTemplates) delete db.notifyTemplates[id];
    return getTemplate(db, id);
  }

  /* ---------- compose / fire ---------- */
  var grpSeq = 0;
  function channelsFor(aud, intl) {
    if (aud === "customer") return intl ? ["email", "whatsapp"] : ["alitalk"];
    return ["alitalk"];
  }
  function nextNotifId(db) {
    db.seqs = db.seqs || {};
    db.seqs.n = (db.seqs.n || 0) + 1;
    return "n_" + String(db.seqs.n).padStart(4, "0");
  }
  function compose(db, trigger, order, opts) {
    opts = opts || {};
    var tg = triggerOf(trigger);
    if (!tg) return { groupId: null, items: [] };
    var intl = isIntlCustomer(order);
    var lang = langOf(order);
    var vars = buildVars(order, opts);
    var at = opts.at != null ? opts.at : Date.now();
    var groupId = opts.groupId || ("g_" + at.toString(36) + "_" + (++grpSeq).toString(36));
    var items = [];
    tg.audiences.forEach(function (aud) {
      var tplId = trigger + "_" + aud;
      var tpl = getTemplate(db, tplId);
      if (!tpl) return;
      channelsFor(aud, intl).forEach(function (ch) {
        var failSim = !!(opts.failSim && ch === "alitalk");
        var bodySrc = tpl.body;
        if (ch === "email" || ch === "whatsapp") {
          var l = lang === "ko" ? "en" : lang;
          bodySrc = (tpl.langs && (tpl.langs[l] || tpl.langs.en)) || tpl.body;
        }
        var rec = {
          id: opts.keepIds ? opts.ids.shift() : nextNotifId(db),
          groupId: groupId,
          at: at,
          trigger: trigger,
          triggerLabel: tg.label,
          triggerNo: tg.no,
          audience: aud,
          audienceLabel: AUDIENCES[aud].label,
          channel: ch,
          channelLabel: CHANNELS[ch].label,
          deliveredVia: failSim ? "sms" : ch,
          status: failSim ? "fallback" : "sent",
          cost: failSim ? CHANNELS.sms.cost : CHANNELS[ch].cost,
          lang: (ch === "email" || ch === "whatsapp") ? (lang === "ko" ? "en" : lang) : "ko",
          templateId: tplId,
          title: tpl.title,
          to: recipientName(order, aud),
          toContact: recipientContact(order, aud, ch),
          body: renderText(bodySrc, vars),
          orderId: order.id || null,
          orderNo: order.no || "-",
          orderTitle: order.title || "-",
          customer: custName(order),
          channelKind: order.channel || null,
          partnerId: notifPartnerId(order),
          sellerId: notifSellerId(order),
          source: opts.source || "hub",
          demo: !!opts.demo
        };
        items.push(rec);
      });
    });
    return { groupId: groupId, items: items };
  }
  /* fire(): 작성 → db.notifications 적재. 저장(ST.save)은 호출한 화면이 한다. */
  function fire(trigger, order, opts) {
    opts = opts || {};
    var db = ST.load();
    ensure(db);
    var res = compose(db, trigger, order, opts);
    res.items.forEach(function (n) { db.notifications.push(n); });
    return res;
  }

  /* ---------- stats (KPI) ---------- */
  function stats(list) {
    list = list || [];
    var total = list.length;
    var depCount = 0, okCount = 0, fallbackCount = 0, failedCount = 0, cost = 0;
    var ch = {
      alitalk: { total: 0, ok: 0, fb: 0 },
      email: { total: 0, ok: 0 },
      whatsapp: { total: 0, ok: 0 },
      sms: { total: 0, ok: 0 }
    };
    list.forEach(function (n) {
      if (n.trigger === "deposit") depCount++;
      if (n.status === "sent") { okCount++; } else if (n.status === "fallback") { fallbackCount++; } else { failedCount++; }
      cost += Number(n.cost) || 0;
      var b = ch[n.channel] || (ch[n.channel] = { total: 0, ok: 0 });
      b.total++;
      if (n.status === "sent") b.ok++;
      if (n.status === "fallback") b.fb = (b.fb || 0) + 1;
    });
    function rate(x) { return x.total ? Math.round(x.ok / x.total * 1000) / 10 : 0; }
    return {
      total: total, depositCount: depCount, okCount: okCount, fallbackCount: fallbackCount, failedCount: failedCount,
      cost: cost, ch: ch,
      alitalkRate: rate(ch.alitalk), emailRate: rate(ch.email), whatsappRate: rate(ch.whatsapp)
    };
  }

  /* ---------- seed (데모 발송 로그 — 최초 1회) ---------- */
  function findOrderLike(db, pred) {
    var all = (db.orders || []).concat(db.corpOrders || []);
    for (var i = 0; i < all.length; i++) if (pred(all[i])) return all[i];
    return null;
  }
  function seedLog(db) {
    var out = [];
    var day = 86400000;
    var now = Date.now();
    function push(trigger, order, at, extra) {
      extra = extra || {};
      var o = order;
      var opts = { at: at, groupId: extra.groupId, failSim: !!extra.failSim, deposit: extra.deposit, ids: extra.ids || [], keepIds: !!extra.ids, source: extra.source || "demo", demo: false };
      var res = compose(db, trigger, o, opts);
      res.items.forEach(function (n) { out.push(n); });
      return res;
    }
    var O1 = db.orders[0], O2 = db.orders[1], O3 = db.orders[2], O4 = db.orders[3], O5 = db.orders[4];
    function same(o, def) { return o || def; }
    if (!O1) { db.notifications = []; return; }
    /* ids are drawn from seqs.n in chronological order */
    /* ---- O3 (발리 허니문 · 완료) : 14일 전 예약 → 13일 전 예약금 → D-1 → 최종 확정 ---- */
    push("booked", O3, now - 14 * day + 3600000);
    push("deposit", O3, now - 13 * day + 5400000, { deposit: { amount: 418000, payer: "황지우", dueISO: addDaysISO(O3.dateISO, -3), paid: true } });
    push("remind", O3, now - 13 * day + 10800000);
    push("confirmed", O3, now - 10 * day + 1800000);
    /* ---- O1 (제주 미식 투어 · 완료) : 예약금 → D-1(알림톡 실패 → SMS 자동전환) ---- */
    push("booked", O1, now - 7 * day + 1800000);
    push("deposit", O1, now - 6 * day + 7200000, { deposit: { amount: 80000, payer: "박서연", dueISO: addDaysISO(O1.dateISO, -3), paid: true } });
    push("remind", O1, now - 6 * day + 12600000, { failSim: true });
    /* ---- O4 (제주 미식 투어 3인 · 확정) : 접수 → 예약금 → 최종 확정 ---- */
    push("booked", O4, now - 5 * day + 7200000);
    push("deposit", O4, now - 5 * day + 8400000, { deposit: { amount: 119000, payer: "정하윤", dueISO: addDaysISO(O4.dateISO, -3), paid: true } });
    push("confirmed", O4, now - 4 * day + 12600000);
    /* ---- 취소·환불 데모 (가상 예약) ---- */
    var virtualCanceled = {
      id: "demo_canceled", no: "MT-" + new Date().getFullYear() + "-0302",
      partnerId: O1.partnerId, title: "서울 야경 쇼핑 투어 5시간", customer: "이준혁", pax: 2,
      dateISO: ST.iso(4), channel: "domestic", retail: 310000, wholesale: 242000, margin: 68000,
      requests: "-", flight: "-", driver: "", guide: "", status: "canceled",
      deposit: { paid: true, amount: 31000, payer: "이준혁", dueISO: ST.iso(1) }
    };
    push("canceled", virtualCanceled, now - 3 * day + 3240000, { deposit: virtualCanceled.deposit });
    /* ---- O5 (발리 허니문 · 해외 고객 EN) : 4시간 전 접수 → 25분 전 예약금 입금(최신 그룹) ---- */
    push("booked", O5, now - 4 * 3600000);
    push("deposit", O5, now - 25 * 60000, { deposit: { amount: 418000, payer: "Moon", dueISO: addDaysISO(O5.dateISO, -3), paid: true } });
    db.notifications = out;
  }
  function ensure(db) {
    if (!db) return db;
    if (!Array.isArray(db.notifications)) db.notifications = [];
    if (!db.notifyTemplates || typeof db.notifyTemplates !== "object") db.notifyTemplates = {};
    if (!db.notifySeeded) {
      db.notifySeeded = true;
      if (!db.notifications.length) {
        if (db.orders && db.orders.length) seedLog(db);
        else db.notifications = [];
      }
    }
    return db;
  }

  /* ---------- group helpers ---------- */
  function sortedAsc(list) {
    return (list || []).slice().sort(function (a, b) { return (a.at - b.at) || String(a.id).localeCompare(String(b.id)); });
  }
  function groupItems(list, groupId) {
    var order = { customer: 0, seller: 1, partner: 2 };
    var chOrder = { alitalk: 0, email: 0, whatsapp: 1, sms: 2 };
    return sortedAsc(list).filter(function (n) { return n.groupId === groupId; })
      .sort(function (a, b) { return (order[a.audience] - order[b.audience]) || (chOrder[a.channel] - chOrder[b.channel]); });
  }
  function groupIdsDesc(list) {
    var seen = {}, out = [];
    (list || []).slice().sort(function (a, b) { return b.at - a.at; }).forEach(function (n) {
      if (!seen[n.groupId]) { seen[n.groupId] = true; out.push(n.groupId); }
    });
    return out;
  }

  /* ---------- boot: 저장소에 알림 데이터 보장 ---------- */
  try {
    var bootDb = ST.load();
    if (!bootDb.notifySeeded) {
      ensure(bootDb);
      ST.save();
    } else {
      ensure(bootDb);
    }
  } catch (e) { /* storage unavailable — views call ensure() again */ }

  return {
    CHANNELS: CHANNELS, AUDIENCES: AUDIENCES, TRIGGERS: TRIGGERS, triggerOf: triggerOf,
    TEMPLATES: TPL_LIST, templateIds: templateIds, getTemplate: getTemplate, allTemplates: allTemplates,
    saveTemplate: saveTemplate, resetTemplate: resetTemplate, templateVars: templateVars,
    fire: fire, compose: compose, stats: stats, ensure: ensure,
    buildVars: buildVars, renderText: renderText,
    defaultDeposit: defaultDeposit, defaultDue: defaultDue, orderTotal: orderTotal,
    orderWholesale: orderWholesale, orderMargin: orderMargin,
    custName: custName, isIntlCustomer: isIntlCustomer, langOf: langOf, chLabel: chLabel,
    sellerName: sellerName, partnerNameOf: partnerNameOf,
    won: won, nf: nf, dLbl: dLbl, addDaysISO: addDaysISO, fmtDateTime: fmtDateTime, fmtClock: fmtClock, esc: esc,
    groupItems: groupItems, groupIdsDesc: groupIdsDesc, sortedAsc: sortedAsc
  };
})();
