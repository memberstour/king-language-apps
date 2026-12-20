/* Korea Pass B2B — localStorage store shared with the traveller app (same origin).
   Key "koreapass.b2b.v1": partners, products, orders, settlements, fx, seqs. */
window.B2B_STORE = (function () {
  "use strict";
  const D = window.B2B_DATA;
  const KEY = "koreapass.b2b.v1";
  const SKEY = "koreapass.b2b.session";

  function empty() {
    return { partners: [], products: [], orders: [], settlements: [], corps: [], corpOrders: [], seqs: { p: 0, pr: 0, o: 0, s: 0, c: 0, co: 0, doc: 318 }, fx: null };
  }
  let db = null;
  function load() {
    if (db) return db;
    try { db = JSON.parse(localStorage.getItem(KEY) || "null") || null; } catch (e) { db = null; }
    if (!db || !Array.isArray(db.partners)) db = empty();
    if (!Array.isArray(db.products)) db.products = [];
    if (!Array.isArray(db.orders)) db.orders = [];
    if (!Array.isArray(db.settlements)) db.settlements = [];
    if (!Array.isArray(db.corps)) db.corps = [];
    if (!Array.isArray(db.corpOrders)) db.corpOrders = [];
    if (!db.seqs) db.seqs = { p: 0, pr: 0, o: 0, s: 0, c: 0, co: 0, doc: 318 };
    if (db.seqs.c == null) db.seqs.c = 0;
    if (db.seqs.co == null) db.seqs.co = 0;
    if (!db.fx) db.fx = liveFx();
    seedIfEmpty();
    /* migration for stores seeded before the B2E corporate mall existed */
    if (!db.corpsSeeded) {
      db.corpsSeeded = true;
      if (!db.corps.length) db.corps = seedCorps();
      if (!db.corpOrders.length) db.corpOrders = seedCorpOrders();
      try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {}
    }
    return db;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* storage full — keep working in memory */ }
    try { window.dispatchEvent(new StorageEvent("storage", { key: KEY })); } catch (e) { /* older browsers */ }
    document.dispatchEvent(new CustomEvent("koreapass-b2b-changed"));
  }
  function reset() {
    db = empty();
    try { localStorage.removeItem(KEY); } catch (e) {}
    load();
  }
  /* drop the in-memory cache so the next load() picks up writes from another tab / the storefront */
  function reload() {
    db = null;
    return load();
  }

  /* ---- ids / dates ---- */
  function seedDay(k) {
    const now = new Date();
    const base = Math.min(now.getDate() + 1, 22);
    const day = Math.min(28, base + (k || 0));
    return ym() + "-" + String(day).padStart(2, "0");
  }
  function nextId(kind) {
    db.seqs[kind] = (db.seqs[kind] || 0) + 1;
    return kind + "_" + String(db.seqs[kind]).padStart(4, "0");
  }
  function docNo() {
    db.seqs.doc = (db.seqs.doc || 318) + 1;
    return "MT-" + new Date().getFullYear() + "-" + String(db.seqs.doc).padStart(4, "0");
  }
  function ym(off) {
    const d = new Date();
    d.setDate(1); d.setMonth(d.getMonth() + (off || 0));
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  }
  function ymLbl(m) {
    const p = String(m || ym()).split("-");
    return p[0] + "." + p[1];
  }
  function iso(off) {
    const d = new Date(Date.now() + (off || 0) * 86400000);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  /* ---- FX (demo live) ---- */
  function liveFx() {
    const out = { at: Date.now(), rates: {} };
    Object.keys(D.FX_BASE).forEach(function (c) {
      const jitter = 1 + (Math.random() * 0.03 - 0.015);
      out.rates[c] = Math.round(D.FX_BASE[c] * jitter * 100) / 100;
    });
    out.rates.KRW = 1;
    return out;
  }
  function refreshFx() { db.fx = liveFx(); save(); }
  function rate(cur) { return (db.fx && db.fx.rates && db.fx.rates[cur]) || D.FX_BASE[cur] || 1; }
  function krwTo(cur, krw) { return Math.round((Number(krw) || 0) / rate(cur)); }

  /* ---- money ---- */
  function won(n) { return "₩" + (Math.round(Number(n) || 0)).toLocaleString("en-US"); }
  function money(cur, n) {
    if (cur === "KRW") return won(n);
    const dec = cur === "JPY" ? 0 : 2;
    return cur + " " + (Number(n) || 0).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }

  /* ---- derived ---- */
  function feePct(p) {
    if (!p || !p.retail) return 0;
    return Math.max(0, Math.round((p.retail - (p.wholesale || 0)) / p.retail * 1000) / 10);
  }
  function partnerById(id) { return db.partners.filter(function (x) { return x.id === id; })[0] || null; }
  function productById(id) { return db.products.filter(function (x) { return x.id === id; })[0] || null; }
  function approvedPartner(id) {
    const p = partnerById(id);
    return p && p.status === "approved" ? p : null;
  }
  function liveProducts() {
    /* HQ-direct listings (no partner) are live as soon as they are approved */
    return db.products.filter(function (p) {
      if (p.status !== "approved") return false;
      return p.partnerId ? !!approvedPartner(p.partnerId) : true;
    });
  }

  /* ---- session ---- */
  function session() {
    try { return JSON.parse(sessionStorage.getItem(SKEY) || "null"); } catch (e) { return null; }
  }
  function setSession(s) {
    try { if (s) sessionStorage.setItem(SKEY, JSON.stringify(s)); else sessionStorage.removeItem(SKEY); } catch (e) {}
  }

  /* ---- seed (demo data on first run) ---- */
  function seedIfEmpty() {
    if (db.seeded) return;
    db.seeded = true;

    const P1 = {
      id: nextId("p"), kind: "domestic", company: "(주)제주여행공작소", ceo: "김민수", phone: "010-2841-7712",
      email: "sales@jejutool.kr", country: "대한민국", currency: "KRW",
      bizNo: "123-45-67890", tourismNo: "제2024-0001호", mailOrderNo: "2024-서울강남-1234",
      insuranceNo: "공제 2080-0044-5566", website: "https://jejutool.kr", swift: "", iban: "",
      docs: { bizcert: { name: "사업자등록증_제주여행공작소.pdf", ok: true }, tourism: { name: "관광사업등록증.pdf", ok: true }, mailorder: { name: "통신판매업신고증.pdf", ok: true }, insurance: { name: "공제증서.pdf", ok: true }, bankcopy: { name: "법인통장사본.pdf", ok: true } },
      status: "approved", checks: { nts: true, docs: true, insurance: true, bank: true, call: true },
      reviewNote: "국세청 계속사업자 확인 · 등록증 대조 완료 · 현장 실사(12/08) 완료", demo: true,
      store: { brand: "(주)제주여행공작소", tagline: "제주 동쪽 미식 · 프라이빗 투어", color: "#0E4B72", links: [] }
    };
    const P2 = {
      id: nextId("p"), kind: "global", company: "Bali Vacations Tours PT", ceo: "Wayan Sujana", phone: "+62 812-3900-4471",
      email: "b2b@balivacations.id", country: "인도네시아 (발리)", currency: "USD",
      bizNo: "ID 9120.4488.772", tourismNo: "NIB 8120119022345", mailOrderNo: "",
      insuranceNo: "Jasa Raharja Putera 2210-778", website: "https://balivacations.id", swift: "CENAIDJA", iban: "5280 1147 3920 (BCA Seminyak)",
      docs: { license: { name: "Certificate_of_Incorporation.pdf", ok: true }, travellicense: { name: "Inbound_Licence_NIB.pdf", ok: true }, refs: { name: "references_2025.pdf", ok: true }, bank: { name: "SWIFT_confirmation_BCA.pdf", ok: true } },
      status: "approved", checks: { license: true, docs: true, refs: true, swift: true, local: true },
      reviewNote: "NIB verified via OSS · referee call completed · SWIFT confirmed with BCA", demo: true,
      store: { brand: "Bali Vacations", tagline: "Bali honeymoon & private tours", color: "#1F5E4C", links: [] }
    };
    const P3 = {
      id: nextId("p"), kind: "domestic", company: "(주)서울투어파트너", ceo: "이종헌", phone: "010-5563-2091",
      email: "biz@seoultourpartner.kr", country: "대한민국", currency: "KRW",
      bizNo: "211-88-41002", tourismNo: "서2025-0018호", mailOrderNo: "2025-서울중구-0871",
      insuranceNo: "공제 2090-1188-0011", website: "https://seoultourpartner.kr", swift: "", iban: "",
      docs: { bizcert: { name: "사업자등록증_서울투어파트너.pdf", ok: true }, tourism: { name: "관광사업등록증.pdf", ok: true }, mailorder: { name: "통신판매업신고증.pdf", ok: true }, insurance: { name: "공제증서.pdf", ok: true }, bankcopy: { name: "통장사본.jpg", ok: true } },
      status: "review", checks: { nts: false, docs: false, insurance: false, bank: false, call: false },
      reviewNote: "", demo: true,
      store: { brand: "(주)서울투어파트너", tagline: "", color: "#0B1B3B", links: [] }
    };
    const P4 = {
      id: nextId("p"), kind: "global", company: "Tokyo Sakura Travel K.K.", ceo: "佐藤 健一 (Sato Kenichi)", phone: "+81 90-4411-2266",
      email: "inbound@sakura-travel.co.jp", country: "일본 (도쿄)", currency: "JPY",
      bizNo: "JP 1010-1101-2345", tourismNo: "東京都知事登録 旅行業2-6811", mailOrderNo: "",
      insuranceNo: "弁済業務保証金 5000万円", website: "https://sakura-travel.co.jp", swift: "MUFGJPJT", iban: "0005-221 (MUFG Ginza)",
      docs: { license: { name: "Tourokkyoku_Licence_2-6811.pdf", ok: true }, travellicense: { name: "Certificate_of_Incorporation.pdf", ok: true }, refs: { name: "tour_references.pdf", ok: true }, bank: { name: "bank_letter_MUFG.pdf", ok: true } },
      status: "review", checks: { license: false, docs: false, refs: false, swift: false, local: false },
      reviewNote: "", demo: true,
      store: { brand: "Tokyo Sakura Travel", tagline: "", color: "#7A2F55", links: [] }
    };
    db.partners = [P1, P2, P3, P4];

    /* products — canonical shape, itin rows use the consumer app KIND codes */
    const PR1 = {
      id: nextId("pr"), partnerId: P1.id, channel: "domestic", category: "tour",
      region: "제주", days: 2, nights: 1,
      titleKo: "제주 동쪽 미식 투어 1박2일 (파트너)", titleEn: "Jeju East Coast Gourmet 2D1N (partner)",
      descKo: "파트너가 등록한 제주 동쪽 미식 투어 — 성산 · 우도 · 저녁 흑돼지 맛집 포함",
      descEn: "Partner-listed Jeju east coast gourmet tour — Seongsan, Udo and a famous black-pork dinner.",
      route: "제주공항 → 성산 → 우도 → 제주공항", badges: ["신규 파트너", "미식", "전용 차량"],
      itin: [
        { c: "1일차 · 공항 → 성산 · 우도", h: "제주 성산 하루호텔", rows: [["09:30", "ar", "제주국제공항 도착 · 기사 미팅", 30], ["10:30", "sg", "성산일출봉 등산", 100], ["12:30", "lu", "성산 '해맞이 해물뚝배기' 중식", 60], ["14:30", "ex", "우도 도항선 · 자전거 라이딩", 150], ["18:00", "dn", "성산 '돈사돈가' 흑돼지 저녁", 90], ["20:00", "ck", "성산 하루호텔 체크인", 20]] },
        { c: "2일차 · 시장 · 공항", h: "", rows: [["08:30", "bf", "호텔 조식", 60], ["10:00", "shop", "세화 5일장 · 해녀별미", 80], ["12:40", "lu", "조천 '해물찜마을' 점심", 70], ["15:00", "end", "제주공항 도착 · 해산", 0]] }
      ],
      stock: 30, departures: [iso(5), iso(9), iso(16), iso(23)],
      cost: 210000, wholesale: 322000, retail: 398000,
      status: "approved", note: "", createdAt: Date.now() - 86400000 * 9, reviewedAt: Date.now() - 86400000 * 8
    };
    const PR2 = {
      id: nextId("pr"), partnerId: P2.id, channel: "outbound", category: "tour",
      region: "발리", days: 4, nights: 3,
      titleKo: "발리 허니문 3박4일 (랜드사 직영)", titleEn: "Bali Honeymoon 4D3N (land operator)",
      descKo: "발리 현지 랜드사가 직접 운영하는 허니문 패키지 — 프라이빗 비치 저녁 포함",
      descEn: "Direct land-operator honeymoon package in Bali, private beach dinner included.",
      route: "인천 → 덴파사르 → 우부 → 인천", badges: ["랜드사 직영", "허니문", "프라이빗"],
      itin: [
        { c: "1일차 · 인천 → 덴파사르", h: "아야나 리조트 발리", rows: [["10:20", "fl", "KE631 인천 → 덴파사르", 440], ["16:00", "pu", "응우라라이 공항 픽업", 60], ["19:00", "dn", "짐바란 해변 시푸드 저녁", 90]] },
        { c: "2일차 · 우부", h: "우부 풀빌라", rows: [["09:00", "sg", "테가랄라이 라이스 테라스", 120], ["13:00", "ex", "발리 전통 마사지 · 스파", 120], ["18:30", "dn", "우부 '로스트 양' 디너", 90]] },
        { c: "3일차 · 셋딩 · 프라이빗 비치", h: "아야나 리조트 발리", rows: [["08:00", "bf", "호텔 조식", 60], ["10:00", "sg", "울루와땅 케착 댄스", 150], ["18:00", "dn", "락바 프라이빗 비치 디너", 120]] },
        { c: "4일차 · 출발", h: "", rows: [["07:00", "co", "체크아웃", 30], ["09:30", "fl", "KE632 덴파사르 → 인천", 470]] }
      ],
      stock: 12, departures: [iso(11), iso(18), iso(25)],
      cost: 1250000, wholesale: 1690000, retail: 2090000,
      status: "approved", note: "", createdAt: Date.now() - 86400000 * 6, reviewedAt: Date.now() - 86400000 * 5
    };
    const PR3 = {
      id: nextId("pr"), partnerId: P3.id, channel: "domestic", category: "tour",
      region: "서울", days: 1, nights: 0,
      titleKo: "서울 야경 쇼핑 투어 5시간", titleEn: "Seoul Night View & Shopping 5H",
      descKo: "본사 승인 대기 중인 파트너 상품입니다 — 승인 전까지 소비자 화면에 노출되지 않습니다.",
      descEn: "Pending HQ approval — not visible on the storefront until approved.",
      route: "서울 시내 → 남산 → 동대문", badges: ["승인대기"],
      itin: [{ c: "당일 · 시내 → 남산 → 동대문", h: "", rows: [["17:00", "pu", "명동 롯데호텔 픽업", 20], ["18:00", "dn", "명동 '오떼요리' 저녁", 80], ["19:30", "sg", "남산 서울타워 야경", 90], ["21:30", "shop", "동대문 도매시장", 100]] }],
      stock: 25, departures: [iso(7), iso(14)],
      cost: 88000, wholesale: 121000, retail: 155000,
      status: "pending", note: "", createdAt: Date.now() - 3600000 * 5
    };
    const PR4 = {
      id: nextId("pr"), partnerId: P4.id, channel: "inbound", category: "tour",
      region: "도쿄→교토", days: 3, nights: 2,
      titleKo: "도쿄·교토 골든루트 3일", titleEn: "Tokyo–Kyoto Golden Route 3D",
      descKo: "일본 파트너가 방한 외국인 대신 제안한 역방향 코스 승인 대기 — 본사 검수 전까지 미노출.",
      descEn: "Pending HQ review — hidden from the storefront until approved.",
      route: "하네다 → 도쿄 → 교토", badges: ["승인대기"],
      itin: [{ c: "1일차 · 도쿄", h: "신주쿠 워싱턴호텔", rows: [["13:00", "ar", "하네다 도착 · 픽업", 60], ["16:00", "sg", "센소지 · 아사쿠사", 120]] }],
      stock: 20, departures: [iso(10), iso(20)],
      cost: 420000, wholesale: 560000, retail: 690000,
      status: "pending", note: "", createdAt: Date.now() - 3600000 * 9
    };
    db.products = [PR1, PR2, PR3, PR4];

    /* orders — two already completed for settlement, a few in progress */
    const O1 = {
      id: nextId("o"), no: docNo(), partnerId: P1.id, productId: PR1.id, channel: "domestic",
      source: "app", title: PR1.titleKo, customer: "박서연", pax: 2, dateISO: iso(-6),
      passport: "M7732****", flight: "KE1201 / 08:20", requests: "카시트 1개 요청",
      retail: PR1.retail * 2, wholesale: PR1.wholesale * 2, cost: PR1.cost * 2,
      status: "done", driver: "김기사 (발렌 22가 7182)", guide: "정가이드 (영어)", settled: false
    };
    const O2 = {
      id: nextId("o"), no: docNo(), partnerId: P1.id, productId: PR1.id, channel: "domestic",
      source: "app", title: PR1.titleKo, customer: "김도현 외 5인 (단체)", pax: 6, dateISO: iso(-20),
      passport: "-", flight: "-", requests: "채식 식사 2인",
      retail: PR1.retail * 6, wholesale: PR1.wholesale * 6, cost: PR1.cost * 6,
      status: "done", driver: "최기사 (카니발 12부 3391)", guide: "-", settled: true
    };
    const O3 = {
      id: nextId("o"), no: docNo(), partnerId: P2.id, productId: PR2.id, channel: "outbound",
      source: "app", title: PR2.titleKo, customer: "황지우 · 신혼여행", pax: 2, dateISO: iso(-12),
      passport: "M1255**** / M1256****", flight: "KE631 / 10:20", requests: "허니문 케이크 · 객실 업그레이드 문의",
      retail: PR2.retail * 2, wholesale: PR2.wholesale * 2, cost: PR2.cost * 2,
      status: "done", driver: "Putu (Hiace B 8842 KYU)", guide: "Made (EN)", settled: false
    };
    const O4 = {
      id: nextId("o"), no: docNo(), partnerId: P1.id, productId: PR1.id, channel: "domestic",
      source: "app", title: PR1.titleKo, customer: "정하윤", pax: 3, dateISO: iso(5),
      passport: "-", flight: "7C411 / 07:35", requests: "-",
      retail: PR1.retail * 3, wholesale: PR1.wholesale * 3, cost: PR1.cost * 3,
      status: "confirmed", driver: "", guide: "", settled: false
    };
    const O5 = {
      id: nextId("o"), no: docNo(), partnerId: P2.id, productId: PR2.id, channel: "outbound",
      source: "b2b", title: PR2.titleKo, customer: "Moon couple (walk-in)", pax: 2, dateISO: iso(9), lang: "en",
      passport: "-", flight: "KE631 예약대기", requests: "_vegan meal x2",
      retail: PR2.retail * 2, wholesale: PR2.wholesale * 2, cost: PR2.cost * 2,
      status: "new", driver: "", guide: "", settled: false
    };
    db.orders = [O1, O2, O3, O4, O5];

    /* settlements — one paid (KRW), one scheduled (USD) */
    db.settlements = [
      {
        id: nextId("s"), partnerId: P1.id, kind: "domestic", month: ym(-1), orderIds: [O2.id],
        amountKrw: O2.wholesale, vat: Math.round(O2.wholesale * D.VAT), currency: "KRW", ttFee: 0,
        status: "paid", docNo: docNo()
      },
      {
        id: nextId("s"), partnerId: P2.id, kind: "global", month: ym(), orderIds: [O3.id],
        amountKrw: O3.wholesale, vat: 0, currency: "USD", ttFee: D.TT_FEE_KRW + D.TT_INTERMEDIARY_KRW,
        status: "scheduled", docNo: docNo()
      }
    ];

    /* ---- B2E corporate closed mall: corporate clients + demo corporate bookings ---- */
    db.corps = seedCorps();
    db.corpOrders = seedCorpOrders();
    db.corpsSeeded = true;
    save();
  }

  /* ---- B2E corporate clients (기업 전용 · 폐쇄몰) ---- */
  function seedCorps() {
    return [
      {
        id: nextId("c"), name: "(주)에이맨테크 임직원 복지몰", brand: "에이맨테크",
        tagline: "임직원 복지몰 · 출장·휴가 통합 예약", color: "#0E7C86",
        accessCode: "AMEN2026", emailDomain: "amentech.co.kr",
        contact: "복지팀 김하늘 · 02-555-0181",
        departments: ["경영지원", "개발", "영업", "디자인", "물류"],
        policy: {
          cabins: ["economy"], businessExecOnly: true, hotelCap: 250000,
          approvalThreshold: 500000, subsidyPct: 10, billingDay: "익월 10일",
          note: "법인 후불 월말 통합 정산 · 세금계산서 1건 발행"
        },
        createdAt: Date.now() - 86400000 * 30, demo: true
      },
      {
        id: nextId("c"), name: "한빛바이오 글로벌 출장", brand: "한빛바이오",
        tagline: "해외 출장 · 임원 Business 허용 · 임직원 복지", color: "#2F5DA8",
        accessCode: "HBIO2026", emailDomain: "hanbitbio.co.kr",
        contact: "총무팀 박도윤 · 02-555-0244",
        departments: ["해외영업", "연구소", "임원실", "재무", "품질"],
        policy: {
          cabins: ["economy", "business"], businessExecOnly: true, hotelCap: 300000,
          approvalThreshold: 800000, subsidyPct: 5, billingDay: "익월 15일",
          note: "법인 후불 월말 통합 정산 · 세금계산서 1건 발행"
        },
        createdAt: Date.now() - 86400000 * 21, demo: true
      }
    ];
  }
  function seedCorpOrders() {
    const yr = new Date().getFullYear();
    const mk = function (o) {
      const id = nextId("co");
      return {
        id: id, no: "CP-" + yr + "-" + String(db.seqs.co).padStart(4, "0"), corpId: o.corpId,
        itemType: o.itemType, itemId: o.itemId, title: o.title, subtitle: o.subtitle || "",
        employee: o.employee, dept: o.dept, employeeId: o.employeeId || "",
        dateISO: seedDay(o.day), pax: o.pax == null ? 1 : o.pax, nights: o.nights || 0, rooms: o.rooms || 0,
        units: o.units, unitPrice: o.unitPrice, total: o.units * o.unitPrice, cabin: o.cabin || null,
        payment: o.payment || "corp", requests: o.requests || "",
        policyOk: !(o.flags && o.flags.length), flags: o.flags || [],
        approval: o.approval || "auto", approvedBy: "", approvedAt: o.approval === "approved" ? Date.now() - 3600000 : null,
        status: o.status || "new", month: ym(), createdAt: Date.now() - (o.ageH || 1) * 3600000
      };
    };
    const F_CABIN1 = { code: "cabin", short: "Business 캐빈 · 팀장 승인 필요", msg: "Business 캐빈은 우리 회사 규정상 임원 전용입니다 · 팀장 승인 필요" };
    const F_CAP1 = { code: "cap", short: "1박 상한 초과 · 팀장 승인 필요", msg: "1박 상한(₩250,000) 초과 +₩70,000 · 팀장 승인 필요" };
    const F_TH1 = { code: "threshold", short: "승인 기준액 초과 · 팀장 승인 필요", msg: "승인 기준액(₩500,000) 초과 · 팀장 승인 필요" };
    const F_TH2 = { code: "threshold", short: "승인 기준액 초과 · 팀장 승인 필요", msg: "승인 기준액(₩800,000) 초과 · 팀장 승인 필요" };
    return [
      mk({ corpId: "c_0001", employee: "김민준", dept: "개발", employeeId: "A1024", itemType: "flight", itemId: "fl_0001",
        title: "김포 → 제주 · 대한항공 KE1201", subtitle: "08:20 출발 · Economy · 편도", cabin: "economy",
        units: 1, unitPrice: 98000, pax: 1, day: 0, status: "confirmed", ageH: 52 }),
      mk({ corpId: "c_0001", employee: "박지현", dept: "영업", employeeId: "A0871", itemType: "hotel", itemId: "ht_0001",
        title: "신라스테이 제주 · 스탠다드 더블", subtitle: "제주시 연동 · 조식 포함",
        units: 2, unitPrice: 185000, nights: 2, rooms: 1, day: 1, status: "new", ageH: 30 }),
      mk({ corpId: "c_0001", employee: "이도윤", dept: "경영지원", employeeId: "A0112", itemType: "flight", itemId: "fl_0003",
        title: "김포 → 제주 · 대한항공 KE1209 (Business)", subtitle: "19:20 출발 · Business · 편도", cabin: "business",
        units: 1, unitPrice: 168000, pax: 1, day: 2, approval: "pending", flags: [F_CABIN1], ageH: 5 }),
      mk({ corpId: "c_0001", employee: "최유진", dept: "디자인", employeeId: "A1039", itemType: "hotel", itemId: "ht_0003",
        title: "제주신라호텔 · 디럭스 오션", subtitle: "서귀포 중문 · 조식 포함",
        units: 1, unitPrice: 320000, nights: 1, rooms: 1, day: 3, approval: "pending", flags: [F_CAP1], ageH: 3 }),
      mk({ corpId: "c_0001", employee: "정하윤", dept: "물류", employeeId: "A0567", itemType: "tour", itemId: "pr_0001",
        title: "제주 동쪽 미식 투어 1박2일 (파트너)", subtitle: "제주 · 2일 1박 · 1인",
        units: 1, unitPrice: 398000, pax: 1, day: 4, status: "new", ageH: 20 }),
      mk({ corpId: "c_0001", employee: "김민준", dept: "개발", employeeId: "A1024", itemType: "tour", itemId: "pr_0001",
        title: "제주 동쪽 미식 투어 1박2일 (파트너)", subtitle: "제주 · 2일 1박 · 2인 (복지포인트)",
        units: 2, unitPrice: 398000, pax: 2, payment: "points", day: 5, approval: "pending", flags: [F_TH1], ageH: 2 }),
      mk({ corpId: "c_0002", employee: "정우성", dept: "해외영업", employeeId: "H2210", itemType: "flight", itemId: "fl_0004",
        title: "인천 → 도쿄 나리타 · 대한항공 KE703 (왕복)", subtitle: "10:05 출발 · Economy · 왕복", cabin: "economy",
        units: 1, unitPrice: 486000, pax: 1, day: 1, payment: "card", status: "confirmed", ageH: 48 }),
      mk({ corpId: "c_0002", employee: "오세훈", dept: "연구소", employeeId: "H1180", itemType: "hotel", itemId: "ht_0004",
        title: "신주쿠 워싱턴 호텔 · 스탠다드 트윈", subtitle: "도쿄 신주쿠 · 조식 포함",
        units: 2, unitPrice: 168000, nights: 2, rooms: 1, day: 4, status: "new", ageH: 26 }),
      mk({ corpId: "c_0002", employee: "한지민", dept: "임원실", employeeId: "H0002", itemType: "flight", itemId: "fl_0005",
        title: "인천 → 도쿄 하네다 · 아시아나 OZ1085 (Business, 왕복)", subtitle: "08:50 출발 · Business · 왕복", cabin: "business",
        units: 1, unitPrice: 1640000, pax: 1, day: 2, approval: "pending", flags: [F_TH2], ageH: 4 })
    ];
  }

  return {
    load: load, save: save, reset: reset, reload: reload, nextId: nextId, docNo: docNo, ym: ym, ymLbl: ymLbl, iso: iso,
    rate: rate, krwTo: krwTo, refreshFx: refreshFx, won: won, money: money, feePct: feePct,
    partnerById: partnerById, productById: productById, approvedPartner: approvedPartner, liveProducts: liveProducts,
    corpById: function (id) { return db.corps.filter(function (x) { return x.id === id; })[0] || null; },
    session: session, setSession: setSession, KEY: KEY
  };
})();
