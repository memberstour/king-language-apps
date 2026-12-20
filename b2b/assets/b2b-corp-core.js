/* Korea Pass B2B — B2E corporate closed mall core.
   Corporate flight / hotel / tour inventory, travel-and-welfare policy checks,
   corporate booking creation (db.corpOrders) and monthly consolidated billing aggregation.
   Shared by the B2B portal B2E ERP tab (b2b-corp.js) and the closed-mall storefront (corp.html). */
window.B2B_CORP = (function () {
  "use strict";
  const ST = window.B2B_STORE;

  const CABINS = { economy: "Economy", business: "Business", first: "First" };
  const PAY = [
    { id: "corp", label: "법인 후불 (월말 통합 정산)", short: "법인 후불" },
    { id: "points", label: "임직원 복지포인트", short: "복지포인트" },
    { id: "card", label: "법인카드", short: "법인카드" }
  ];
  const PAY_LBL = { corp: "법인 후불 (월말 통합 정산)", points: "임직원 복지포인트", card: "법인카드" };
  const CAT_LBL = { flight: "항공", hotel: "호텔", tour: "투어·패키지" };
  const CAT_IC = { flight: "✈️", hotel: "🏨", tour: "🧭" };

  /* ---------------- corporate inventory: flights ---------------- */
  const FLIGHTS = [
    { id: "fl_0001", airline: "대한항공", flightNo: "KE1201", from: "김포(GMP)", to: "제주(CJU)", scope: "국내", trip: "편도",
      depart: "08:20", arrive: "09:30", duration: "1시간 10분", cabin: "economy", price: 98000, badge: "출장 추천", image: "jeju_city.jpg" },
    { id: "fl_0002", airline: "제주항공", flightNo: "7C121", from: "김포(GMP)", to: "제주(CJU)", scope: "국내", trip: "편도",
      depart: "09:40", arrive: "10:50", duration: "1시간 10분", cabin: "economy", price: 76000, badge: "법인 최저가", image: "jeju_city.jpg" },
    { id: "fl_0003", airline: "대한항공", flightNo: "KE1209", from: "김포(GMP)", to: "제주(CJU)", scope: "국내", trip: "편도",
      depart: "19:20", arrive: "20:30", duration: "1시간 10분", cabin: "business", price: 168000, badge: "임원 전용 Business", image: "jeju_city.jpg" },
    { id: "fl_0004", airline: "대한항공", flightNo: "KE703", from: "인천(ICN)", to: "도쿄 나리타(NRT)", scope: "국제", trip: "왕복",
      depart: "10:05", arrive: "12:20", duration: "2시간 15분", cabin: "economy", price: 486000, badge: "출장 인기", image: "tokyo_shibuya.jpg" },
    { id: "fl_0005", airline: "아시아나항공", flightNo: "OZ1085", from: "인천(ICN)", to: "도쿄 하네다(HND)", scope: "국제", trip: "왕복",
      depart: "08:50", arrive: "11:05", duration: "2시간 15분", cabin: "business", price: 1640000, badge: "임원 전용 Business", image: "marunouchi.jpg" },
    { id: "fl_0006", airline: "대한항공", flightNo: "KE461", from: "인천(ICN)", to: "다낭(DAD)", scope: "국제", trip: "왕복",
      depart: "18:40", arrive: "22:00", duration: "4시간 50분", cabin: "economy", price: 742000, badge: "해외 출장", image: "danang.jpg" },
    { id: "fl_0007", airline: "대한항공", flightNo: "KE893", from: "인천(ICN)", to: "상하이 푸둥(PVG)", scope: "국제", trip: "왕복",
      depart: "08:55", arrive: "10:10", duration: "1시간 55분", cabin: "economy", price: 418000, badge: "출장 인기", image: "incheon_airport.jpg" },
    { id: "fl_0008", airline: "대한항공", flightNo: "KE681", from: "인천(ICN)", to: "호찌민(SGN)", scope: "국제", trip: "왕복",
      depart: "17:10", arrive: "21:15", duration: "5시간 05분", cabin: "economy", price: 690000, badge: "해외 출장", image: "incheon_airport.jpg" },
    { id: "fl_0009", airline: "대한항공", flightNo: "KE905", from: "인천(ICN)", to: "프랑크푸르트(FRA)", scope: "국제", trip: "왕복",
      depart: "12:40", arrive: "19:20", duration: "11시간 40분", cabin: "business", price: 5280000, badge: "장거리 · 임원 전용", image: "incheon_airport.jpg" }
  ].map(function (f) {
    return Object.assign({}, f, {
      type: "flight", title: f.from + " → " + f.to,
      subtitle: f.airline + " " + f.flightNo + " · " + f.depart + " → " + f.arrive + " · " + CABINS[f.cabin],
      unitLabel: f.trip === "왕복" ? "1인 왕복" : "1인 편도"
    });
  });

  /* ---------------- corporate inventory: hotels (법인 특가) ---------------- */
  const HOTELS = [
    { id: "ht_0001", name: "신라스테이 제주", city: "제주", scope: "국내", area: "제주시 연동 · 공항 10분", rating: 4.6,
      price: 185000, room: "스탠다드 더블", roomShort: "스탠다드 더블", perks: ["법인 특가", "조식 포함", "공항 셔틀"], image: "jeju_city.jpg" },
    { id: "ht_0002", name: "호텔 더본 제주", city: "제주", scope: "국내", area: "서귀포 · 중문 5분", rating: 4.5,
      price: 210000, room: "디럭스 트윈", roomShort: "디럭스 트윈", perks: ["법인 특가", "웰컴 드링크", "사우나"], image: "seongsan.jpg" },
    { id: "ht_0003", name: "제주신라호텔", city: "제주", scope: "국내", area: "서귀포 중문 해변", rating: 4.8,
      price: 320000, room: "디럭스 오션 · 조식 포함", roomShort: "디럭스 오션", perks: ["5성급", "오션뷰", "VIP 라운지"], image: "jungmun.jpg" },
    { id: "ht_0004", name: "신주쿠 워싱턴 호텔", city: "도쿄", scope: "해외", area: "도쿄 신주쿠역 도보 5분", rating: 4.3,
      price: 168000, room: "스탠다드 트윈 · 조식 포함", roomShort: "스탠다드 트윈", perks: ["법인 특가", "조식 포함"], image: "shinjuku.jpg" },
    { id: "ht_0005", name: "힐튼 도쿄", city: "도쿄", scope: "해외", area: "도쿄 신주쿠 · 지하철 직결", rating: 4.7,
      price: 385000, room: "킹 델럭스 · 조식 포함", roomShort: "킹 델럭스", perks: ["5성급", "조식 포함", "라운지"], image: "tokyo_shibuya.jpg" },
    { id: "ht_0006", name: "도쿄 스테이션 호텔", city: "도쿄", scope: "해외", area: "도쿄 마루노우치 · 도쿄역 3분", rating: 4.4,
      price: 196000, room: "모던 더블", roomShort: "모던 더블", perks: ["법인 특가", "역 인접"], image: "marunouchi.jpg" },
    { id: "ht_0007", name: "풀만 다낭 비치 리조트", city: "다낭", scope: "해외", area: "다낭 미케 비치 프론트", rating: 4.8,
      price: 245000, room: "디럭스 비치뷰 · 조식 포함", roomShort: "디럭스 비치뷰", perks: ["비치프론트", "조식 포함", "수영장"], image: "danang.jpg" },
    { id: "ht_0008", name: "아야나 리조트 발리", city: "발리", scope: "해외", area: "발리 짐바란 · 클리프 오션뷰", rating: 5.0,
      price: 420000, room: "오션뷰 룸 · 조식 포함", roomShort: "오션뷰 룸", perks: ["5성급", "오션뷰", "프라이빗 비치"], image: "bali.jpg" },
    { id: "ht_0009", name: "롯데호텔 서울", city: "서울", scope: "국내", area: "서울 중구 · 명동 도보 5분", rating: 4.8,
      price: 310000, room: "이그제큐티브 클럽 · 조식 포함", roomShort: "이그제큐티브", perks: ["5성급", "클럽 라운지", "명동 인접"], image: "seoul.jpg" },
    { id: "ht_0010", name: "신라스테이 해운대", city: "부산", scope: "국내", area: "부산 해운대해수욕장 도보 3분", rating: 4.5,
      price: 178000, room: "스탠다드 오션뷰", roomShort: "스탠다드 오션뷰", perks: ["법인 특가", "오션뷰"], image: "haeundae.jpg" }
  ].map(function (h) {
    return Object.assign({}, h, {
      type: "hotel", title: h.name, subtitle: h.area, unitLabel: "1박",
      desc: "★" + h.rating + " · " + h.area + " · " + h.room
    });
  });

  /* ---------------- helpers ---------------- */
  function imgSrc(img) {
    if (!img) return "";
    if (String(img).indexOf("data:") === 0) return img;
    return String(img).indexOf("assets/") === 0 ? "../korea/" + img : "../korea/assets/img/" + img;
  }
  function pad(n) { return String(n).padStart(2, "0"); }
  function addDays(days, base) {
    const d = base ? new Date(base + "T00:00:00") : new Date();
    d.setDate(d.getDate() + (Number(days) || 0));
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function dLbl(iso) {
    const p = String(iso || "").split("-");
    return p.length === 3 ? p[0] + "." + p[1] + "." + p[2] : (iso || "-");
  }
  function ymLbl(m) {
    const p = String(m || ST.ym()).split("-");
    return p[0] + "." + p[1];
  }
  function months(n) {
    const out = [];
    for (let i = 0; i < (n || 3); i++) out.push(ST.ym(-i));
    return out;
  }
  function corpUrl(corp, abs) {
    if (!corp) return "";
    const rel = "corp.html?c=" + encodeURIComponent(corp.id);
    if (!abs) return rel;
    try { return new URL(rel, location.href).href; } catch (e) { return rel; }
  }

  /* flights, hotels and live approved tours in one catalog */
  function tours() {
    return ST.liveProducts().map(function (pr) {
      const days = pr.days || 1, nights = pr.nights == null ? Math.max(0, days - 1) : pr.nights;
      return {
        id: pr.id, type: "tour", productId: pr.id, title: pr.titleKo,
        subtitle: (pr.region || "") + " · " + days + "일" + (nights ? " " + nights + "박" : ""),
        desc: pr.descKo || pr.titleEn || "", price: Number(pr.retail) || 0, unitLabel: "1인",
        scope: pr.channel === "outbound" ? "해외" : (pr.channel === "inbound" ? "방한" : "국내"),
        city: pr.region || "", rating: 4.7, days: days, nights: nights,
        departures: (pr.departures || []).slice(),
        image: pr.image || "", tags: (pr.badges || []).slice(0, 2)
      };
    });
  }
  function itemById(id) {
    const f = FLIGHTS.filter(function (x) { return x.id === id; })[0];
    if (f) return f;
    const h = HOTELS.filter(function (x) { return x.id === id; })[0];
    if (h) return h;
    return tours().filter(function (x) { return x.id === id; })[0] || null;
  }
  function orderTitle(item) {
    if (item.type === "flight") return item.title + " · " + item.airline + " " + item.flightNo + (item.cabin === "business" ? " (Business)" : "");
    if (item.type === "hotel") return item.name + " · " + (item.roomShort || item.room || "객실");
    return item.title;
  }
  function orderSubtitle(item, q) {
    if (item.type === "flight") return item.depart + " 출발 · " + CABINS[item.cabin] + " · " + item.trip;
    if (item.type === "hotel") return (item.city || "") + " · " + (item.room || "");
    return item.subtitle || "";
  }

  /* ---------------- policy check ---------------- */
  function checkPolicy(corp, item, opts) {
    opts = opts || {};
    const p = (corp && corp.policy) || {};
    const flags = [];
    const dept = opts.dept || "";
    if (item.type === "flight") {
      const cabin = item.cabin || "economy";
      if (cabin !== "economy") {
        const allowed = (p.cabins || ["economy"]).indexOf(cabin) >= 0;
        if (!allowed) {
          flags.push({ code: "cabin", short: CABINS[cabin] + " 캐빈 · 팀장 승인 필요",
            msg: CABINS[cabin] + " 캐빈은 우리 회사 규정상 임원 전용입니다 · 팀장 승인 필요" });
        } else if (p.businessExecOnly && dept !== "임원실") {
          flags.push({ code: "cabin", short: "임원실 외 " + CABINS[cabin] + " · 팀장 승인 필요",
            msg: CABINS[cabin] + " 캐빈은 임원실 소속만 자동 승인됩니다 · 팀장 승인 필요" });
        }
      }
    }
    if (item.type === "hotel" && p.hotelCap && Number(item.price) > Number(p.hotelCap)) {
      const over = Number(item.price) - Number(p.hotelCap);
      flags.push({ code: "cap", short: "1박 상한 초과 · 팀장 승인 필요",
        msg: "1박 상한(" + ST.won(p.hotelCap) + ") 초과 +" + ST.won(over) + " · 팀장 승인 필요" });
    }
    const total = Number(opts.total) || 0;
    if (p.approvalThreshold && total > Number(p.approvalThreshold)) {
      flags.push({ code: "threshold", short: "승인 기준액 초과 · 팀장 승인 필요",
        msg: "승인 기준액(" + ST.won(p.approvalThreshold) + ") 초과 · 팀장 승인 필요" });
    }
    return { ok: flags.length === 0, flags: flags };
  }
  function badge(corp, item, opts) {
    const r = checkPolicy(corp, item, opts);
    if (r.ok) return { ok: true, cls: "ok", text: "✓ 출장 규정 이내 · 자동 승인", flags: [] };
    return { ok: false, cls: "warn", text: "⚠️ " + r.flags[0].short, flags: r.flags };
  }
  function calcTotal(item, q) {
    q = q || {};
    const pax = Math.max(1, Math.floor(Number(q.pax) || 1));
    if (item.type === "hotel") {
      const nights = Math.max(1, Math.floor(Number(q.nights) || 1));
      const rooms = Math.max(1, Math.floor(Number(q.rooms) || 1));
      return { pax: pax, nights: nights, rooms: rooms, units: nights * rooms, total: Number(item.price) * nights * rooms, unitLabel: "1박" };
    }
    return { pax: pax, nights: 0, rooms: 0, units: pax, total: Number(item.price) * pax, unitLabel: "1인" };
  }

  /* ---------------- booking ---------------- */
  function buildOrder(corp, payload) {
    const item = payload.item;
    const db = ST.load();
    const calc = calcTotal(item, payload);
    const dept = payload.dept || (corp.departments && corp.departments[0]) || "";
    const pol = checkPolicy(corp, item, { dept: dept, total: calc.total });
    const id = ST.nextId("co");
    const order = {
      id: id, no: "CP-" + new Date().getFullYear() + "-" + String(db.seqs.co).padStart(4, "0"), corpId: corp.id,
      itemType: item.type, itemId: item.id,
      title: orderTitle(item), subtitle: orderSubtitle(item, payload),
      employee: String(payload.employee || "").trim(), dept: dept, employeeId: String(payload.employeeId || "").trim(),
      dateISO: payload.dateISO, pax: calc.pax, nights: calc.nights, rooms: calc.rooms,
      units: calc.units, unitPrice: item.price, total: calc.total, cabin: item.cabin || null,
      payment: payload.payment || "corp", requests: String(payload.requests || "").trim(),
      policyOk: pol.ok, flags: pol.flags,
      approval: pol.ok ? "auto" : "pending", approvedBy: "", approvedAt: null,
      status: "new", month: String(payload.dateISO || "").slice(0, 7) || ST.ym(), createdAt: Date.now()
    };
    db.corpOrders.push(order);
    /* ① 예약 접수 → 고객(임직원)·판매사(본사 데스크)·파트너사(기업 고객) 알림 3종 자동 적재 */
    if (window.B2B_NOTIFY) window.B2B_NOTIFY.fire("booked", order, { source: "corp" });
    ST.save();
    return order;
  }
  function approveOrder(order, by) {
    if (!order || order.approval !== "pending") return null;
    order.approval = "approved";
    order.approvedBy = by || "본사 총괄 관리자";
    order.approvedAt = Date.now();
    order.policyOk = true;
    if (order.status === "new") order.status = "confirmed";
    ST.save();
    return order;
  }
  function rejectOrder(order, by) {
    if (!order || order.approval !== "pending") return null;
    order.approval = "rejected";
    order.approvedBy = by || "본사 총괄 관리자";
    order.approvedAt = Date.now();
    ST.save();
    return order;
  }

  /* ---------------- approval / billing labels ---------------- */
  const AP_LBL = { auto: "자동 승인", pending: "팀장 승인 대기", approved: "승인 완료", rejected: "승인 반려" };
  const AP_TONE = { auto: "green", pending: "amber", approved: "teal", rejected: "red" };
  function approvalLabel(o) { return AP_LBL[o && o.approval] || (o && o.approval) || "-"; }
  function approvalTone(o) { return AP_TONE[o && o.approval] || "ghost"; }
  function isPending(o) { return o && o.status !== "canceled" && o.approval === "pending"; }
  function isBillable(o) { return o && o.status !== "canceled" && o.approval !== "rejected" && o.approval !== "pending"; }
  function isRejected(o) { return o && (o.approval === "rejected" || o.status === "canceled"); }
  function monthOf(o) { return (o && (o.month || String(o.dateISO || "").slice(0, 7))) || ST.ym(); }

  /* monthly consolidated corporate billing: 법인 후불 월말 통합 정산 · 세금계산서 1건 발행 */
  function monthly(db, month) {
    db = db || ST.load();
    month = month || ST.ym();
    const orders = (db.corpOrders || []).filter(function (o) { return monthOf(o) === month; });
    const rows = {}, byDept = {}, byCat = {}, byPay = {};
    const totals = { billable: 0, billableCount: 0, pending: 0, pendingCount: 0, rejectedCount: 0, supply: 0, vat: 0, count: orders.length };
    orders.forEach(function (o) {
      if (isRejected(o)) { totals.rejectedCount++; return; }
      const c = rows[o.corpId] || (rows[o.corpId] = {
        corpId: o.corpId, billable: 0, billableCount: 0, pending: 0, pendingCount: 0, byDept: {}, byCat: {}
      });
      if (isPending(o)) {
        c.pending += o.total; c.pendingCount++;
        totals.pending += o.total; totals.pendingCount++;
        return;
      }
      if (!isBillable(o)) return;
      c.billable += o.total; c.billableCount++;
      totals.billable += o.total; totals.billableCount++;
      byDept[o.dept] = (byDept[o.dept] || 0) + o.total;
      byCat[o.itemType] = (byCat[o.itemType] || 0) + o.total;
      byPay[o.payment || "corp"] = (byPay[o.payment || "corp"] || 0) + o.total;
      c.byDept[o.dept] = (c.byDept[o.dept] || 0) + o.total;
      c.byCat[o.itemType] = (c.byCat[o.itemType] || 0) + o.total;
    });
    totals.supply = Math.round(totals.billable / 1.1);
    totals.vat = totals.billable - totals.supply;
    Object.keys(rows).forEach(function (k) {
      rows[k].supply = Math.round(rows[k].billable / 1.1);
      rows[k].vat = rows[k].billable - rows[k].supply;
    });
    return {
      month: month, rows: rows, list: Object.keys(rows).map(function (k) { return rows[k]; }),
      byDept: byDept, byCat: byCat, byPay: byPay, totals: totals, count: orders.length
    };
  }

  return {
    CABINS: CABINS, PAY: PAY, PAY_LBL: PAY_LBL, CAT_LBL: CAT_LBL, CAT_IC: CAT_IC,
    FLIGHTS: FLIGHTS, HOTELS: HOTELS,
    imgSrc: imgSrc, addDays: addDays, dLbl: dLbl, ymLbl: ymLbl, months: months, corpUrl: corpUrl,
    tours: tours, itemById: itemById, orderTitle: orderTitle, orderSubtitle: orderSubtitle,
    checkPolicy: checkPolicy, badge: badge, calcTotal: calcTotal,
    buildOrder: buildOrder, approveOrder: approveOrder, rejectOrder: rejectOrder,
    approvalLabel: approvalLabel, approvalTone: approvalTone,
    isPending: isPending, isBillable: isBillable, isRejected: isRejected, monthOf: monthOf, monthly: monthly
  };
})();
