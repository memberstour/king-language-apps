/* Korea Pass v6 — 해외 아웃바운드 (Global Outbound Pass) views:
   home, region products, essentials hub (flights·hotels·eSIM·pickup·cars·insurance·FX·visa),
   bookings, SOS, two-way interpreter, AI planner, corporate quote. */
(function () {
  "use strict";
  const K = window.KP, MI = (window.MI = window.MI || {});
  const esc = K.esc, ic = K.ic, nf = K.nf;

  function OD() { return window.MODE_DATA.outbound; }
  function part() { return MI.part("outbound"); }
  function goTab(id) { MI.goTab(id); }
  function tourById(id) { return MI.tourById(id); }

  /* ---------------- home ---------------- */
  function home() {
    const D = OD();
    const rec = ["tokyo_free", "danang", "bali_honeymoon", "westeurope"].map(tourById).filter(Boolean);
    const tiles = [
      { act: "flight", ic: "plane", cls: "coral", n: "국제선 항공", d: "도쿄 39만~" },
      { act: "hotel", ic: "bed", cls: "amber", n: "해외 호텔", d: "전 세계 10곳" },
      { act: "esim", ic: "sim", cls: "teal", n: "eSIM·유심", d: "5일 12,900원" },
      { act: "pickup", ic: "car", cls: "violet", n: "픽업·렌터카", d: "국제면허 안내" },
      { act: "insurance", ic: "shield", cls: "", n: "여행자보험", d: "3일 12,000원" },
      { act: "fx", ic: "swap", cls: "navy", n: "환율·환전", d: "JPY·USD·EUR" },
      { act: "visa", ic: "passport", cls: "teal", n: "비자·입국", d: "VJW·ESTA·TDAC" },
      { act: "tab", tab: "o_sos", ic: "alert", cls: "coral", n: "긴급 SOS", d: "영사콜센터" }
    ];
    return '<div class="view">' +
      '<div class="page-head"><h1>해외 여행</h1><p>항공 · 호텔 · eSIM · 보험 · 비자 · 통역까지 출국 준비 한 번에</p></div>' +
      '<div class="m-hero sky">' +
      '<img class="m-hero-img" src="assets/img/incheon_airport.jpg" alt="인천공항을 떠나는 항공기" loading="eager" decoding="async" onerror="this.remove()">' +
      '<div class="m-hero-k">출국 준비, 한 화면에서</div>' +
      '<div class="m-hero-t">항공권부터 비자까지<br>빠짐없이 챙기세요</div>' +
      '<div class="m-hero-s">국제선 항공 · 해외 호텔 · eSIM · 공항 픽업 · 여행자보험 · 환율 · 출입국 체크리스트</div>' +
      '<div class="m-hero-stats"><div><b>39만원~</b><span>인천→도쿄</span></div>' +
      '<div><b>12,900원</b><span>일본 eSIM 5일</span></div>' +
      '<div><b>24시간</b><span>영사콜센터</span></div></div></div>' +

      '<button class="ai-banner" type="button" data-mact="ai">' +
      '<span class="ai-banner-ic">' + ic("sparkle", 18) + "</span>" +
      '<span class="ai-banner-body"><span class="ai-banner-k">AI 일정 설계</span>' +
      '<span class="ai-banner-t">도시·기간·스타일만 고르면 일자별 일정</span>' +
      '<span class="ai-banner-s">자유 · 패키지 · 골프 · 허니문 · 출장</span></span>' +
      '<span class="ai-banner-go">' + ic("chevron", 17) + "</span></button>" +

      '<a class="golf-banner" href="../golf/" data-testid="golf-home-link">' +
      '<span class="golf-banner-ic">' + ic("golf", 19) + "</span>" +
      '<span class="ai-banner-body"><span class="golf-banner-k">KOREA PASS GOLF 전용관</span>' +
      '<span class="ai-banner-t">해외 골프 패키지 6종 · 1분 맞춤 견적</span>' +
      '<span class="ai-banner-s">광저우 72홀 · 구마모토 아소 온천 · 가고시마 · 다낭 · 치앙마이 · 삿포로</span></span>' +
      '<span class="ai-banner-go">' + ic("chevron", 17) + "</span></a>" +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>출국 필수 준비</h2><p>예약하고 QR·바우처로 받으세요</p></div></div>' +
      '<div class="tiles">' + tiles.map(function (t) {
        return '<button class="tile" type="button" data-mact="' + t.act + '"' + (t.tab ? ' data-tab="' + t.tab + '"' : "") + ">" +
          '<span class="tile-ic ' + t.cls + '">' + ic(t.ic, 17) + "</span>" +
          '<span class="tile-name">' + esc(t.n) + '</span><span class="tile-d">' + esc(t.d) + "</span></button>";
      }).join("") + "</div></section>" +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>인기 상품</h2><p>일자별 상세 일정 포함</p></div>' +
      '<button class="link-btn" type="button" data-mact="tab" data-tab="o_tours">전체 보기</button></div>' +
      '<div class="tour-list">' + rec.map(MI.tourCard).join("") + "</div></section>" +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>도시로 찾기</h2><p>17개 도시 · 지역</p></div></div>' +
      '<div class="pickrow">' + ["도쿄", "오사카·교토", "다낭", "방콕", "발리", "싱가포르", "파리(서유럽)", "하와이", "타이베이"].map(function (c) {
        return '<button class="pick" type="button" data-mact="region" data-v="' + esc(c.replace("(서유럽)", "")) + '">' + esc(c) + "</button>";
      }).join("") + "</div></section>" +

      '<div class="card tight" style="display:flex;gap:11px;align-items:center">' +
      '<span class="row-ic coral">' + ic("passport", 17) + "</span>" +
      '<div class="row-body"><div class="row-t">출국 전 3가지는 꼭 확인</div>' +
      '<div class="row-s">여권 유효기간 6개월 · 전자허가(ESTA·TDAC) · 여행자보험</div></div></div>' +
      '<p class="tiny" style="text-align:center;padding:2px 0 4px">샘플 데이터 · 실제 결제는 이뤄지지 않습니다</p>' +
      '<a class="adm-entry" href="../b2b/" target="_blank" rel="noopener"><span class="adm-entry-ic">' + ic("globe", 15) + "</span>" +
      '<span class="adm-entry-t">B2B 파트너 포털 · 통합 ERP</span>' +
      '<span class="adm-entry-s">해외 랜드사 입점 심사 · 상품 승인 · 다통화 정산</span>' +
      '<span class="adm-entry-go">' + ic("chevron", 15) + "</span></a>" +
      "</div>";
  }

  /* ---------------- tours ---------------- */
  function tours() {
    return MI.toursView("outbound") +
      '<div style="padding:0 0 4px"><a class="adm-entry golf-entry" href="../golf/" data-testid="golf-tours-link">' +
      '<span class="adm-entry-ic">' + ic("golf", 15) + "</span>" +
      '<span class="adm-entry-t">해외 골프 패키지 전용관</span>' +
      '<span class="adm-entry-s">6개 지역 54~72홀 · 1분 맞춤 견적</span>' +
      '<span class="adm-entry-go">' + ic("chevron", 15) + "</span></a>" +
      '<button class="adm-entry" type="button" data-mact="ob2b">' +
      '<span class="adm-entry-ic">' + ic("doc", 15) + "</span>" +
      '<span class="adm-entry-t">단체 · 출장 · 학회 견적</span>' +
      '<span class="adm-entry-s">항공·호텔·통역·차량까지 부가세 포함 견적서(PDF)</span>' +
      '<span class="adm-entry-go">' + ic("chevron", 15) + "</span></button></div>";
  }

  /* ---------------- essentials hub ---------------- */
  function hub() {
    const D = OD();
    return '<div class="view">' +
      '<div class="page-head"><h1>해외 필수 허브</h1><p>항공 · 호텔 · eSIM · 픽업 · 보험 · 환율 · 비자</p></div>' +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>국제선 항공</h2><p>인천 출발 · 편도 기준 최저가 (샘플)</p></div></div>' +
      '<div class="m-list">' + D.flights.map(function (f) {
        return '<div class="tr-card"><div class="tr-top"><span class="tr-ic coral">' + ic("plane", 17) + "</span>" +
          '<div class="tr-body"><span class="tr-name">' + esc(f.label) + '</span><span class="tr-sub">' + esc(f.sub) + "</span></div>" +
          '<button class="btn btn-sm btn-primary" type="button" data-mact="flightBook" data-id="' + f.id + '">' + MI.won(f.price) + "</button></div></div>";
      }).join("") + "</div></section>" +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>해외 호텔 · 리조트</h2><p>1박 기준 · 2인</p></div></div>' +
      '<div class="m-list">' + D.hotels.slice(0, 6).map(function (h) {
        return '<div class="st-card"><div class="st-hero" style="height:92px">' + K.sceneSVG(h.palette, h.motif) +
          (window.PHOTO ? window.PHOTO.img(window.PHOTO.hotel(h), h.name, "stay") : "") +
          '<span class="st-flag">★ ' + esc(h.rating) + "</span></div>" +
          '<div class="st-body"><div class="st-name">' + esc(h.name) + '</div><div class="st-area">' + esc(h.area) + "</div>" +
          '<div class="st-tags">' + h.tags.map(function (g) { return '<span class="m-badge">' + esc(g) + "</span>"; }).join("") + "</div>" +
          '<div class="st-foot"><span class="tour-price">' + MI.won(h.price) + "<small>" + esc(h.unit) + "</small></span>" +
          '<button class="btn btn-sm btn-primary" type="button" data-mact="hotelBook" data-id="' + h.id + '">예약</button></div></div></div>';
      }).join("") + "</div>" +
      '<button class="btn btn-ghost btn-block" type="button" data-mact="hotelMore">호텔 전체 보기 (' + D.hotels.length + "곳)</button></section>" +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>eSIM · 유심</h2><p>QR 즉시 발급 · 도착 즉시 사용</p></div></div>' +
      '<div class="m-list">' + D.esims.map(function (s) {
        return '<button class="row" type="button" data-mact="esimBook" data-id="' + s.id + '">' +
          '<span class="row-ic coral">' + ic("sim", 17) + "</span>" +
          '<span class="row-body"><span class="row-t">' + esc(s.name) + '</span><span class="row-s">' + esc(s.sub) + "</span></span>" +
          '<span class="row-end">' + MI.won(s.price) + "</span></button>";
      }).join("") + "</div></section>" +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>공항 픽업</h2><p>도착 즉시 기사 대기</p></div></div>' +
      '<div class="m-list">' + D.pickups.map(function (p) {
        return '<button class="row" type="button" data-mact="pickupBook" data-id="' + p.id + '">' +
          '<span class="row-ic violet">' + ic("car", 17) + "</span>" +
          '<span class="row-body"><span class="row-t">' + esc(p.label) + '</span><span class="row-s">' + esc(p.sub) + "</span></span>" +
          '<span class="row-end">' + MI.won(p.price) + "</span></button>";
      }).join("") + "</div></section>" +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>해외 렌터카 · 국제운전면허</h2><p>해외에서 운전하려면 국제면허 필수</p></div></div>' +
      '<div class="m-list">' + D.cars.map(function (c) {
        return '<button class="row" type="button" data-mact="carBook" data-id="' + c.id + '">' +
          '<span class="row-ic teal">' + ic("car", 17) + "</span>" +
          '<span class="row-body"><span class="row-t">' + esc(c.label) + '</span><span class="row-s">' + esc(c.sub) + "</span></span>" +
          '<span class="row-end">' + MI.won(c.price) + "</span></button>";
      }).join("") + "</div>" +
      '<div class="card tight"><div class="tiny h">' + esc(D.idp.title) + "</div>" +
      '<ul class="checklist tight">' + D.idp.items.map(function (t) { return "<li>" + ic("check", 12, 3) + "<span>" + esc(t) + "</span></li>"; }).join("") + "</ul></div></section>" +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>여행자보험</h2><p>출발 전 가입 · 의료비·휴대품·지연 보장</p></div></div>' +
      '<div class="m-list">' + D.insurances.map(function (n) {
        return '<button class="row" type="button" data-mact="insBook" data-id="' + n.id + '">' +
          '<span class="row-ic teal">' + ic("shield", 17) + "</span>" +
          '<span class="row-body"><span class="row-t">' + esc(n.name) + '</span><span class="row-s">' + esc(n.sub) + "</span></span>" +
          '<span class="row-end">' + MI.won(n.price) + "</span></button>";
      }).join("") + "</div></section>" +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>실시간 환율 · 환전</h2><p>' + esc(D.fx.note) + "</p></div></div>" +
      '<div class="card tight"><div class="fxb">' + D.fx.rates.map(function (r) {
        return '<div class="fxb-row"><span class="fxb-c">' + r.code + '</span>' +
          '<span class="fxb-r">' + (r.unit > 1 ? r.unit + " " + r.code + " = " : "1 " + r.code + " = ") + "₩" + (r.unit > 1 ? nf(r.krw) : r.krw.toLocaleString("en-US", { maximumFractionDigits: 1 })) + "</span>" +
          '<span class="fxb-d ' + (r.diff === "up" ? "up" : "down") + '">' + (r.diff === "up" ? "▲" : "▼") + "</span></div>";
      }).join("") + "</div>" +
      '<div class="divider"></div>' +
      '<div class="two"><div class="field"><label>원화</label>' + MI.chipsRow([[100000, "10만"], [300000, "30만"], [500000, "50만"], [1000000, "100만"]], part().fxKrw || 500000, "krw", { act: "fxset" }) + "</div>" +
      '<div class="field"><label>통화</label>' + MI.chipsRow([["JPY", "JPY"], ["USD", "USD"], ["EUR", "EUR"], ["VND", "VND"]], part().fxCur || "JPY", "cur", { act: "fxset" }) + "</div></div>" +
      '<div class="total-row" style="margin-top:10px"><span>' + nf(part().fxKrw || 500000) + "원 → " + esc(part().fxCur || "JPY") + "</span>" +
      "<span>" + fxOut() + "</span></div></div></section>" +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>국가별 출입국 · 비자</h2><p>출발 전 공식 사이트에서 최종 확인</p></div></div>' +
      D.visas.map(function (v) {
        return '<div class="vs-card"><div class="vs-top"><span class="vs-flag">' + v.flag + '</span>' +
          '<span class="vs-t"><b>' + esc(v.country) + '</b><span>' + esc(v.stay) + " · " + esc(v.fee) + "</span></span></div>" +
          '<div class="vs-body">' + v.items.map(function (t, i) {
            return '<div class="vs-step"><i>' + (i + 1) + "</i><span>" + esc(t) + "</span></div>";
          }).join("") +
          (v.url ? '<div class="vs-link">공식: ' + esc(v.url) + "</div>" : "") +
          (v.note ? '<div class="tiny">' + esc(v.note) + "</div>" : "") + "</div></div>";
      }).join("") + "</section></div>";
  }
  function fxOut() {
    const D = OD();
    const p = part();
    const krw = p.fxKrw || 500000, cur = p.fxCur || "JPY";
    const r = D.fx.rates.filter(function (x) { return x.code === cur; })[0] || D.fx.rates[0];
    const v = krw / (r.unit > 1 ? r.krw / r.unit : r.krw);
    return r.unit > 1 ? Math.round(v).toLocaleString("en-US") + " " + cur : v.toLocaleString("en-US", { maximumFractionDigits: 2 }) + " " + cur;
  }

  /* ---------------- bookings / sos ---------------- */
  function bookings() { return MI.bookingsView(); }
  function sos() {
    const D = OD();
    return '<div class="view">' +
      '<div class="page-head"><h1>긴급 SOS</h1><p>여권 분실 · 사고 · 질병 · 분실 도난</p></div>' +
      '<a class="sos-big" href="tel:+82232100404"><span class="si">' + ic("phone", 19) + "</span>" +
      '<span><b>영사콜센터 +82-2-3210-0404</b><span>24시간 · 한국어 상담 · 영사 조력</span></span></a>' +
      '<div class="rows">' + D.sos.hotlines.slice(1).map(function (h) {
        return '<a class="sos-row" href="tel:' + esc(String(h.number).replace(/[^0-9+]/g, "")) + '"><span class="si">' + ic("phone", 16) + "</span>" +
          '<span class="row-body"><b>' + esc(h.label) + '</b><span>' + esc(h.number) + " · " + esc(h.sub) + "</span></span></a>";
      }).join("") +
      '<button class="sos-row" type="button" data-mact="interp"><span class="si">' + ic("globe", 16) + "</span>" +
      '<span class="row-body"><b>AI 통역기 열기</b><span>한국어 ↔ 영어·일본어·중국어·베트남어·태국어·스페인어·프랑스어·러시아어·힌디어·그리스어·히브리어</span></span></button>' +
      '<button class="sos-row" type="button" data-mact="ob2b"><span class="si">' + ic("doc", 16) + "</span>" +
      '<span class="row-body"><b>단체 · 출장 견적서(PDF)</b><span>항공·호텔·통역·차량 부가세 포함 견적</span></span></button>' +
      "</div>" +
      '<section class="m-sec"><div class="m-sec-head"><div><h2>현지 긴급 번호</h2><p>경찰 · 소방 · 구급</p></div></div>' +
      '<div class="rows">' + D.sos.local.map(function (l) {
        return '<div class="card tight" style="display:flex;align-items:center;gap:10px">' +
          '<span class="row-ic coral">' + ic("alert", 16) + "</span>" +
          '<div class="row-body"><div class="row-t">' + esc(l.country) + '</div>' +
          '<div class="row-s">경찰 ' + esc(l.police) + " · 소방/구급 " + esc(l.fire) + (l.extra ? " · " + esc(l.extra) : "") + "</div></div></div>";
      }).join("") + "</div></section>" +
      '<section class="m-sec"><div class="m-sec-head"><div><h2>보험 청구 절차</h2><p>사고 접수 → 서류 제출(30일 내)</p></div></div>' +
      '<div class="card tight"><ul class="checklist tight">' + D.sos.claims.map(function (t) {
        return "<li>" + ic("check", 12, 3) + "<span>" + esc(t) + "</span></li>";
      }).join("") + "</ul>" +
      '<button class="btn btn-ghost btn-block" type="button" data-mact="insBook" data-id="std7" style="margin-top:9px">여행자보험 가입하기</button></div></section>' +
      "</div>";
  }

  /* ---------------- two-way interpreter ---------------- */
  const IP_LANGS = [
    { code: "ja", name: "일본어", bcp: "ja-JP" },
    { code: "en", name: "영어", bcp: "en-US" },
    { code: "zh", name: "중국어", bcp: "zh-CN" },
    { code: "vi", name: "베트남어", bcp: "vi-VN" },
    { code: "th", name: "태국어", bcp: "th-TH" },
    { code: "es", name: "스페인어", bcp: "es-ES" },
    { code: "fr", name: "프랑스어", bcp: "fr-FR" },
    { code: "ru", name: "러시아어", bcp: "ru-RU" },
    { code: "hi", name: "힌디어", bcp: "hi-IN" },
    { code: "el", name: "그리스어", bcp: "el-GR" },
    { code: "he", name: "히브리어", bcp: "he-IL", rtl: true }
  ];
  function ipDir(l) { return l && l.rtl ? "rtl" : "ltr"; }
  const IP_PHRASES = [
    { cat: "이동", ko: "공항까지 얼마예요?", tr: { ja: "空港までいくらですか？", en: "How much is it to the airport?", zh: "到机场多少钱？", vi: "Đến sân bay bao nhiêu tiền?", th: "ไปสนามบินเท่าไหร่", es: "¿Cuánto cuesta ir al aeropuerto?", fr: "Combien coûte le trajet jusqu'à l'aéroport ?" , ru: "Сколько стоит доехать до аэропорта?", hi: "हवाई अड्डे तक कितना लगेगा?", el: "Πόσο κάνει μέχρι το αεροδρόμιο;", he: "כמה עולה עד לשדה התעופה?"} },
    { cat: "이동", ko: "여기서 내려 주세요.", tr: { ja: "ここで降ろしてください。", en: "Please let me off here.", zh: "请在这里停车。", vi: "Cho tôi xuống ở đây.", th: "จอดตรงนี้ครับ", es: "Déjeme aquí, por favor.", fr: "Arrêtez-vous ici, s'il vous plaît." , ru: "Остановите здесь, пожалуйста.", hi: "कृपया मुझे यहाँ उतार दीजिए।", el: "Σταματήστε εδώ, παρακαλώ.", he: "בבקשה תוריד אותי כאן."} },
    { cat: "식당", ko: "돼지고기 빼고 주세요.", tr: { ja: "豚肉を抜いてください。", en: "No pork, please.", zh: "请不要放猪肉。", vi: "Xin đừng cho thịt lợn.", th: "ไม่ใส่หมูครับ", es: "Sin cerdo, por favor.", fr: "Sans porc, s'il vous plaît." , ru: "Без свинины, пожалуйста.", hi: "कृपया सूअर का मांस नहीं।", el: "Χωρίς χοιρινό, παρακαλώ.", he: "בלי חזיר, בבקשה."} },
    { cat: "식당", ko: "이거 얼마예요?", tr: { ja: "これはいくらですか？", en: "How much is this?", zh: "这个多少钱？", vi: "Cái này bao nhiêu tiền?", th: "อันนี้เท่าไหร่", es: "¿Cuánto cuesta esto?", fr: "Combien ça coûte ?" , ru: "Сколько это стоит?", hi: "यह कितने का है?", el: "Πόσο κάνει αυτό;", he: "כמה זה עולה?"} },
    { cat: "식당", ko: "예약한 사람은 김민수입니다.", tr: { ja: "予約したキム・ミンスです。", en: "The reservation is under Kim Minsu.", zh: "预约的名字是金敏秀。", vi: "Tôi đặt bàn tên Kim Minsu.", th: "จองในชื่อคิมมินซู", es: "La reserva está a nombre de Kim Minsu.", fr: "La réservation est au nom de Kim Minsu." , ru: "Бронь на имя Ким Минсу.", hi: "बुकिंग किम मिनसु के नाम पर है।", el: "Η κράτηση είναι στο όνομα Kim Minsu.", he: "ההזמנה על השם קים מינסו."} },
    { cat: "의료", ko: "병원에 가야 해요. 도와주세요.", tr: { ja: "病院に行きたいです。助けてください。", en: "I need to see a doctor. Please help.", zh: "我要去医院，请帮帮我。", vi: "Tôi cần đến bệnh viện. Xin hãy giúp.", th: "ฉันต้องไปโรงพยาบาล ช่วยด้วย", es: "Necesito ir al hospital. Ayúdeme, por favor.", fr: "Je dois aller à l'hôpital. Aidez-moi, s'il vous plaît." , ru: "Мне нужно к врачу. Помогите, пожалуйста.", hi: "मुझे अस्पताल जाना है। कृपया मदद कीजिए।", el: "Πρέπει να πάω σε γιατρό. Βοηθήστε με, παρακαλώ.", he: "אני צריך לראות רופא. בבקשה תעזרו לי."} },
    { cat: "의료", ko: "약국이 어디예요?", tr: { ja: "薬局はどこですか？", en: "Where is a pharmacy?", zh: "药房在哪里？", vi: "Nhà thuốc ở đâu?", th: "ร้านขายยาอยู่ที่ไหน", es: "¿Dónde hay una farmacia?", fr: "Où est la pharmacie ?" , ru: "Где аптека?", hi: "फार्मेसी कहाँ है?", el: "Πού είναι το φαρμακείο;", he: "איפה בית מרקחת?"} },
    { cat: "긴급", ko: "도와주세요! 경찰을 불러 주세요.", tr: { ja: "助けてください！警察を呼んでください。", en: "Help! Please call the police.", zh: "请帮帮我！请报警。", vi: "Cứu tôi với! Gọi cảnh sát giúp.", th: "ช่วยด้วย! โทรเรียกตำรวจ", es: "¡Ayuda! Llame a la policía.", fr: "À l'aide ! Appelez la police." , ru: "Помогите! Вызовите полицию, пожалуйста.", hi: "मदद कीजिए! कृपया पुलिस को बुलाइए।", el: "Βοήθεια! Καλέστε την αστυνομία, παρακαλώ.", he: "עזרה! בבקשה תתקשרו למשטרה."} },
    { cat: "긴급", ko: "여권을 잃어버렸어요.", tr: { ja: "パスポートをなくしました。", en: "I lost my passport.", zh: "我的护照丢了。", vi: "Tôi bị mất hộ chiếu.", th: "พาสปอร์ตหาย", es: "He perdido mi pasaporte.", fr: "J'ai perdu mon passeport." , ru: "Я потерял паспорт.", hi: "मेरा पासपोर्ट खो गया है।", el: "Έχασα το διαβατήριό μου.", he: "איבדתי את הדרכון שלי."} },
    { cat: "쇼핑", ko: "카드로 결제할 수 있어요?", tr: { ja: "カードで払えますか？", en: "Can I pay by card?", zh: "可以刷卡吗？", vi: "Có thể trả bằng thẻ không?", th: "จ่ายบัตรได้ไหม", es: "¿Puedo pagar con tarjeta?", fr: "Puis-je payer par carte ?" , ru: "Можно оплатить картой?", hi: "क्या मैं कार्ड से भुगतान कर सकता हूँ?", el: "Μπορώ να πληρώσω με κάρτα;", he: "אפשר לשלם בכרטיס?"} },
    { cat: "관광", ko: "사진 찍어 주실 수 있어요?", tr: { ja: "写真を撮ってもらえますか？", en: "Could you take a photo?", zh: "能帮我拍张照吗？", vi: "Chụp ảnh giúp tôi được không?", th: "ถ่ายรูปให้หน่อยได้ไหม", es: "¿Nos puede hacer una foto?", fr: "Pourriez-vous nous prendre en photo ?" , ru: "Не могли бы вы нас сфотографировать?", hi: "क्या आप हमारी एक फोटो ले सकते हैं?", el: "Θα μπορούσατε να μας βγάλετε μια φωτογραφία;", he: "אפשר שתצלם אותנו, בבקשה?"} },
    { cat: "관광", ko: "화장실이 어디예요?", tr: { ja: "トイレはどこですか？", en: "Where is the restroom?", zh: "洗手间在哪里？", vi: "Nhà vệ sinh ở đâu?", th: "ห้องน้ำอยู่ที่ไหน", es: "¿Dónde está el baño?", fr: "Où sont les toilettes ?" , ru: "Где туалет?", hi: "शौचालय कहाँ है?", el: "Πού είναι η τουαλέτα;", he: "איפה השירותים?"} }
  ];
  function ipState() {
    /* the current mode's own box, so domestic and outbound keep separate languages */
    const p = MI.part();
    if (!p.ip) p.ip = { lang: "ja", idx: 0, out: null };
    if (!p.ip.lang) p.ip.lang = "ja";
    if (p.ip.idx == null) p.ip.idx = 0;
    return p.ip;
  }
  function langOf(s) {
    return IP_LANGS.filter(function (l) { return l.code === s.lang; })[0] || IP_LANGS[0];
  }
  function ipLang() { return langOf(ipState()); }
  function speak(text, bcp) {
    if (!("speechSynthesis" in window)) { K.toast("이 브라우저는 음성 재생을 지원하지 않습니다"); return; }
    try {
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = bcp;
      u.rate = 0.92;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) { K.toast("음성을 재생할 수 없습니다"); }
  }
  function interpBody(s) {
    const L = langOf(s);
    const cur = IP_PHRASES[s.idx] || IP_PHRASES[0];
    return '<div class="view">' +
      '<div class="page-head"><h1>AI 통역</h1><p>한국어 ↔ 11개 언어 양방향</p></div>' +
      '<div class="ip-bar">' + IP_LANGS.map(function (l) {
        return '<button class="ip-lang' + (l.code === L.code ? " on" : "") + '" type="button" data-mact="iplang" data-v="' + l.code + '">' + esc(l.name) + "</button>";
      }).join("") + "</div>" +
      '<div class="card" style="margin-top:10px">' +
      '<div class="tiny h">한국어</div>' +
      '<div style="font-size:16px;font-weight:800;color:#0B1B3B;line-height:1.35;margin:3px 0 8px">' + esc(cur.ko) + "</div>" +
      '<button class="btn btn-sm btn-ghost" type="button" data-mact="ipsay" data-k="ko">' + ic("speaker", 13) + "한국어로 듣기</button>" +
      '<div class="divider"></div>' +
      '<div class="tiny h">' + esc(L.name) + "</div>" +
      '<div dir="' + ipDir(L) + '" style="font-size:16px;font-weight:800;color:#0E2A63;line-height:1.45;margin:3px 0 8px">' + esc(cur.tr[L.code] || "") + "</div>" +
      '<div class="two"><button class="btn btn-sm btn-primary" type="button" data-mact="ipsay" data-k="local">' + ic("speaker", 13) + esc(L.name) + "로 듣기</button>" +
      '<button class="btn btn-sm btn-ghost" type="button" data-mact="ipshow">' + esc("크게 보기") + "</button></div>" +
      "</div>" +
      '<div class="card tight" style="margin-top:10px"><div class="tiny h">상황별 기본 회화</div>' +
      '<div class="phr-list">' + IP_PHRASES.map(function (p, i) {
        return '<button class="row" type="button" data-mact="ipphr" data-i="' + i + '" style="padding:9px 10px;' + (i === s.idx ? "border-color:#0B1B3B;background:#F7F9FD" : "") + '">' +
          '<span class="row-ic" style="width:28px;height:28px">' + ic("globe", 14) + "</span>" +
          '<span class="row-body"><span class="row-t" style="font-size:12px">' + esc(p.ko) + '</span>' +
          '<span class="row-s" dir="' + ipDir(L) + '">' + esc(p.tr[L.code] || "") + "</span></span>" +
          '<span class="row-end"><span class="m-badge">' + esc(p.cat) + "</span></span></button>";
      }).join("") + "</div></div>" +
      '<p class="tiny" style="text-align:center;padding:6px 0">프로토타입 · 12개 기본 회화를 11개 언어로 제공합니다. 음성은 기기 TTS를 사용합니다.</p>' +
      "</div>";
  }
  function ipShowOf(s) {
    const L = langOf(s);
    const cur = IP_PHRASES[s.idx] || IP_PHRASES[0];
    MI.sheet("통역 · 크게 보기", function () {
      return '<div class="show-card" dir="' + ipDir(L) + '" style="text-align:center;padding:8px 4px">' +
        '<div class="show-cat">' + esc(L.name) + "</div>" +
        '<p class="show-ko" dir="auto" style="font-size:20px">' + esc(cur.tr[L.code] || "") + "</p>" +
        '<p class="show-you" dir="auto" style="font-size:14px;color:#6B7590">' + esc(cur.ko) + "</p>" +
        '<button class="btn btn-primary btn-block" type="button" data-mact="ipsay" data-k="local" style="margin-top:10px">' + ic("speaker", 15) + "다시 듣기</button></div>";
    });
  }
  function interp() { return interpBody(ipState()); }
  function ipShow() { ipShowOf(ipState()); }

  /* ---------------- booking flows ---------------- */
  function flightById(id) { return OD().flights.filter(function (x) { return x.id === id; })[0]; }
  function hotelById(id) { return OD().hotels.filter(function (x) { return x.id === id; })[0]; }
  function esimById(id) { return OD().esims.filter(function (x) { return x.id === id; })[0]; }
  function pickupById(id) { return OD().pickups.filter(function (x) { return x.id === id; })[0]; }
  function carById(id) { return OD().cars.filter(function (x) { return x.id === id; })[0]; }
  function insById(id) { return OD().insurances.filter(function (x) { return x.id === id; })[0]; }

  function bookFlight(id) {
    const f = flightById(id);
    if (!f) return;
    MI.openBook({
      key: "fl:" + id, title: f.label, icon: "plane", tone: "coral",
      hero: { title: f.city + "행 국제선", sub: f.sub + " · 편도 기준" },
      defaults: { date: 7, time: f.times[0], pax: 2 },
      rows: function (v) {
        return "<div><div class=\"tiny h\">출발일</div>" + MI.chipsRow([7, 14, 21, 30].map(function (o) { return [o, MI.dateLbl(o)]; }), v.date, "date") + "</div>" +
          "<div style=\"margin-top:10px\"><div class=\"tiny h\">출발 시간</div>" + MI.chipsRow(f.times.map(function (t) { return [t, t]; }), v.time, "time") + "</div>" +
          '<div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px">' +
          '<span class="tiny h" style="margin:0">인원</span>' + MI.qtyRow(v.pax, "pax") + "</div>" +
          '<div class="tr-note" style="margin-top:8px">' + ic("info", 10, 2) + " 표시 요금은 편도 최저가(세금 포함) 예시입니다.</div>";
      },
      total: function (v) { return f.price * (v.pax || 1); },
      cta: "항공권 예약",
      onBook: function (v) {
        return {
          kind: "flight", title: f.label, sub: MI.dateLbl(v.date) + " " + v.time + " · " + v.pax + "인",
          code: MI.code("TKT"), amount: f.price * (v.pax || 1),
          done: "항공권이 발권되었습니다", doneSub: "e-티켓은 내 예약에서 확인하세요.",
          meta: [["출발", MI.dateLbl(v.date) + " " + v.time], ["인원", v.pax + "인"], ["구간", f.label], ["수하물", "15kg 포함"]]
        };
      }
    });
  }
  function bookHotel(id) {
    const h = hotelById(id);
    if (!h) return;
    MI.openBook({
      key: "ht:" + id, title: h.name, icon: "bed", tone: "amber",
      hero: { title: h.area, sub: "★ " + h.rating + " · " + h.unit },
      defaults: { date: 7, nights: 2, guests: 2 },
      rows: function (v) {
        return "<div><div class=\"tiny h\">체크인</div>" + MI.chipsRow([7, 14, 21, 30].map(function (o) { return [o, MI.dateLbl(o)]; }), v.date, "date") + "</div>" +
          "<div style=\"margin-top:10px\"><div class=\"tiny h\">숙박</div>" + MI.chipsRow([[1, "1박"], [2, "2박"], [3, "3박"], [5, "5박"]], v.nights, "nights") + "</div>" +
          '<div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px">' +
          '<span class="tiny h" style="margin:0">인원</span>' + MI.qtyRow(v.guests, "guests") + "</div>";
      },
      total: function (v) { return h.price * (v.nights || 1); },
      cta: "호텔 예약",
      onBook: function (v) {
        return {
          kind: "stay", title: h.name, sub: MI.dateLbl(v.date) + " 체크인 · " + v.nights + "박 · " + v.guests + "인",
          code: MI.code("HTL"), amount: h.price * (v.nights || 1),
          done: "호텔 예약이 확정되었습니다", doneSub: "바우처를 프런트에 보여 주세요.",
          meta: [["체크인", MI.dateLbl(v.date)], ["숙박", v.nights + "박"], ["인원", v.guests + "인"], ["주소", h.area]]
        };
      }
    });
  }
  function bookEsim(id) {
    const s = esimById(id);
    if (!s) return;
    MI.openBook({
      key: "es:" + id, title: s.name, icon: "sim", tone: "coral",
      hero: { title: s.sub, sub: s.tags.join(" · ") },
      defaults: { date: 3, qty: 1 },
      rows: function (v) {
        return "<div><div class=\"tiny h\">개통일</div>" + MI.chipsRow([1, 3, 7, 14].map(function (o) { return [o, MI.dateLbl(o)]; }), v.date, "date") + "</div>" +
          '<div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px">' +
          '<span class="tiny h" style="margin:0">수량</span>' + MI.qtyRow(v.qty, "qty", { unit: "개" }) + "</div>" +
          '<div class="tr-note" style="margin-top:8px">' + ic("info", 10, 2) + " QR을 스캔하면 즉시 개통됩니다. 기기별 eSIM 지원 여부를 확인하세요.</div>";
      },
      total: function (v) { return s.price * (v.qty || 1); },
      cta: "eSIM 구매",
      onBook: function (v) {
        return {
          kind: "esim", title: s.name + " × " + v.qty, sub: "개통일 " + MI.dateLbl(v.date) + " · 데이터 전용",
          code: MI.code("SIM"), amount: s.price * (v.qty || 1),
          done: "eSIM이 발급되었습니다", doneSub: "아래 QR을 다른 기기로 스캔해 설치하세요.",
          meta: [["개통일", MI.dateLbl(v.date)], ["수량", v.qty + "개"], ["요금제", s.sub], ["문의", "eSIM 고객센터(앱 내)"]]
        };
      }
    });
  }
  function bookPickup(id) {
    const p = pickupById(id);
    if (!p) return;
    MI.openBook({
      key: "pk:" + id, title: p.label, icon: "car", tone: "violet",
      hero: { title: p.sub, sub: p.note },
      defaults: { date: 7, time: "도착편", pax: 2 },
      rows: function (v) {
        return "<div><div class=\"tiny h\">이용일</div>" + MI.chipsRow([7, 14, 21, 30].map(function (o) { return [o, MI.dateLbl(o)]; }), v.date, "date") + "</div>" +
          '<div class="field" style="margin-top:10px"><label>항공편 · 도착 시간</label>' +
          '<input class="input" id="pkFlight" autocomplete="off" placeholder="예) KE703 11:30 도착" value="' + esc(v.flight || "") + '"></div>' +
          '<div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px">' +
          '<span class="tiny h" style="margin:0">인원</span>' + MI.qtyRow(v.pax, "pax") + "</div>";
      },
      total: function (v) { return p.price * Math.max(1, Math.ceil((v.pax || 2) / 3)); },
      cta: "픽업 예약",
      onBook: function (v) {
        const box = document.getElementById("pkFlight");
        const flight = box ? box.value.trim() : "";
        return {
          kind: "pickup", title: p.label, sub: MI.dateLbl(v.date) + " · " + flight + " · " + v.pax + "인",
          code: MI.code("PKP"), amount: p.price * Math.max(1, Math.ceil((v.pax || 2) / 3)),
          done: "픽업이 예약되었습니다", doneSub: "도착 후 기사가 이름 피켓을 들고 기다립니다.",
          meta: [["이용일", MI.dateLbl(v.date)], ["항공편", flight || "미입력"], ["인원", v.pax + "인"]]
        };
      }
    });
  }
  function bookCar(id) {
    const c = carById(id);
    if (!c) return;
    MI.openBook({
      key: "car:" + id, title: c.label, icon: "car", tone: "teal",
      hero: { title: c.sub, sub: c.note },
      defaults: { date: 7, days: 3 },
      rows: function (v) {
        return "<div><div class=\"tiny h\">인수일</div>" + MI.chipsRow([7, 14, 21].map(function (o) { return [o, MI.dateLbl(o)]; }), v.date, "date") + "</div>" +
          "<div style=\"margin-top:10px\"><div class=\"tiny h\">대여 기간</div>" + MI.chipsRow([[3, "3일"], [5, "5일"], [7, "7일"]], v.days, "days") + "</div>" +
          '<div class="warn amber" style="margin-top:10px">' + ic("alert", 16) + "<span>국제운전면허증(1년 유효)과 여권, 명의 일치 신용카드가 필요합니다.</span></div>";
      },
      total: function (v) { return Math.round(c.price / 5 * (v.days || 3)); },
      cta: "렌터카 예약",
      onBook: function (v) {
        return {
          kind: "car", title: c.label, sub: MI.dateLbl(v.date) + " 인수 · " + v.days + "일",
          code: MI.code("CAR"), amount: Math.round(c.price / 5 * (v.days || 3)),
          done: "렌터카가 예약되었습니다", doneSub: "인수 시 국제면허증·여권·카드를 지참하세요.",
          meta: [["인수일", MI.dateLbl(v.date)], ["기간", v.days + "일"], ["면허", "국제운전면허 필수"]]
        };
      }
    });
  }
  function bookIns(id) {
    const n = insById(id);
    if (!n) return;
    MI.openBook({
      key: "ins:" + id, title: n.name, icon: "shield", tone: "teal",
      hero: { title: n.sub, sub: "출발일 기준 자동 적용" },
      defaults: { date: 7, pax: 2 },
      rows: function (v) {
        return "<div><div class=\"tiny h\">출발일</div>" + MI.chipsRow([7, 14, 21].map(function (o) { return [o, MI.dateLbl(o)]; }), v.date, "date") + "</div>" +
          '<div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px">' +
          '<span class="tiny h" style="margin:0">피보험자</span>' + MI.qtyRow(v.pax, "pax") + "</div>" +
          '<div class="tr-note" style="margin-top:8px">보장: 해외 의료비 · 휴대품 손해 · 항공기 지연 · 배상책임</div>';
      },
      total: function (v) { return n.price * (v.pax || 1); },
      cta: "보험 가입",
      onBook: function (v) {
        return {
          kind: "insurance", title: n.name, sub: MI.dateLbl(v.date) + " 출발 · " + v.pax + "인",
          code: MI.code("INS"), amount: n.price * (v.pax || 1),
          done: "보험 가입이 완료되었습니다", doneSub: "보험증권은 내 예약에서 확인하세요.",
          meta: [["출발일", MI.dateLbl(v.date)], ["피보험자", v.pax + "인"], ["보장", n.sub]]
        };
      }
    });
  }
  function hotelMore() {
    MI.sheet("해외 호텔 전체", function () {
      return '<div class="rows">' + OD().hotels.map(function (h) {
        return '<button class="row" type="button" data-mact="hotelBook" data-id="' + esc(h.id) + '">' +
          '<span class="row-ic amber">' + ic("bed", 16) + "</span>" +
          '<span class="row-body"><span class="row-t">' + esc(h.name) + '</span><span class="row-s">' + esc(h.area) + " · ★ " + esc(h.rating) + "</span></span>" +
          '<span class="row-end">' + MI.won(h.price) + "<small>1박</small></span></button>";
      }).join("") + "</div>";
    });
  }

  /* ---------------- AI planner ---------------- */
  function aiDefaults() {
    const f = MI.F("ai");
    if (!f.region) f.region = "도쿄";
    if (!f.style) f.style = "자유";
    if (!f.days) f.days = 4;
    if (!f.pax) f.pax = 2;
    if (!f.budget) f.budget = "2000000";
    return f;
  }
  function aiForm() {
    const f = aiDefaults(), D = OD();
    return '<div class="card tight" style="display:flex;gap:10px;align-items:center;background:#F7F9FD;border-color:#EDF1F8">' +
      '<span class="row-ic violet">' + ic("sparkle", 17) + "</span>" +
      '<div class="row-body"><div class="row-t">도시·기간·스타일만 고르면 일자별 일정</div>' +
      '<div class="row-s">항공·호텔·이동까지 예상 비용 계산</div></div></div>' +
      "<div><div class=\"tiny h\">도시</div>" + MI.chipsRow(D.aiRegions.map(function (r) { return [r, r]; }), f.region, "region", { act: "aifield" }) + "</div>" +
      "<div style=\"margin-top:10px\"><div class=\"tiny h\">스타일</div>" + MI.chipsRow(D.aiStyles.map(function (r) { return [r, r]; }), f.style, "style", { act: "aifield" }) + "</div>" +
      "<div style=\"margin-top:10px\"><div class=\"tiny h\">기간</div>" + MI.chipsRow([[3, "2박3일"], [4, "3박4일"], [5, "4박5일"], [7, "6박7일"]], f.days, "days", { act: "aifield" }) + "</div>" +
      '<div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px">' +
      '<span class="tiny h" style="margin:0">인원</span>' + MI.qtyRow(f.pax, "pax", { act: "aiqty" }) + "</div>" +
      "<div style=\"margin-top:10px\"><div class=\"tiny h\">1인 예산</div>" + MI.chipsRow(D.aiBudgets, f.budget, "budget", { act: "aifield", price: true }) + "</div>" +
      '<button class="btn btn-coral btn-block" type="button" data-mact="oaigen" style="margin-top:12px">' + ic("sparkle", 15) + "AI 일정 만들기</button>" +
      '<p class="tiny" style="text-align:center">샘플 규칙으로 일정을 조합합니다.</p>';
  }
  function aiGenerate() {
    const f = aiDefaults(), D = OD();
    const region = f.region, days = Number(f.days) || 4, pax = Number(f.pax) || 2;
    let pool = (D.tours || []).filter(function (x) { return x.region === region; });
    if (!pool.length) pool = D.tours || [];
    pool.sort(function (a, b) {
      const pa = (a.themes || []).indexOf(f.style) >= 0 ? 0 : 1;
      const pb = (b.themes || []).indexOf(f.style) >= 0 ? 0 : 1;
      if (pa !== pb) return pa - pb;
      return Math.abs(a.days - days) - Math.abs(b.days - days);
    });
    const t = pool[0];
    if (!t) return;
    const base = (t.itin && t.itin.days) || [];
    const dd = base.slice(0, Math.min(days, base.length)).map(function (d) { return { c: d.c, rows: d.rows, h: d.h, tr: d.tr }; });
    while (dd.length < days) {
      dd.push({
        c: (dd.length + 1) + "일차 · 자유 일정",
        rows: [["08:30", "bf", "호텔 조식", 50], ["10:00", "sg", region + " 대표 명소", 120],
          ["12:30", "lu", "현지 맛집 점심", 60], ["14:30", "shop", "기념품 · 자유 쇼핑", 120],
          ["18:30", "dn", "저녁 식사", 90]]
      });
    }
    const perPerson = Math.max(600000, Math.round((t.price / Math.max(1, t.days)) * days / 10000) * 10000);
    part().ai = {
      title: region + " " + days + "일 · " + f.style + " 일정",
      sub: pax + "인 · 1인 예산 " + MI.won(Number(f.budget)) + " 기준 · 항공+호텔 포함 추정",
      why: "'" + t.title + "' 상품 동선을 기준으로 " + f.style + " 스타일로 다시 짰습니다. " +
        (Number(f.budget) < perPerson ? "예산보다 1인 " + MI.won(perPerson - Number(f.budget)) + " 높습니다 — 숙소 등급이나 항공 시간대 조정을 권합니다." : "예산 안에서 조정 가능합니다."),
      days: dd, perPerson: perPerson, total: perPerson * pax, pax: pax, client: f.style + " 여행 " + pax + "인"
    };
    MI.save();
    MI.sheet("AI 일정 설계 결과", aiSheet);
  }
  function aiSheet() {
    const res = part().ai;
    return res ? MI.aiResultHTML(res) : aiForm();
  }

  /* ---------------- corporate quote ---------------- */
  function ob2bForm() {
    const f = MI.F("ob2b");
    if (!f.company) f.company = "";
    if (!f.pax) f.pax = 10;
    if (!f.nights) f.nights = 3;
    if (!f.city) f.city = "도쿄";
    if (!f.cls) f.cls = "이코노미";
    return '<div class="card tight" style="display:flex;gap:10px;align-items:center;background:#F7F9FD;border-color:#EDF1F8">' +
      '<span class="row-ic teal">' + ic("doc", 17) + "</span>" +
      '<div class="row-body"><div class="row-t">MEMBERSTOUR 출장 · 단체 견적서</div>' +
      '<div class="row-s">항공 · 호텔 · 통역 · 차량 · 보험 (부가세 포함)</div></div></div>' +
      (window.AUTH ? window.AUTH.b2bRow() : "") +
      '<div class="field"><label for="ob2bCompany">회사 · 단체명</label>' +
      '<input class="input" id="ob2bCompany" autocomplete="off" placeholder="예) ○○ 주식회사" value="' + esc(f.company || (window.AUTH ? window.AUTH.companyName() : "")) + '"></div>' +
      "<div style=\"margin-top:10px\"><div class=\"tiny h\">도시</div>" +
      MI.chipsRow(["도쿄", "오사카·교토", "싱가포르", "방콕", "다낭", "서유럽"].map(function (r) { return [r, r]; }), f.city, "city", { act: "ob2bfield" }) + "</div>" +
      "<div style=\"margin-top:10px\"><div class=\"tiny h\">항공 클래스</div>" +
      MI.chipsRow([["이코노미", "이코노미"], ["비즈니스", "비즈니스"]], f.cls, "cls", { act: "ob2bfield" }) + "</div>" +
      '<div class="two" style="margin-top:10px"><div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
      '<span class="tiny h" style="margin:0">인원</span>' + MI.qtyRow(f.pax, "pax", { act: "ob2bqty" }) + "</div>" +
      '<div class="card tight"><div class="tiny h">숙박</div><div class="pickrow">' +
      [[2, "2박"], [3, "3박"], [4, "4박"]].map(function (x) {
        return '<button class="pick' + (Number(f.nights) === x[0] ? " on" : "") + '" type="button" data-mact="ob2bfield" data-f="nights" data-v="' + x[0] + '">' + x[1] + "</button>";
      }).join("") + "</div></div></div>" +
      '<button class="btn btn-coral btn-block" type="button" data-mact="ob2bgo" style="margin-top:12px">' + ic("doc", 15) + "출장 견적서 만들기 (PDF)</button>";
  }
  function ob2bGo() {
    const f = MI.F("ob2b");
    const box = document.getElementById("ob2bCompany");
    if (box) f.company = box.value.trim();
    const pax = Number(f.pax) || 10, nights = Number(f.nights) || 3;
    const city = f.city || "도쿄", cls = f.cls || "이코노미";
    const air = city === "도쿄" ? 420000 : (city === "싱가포르" ? 640000 : (city === "서유럽" ? 1150000 : 520000));
    const airP = cls === "비즈니스" ? Math.round(air * 3.1 / 10000) * 10000 : air;
    const hotel = city === "서유럽" ? 380000 : (city === "싱가포르" ? 290000 : 210000);
    const A = window.AUTH;
    MI.quoteFromB2B({
      title: "출장 · 단체 견적서", kind: city + " · " + nights + "박 · " + pax + "인 · " + cls,
      client: f.company || (A && A.isLoggedIn() ? A.clientName("○○ 법인") : "○○ 법인"), market: city + " · " + pax + "인 · " + nights + "박",
      email: A && A.isLoggedIn() ? A.email() : "",
      bizNo: A && A.isLoggedIn() ? A.bizNo() : "",
      ref: "BIZ-" + city,
      lines: [
        { label: "왕복 항공 (" + cls + ") · 1인", qty: pax, unit: airP },
        { label: "비즈니스 호텔 (" + nights + "박 · 1실 1인)", qty: pax * nights, unit: hotel },
        { label: "공항 픽업 · 전용 차량 (왕복)", qty: pax, unit: 90000 },
        { label: "비즈니스 통역 (1일)", qty: nights, unit: 380000 },
        { label: "여행자보험 (1인)", qty: pax, unit: 18000 }
      ],
      note: "회의실·학회 등록·식사는 별도 옵션입니다. 출발일과 좌석 확보 후 최종 견적을 드립니다."
    });
  }

  /* ---------------- actions ---------------- */
  const ACTS = {
    outbound_ai: function () { part().ai = null; MI.save(); MI.sheet("해외 AI 일정 설계", aiSheet); },
    outbound_interp: function () { goTab("o_sos"); state_tab_interp(); },
    flight: function () { goTab("o_hub"); },
    hotel: function () { goTab("o_hub"); },
    esim: function () { goTab("o_hub"); },
    pickup: function () { goTab("o_hub"); },
    insurance: function () { goTab("o_hub"); },
    fx: function () { goTab("o_hub"); },
    visa: function () { goTab("o_hub"); },
    interp: function () { state_tab_interp(); },
    iplang: function (el) { ipState().lang = el.dataset.v; MI.save(); K.render(); },
    ipphr: function (el) { ipState().idx = Number(el.dataset.i) || 0; MI.save(); K.render(); },
    ipshow: function () { ipShow(); },
    ipsay: function (el) {
      const s = ipState(), L = ipLang();
      const cur = IP_PHRASES[s.idx] || IP_PHRASES[0];
      if (el.dataset.k === "ko") speak(cur.ko, "ko-KR");
      else speak(cur.tr[L.code] || "", L.bcp);
    },
    fxset: function (el) {
      const p = part();
      const f = el.dataset.f;
      if (!p.fxKrw) p.fxKrw = 500000;
      if (!p.fxCur) p.fxCur = "JPY";
      if (f === "krw") p.fxKrw = Number(el.dataset.v) || 500000;
      else p.fxCur = el.dataset.v;
      MI.save();
      K.render();
    },
    region: function (el) {
      const p = MI.part("outbound");
      if (!p.filter) p.filter = {};
      p.filter.region = el.dataset.v;
      p.filter.theme = "all";
      p.filter.days = "all";
      MI.save();
      goTab("o_tours");
    },
    flightBook: function (el) { bookFlight(el.dataset.id); },
    hotelBook: function (el) { bookHotel(el.dataset.id); },
    hotelMore: function () { hotelMore(); },
    esimBook: function (el) { bookEsim(el.dataset.id); },
    pickupBook: function (el) { bookPickup(el.dataset.id); },
    carBook: function (el) { bookCar(el.dataset.id); },
    insBook: function (el) { bookIns(el.dataset.id); },
    oaigen: function () { aiGenerate(); },
    ob2b: function () { MI.sheet("출장 · 단체 견적", ob2bForm); },
    ob2bfield: function (el) {
      const f = MI.F("ob2b");
      const box = document.getElementById("ob2bCompany");
      if (box) f.company = box.value.trim();
      f[el.dataset.f] = el.dataset.v;
      MI.save();
      MI.resheet();
    },
    ob2bqty: function (el) {
      const f = MI.F("ob2b");
      const box = document.getElementById("ob2bCompany");
      if (box) f.company = box.value.trim();
      f.pax = Math.max(1, Math.min(200, (Number(f.pax) || 10) + Number(el.dataset.v)));
      MI.save();
      MI.resheet();
    },
    ob2bgo: function () { ob2bGo(); }
  };
  function state_tab_interp() {
    K.state.tab = "interp";
    K.closeSheet();
    MI.closeSheet();
    K.render();
    const m = document.getElementById("main");
    if (m) m.scrollTop = 0;
  }

  window.MODE_VIEWS = window.MODE_VIEWS || {};
  window.MODE_VIEWS.outbound = {
    home: home, tours: tours, hub: hub, bookings: bookings, sos: sos, interp: interp
  };
  /* the same two-way interpreter serves the domestic mode (Korean ↔ 11 languages) */
  window.MI_INTERP = {
    langs: IP_LANGS, phrases: IP_PHRASES, state: ipState, body: interpBody, show: ipShowOf
  };
  window.MODE_ACTS = Object.assign(window.MODE_ACTS || {}, ACTS);
})();
