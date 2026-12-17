/* Korea Pass v6 — 국내 여행 (Domestic Pass) views: home, product catalog, transport & stays, bookings, help, AI planner, B2B quote. */
(function () {
  "use strict";
  const K = window.KP, MI = (window.MI = window.MI || {});
  const esc = K.esc, ic = K.ic, nf = K.nf;

  function MD() { return window.MODE_DATA.domestic; }
  function part() { return MI.part("domestic"); }
  function tourById(id) { return MI.tourById(id); }
  function goTab(id) { MI.goTab(id); }

  /* ---------------- AI interpreter ---------------- */
  /* shares the two-way interpreter used by the outbound mode (Korean ↔ 11 languages),
     with this mode's own language choice and phrase selection */
  function interp() {
    const S = window.MI_INTERP;
    if (!S || typeof S.body !== "function") return '<div class="view"></div>';
    return S.body(S.state());
  }

  /* ---------------- home ---------------- */
  function home() {
    const D = MD();
    const rec = ["jeju_family", "seorak_gangneung", "busan_night", "workshop_1n2d"].map(tourById).filter(Boolean);
    const tiles = [
      { act: "interp", ic: "lang", cls: "teal", n: "AI 통역", d: "한국어 ↔ 11개 언어" },
      { act: "trList", ic: "train", cls: "teal", n: "KTX · SRT", d: "부산 2시간 15분" },
      { act: "trList", ic: "plane", cls: "coral", n: "국내선 항공", d: "김포–제주 1시간" },
      { act: "trList", ic: "car", cls: "violet", n: "렌터카", d: "제주 24시간 6.2만" },
      { act: "stayList", ic: "bed", cls: "amber", n: "숙소", d: "호텔·한옥·풀빌라" },
      { act: "tab", tab: "d_tours", ic: "tour", cls: "coral", n: "국내 투어", d: "14개 상품" },
      { act: "ai", ic: "sparkle", cls: "navy", n: "AI 맞춤 설계", d: "조건만 말하면 일정" },
      { act: "b2b", ic: "users", cls: "", n: "단체·워크숍", d: "견적서 PDF" },
      { act: "tab", tab: "d_book", ic: "ticket", cls: "amber", n: "내 예약", d: "QR 바우처" }
    ];
    return '<div class="view">' +
      '<div class="page-head"><h1>국내 여행</h1><p>교통 · 숙소 · 투어 · 단체 견적을 한 화면에서</p></div>' +
      '<div class="m-hero land">' +
      '<img class="m-hero-img" src="assets/img/seongsan.jpg" alt="제주 성산일출봉" loading="eager" decoding="async" onerror="this.remove()">' +
      '<div class="m-hero-k">이번 주말, 국내 어디든</div>' +
      '<div class="m-hero-t">KTX 2시간 · 제주 1시간<br>떠나고 싶을 때 바로</div>' +
      '<div class="m-hero-s">KTX·SRT·국내선·렌터카·여객선 예약부터 한옥·풀빌라·워케이션까지</div>' +
      '<div class="m-hero-stats"><div><b>59,800원~</b><span>KTX 서울→부산</span></div>' +
      '<div><b>79,000원~</b><span>김포→제주</span></div>' +
      '<div><b>158,000원~</b><span>강원 리조트 1박</span></div></div></div>' +

      '<button class="ai-banner" type="button" data-mact="ai">' +
      '<span class="ai-banner-ic">' + ic("sparkle", 18) + "</span>" +
      '<span class="ai-banner-body"><span class="ai-banner-k">AI 맞춤 설계</span>' +
      '<span class="ai-banner-t">지역·인원·목적만 고르면 일정과 견적</span>' +
      '<span class="ai-banner-s">가족 · 효도 · 커플 · 골프 · 워크숍</span></span>' +
      '<span class="ai-banner-go">' + ic("chevron", 17) + "</span></button>" +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>무엇을 예약할까요</h2><p>바로 예약하고 QR 바우처로 받으세요</p></div></div>' +
      '<div class="tiles">' + tiles.map(function (t) {
        return '<button class="tile" type="button" data-mact="' + t.act + '"' + (t.tab ? ' data-tab="' + t.tab + '"' : "") + ">" +
          '<span class="tile-ic ' + t.cls + '">' + ic(t.ic, 17) + "</span>" +
          '<span class="tile-name">' + esc(t.n) + '</span><span class="tile-d">' + esc(t.d) + "</span></button>";
      }).join("") + "</div></section>" +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>이맘때 인기 상품</h2><p>일자별 상세 일정까지 확인하세요</p></div>' +
      '<button class="link-btn" type="button" data-mact="tab" data-tab="d_tours">전체 보기</button></div>' +
      '<div class="tour-list">' + rec.map(MI.tourCard).join("") + "</div></section>" +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>테마로 찾기</h2><p>목적에 맞는 국내 여행</p></div></div>' +
      '<div class="pickrow">' + [["골프", "골프 1박2일"], ["효도", "부모님 효도"], ["워크숍", "기업 워크숍"], ["학단", "수학여행"], ["미식", "미식 여행"], ["자연", "자연·등산"]].map(function (x) {
        return '<button class="pick" type="button" data-mact="theme" data-v="' + esc(x[0]) + '">' + esc(x[1]) + "</button>";
      }).join("") + "</div></section>" +

      '<div class="card tight" style="display:flex;gap:11px;align-items:center">' +
      '<span class="row-ic amber">' + ic("info", 17) + "</span>" +
      '<div class="row-body"><div class="row-t">국가유공자 · 장애인 감면</div>' +
      '<div class="row-s">KTX 30% · 국립공원 무료 · 문화시설 감면 (증서 지참, 창구 발권)</div></div></div>' +
      '<p class="tiny" style="text-align:center;padding:2px 0 4px">샘플 데이터 · 실제 결제는 이뤄지지 않습니다</p>' +
      '<a class="adm-entry" href="../b2b/" target="_blank" rel="noopener"><span class="adm-entry-ic">' + ic("users", 15) + "</span>" +
      '<span class="adm-entry-t">B2B 파트너 포털 · 통합 ERP</span>' +
      '<span class="adm-entry-s">입점 심사(KYB) · 상품 승인 · 오더 · 국내·해외 정산</span>' +
      '<span class="adm-entry-go">' + ic("chevron", 15) + "</span></a>" +
      "</div>";
  }

  /* ---------------- tours ---------------- */
  function tours() {
    return MI.toursView("domestic") +
      '<div style="padding:0 0 4px"><button class="adm-entry" type="button" data-mact="b2b">' +
      '<span class="adm-entry-ic">' + ic("users", 15) + "</span>" +
      '<span class="adm-entry-t">단체 · 워크숍 · 학단 견적</span>' +
      '<span class="adm-entry-s">인원·일정만 알려주시면 부가세 포함 견적서(PDF)</span>' +
      '<span class="adm-entry-go">' + ic("chevron", 15) + "</span></button></div>";
  }

  /* ---------------- transport & stays ---------------- */
  function move() {
    const D = MD();
    return '<div class="view">' +
      '<div class="page-head"><h1>교통 · 숙소</h1><p>열차 · 항공 · 렌터카 · 버스 · 여객선 · 숙소를 바로 예약</p></div>' +
      '<section class="m-sec"><div class="m-sec-head"><div><h2>국내 교통</h2><p>좌석·차량을 고르고 QR로 받으세요</p></div></div>' +
      '<div class="m-list">' + D.transports.map(function (t) {
        return '<div class="tr-card"><div class="tr-top"><span class="tr-ic ' + (t.tone || "") + '">' + ic(t.icon, 17) + "</span>" +
          '<div class="tr-body"><span class="tr-name">' + esc(t.name) + '</span><span class="tr-sub">' + esc(t.sub) + "</span></div></div>" +
          '<div class="tr-routes">' + t.routes.map(function (r) {
            return '<button class="tr-route" type="button" data-mact="trRoute" data-t="' + t.id + '" data-id="' + r.id + '">' +
              '<span class="tr-route-main"><span class="tr-route-l">' + esc(r.label) + '</span><span class="tr-route-s">' + esc(r.sub) + "</span></span>" +
              '<span class="tr-route-p">' + MI.won(r.price) + "</span>" + ic("chevron", 14, 2.2) + "</button>";
          }).join("") + "</div>" +
          '<div class="tr-note">' + ic("info", 10, 2) + " " + esc(t.note) + "</div></div>";
      }).join("") + "</div></section>" +

      '<section class="m-sec"><div class="m-sec-head"><div><h2>국내 숙소</h2><p>호텔 · 리조트 · 한옥 · 풀빌라 · 워케이션</p></div></div>' +
      '<div class="m-list">' + D.stays.map(function (s) {
        return '<div class="st-card"><div class="st-hero">' + K.sceneSVG(s.palette, s.motif) +
          (window.PHOTO ? window.PHOTO.img(window.PHOTO.stay(s), s.name, "stay") : "") +
          '<span class="st-flag">' + esc(s.type) + "</span></div>" +
          '<div class="st-body"><div class="st-name">' + esc(s.name) + '</div>' +
          '<div class="st-area">' + esc(s.area) + " · ★ " + esc(s.rating) + "</div>" +
          '<div class="st-tags">' + s.tags.map(function (g) { return '<span class="m-badge">' + esc(g) + "</span>"; }).join("") + "</div>" +
          '<div class="st-foot"><span class="tour-price">' + MI.won(s.price) + "<small>" + esc(s.unit) + "</small></span>" +
          '<button class="btn btn-sm btn-primary" type="button" data-mact="stayBook" data-id="' + esc(s.id) + '">예약</button></div>' +
          '<div class="tr-note">' + esc(s.note) + "</div></div></div>";
      }).join("") + "</div></section></div>";
  }

  /* ---------------- bookings ---------------- */
  function bookings() { return MI.bookingsView(); }

  /* ---------------- help ---------------- */
  function help() {
    return '<div class="view">' +
      '<div class="page-head"><h1>도움</h1><p>AI 설계 · AI 통역 · 단체 견적 · 상담 · 긴급 연락처</p></div>' +
      '<div class="rows">' +
      '<button class="row" type="button" data-mact="ai"><span class="row-ic violet">' + ic("sparkle", 17) + "</span>" +
      '<span class="row-body"><span class="row-t">AI 맞춤 설계</span><span class="row-s">지역·인원·목적만 고르면 일정과 견적</span></span>' +
      '<span class="chev">' + ic("chevron", 16, 2.2) + "</span></button>" +
      '<button class="row" type="button" data-mact="interp"><span class="row-ic teal">' + ic("lang", 17) + "</span>" +
      '<span class="row-body"><span class="row-t">AI 통역</span><span class="row-s">한국어 ↔ 영어·일본어·중국어·베트남어·태국어·스페인어·프랑스어·러시아어·힌디어·그리스어·히브리어</span></span>' +
      '<span class="chev">' + ic("chevron", 16, 2.2) + "</span></button>" +
      '<button class="row" type="button" data-mact="b2b"><span class="row-ic teal">' + ic("doc", 17) + "</span>" +
      '<span class="row-body"><span class="row-t">단체 · 워크숍 견적서(PDF)</span><span class="row-s">부가세 포함 · MEMBERSTOUR 견적서로 출력</span></span>' +
      '<span class="chev">' + ic("chevron", 16, 2.2) + "</span></button>" +
      '<button class="row" type="button" data-mact="tab" data-tab="d_book"><span class="row-ic amber">' + ic("ticket", 17) + "</span>" +
      '<span class="row-body"><span class="row-t">내 예약 한눈에</span><span class="row-s">승차권 · 숙소 바우처 · 렌터카</span></span>' +
      '<span class="chev">' + ic("chevron", 16, 2.2) + "</span></button>" +
      "</div>" +
      '<section class="m-sec"><div class="m-sec-head"><div><h2>전화 상담</h2><p>평일 09:00–18:00 · 샘플 번호</p></div></div>' +
      '<div class="rows">' +
      '<a class="sos-row" href="tel:15447788"><span class="si" style="background:#EEF2FB;color:#1E3D80">' + ic("phone", 16) + "</span>" +
      '<span class="row-body"><b>코레일 고객센터</b><span>1544-7788 · 승차권 변경·환불</span></span></a>' +
      '<a class="sos-row" href="tel:1330"><span class="si" style="background:#E6F6F2;color:#0B7A67">' + ic("info", 16) + "</span>" +
      '<span class="row-body"><b>관광 통역 안내 1330</b><span>24시간 · 국내 여행 문의</span></span></a>' +
      '<a class="sos-row" href="tel:119"><span class="si">' + ic("alert", 16) + "</span>" +
      '<span class="row-body"><b>119 · 112</b><span>응급 · 경찰 (24시간)</span></span></a>' +
      "</div></section>" +
      '<div class="card tight"><div class="tiny h">환불 규정 (예시)</div>' +
      '<div class="tiny" style="line-height:1.6">숙소 출발 7일 전 100% · 3일 전 50% · 1일 전 환불 불가<br>' +
      "열차 출발 1시간 전까지 위약금 없이 변경 · 투어 상품은 상품별 규정에 따릅니다.</div></div>" +
      "</div>";
  }

  /* ---------------- transport booking ---------------- */
  function trById(tid) { return MD().transports.filter(function (x) { return x.id === tid; })[0]; }
  function routeOf(tid, rid) { const t = trById(tid); return t ? t.routes.filter(function (r) { return r.id === rid; })[0] : null; }
  const KIND_OF = { ktx: "train", air: "plane", car: "car", bus: "bus", ferry: "ferry" };

  function openTransport(tid, rid) {
    const t = trById(tid), r = routeOf(tid, rid);
    if (!t || !r) return;
    MI.openBook({
      key: "tr:" + r.id, title: r.label, icon: t.icon, tone: t.tone,
      hero: { title: t.name, sub: r.sub },
      defaults: { date: 3, time: r.times[0], pax: tid === "car" ? 1 : 2 },
      rows: function (f) {
        return "<div><div class=\"tiny h\">이용일</div>" + MI.chipsRow([3, 7, 14, 21, 30].map(function (o) { return [o, MI.dateLbl(o)]; }), f.date, "date") + "</div>" +
          "<div style=\"margin-top:10px\"><div class=\"tiny h\">시간</div>" + MI.chipsRow(r.times.map(function (x) { return [x, x]; }), f.time, "time") + "</div>" +
          '<div class="two" style="margin-top:10px"><div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
          '<span class="tiny h" style="margin:0">' + (tid === "car" ? "대수" : "인원") + "</span>" + MI.qtyRow(f.pax, "pax", { unit: tid === "car" ? "대" : "명" }) + "</div>" +
          '<div class="card tight"><div class="tiny h">금액</div><div class="tiny" style="font-weight:750;color:#0B1B3B">' +
          MI.won(r.price) + " × " + f.pax + "</div></div></div>" +
          '<div class="tr-note" style="margin-top:8px">' + ic("info", 10, 2) + " " + esc(t.note) + "</div>";
      },
      total: function (f) { return r.price * (f.pax || 1); },
      cta: "예약하기",
      onBook: function (f) {
        return {
          kind: KIND_OF[tid] || "train", title: r.label,
          sub: MI.dateLbl(f.date) + (f.time ? " " + f.time : "") + " · " + f.pax + (tid === "car" ? "대" : "명"),
          code: MI.code(tid === "car" ? "CAR" : (tid === "ferry" ? "FRY" : (tid === "air" ? "AIR" : "TRN"))),
          amount: r.price * (f.pax || 1),
          done: "예약이 확정되었습니다", doneSub: "탑승·이용 시 아래 QR을 보여 주세요.",
          meta: [["이용일", MI.dateLbl(f.date)], ["시간", f.time || "-"], ["수량", f.pax + (tid === "car" ? "대" : "명")], ["상품", t.name]]
        };
      }
    });
  }
  function openStay(id) {
    const s = MD().stays.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    MI.openBook({
      key: "stay:" + s.id, title: s.name, icon: "bed", tone: "amber",
      hero: { title: s.area, sub: s.type + " · ★ " + s.rating },
      defaults: { date: 7, nights: s.type === "한달살기·워케이션" ? 28 : 1, guests: 2 },
      rows: function (f) {
        const nights = Number(f.nights) || 1;
        return "<div><div class=\"tiny h\">체크인</div>" + MI.chipsRow([3, 7, 14, 21, 30].map(function (o) { return [o, MI.dateLbl(o)]; }), f.date, "date") + "</div>" +
          "<div style=\"margin-top:10px\"><div class=\"tiny h\">숙박</div>" + MI.chipsRow(s.type === "한달살기·워케이션" ? [[14, "2주"], [28, "4주"]] : [[1, "1박"], [2, "2박"], [3, "3박"]], f.nights, "nights") + "</div>" +
          '<div class="two" style="margin-top:10px"><div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
          '<span class="tiny h" style="margin:0">인원</span>' + MI.qtyRow(f.guests, "guests") + "</div>" +
          '<div class="card tight"><div class="tiny h">객실</div><div class="tiny" style="font-weight:750;color:#0B1B3B">' + esc(s.name) + "</div></div></div>" +
          '<div class="tiny" style="margin-top:8px">' + MI.won(Math.round(s.price / (s.type === "한달살기·워케이션" ? 28 : 1))) + " / 1박 · " + nights + "박 기준</div>" +
          '<div class="tr-note" style="margin-top:4px">' + esc(s.note) + "</div>";
      },
      total: function (f) {
        const nights = Number(f.nights) || 1;
        const per = s.type === "한달살기·워케이션" ? s.price / 28 : s.price;
        return Math.round(per * nights);
      },
      cta: "숙소 예약",
      onBook: function (f) {
        const nights = Number(f.nights) || 1;
        const per = s.type === "한달살기·워케이션" ? s.price / 28 : s.price;
        return {
          kind: "stay", title: s.name, sub: MI.dateLbl(f.date) + " 체크인 · " + nights + "박 · " + f.guests + "인",
          code: MI.code("HTL"), amount: Math.round(per * nights),
          done: "숙소 예약이 확정되었습니다", doneSub: "체크인 시 예약자 성함과 QR을 보여 주세요.",
          meta: [["체크인", MI.dateLbl(f.date)], ["숙박", nights + "박"], ["인원", f.guests + "인"], ["객실", s.area]]
        };
      }
    });
  }

  /* ---------------- AI planner ---------------- */
  function aiDefaults() {
    const f = MI.F("ai");
    if (!f.region) f.region = "제주";
    if (!f.purpose) f.purpose = "가족";
    if (!f.days) f.days = 3;
    if (!f.pax) f.pax = 4;
    if (!f.budget) f.budget = "800000";
    if (!f.transport) f.transport = "항공";
    return f;
  }
  function aiForm() {
    const f = aiDefaults(), D = MD();
    return '<div class="card tight" style="display:flex;gap:10px;align-items:center;background:#F7F9FD;border-color:#EDF1F8">' +
      '<span class="row-ic violet">' + ic("sparkle", 17) + "</span>" +
      '<div class="row-body"><div class="row-t">조건만 고르면 일정과 견적을 만듭니다</div>' +
      '<div class="row-s">지역 · 목적 · 기간 · 인원 · 예산</div></div></div>' +
      "<div><div class=\"tiny h\">어디로 갈까요</div>" + MI.chipsRow(D.aiRegions.map(function (r) { return [r, r]; }), f.region, "region", { act: "aifield" }) + "</div>" +
      "<div style=\"margin-top:10px\"><div class=\"tiny h\">누구와 함께</div>" + MI.chipsRow(D.aiPurposes.map(function (r) { return [r, r]; }), f.purpose, "purpose", { act: "aifield" }) + "</div>" +
      "<div style=\"margin-top:10px\"><div class=\"tiny h\">기간</div>" + MI.chipsRow([[1, "당일"], [2, "1박2일"], [3, "2박3일"], [4, "3박4일"]], f.days, "days", { act: "aifield" }) + "</div>" +
      '<div class="two" style="margin-top:10px"><div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
      '<span class="tiny h" style="margin:0">인원</span>' + MI.qtyRow(f.pax, "pax", { act: "aiqty" }) + "</div>" +
      '<div class="card tight"><div class="tiny h">이동</div><div class="pickrow">' +
      D.aiTransports.map(function (t) {
        return '<button class="pick' + (f.transport === t ? " on" : "") + '" type="button" data-mact="aifield" data-f="transport" data-v="' + esc(t) + '">' + esc(t) + "</button>";
      }).join("") + "</div></div></div>" +
      "<div style=\"margin-top:10px\"><div class=\"tiny h\">1인 예산</div>" + MI.chipsRow(D.aiBudgets, f.budget, "budget", { act: "aifield", price: true }) + "</div>" +
      '<button class="btn btn-coral btn-block" type="button" data-mact="aigen" style="margin-top:12px">' + ic("sparkle", 15) + "AI 일정 만들기</button>" +
      '<p class="tiny" style="text-align:center">샘플 규칙으로 일정을 조합합니다.</p>';
  }
  function aiGenerate() {
    const f = aiDefaults(), D = MD();
    const region = f.region, days = Number(f.days) || 2, pax = Number(f.pax) || 2;
    let pool = (D.tours || []).filter(function (x) { return x.region === region; });
    if (!pool.length) pool = (D.tours || []).filter(function (x) { return x.region === "전국"; });
    if (!pool.length) pool = D.tours || [];
    /* purpose first, then closest length */
    pool.sort(function (a, b) {
      const pa = (a.themes || []).indexOf(f.purpose) >= 0 ? 0 : 1;
      const pb = (b.themes || []).indexOf(f.purpose) >= 0 ? 0 : 1;
      if (pa !== pb) return pa - pb;
      return Math.abs(a.days - days) - Math.abs(b.days - days);
    });
    const t = pool[0];
    if (!t) return;
    const base = t.itin && t.itin.days ? t.itin.days : [];
    const take = Math.min(days, base.length);
    const dd = base.slice(0, take).map(function (d) { return { c: d.c, rows: d.rows, h: d.h, rm: d.rm, tr: d.tr }; });
    while (dd.length < days) {
      dd.push({
        c: (dd.length + 1) + "일차 · 자유 일정",
        rows: [["09:00", "bf", "숙소 조식", 50], ["10:30", "free", region + " 자유 시간 (쇼핑 · 카페)", 120],
          ["13:00", "lu", "현지 맛집 점심", 60], ["15:00", "sg", region + " 대표 명소 산책", 90],
          ["18:30", "dn", "저녁 식사 · 숙소 복귀", 80]]
      });
    }
    const perPerson = Math.max(50000, Math.round((t.price / Math.max(1, t.days)) * days / 10000) * 10000);
    part().ai = {
      title: region + " " + days + "일 · " + f.purpose + " 맞춤 일정",
      sub: "이동 " + f.transport + " · " + pax + "인 · 1인 예산 " + MI.won(Number(f.budget)) + " 기준",
      why: "'" + t.title + "' 일정을 바탕으로 " + f.purpose + " 여행에 맞게 다시 짰습니다. " +
        (Number(f.budget) < perPerson ? "예산보다 1인 " + MI.won(perPerson - Number(f.budget)) + " 높아 숙소 등급 조정을 권합니다." : "예산 안에서 조정 가능합니다."),
      days: dd, perPerson: perPerson, total: perPerson * pax, pax: pax, client: f.purpose + " 여행 " + pax + "인"
    };
    MI.save();
    MI.sheet("AI 맞춤 설계 결과", aiSheet);
  }
  function aiSheet() {
    const res = part().ai;
    return res ? MI.aiResultHTML(res) : aiForm();
  }

  /* ---------------- B2B quote ---------------- */
  function b2bForm() {
    const f = MI.F("b2b");
    if (!f.company) f.company = "";
    if (!f.pax) f.pax = 30;
    if (!f.days) f.days = 2;
    if (!f.region) f.region = "강원";
    return '<div class="card tight" style="display:flex;gap:10px;align-items:center;background:#F7F9FD;border-color:#EDF1F8">' +
      '<span class="row-ic teal">' + ic("doc", 17) + "</span>" +
      '<div class="row-body"><div class="row-t">MEMBERSTOUR 견적서 (부가세 포함)</div>' +
      '<div class="row-s">단체 · 워크숍 · 학단 · 기업 연수</div></div></div>' +
      (window.AUTH ? window.AUTH.b2bRow() : "") +
      '<div class="field"><label for="b2bCompany">단체 · 회사명</label>' +
      '<input class="input" id="b2bCompany" autocomplete="off" placeholder="예) ○○ 주식회사" value="' + esc(f.company || (window.AUTH ? window.AUTH.companyName() : "")) + '"></div>' +
      "<div style=\"margin-top:10px\"><div class=\"tiny h\">지역</div>" +
      MI.chipsRow(["제주", "강원", "부산", "경주", "여수·남해", "서울"].map(function (r) { return [r, r]; }), f.region, "region", { act: "b2bfield" }) + "</div>" +
      "<div style=\"margin-top:10px\"><div class=\"tiny h\">일정</div>" +
      MI.chipsRow([[2, "1박2일"], [3, "2박3일"], [4, "3박4일"]], f.days, "days", { act: "b2bfield" }) + "</div>" +
      '<div class="two" style="margin-top:10px"><div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
      '<span class="tiny h" style="margin:0">인원</span>' + MI.qtyRow(f.pax, "pax", { act: "b2bqty" }) + "</div>" +
      '<div class="card tight"><div class="tiny h">차량</div><div class="tiny" style="font-weight:750;color:#0B1B3B">' +
      Math.max(1, Math.ceil(f.pax / 45)) + "대 (45인승)</div></div></div>" +
      '<button class="btn btn-coral btn-block" type="button" data-mact="b2bgo" style="margin-top:12px">' + ic("doc", 15) + "견적서 만들기 (PDF)</button>";
  }
  function b2bGo() {
    const f = MI.F("b2b");
    const box = document.getElementById("b2bCompany");
    if (box) f.company = box.value.trim();
    const pax = Number(f.pax) || 30, days = Number(f.days) || 2;
    const region = f.region || "강원";
    const per = region === "제주" ? 340000 : (region === "부산" ? 280000 : 245000);
    const unit = Math.round(per * (days / 2) / 10000) * 10000;
    const bus = Math.max(1, Math.ceil(pax / 45)) * 1200000;
    const guide = 250000 * days;
    const A = window.AUTH;
    MI.quoteFromB2B({
      title: "단체 · 워크숍 견적서", kind: region + " · " + (days - 1) + "박" + days + "일 · " + pax + "인",
      client: f.company || (A && A.isLoggedIn() ? A.clientName("○○ 단체") : "○○ 단체"), market: region + " · " + pax + "인 · " + (days - 1) + "박" + days + "일",
      email: A && A.isLoggedIn() ? A.email() : "",
      bizNo: A && A.isLoggedIn() ? A.bizNo() : "",
      ref: "B2B-" + region,
      lines: [
        { label: region + " 단체 패키지 (숙박·식사·입장료 포함) · 1인", qty: pax, unit: unit },
        { label: "전세버스 45인승 (기사·유류비 포함)", qty: Math.max(1, Math.ceil(pax / 45)), unit: 1200000 },
        { label: "전문 가이드 (1일)", qty: days, unit: 250000 },
        { label: "여행자보험 (1인)", qty: pax, unit: 12000 }
      ],
      note: "워크숍 회의실·팀빌딩·MC는 별도 옵션입니다. 인원과 일정 확정 시 최종 견적을 다시 드립니다."
    });
  }

  /* ---------------- actions ---------------- */
  const ACTS = {
    trList: function () { goTab("d_move"); },
    stayList: function () { goTab("d_move"); },
    theme: function (el) {
      const p = MI.part("domestic");
      if (!p.filter) p.filter = {};
      p.filter.theme = el.dataset.v;
      p.filter.region = "all";
      p.filter.days = "all";
      MI.save();
      goTab("d_tours");
    },
    trRoute: function (el) { openTransport(el.dataset.t, el.dataset.id); },
    stayBook: function (el) { openStay(el.dataset.id); },
    domestic_ai: function () { part().ai = null; part().aiDone = false; MI.save(); MI.sheet("국내 AI 맞춤 설계", aiSheet); },
    domestic_interp: function () { goTab("interp"); },
    aigen: function () { aiGenerate(); },
    b2b: function () { MI.sheet("단체 · 워크숍 견적", b2bForm); },
    b2bfield: function (el) {
      const f = MI.F("b2b");
      const box = document.getElementById("b2bCompany");
      if (box) f.company = box.value.trim();
      f[el.dataset.f] = el.dataset.v;
      MI.save();
      MI.resheet();
    },
    b2bqty: function (el) {
      const f = MI.F("b2b");
      const box = document.getElementById("b2bCompany");
      if (box) f.company = box.value.trim();
      f.pax = Math.max(10, Math.min(500, (Number(f.pax) || 30) + Number(el.dataset.v) * 10));
      MI.save();
      MI.resheet();
    },
    b2bgo: function () { b2bGo(); }
  };

  window.MODE_VIEWS = window.MODE_VIEWS || {};
  window.MODE_VIEWS.domestic = { home: home, tours: tours, move: move, bookings: bookings, help: help, interp: interp };
  window.MODE_ACTS = Object.assign(window.MODE_ACTS || {}, ACTS);
})();
