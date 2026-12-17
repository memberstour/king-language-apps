/* Korea Pass v6 — three travel modes on one platform.
   inbound (Korea Pass v5, unchanged) · domestic (Korean travellers in Korea) · outbound (Koreans going abroad).
   This file owns the mode switch, the mode tab bars, the shared product/itinerary/booking/quote parts. */
(function () {
  "use strict";

  const K = window.KP;
  const esc = K.esc, ic = K.ic, nf = K.nf;
  const state = K.state;
  const $ = function (id) { return document.getElementById(id); };

  /* ================= mode ================= */
  const MODES = [
    { id: "inbound", emoji: "🌏", label: "방한 인바운드", en: "Korea Inbound", short: "방한 인바운드" },
    { id: "domestic", emoji: "🇰🇷", label: "국내 여행", en: "Domestic", short: "국내 여행" },
    { id: "outbound", emoji: "✈️", label: "해외 아웃바운드", en: "Outbound", short: "해외 아웃바운드" }
  ];
  const TABS = {
    domestic: [
      { id: "d_home", label: "홈", icon: "home" },
      { id: "d_tours", label: "국내상품", icon: "tour" },
      { id: "d_move", label: "교통·숙소", icon: "train" },
      { id: "d_book", label: "내 예약", icon: "ticket" },
      { id: "d_help", label: "도움", icon: "help" }
    ],
    outbound: [
      { id: "o_home", label: "홈", icon: "home" },
      { id: "o_tours", label: "해외상품", icon: "plane" },
      { id: "o_hub", label: "필수 허브", icon: "globe" },
      { id: "o_book", label: "내 예약", icon: "ticket" },
      { id: "o_sos", label: "긴급 SOS", icon: "alert" }
    ]
  };
  const VIEW_OF = {
    domestic: {
      d_home: "home", d_tours: "tours", d_move: "move", d_book: "bookings", d_help: "help",
      home: "home", tours: "tours", move: "move", bookings: "bookings", help: "help", trip: "tours"
    },
    outbound: {
      o_home: "home", o_tours: "tours", o_hub: "hub", o_book: "bookings", o_sos: "sos",
      home: "home", tours: "tours", hub: "hub", bookings: "bookings", sos: "sos", help: "sos", trip: "tours"
    }
  };
  const URL_KEY = "mode";
  const SKEY = "koreapass.v6";

  function fromUrl() {
    try {
      const m = new URLSearchParams(window.location.search).get(URL_KEY);
      if (m && MODES.some(function (x) { return x.id === m; })) return m;
    } catch (e) { /* very old browser: fall back to storage */ }
    try {
      const s = localStorage.getItem("koreapass.mode");
      if (s && MODES.some(function (x) { return x.id === s; })) return s;
    } catch (e) { /* ignore */ }
    return "inbound";
  }

  let MODE = fromUrl();
  let inboundTab = "home";
  let inboundLang = null;

  /* ================= local store (mode side, apart from the v5 store) ================= */
  let ST = {};
  try { ST = JSON.parse(localStorage.getItem(SKEY) || "{}") || {}; } catch (e) { ST = {}; }
  function save() { try { localStorage.setItem(SKEY, JSON.stringify(ST)); } catch (e) { /* storage full */ } }
  function part(m) {
    const k = m || MODE;
    if (!ST[k]) ST[k] = { bookings: [], form: {}, ai: null, aiForm: {}, b2b: null, filter: {} };
    const p = ST[k];
    if (!Array.isArray(p.bookings)) p.bookings = [];
    if (!p.form) p.form = {};
    if (!p.aiForm) p.aiForm = {};
    return p;
  }
  function F(key) {
    const p = part(MODE);
    if (!p.form[key]) p.form[key] = {};
    return p.form[key];
  }

  /* ================= helpers ================= */
  const WD = ["일", "월", "화", "수", "목", "금", "토"];
  function dateLbl(off) {
    const d = new Date(Date.now() + (Number(off) || 0) * 86400000);
    return (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + WD[d.getDay()] + ")";
  }
  function dateISO(off) {
    const d = new Date(Date.now() + (Number(off) || 0) * 86400000);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function won(n) { return "₩" + nf(n); }
  function code(prefix) {
    return (prefix || "BK") + "-" + Math.random().toString(36).slice(2, 6).toUpperCase() + String(Math.floor(Math.random() * 90) + 10);
  }
  function daysLbl(d, n) {
    return (n ? n + "박 " : "") + d + "일";
  }
  function modeMeta() { return MODES.filter(function (m) { return m.id === MODE; })[0] || MODES[0]; }
  function data() { return (window.MODE_DATA || {})[MODE] || {}; }
  function byId(arr, id) { return (arr || []).filter(function (x) { return x.id === id; })[0]; }
  function tourById(id) { return byId(data().tours, id); }

  /* ================= mode bar & chrome ================= */
  function modebarHTML() {
    return '<div class="modebar-in" style="display:flex;gap:5px;width:100%">' + MODES.map(function (m) {
      const on = m.id === MODE ? " on" : "";
      return '<button class="mode-btn' + on + '" type="button" data-mact="mode" data-m="' + m.id + '"' +
        ' aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + esc(m.label) + '">' +
        '<span class="me">' + m.emoji + '</span><span class="ml">' + esc(K.getLangIndex() === 1 || !m.en ? m.label : m.en) + "</span></button>";
    }).join("") + "</div>";
  }
  function tabbarHTML() {
    const tabs = TABS[MODE] || [];
    return tabs.map(function (tb) {
      const on = state.tab === tb.id ? " on" : "";
      return '<button class="tab' + on + '" type="button" data-mact="tab" data-tab="' + tb.id + '" aria-current="' + (on ? "page" : "false") + '">' +
        '<span class="tab-ic">' + ic(tb.icon, 21) + "</span><span>" + esc(tb.label) + "</span></button>";
    }).join("");
  }
  function paintChrome() {
    const app = $("app");
    if (app) app.dataset.mode = MODE;
    document.body.dataset.mode = MODE;
    const bar = $("modebar");
    if (bar) bar.innerHTML = modebarHTML();
    const tb = $("tabbar");
    if (tb && MODE !== "inbound") tb.innerHTML = tabbarHTML();
    const fab = $("fab"), fip = $("fabInterp");
    if (fab) fab.classList.toggle("hidden", MODE !== "inbound");
    if (fip) fip.classList.toggle("hidden", MODE !== "inbound");
    /* the mode side flashes its own green interpreter button next to AI 설계 —
       domestic and outbound both have it, and it steps aside on the interpreter page itself */
    const ipPage = state.tab === "interp";
    const ma = $("maFab"), mb = $("maFab2");
    if (ma) {
      ma.classList.toggle("hidden", MODE === "inbound" || ipPage);
      ma.setAttribute("aria-label", MODE === "outbound" ? "AI 일정 설계" : "AI 맞춤 설계");
      ma.innerHTML = '<span class="fab-ic">' + ic("sparkle", 15) + '</span><span>AI 설계</span>';
    }
    if (mb) {
      mb.classList.toggle("hidden", MODE === "inbound" || ipPage);
      mb.setAttribute("aria-label", MODE === "outbound" ? "AI 통역기" : "AI 통역");
      mb.innerHTML = '<span class="fab-ic">' + ic("lang", 14) + '</span><span>통역</span>';
    }
    const note = document.querySelector(".stage-note");
    if (note) {
      note.textContent = MODE === "inbound"
        ? "Korea Pass · 방한 인바운드 · 샘플 데이터, 실제 결제 없음"
        : (MODE === "domestic"
          ? "Korea Pass · 국내 여행 (내국인) · 샘플 데이터, 실제 결제 없음"
          : "Korea Pass · 해외 아웃바운드 · 샘플 데이터, 실제 결제 없음");
    }
  }

  function setMode(m, quiet) {
    if (!MODES.some(function (x) { return x.id === m; })) return;
    if (m !== MODE) {
      if (MODE === "inbound") { inboundTab = state.tab || "home"; inboundLang = K.getLangIndex(); }
      MODE = m;
      closeSheetCtx();
      state.tab = m === "inbound" ? inboundTab : TABS[m][0].id;
      if (m === "inbound") {
        if (inboundLang != null && K.getLangIndex() !== inboundLang) K.setLang(inboundLang);
      } else if (K.getLangIndex() !== 1) {
        K.setLang(1); /* domestic & outbound are Korean-first */
      }
    }
    try {
      const u = new URL(window.location.href);
      if (MODE === "inbound") u.searchParams.delete(URL_KEY); else u.searchParams.set(URL_KEY, MODE);
      window.history.replaceState(null, "", u.toString());
    } catch (e) { /* file:// or blocked history */ }
    try { localStorage.setItem("koreapass.mode", MODE); } catch (e) { /* ignore */ }
    paintChrome();
    K.render();
    const main = $("main");
    if (main) main.scrollTop = 0;
    if (!quiet) {
      K.toast(MODE === "inbound" ? "방한 인바운드 모드" : (MODE === "domestic" ? "국내 여행 모드" : "해외 아웃바운드 모드"));
    }
  }

  /* ================= render routing ================= */
  const origRenderView = window.renderView;
  window.renderView = function (tab) {
    if (MODE === "inbound") return origRenderView(tab);
    const V = (window.MODE_VIEWS || {})[MODE] || {};
    if (tab === "interp" && V.interp) return V.interp();
    const key = (VIEW_OF[MODE] || {})[tab] || "home";
    const fn = V[key];
    if (!fn) return '<div class="view"><div class="card"><div class="row-t">준비 중입니다</div></div></div>';
    return fn();
  };
  const prevRender = K.render;
  K.render = function () {
    prevRender();
    paintChrome();
  };
  const origSetTab = K.setTab;
  K.setTab = function (tab) {
    origSetTab(tab);
    paintChrome();
  };
  const origSetLang = K.setLang;
  K.setLang = function (i) { origSetLang(i); paintChrome(); };

  function goTab(id) {
    state.tab = id;
    K.closeSheet();
    closeSheetCtx();
    K.render();
    const m = $("main");
    if (m) m.scrollTop = 0;
    try { K.persist(); } catch (e) { /* ignore */ }
  }

  /* ================= sheet bookkeeping ================= */
  let sheetCtx = null;
  function closeSheetCtx() { sheetCtx = null; }
  function sheet(title, buildFn) {
    sheetCtx = { title: title, build: buildFn };
    K.openSheet(title, buildFn());
    const body = $("sheetBody");
    if (body) body.scrollTop = 0;
  }
  function resheet() {
    if (sheetCtx && K.sheetIsOpen()) K.openSheet(sheetCtx.title, sheetCtx.build());
  }
  function repaint() {
    K.render();
    resheet();
    save();
  }

  /* ================= itinerary ================= */
  const KIND = {
    pu: ["픽업", "car"], mv: ["이동", "arrow"], fl: ["항공", "plane"], tn: ["열차", "train"],
    bs: ["고속버스", "train"], fr: ["여객선", "globe"], ar: ["도착", "pin"], dept: ["출발", "plane"],
    sg: ["관광", "pin"], gd: ["해설", "guide"], lk: ["산책", "pin"], tk: ["탑승", "ticket"],
    bf: ["조식", "eat"], lu: ["중식", "eat"], dn: ["석식", "eat"], cf: ["카페", "eat"],
    ck: ["체크인", "bed"], co: ["체크아웃", "bed"], dr: ["차량", "car"], ex: ["체험", "star"],
    shop: ["쇼핑", "bag"], free: ["자유시간", "clock"], spa: ["스파", "sparkle"], golf: ["골프", "golf"],
    med: ["클리닉", "plus"], end: ["일정 종료", "check"], mt: ["미팅", "users"], cr: ["크루즈", "globe"],
    es: ["eSIM", "sim"], ins: ["보험", "shield"], pk: ["공항 픽업", "car"], fs: ["면세", "bag"],
    nw: ["안내", "info"], mv2: ["환승", "swap"]
  };
  const TRANS = {
    van: "전용 차량", ktx: "KTX", ktx_van: "KTX + 전용 차량", flight: "항공", coach: "전세 버스",
    walk: "도보 · 대중교통", van_flight: "항공 + 전용 차량", ferry: "여객선", car: "렌터카",
    bus: "고속버스", cruise: "크루즈", shuttle: "셔틀 · 공항철도", train: "열차"
  };
  function isMeal(k) { return k === "bf" || k === "lu" || k === "dn" || k === "cf"; }
  function isStay(k) { return k === "ck" || k === "co"; }
  function rowHTML(r) {
    const tm = r[0] || "", k = r[1] || "sg", txt = r[2] || "", min = r[3];
    const meta = KIND[k] || KIND.sg;
    const cls = "it-row" + (isMeal(k) ? " meal" : "") + (isStay(k) ? " stay" : "");
    return '<div class="' + cls + '"><span class="it-tm">' + esc(tm) + "</span>" +
      '<span class="it-dot">' + ic(meta[1], 11, 2.2) + "</span>" +
      '<span class="it-txt">' + (k === "sg" || k === "gd" ? "" : '<b>' + esc(meta[0]) + "</b> · ") + esc(txt) +
      (min ? ' <span class="tiny">' + min + "분</span>" : "") + "</span></div>";
  }
  function dayHTML(d, n) {
    const rows = d.rows || [];
    const meals = { bf: false, lu: false, dn: false };
    rows.forEach(function (r) { if (meals.hasOwnProperty(r[1])) meals[r[1]] = true; });
    const chip = function (on, label) {
      return '<span class="it-chip' + (on ? " on" : "") + '">' + label + (on ? " ✓" : " —") + "</span>";
    };
    const foot = [];
    if (d.h) foot.push('<div class="it-foot-row">' + ic("bed", 12, 2) + '<span class="it-k">숙소</span><span class="it-v">' + esc(d.h) + (d.rm ? " · " + esc(d.rm) : "") + "</span></div>");
    else foot.push('<div class="it-foot-row none">' + ic("bed", 12, 2) + '<span class="it-k">숙소</span><span class="it-v">' + (n ? "이동 · 숙박 없음" : "당일") + "</span></div>");
    if (d.tr) foot.push('<div class="it-foot-row">' + ic("car", 12, 2) + '<span class="it-k">이동</span><span class="it-v">' + esc(TRANS[d.tr] || d.tr) + "</span></div>");
    return '<div class="it-day">' +
      '<div class="it-head"><span class="it-n">' + n + "일차</span>" +
      '<span class="it-c">' + esc(String(d.c || "").replace(/^\s*\d+\s*일차\s*[·:.]?\s*/, "")) + '</span><span class="it-cnt">' + rows.length + "개 일정</span></div>" +
      '<div class="it-meals">' + chip(meals.bf, "조식") + chip(meals.lu, "중식") + chip(meals.dn, "석식") + "</div>" +
      '<div class="it-rows">' + rows.map(rowHTML).join("") + "</div>" +
      '<div class="it-foot">' + foot.join("") + "</div></div>";
  }
  function ieHTML(x) {
    const inc = (x.inc || []).map(function (s) {
      return "<li>" + ic("check", 11, 2.6) + "<span>" + esc(s) + "</span></li>";
    }).join("");
    const exc = (x.exc || []).map(function (s) {
      return "<li>" + ic("x", 11, 2.4) + "<span>" + esc(s) + "</span></li>";
    }).join("");
    return '<div class="it-ie">' +
      '<div class="it-ie-col"><h5>' + ic("check", 12, 2.6) + "포함 사항</h5><ul>" + inc + "</ul></div>" +
      (exc ? '<div class="it-ie-col exc"><h5>' + ic("x", 12, 2.4) + "불포함</h5><ul>" + exc + "</ul></div>" : "") +
      "</div>";
  }
  function itinHTML(x, opts) {
    opts = opts || {};
    const it = x && x.itin;
    if (!it || !it.days || !it.days.length) return "";
    return '<div class="it-wrap">' +
      (opts.head === false ? "" : '<div class="it-wrap-head">' + ic("calendar", 13, 2.2) +
        "<b>일자별 상세 일정</b><span>" + (x.nights ? x.nights + "박 " : "") + it.days.length + "일</span></div>") +
      it.days.map(function (d, i) { return dayHTML(d, i + 1); }).join("") +
      ieHTML(x) + "</div>";
  }

  /* ================= product cards ================= */
  function tourCard(x) {
    const ph = window.PHOTO ? window.PHOTO.img(window.PHOTO.tour(x), x.title, "card") : "";
    return '<div class="tour-card">' +
      '<button class="tour-open" type="button" data-mact="tour" data-id="' + esc(x.id) + '">' +
      '<span class="tour-hero">' + K.sceneSVG(x.palette, x.motif) + ph +
      '<span class="tour-flag">' + esc(x.region) + "</span>" +
      '<span class="tour-days">' + esc(daysLbl(x.days, x.nights)) + "</span></span>" +
      '<span class="tour-body">' +
      '<span class="tour-name">' + esc(x.title) + "</span>" +
      '<span class="tour-tag">' + esc(x.sub) + "</span>" +
      '<span class="tour-route">' + ic("pin", 11, 2) + esc(x.route) + "</span>" +
      '<div class="badge-row">' + (x.badges || []).map(function (b) { return '<span class="btag">' + esc(b) + "</span>"; }).join("") + "</div>" +
      "</span></button>" +
      '<div class="tour-acts">' +
      '<span class="tour-price">' + won(x.price) + "<small> / 1인</small></span>" +
      '<span class="tour-btns">' +
      '<button class="btn btn-sm btn-ghost tour-itin" type="button" data-mact="itin" data-id="' + esc(x.id) + '">' + ic("calendar", 13) + "상세 일정</button>" +
      '<button class="btn btn-sm btn-primary" type="button" data-mact="tour" data-id="' + esc(x.id) + '">예약</button>' +
      "</span></div></div>";
  }

  function toursView(mode) {
    const D = (window.MODE_DATA || {})[mode || MODE] || {};
    const p = part(mode || MODE);
    if (!p.filter) p.filter = {};
    const fl = p.filter;
    if (!fl.region) fl.region = "all";
    if (!fl.theme) fl.theme = "all";
    if (!fl.days) fl.days = "all";
    const regions = (D.filters && D.filters.regions) || [];
    const themes = (D.filters && D.filters.themes) || [];
    const durs = (D.filters && D.filters.days) || [];
    const list = (D.tours || []).filter(function (x) {
      const r = fl.region === "all" || x.region === fl.region;
      const t = fl.theme === "all" || (x.themes || []).indexOf(fl.theme) >= 0;
      let d = true;
      if (fl.days !== "all") {
        if (fl.days === "1") d = x.days === 1;
        else if (fl.days === "2") d = x.days <= 3;
        else d = x.days >= 4;
      }
      return r && t && d;
    });
    const chips = function (items, cur, field) {
      return '<div class="tour-chips">' + items.map(function (it) {
        return '<button class="pick tour-chip' + (String(cur) === String(it[0]) ? " on" : "") + '" type="button" data-mact="filter" data-f="' + field + '" data-v="' + esc(it[0]) + '">' + esc(it[1]) + "</button>";
      }).join("") + "</div>";
    };
    return '<div class="view">' +
      '<div class="page-head"><h1>' + esc(D.toursTitle || "여행 상품") + "</h1><p>" + esc(D.toursSub || "") + "</p></div>" +
      '<div class="card tour-filters">' +
      '<div class="tour-filter-head"><span class="card-title" style="font-size:12.5px">상품 ' + list.length + "개</span>" +
      '<button class="link-btn" type="button" data-mact="filterReset">필터 초기화</button></div>' +
      (regions.length ? '<div><div class="tiny h">지역</div>' + chips([["all", "전체"]].concat(regions), fl.region, "region") + "</div>" : "") +
      (themes.length ? '<div><div class="tiny h">테마</div>' + chips([["all", "전체"]].concat(themes), fl.theme, "theme") + "</div>" : "") +
      (durs.length ? '<div><div class="tiny h">기간</div>' + chips([["all", "전체"]].concat(durs), fl.days, "days") + "</div>" : "") +
      "</div>" +
      (list.length ? '<div class="tour-list">' + list.map(tourCard).join("") + "</div>"
        : '<div class="card empty-card"><div class="row-t">조건에 맞는 상품이 없습니다</div>' +
        '<button class="btn btn-ghost btn-block" type="button" data-mact="filterReset" style="margin-top:9px">전체 보기</button></div>') +
      "</div>";
  }

  /* ================= tour sheet ================= */
  function tourSheet(x) {
    const p = part(MODE);
    const key = "tour:" + x.id;
    const f = F(key);
    if (f.date == null) f.date = 3;
    if (!f.pax) f.pax = 2;
    if (!f.notes) f.notes = {};
    const total = tourTotal(x, f);
    return '<div class="sheet-hero" style="height:132px">' + K.sceneSVG(x.palette, x.motif) +
      (window.PHOTO ? window.PHOTO.img(window.PHOTO.tour(x), x.title, "sheet") : "") +
      '<span class="tour-flag">' + esc(x.region) + "</span></div>" +
      "<div><div class=\"card-title\" style=\"font-size:15px\">" + esc(x.title) + "</div>" +
      '<div class="tiny" style="margin-top:3px;line-height:1.5">' + esc(x.sub) + "</div></div>" +
      '<div class="badge-row">' + (x.badges || []).map(function (b) { return '<span class="btag">' + esc(b) + "</span>"; }).join("") +
      '<span class="btag green">' + esc(daysLbl(x.days, x.nights)) + "</span>" +
      '<span class="btag">' + esc(x.dep) + "</span></div>" +
      '<details class="it-fold" open><summary>' + ic("calendar", 13, 2.2) + "<b>일자별 상세 일정 (" + x.days + "일)</b>" + ic("chevron", 13, 2.4) + "</summary>" +
      itinHTML(x, { head: false }) + "</details>" +
      '<div class="card tight" style="background:#F7F9FD;border-color:#EDF1F8"><div class="tiny h" style="margin-bottom:3px">이 상품의 포인트</div>' +
      '<ul class="checklist tight">' + (x.hl || []).map(function (h) { return "<li>" + ic("check", 12, 3) + "<span>" + esc(h) + "</span></li>"; }).join("") + "</ul>" +
      '<div class="tiny" style="margin-top:6px">' + ic("pin", 11, 2) + " " + esc(x.route) + "</div></div>" +
      "<div><div class=\"tiny h\">출발일</div>" +
      '<div class="tour-chips">' + [3, 7, 14, 21, 30].map(function (off) {
        return '<button class="pick tour-chip' + (Number(f.date) === off ? " on" : "") + '" type="button" data-mact="tfield" data-f="date" data-v="' + off + '">' + esc(dateLbl(off)) + "</button>";
      }).join("") + "</div></div>" +
      '<div class="two"><div class="card tight" style="display:flex;align-items:center;justify-content:space-between;gap:8px">' +
      '<span class="tiny h" style="margin:0">인원</span><div class="qty" style="padding:5px 8px">' +
      '<button type="button" data-mact="tqty" data-f="pax" data-v="-1" aria-label="인원 줄이기">' + ic("minus", 13, 2.6) + "</button>" +
      '<span style="min-width:22px">' + f.pax + "</span>" +
      '<button type="button" data-mact="tqty" data-f="pax" data-v="1" aria-label="인원 늘리기">' + ic("plus", 13, 2.6) + "</button></div></div>" +
      '<div class="card tight"><div class="tiny h">기간</div><div class="tiny" style="font-weight:750;color:#0B1B3B">' + esc(daysLbl(x.days, x.nights)) + "</div></div></div>" +
      ((x.notes && x.notes.length) ? "<div><div class=\"tiny h\">추가 요청</div><div class=\"rows\" style=\"gap:6px\">" +
        x.notes.map(function (n) {
          const on = !!f.notes[n.id];
          return '<button class="row" type="button" data-mact="tnote" data-id="' + n.id + '" style="padding:9px 10px;' + (on ? "border-color:#0B1B3B;background:#F7F9FD" : "") + '">' +
            '<span class="chk' + (on ? " on" : "") + '">' + (on ? ic("check", 12, 3.4) : "") + "</span>" +
            '<span class="row-body"><span class="row-t" style="font-size:12px">' + esc(n.label) + "</span></span>" +
            '<span class="row-end">' + (n.price ? "+" + won(n.per === "pax" ? n.price * f.pax : n.price) : "무료") + "</span></button>";
        }).join("") + "</div></div>" : "") +
      (window.AUTH ? window.AUTH.travelerCard("tour") : "") +
      '<div class="divider"></div>' +
      '<div class="kv"><span>' + won(x.price) + " × " + f.pax + "인</span><b>" + won(x.price * f.pax) + "</b></div>" +
      (notesTotal(x, f) ? '<div class="kv" style="margin-top:6px"><span>추가 요청</span><b>' + won(notesTotal(x, f)) + "</b></div>" : "") +
      '<div class="total-row"><span>총액 (부가세 포함)</span><span>' + won(total) + "</span></div>" +
      '<button class="btn btn-coral btn-block" type="button" data-mact="tourBook" data-id="' + esc(x.id) + '">' + ic("ticket", 15) + won(total) + " 예약하기</button>" +
      '<button class="btn btn-ghost btn-block" type="button" data-mact="quoteTour" data-id="' + esc(x.id) + '">' + ic("doc", 15) + (MODE === "outbound" ? "출장 · 단체 견적서(PDF)" : "단체 · 워크숍 견적서(PDF)") + "</button>" +
      '<button class="btn btn-ghost btn-block" type="button" data-mact="ai">' + ic("sparkle", 15) + "AI에게 이 코스 조정 요청</button>" +
      '<p class="tiny" style="text-align:center">샘플 데이터입니다 · 실제 결제는 이뤄지지 않습니다</p>';
  }
  function notesTotal(x, f) {
    return (x.notes || []).reduce(function (s, n) {
      if (!f || !f.notes || !f.notes[n.id]) return s;
      return s + (n.per === "pax" ? n.price * (f.pax || 1) : n.price);
    }, 0);
  }
  function tourTotal(x, f) {
    return x.price * ((f && f.pax) || 1) + notesTotal(x, f);
  }
  let curTour = null;
  function openTour(id) {
    const x = tourById(id);
    if (!x) return;
    curTour = id;
    F("tour:" + x.id);
    sheet("상품 상세 · " + x.title, function () { return tourSheet(tourById(id)); });
  }
  function openItin(id) {
    const x = tourById(id);
    if (!x) return;
    curTour = id;
    sheet("상세 일정 · " + x.title, function () {
      const t = tourById(id);
      return '<div class="sheet-hero" style="height:120px">' + K.sceneSVG(t.palette, t.motif) +
        (window.PHOTO ? window.PHOTO.img(window.PHOTO.tour(t), t.title, "sheet") : "") + "</div>" +
        '<div class="card-title" style="font-size:15px">' + esc(t.title) + "</div>" +
        '<div class="tiny">' + esc(t.route) + " · " + esc(daysLbl(t.days, t.nights)) + " · " + esc(t.dep) + "</div>" +
        itinHTML(t) +
        '<button class="btn btn-coral btn-block" type="button" data-mact="tour" data-id="' + esc(t.id) + '">' + ic("ticket", 15) + "이 일정으로 예약</button>";
    });
  }

  /* ================= booking sheet (generic) ================= */
  function chipsRow(items, cur, field, opt) {
    opt = opt || {};
    const act = opt.act || "bfield";
    return '<div class="pickrow"' + (opt.wrap ? ' class="pickrow ' + opt.wrap + '"' : "") + '>' + items.map(function (it) {
      const v = it[0], label = it[1], sub = it[2];
      return '<button class="pick' + (opt.price ? " price" : "") + (String(cur) === String(v) ? " on" : "") + '" type="button" data-mact="' + act + '" data-f="' + field + '" data-v="' + esc(v) + '">' +
        (opt.price ? "<b>" + esc(label) + "</b>" + (sub ? "<small>" + esc(sub) + "</small>" : "") : esc(label)) + "</button>";
    }).join("") + "</div>";
  }
  function qtyRow(cur, field, opts) {
    opts = opts || {};
    const act = opts.act || "bqty";
    return '<div class="qty" style="padding:5px 8px;display:inline-flex">' +
      '<button type="button" data-mact="' + act + '" data-f="' + field + '" data-v="-1" aria-label="줄이기">' + ic("minus", 13, 2.6) + "</button>" +
      '<span style="min-width:26px;text-align:center">' + cur + esc(opts.unit || "명") + "</span>" +
      '<button type="button" data-mact="' + act + '" data-f="' + field + '" data-v="1" aria-label="늘리기">' + ic("plus", 13, 2.6) + "</button></div>";
  }
  /* cfg: {key, title, icon, hero?, rows: fn(f)->html, total: fn(f)->num, cta, onBook: fn(f)->item, note} */
  let bookCfg = null;
  function openBook(cfg) {
    bookCfg = cfg;
    const f = F(cfg.key);
    Object.keys(cfg.defaults || {}).forEach(function (k) { if (f[k] == null) f[k] = cfg.defaults[k]; });
    sheet(cfg.title, function () { return bookHTML(); });
  }
  function bookHTML() {
    if (!bookCfg) return "";
    const cfg = bookCfg;
    const f = F(cfg.key);
    const total = cfg.total(f);
    return (cfg.hero ? '<div class="card tight" style="display:flex;gap:10px;align-items:center;background:#F7F9FD;border-color:#EDF1F8">' +
      '<span class="row-ic ' + (cfg.tone || "") + '">' + ic(cfg.icon || "ticket", 17) + "</span>" +
      '<div class="row-body"><div class="row-t">' + esc(cfg.hero.title) + '</div><div class="row-s">' + esc(cfg.hero.sub) + "</div></div></div>" : "") +
      cfg.rows(f) +
      '<div class="divider"></div>' +
      '<div class="total-row"><span>결제 예정 금액 (부가세 포함)</span><span>' + won(total) + "</span></div>" +
      (cfg.note ? '<p class="tiny" style="line-height:1.5">' + esc(cfg.note) + "</p>" : "") +
      '<button class="btn btn-coral btn-block" type="button" data-mact="bookGo">' + ic("check", 15) + (cfg.cta || "예약하기") + " · " + won(total) + "</button>";
  }

  /* ================= bookings ================= */
  function addBooking(item) {
    const p = part(MODE);
    item.id = "b" + Date.now() + Math.floor(Math.random() * 90);
    p.bookings.unshift(item);
    save();
    try { if (window.B2B_BRIDGE) window.B2B_BRIDGE.mirrorBooking(item, MODE); } catch (e) { /* mirror is best-effort */ }
    return item;
  }
  function bookingById(id) { return (part(MODE).bookings || []).filter(function (b) { return b.id === id; })[0]; }
  const BK_META = {
    train: ["열차", "train", "teal"], bus: ["고속버스", "train", "amber"], plane: ["항공", "plane", "coral"],
    ferry: ["여객선", "globe", "teal"], car: ["렌터카", "car", "violet"], stay: ["숙소", "bed", "amber"],
    tour: ["투어", "tour", "coral"], esim: ["eSIM", "sim", "coral"], insurance: ["여행자보험", "shield", "teal"],
    pickup: ["공항 픽업", "car", "violet"], ai: ["AI 일정", "sparkle", "violet"], flight: ["국제선", "plane", "coral"]
  };
  function voucherSheet(b) {
    const m = BK_META[b.kind] || BK_META.tour;
    return '<div class="warn green">' + ic("check", 18) + "<span><b>" + esc(b.done || "예약이 확정되었습니다") + "</b><br>" + esc(b.doneSub || "아래 바우처를 현장에서 보여 주세요.") + "</span></div>" +
      '<div class="card" style="display:flex;flex-direction:column;align-items:center;gap:9px;text-align:center">' +
      '<div style="font-size:13px;font-weight:750;color:#0B1B3B">' + esc(b.title) + "</div>" +
      '<div class="tiny">' + esc(b.sub || "") + "</div>" +
      '<div style="background:#fff;border-radius:10px;padding:6px">' + window.SHEETS.qrHTML(b.code) + "</div>" +
      '<div class="tiny num" style="letter-spacing:.14em;font-weight:750;color:#0B1B3B">' + esc(b.code) + "</div></div>" +
      '<div class="card tight">' + (b.meta || []).map(function (kv) {
        return '<div class="kv"><span>' + esc(kv[0]) + "</span><b>" + esc(kv[1]) + "</b></div>";
      }).join("") +
      (b.amount ? '<div class="kv" style="margin-top:6px"><span>결제 금액</span><b>' + won(b.amount) + "</b></div>" : "") + "</div>" +
      '<button class="btn btn-primary btn-block" type="button" data-mact="goBook">' + ic("ticket", 16) + "내 예약 한눈에 보기</button>" +
      '<button class="btn btn-ghost btn-block" type="button" data-mact="quoteBooking" data-id="' + esc(b.id) + '">' + ic("doc", 15) + "영수증 · 견적서(PDF)</button>" +
      '<p class="tiny" style="text-align:center">샘플 바우처 · 실제 예약이 아닙니다</p>';
  }
  function openVoucher(b) {
    if (!b) return;
    sheet(b.title, function () { return voucherSheet(b); });
  }
  function bookingsView() {
    const p = part(MODE);
    const list = p.bookings || [];
    if (!list.length) {
      return '<div class="view"><div class="page-head"><h1>내 예약</h1><p>' + (MODE === "outbound" ? "e-티켓 · 호텔 바우처 · eSIM · 보험증권을 한곳에" : "승차권 · 숙소 바우처 · 렌터카를 한곳에") + "</p></div>" +
        (window.AUTH ? window.AUTH.loginBanner() : "") +
        '<div class="card empty-card" style="text-align:center;padding:22px 16px">' +
        '<div style="margin-bottom:8px;color:#93A0B8">' + ic("ticket", 30) + "</div>" +
        '<div class="row-t">아직 예약이 없습니다</div>' +
        '<div class="tiny" style="margin-top:4px;line-height:1.5">상품을 예약하면 QR 바우처가 여기에 모입니다.</div>' +
        '<button class="btn btn-primary btn-block" type="button" data-mact="tab" data-tab="' + (MODE === "outbound" ? "o_tours" : "d_tours") + '" style="margin-top:12px">상품 보러 가기</button>' +
        "</div></div>";
    }
    const total = list.reduce(function (s, b) { return s + (Number(b.amount) || 0); }, 0);
    return '<div class="view"><div class="page-head"><h1>내 예약</h1><p>예약 ' + list.length + "건 · 합계 " + won(total) + "</p></div>" +
      (window.AUTH ? window.AUTH.loginBanner() : "") +
      '<div class="rows">' + list.map(function (b) {
        const m = BK_META[b.kind] || BK_META.tour;
        return '<button class="row" type="button" data-mact="voucher" data-id="' + esc(b.id) + '">' +
          '<span class="row-ic ' + m[2] + '">' + ic(m[1], 17) + "</span>" +
          '<span class="row-body"><span class="row-t">' + esc(b.title) + '</span><span class="row-s">' + esc(b.sub || "") + "</span></span>" +
          '<span class="row-end">' + won(b.amount) + "<small>" + esc(b.code) + "</small></span></button>";
      }).join("") + "</div>" +
      '<div class="card tight" style="display:flex;gap:10px;align-items:center">' +
      '<span class="row-ic teal">' + ic("info", 16) + "</span>" +
      '<div class="row-body"><div class="row-s" style="color:#3D4761">' + (MODE === "outbound" ? "출국 전 여권 유효기간 6개월과 비자·전자허가를 다시 확인하세요." : "출발 1일 전까지 승차권·바우처 QR을 미리 열어 두면 편합니다.") + "</div></div></div>" +
      "</div>";
  }

  /* ================= quote / receipt paper (A4, PDF) ================= */
  let qDoc = null, qLayer = null;
  function docNo() {
    ST.seq = (ST.seq || 318) + 1;
    save();
    return "MT-" + new Date().getFullYear() + "-" + String(ST.seq).padStart(4, "0");
  }
  function stampDate(off) {
    const d = new Date(Date.now() + (off || 0) * 86400000);
    return d.getFullYear() + "." + String(d.getMonth() + 1).padStart(2, "0") + "." + String(d.getDate()).padStart(2, "0");
  }
  function ensureQLayer() {
    if (qLayer) return qLayer;
    qLayer = document.createElement("div");
    qLayer.id = "qLayer";
    qLayer.className = "qlayer hidden";
    qLayer.setAttribute("role", "dialog");
    qLayer.setAttribute("aria-modal", "true");
    document.body.appendChild(qLayer);
    return qLayer;
  }
  function quotePaper(doc) {
    const total = doc.lines.reduce(function (s, l) { return s + (l.unit || 0) * (l.qty == null ? 1 : l.qty); }, 0);
    const supply = Math.round(total / 1.1);
    const vat = total - supply;
    return '<div class="qpaper">' +
      '<div class="q-head"><div class="q-brand"><span class="q-mark">K</span>' +
      "<div><b>MEMBERSTOUR</b><i>Korea Pass · " + (doc.brandSub || "Travel Desk") + "</i></div></div>" +
      '<div class="q-kind"><b>' + esc(doc.title || "견적서") + "</b><span>" + esc(doc.kind || "") + "</span></div></div>" +
      '<div class="q-meta"><div><span>문서번호</span><b>' + esc(doc.no) + "</b></div>" +
      "<div><span>작성일</span><b>" + stampDate(0) + "</b></div>" +
      "<div><span>유효기간</span><b>" + esc(doc.valid || "14일") + "</b></div>" +
      "<div><span>담당</span><b>" + esc(doc.staff || "B2B 데스크") + "</b></div></div>" +
      '<div class="q-parties"><div><span>공급자</span><b>Memberstour Co., Ltd.</b>' +
      "<p>서울특별시 · 관광사업자 등록<br>b2b@memberstour.com</p></div>" +
      '<div><span>고객</span><b>' + esc(doc.client || "고객") + "</b><p>" + esc(doc.market || "") +
      (doc.email || doc.bizNo ? "<br>" + esc([doc.email || "", doc.bizNo ? "사업자등록번호 " + doc.bizNo : ""].filter(Boolean).join(" · ")) : "") +
      "</p></div></div>" +
      '<table class="q-table"><thead><tr><th>항목</th><th class="n">수량</th><th class="n">단가</th><th class="n">금액</th></tr></thead><tbody>' +
      doc.lines.map(function (l) {
        return "<tr><td>" + esc(l.label) + '</td><td class="n">' + esc(l.qty == null ? "1" : String(l.qty)) + '</td>' +
          '<td class="n">' + won(l.unit || 0) + '</td><td class="n b">' + won((l.unit || 0) * (l.qty == null ? 1 : l.qty)) + "</td></tr>";
      }).join("") + "</tbody></table>" +
      '<div class="q-sum"><div class="q-sum-in">' +
      '<div class="q-sum-row"><span>공급가액</span><span>' + won(supply) + "</span></div>" +
      '<div class="q-sum-row"><span>부가세 (10%)</span><span>' + won(vat) + "</span></div>" +
      '<div class="q-sum-row grand"><span>합계 (VAT 포함)</span><span>' + won(total) + "</span></div>" +
      "</div></div>" +
      '<div class="q-note">' + (doc.note ? "<p><b>비고</b> " + esc(doc.note) + "</p>" : "") +
      "<p><b>결제</b> 계좌이체 · 카드 · 간편결제 (국내) / 해외 송금 가능<br>" +
      "<b>취소</b> 출발 7일 전 100% 환불 · 3일 전 50% · 24시간 이내 환불 불가(상품별 상이)</p></div>" +
      '<div class="q-foot"><span>Memberstour Co., Ltd. · Korea Pass</span><span>본 견적서는 샘플 데이터로 작성된 예시입니다.</span></div></div>';
  }
  function renderQuote() {
    if (!qDoc) return;
    const el = ensureQLayer();
    el.innerHTML = '<div class="qbar"><button class="btn btn-sm btn-ghost" type="button" data-mact="qClose">닫기</button>' +
      '<button class="btn btn-sm btn-coral" type="button" data-mact="qPrint">' + ic("receipt", 14) + "인쇄 · PDF 저장</button></div>" +
      quotePaper(qDoc);
    el.classList.remove("hidden");
    document.body.classList.add("q-open");
  }
  function openQuote(doc) {
    qDoc = Object.assign({ no: doc.no || docNo(), lines: [] }, doc);
    renderQuote();
  }
  function closeQuote() {
    if (qLayer) qLayer.classList.add("hidden");
    document.body.classList.remove("q-open");
  }
  function quoteFromTour(id) {
    const x = tourById(id);
    if (!x) return;
    const f = F("tour:" + x.id);
    const pax = f.pax || 2;
    const lines = [{ label: x.title + " · 1인", qty: pax, unit: x.price }];
    (x.notes || []).forEach(function (n) {
      if (!f.notes || !f.notes[n.id]) return;
      lines.push({ label: n.label, qty: n.per === "pax" ? pax : 1, unit: n.price });
    });
    const A = window.AUTH;
    const fallbackClient = MODE === "outbound" ? "○○ 법인 출장팀" : "○○ 단체";
    openQuote({
      title: MODE === "outbound" ? "출장 · 단체 견적서" : "단체 · 워크숍 견적서",
      kind: (x.region || "") + " · " + daysLbl(x.days, x.nights),
      client: f.client || (A && A.isLoggedIn() ? A.clientName(fallbackClient) : fallbackClient),
      email: A && A.isLoggedIn() ? A.email() : "",
      bizNo: A && A.isLoggedIn() ? A.bizNo() : "",
      market: dateLbl(f.date || 3) + " 출발 · " + pax + "인",
      ref: x.id.toUpperCase(),
      lines: lines,
      note: (f.memo || "") + (f.memo ? " " : "") + "출발일 " + dateLbl(f.date || 3)
    });
  }
  function quoteFromBooking(id) {
    const b = bookingById(id);
    if (!b) return;
    const A = window.AUTH;
    openQuote({
      title: "영수증 · 견적서", kind: BK_META[b.kind] ? BK_META[b.kind][0] : "예약",
      client: b.client || (A && A.isLoggedIn() ? A.clientName("고객") : "고객"), market: b.sub || "", ref: b.code,
      email: A && A.isLoggedIn() ? A.email() : "",
      bizNo: A && A.isLoggedIn() ? A.bizNo() : "",
      lines: [{ label: b.title, qty: 1, unit: b.amount || 0 }]
    });
  }
  function quoteFromB2B(doc) { openQuote(doc); }

  /* ================= AI result ================= */
  function aiResultHTML(res) {
    const head = '<div class="ai-res-head"><b>' + esc(res.title) + "</b><span>" + esc(res.sub) + "</span></div>";
    const days = (res.days || []).map(function (d, i) {
      return '<div class="it-day"><div class="it-head"><span class="it-n">' + (i + 1) + "일차</span>" +
        '<span class="it-c">' + esc(d.c) + '</span><span class="it-cnt">' + (d.rows || []).length + "개 일정</span></div>" +
        '<div class="it-rows">' + (d.rows || []).map(rowHTML).join("") + "</div>" +
        (d.h ? '<div class="it-foot"><div class="it-foot-row">' + ic("bed", 12, 2) + '<span class="it-k">숙소</span><span class="it-v">' + esc(d.h) + "</span></div></div>" : "") +
        "</div>";
    }).join("");
    return '<div class="ai-res">' + head +
      '<div class="card tight"><div class="tiny h">이렇게 짰습니다</div><div class="tiny" style="line-height:1.5">' + esc(res.why || "") + "</div></div>" +
      days +
      '<div class="card tight"><div class="kv"><span>' + esc(res.priceLabel || "1인 예상") + "</span><b>" + won(res.perPerson) + "</b></div>" +
      '<div class="kv" style="margin-top:6px"><span>총 ' + (res.pax || 1) + "인</span><b>" + won(res.total) + "</b></div></div>" +
      '<button class="btn btn-coral btn-block" type="button" data-mact="aiBook">' + ic("check", 15) + "이 일정으로 예약 상담 신청</button>" +
      '<button class="btn btn-ghost btn-block" type="button" data-mact="aiQuote">' + ic("doc", 15) + "이 일정으로 견적서(PDF)</button>" +
      '<button class="btn btn-ghost btn-block" type="button" data-mact="aiReset">조건 다시 입력</button>' +
      '<p class="tiny" style="text-align:center">AI 제안은 샘플 규칙으로 만든 예시 일정입니다.</p></div>';
  }

  /* ================= actions ================= */
  const ACTS = {
    mode: function (el) { setMode(el.dataset.m); },
    tab: function (el) { goTab(el.dataset.tab); },
    ai: function () {
      const A = window.MODE_ACTS || {};
      const fn = A[MODE + "_ai"];
      if (typeof fn === "function") fn();
    },
    interp: function () {
      const A = window.MODE_ACTS || {};
      const fn = A[MODE + "_interp"];
      if (typeof fn === "function") fn();
    },
    closeSheet: function () { K.closeSheet(); closeSheetCtx(); },
    filter: function (el) {
      const p = part(MODE);
      if (!p.filter) p.filter = {};
      p.filter[el.dataset.f] = el.dataset.v;
      save();
      K.render();
    },
    filterReset: function () {
      const p = part(MODE);
      p.filter = { region: "all", theme: "all", days: "all" };
      save();
      K.render();
    },
    tour: function (el) { openTour(el.dataset.id); },
    itin: function (el) { openItin(el.dataset.id); },
    tfield: function (el) {
      if (!curTour) return;
      const f = F("tour:" + curTour);
      f[el.dataset.f] = el.dataset.v;
      save();
      resheet();
    },
    tqty: function (el) {
      if (!curTour) return;
      const f = F("tour:" + curTour);
      const k = el.dataset.f;
      f[k] = Math.max(1, Math.min(60, (Number(f[k]) || 1) + Number(el.dataset.v)));
      save();
      resheet();
    },
    tnote: function (el) {
      if (!curTour) return;
      const f = F("tour:" + curTour);
      if (!f.notes) f.notes = {};
      const id = el.dataset.id;
      if (f.notes[id]) delete f.notes[id]; else f.notes[id] = true;
      save();
      resheet();
    },
    tourBook: function (el) { bookTour(el.dataset.id); },
    quoteTour: function (el) { quoteFromTour(el.dataset.id); },
    bfield: function (el) {
      const f = F(bookCfg ? bookCfg.key : "x");
      f[el.dataset.f] = el.dataset.v;
      save();
      resheet();
    },
    aifield: function (el) {
      const f = F("ai");
      f[el.dataset.f] = el.dataset.v;
      save();
      resheet();
    },
    aiqty: function (el) {
      const f = F("ai");
      const k = el.dataset.f;
      f[k] = Math.max(1, Math.min(60, (Number(f[k]) || 1) + Number(el.dataset.v)));
      save();
      resheet();
    },
    bqty: function (el) {
      const f = F(bookCfg ? bookCfg.key : "x");
      const k = el.dataset.f;
      const min = (bookCfg && bookCfg.min) || 1;
      f[k] = Math.max(min, Math.min(60, (Number(f[k]) || min) + Number(el.dataset.v)));
      save();
      resheet();
    },
    bookGo: function () {
      if (!bookCfg) return;
      const f = F(bookCfg.key);
      if (bookCfg.validate && !bookCfg.validate(f)) { K.toast(bookCfg.invalidMsg || "입력값을 확인해 주세요"); return; }
      const item = bookCfg.onBook(f);
      if (!item) return;
      const b = addBooking(item);
      openVoucher(b);
      K.toast("예약이 저장되었습니다");
    },
    voucher: function (el) { openVoucher(bookingById(el.dataset.id)); },
    goBook: function () { goTab(MODE === "outbound" ? "o_book" : "d_book"); },
    quoteBooking: function (el) { quoteFromBooking(el.dataset.id); },
    qClose: function () { closeQuote(); },
    qPrint: function () { try { window.print(); } catch (e) { K.toast("인쇄 창을 열 수 없습니다"); } },
    aiBook: function () {
      const res = part(MODE).ai;
      if (!res) return;
      const b = addBooking({
        kind: "ai", title: res.title, sub: (res.days || []).length + "일 · " + res.pax + "인 · AI 설계",
        client: window.AUTH && window.AUTH.isLoggedIn() ? window.AUTH.clientName() : "",
        code: code("AI"), amount: res.total, done: "상담 신청이 접수되었습니다",
        doneSub: "담당자가 일정과 견적을 확정해 연락드립니다.",
        meta: [["일정", (res.days || []).length + "일"], ["인원", res.pax + "인"], ["예상", won(res.total)]]
      });
      openVoucher(b);
    },
    aiQuote: function () {
      const res = part(MODE).ai;
      if (!res) return;
      const A = window.AUTH;
      openQuote({
        title: "AI 일정 견적서", kind: res.title, client: A && A.isLoggedIn() ? A.clientName(res.client || "고객") : (res.client || "고객"),
        email: A && A.isLoggedIn() ? A.email() : "", bizNo: A && A.isLoggedIn() ? A.bizNo() : "",
        market: (res.days || []).length + "일 · " + res.pax + "인", valid: "7일",
        lines: [{ label: res.title + " · 1인", qty: res.pax, unit: res.perPerson }],
        note: (window.MODE_DATA || {})[MODE].aiQuoteNote || ""
      });
    },
    aiReset: function () {
      part(MODE).ai = null;
      save();
      resheet();
    }
  };
  function bookTour(id) {
    const x = tourById(id);
    if (!x) return;
    const f = F("tour:" + x.id);
    const pax = f.pax || 2;
    const notes = Object.keys(f.notes || {}).filter(function (k) { return f.notes[k]; });
    const A = window.AUTH;
    const b = addBooking({
      kind: "tour", title: x.title, sub: dateLbl(f.date || 3) + " 출발 · " + pax + "인" + (notes.length ? " · 요청 " + notes.length + "건" : ""),
      client: A && A.isLoggedIn() ? A.clientName() : "",
      code: code(MODE === "outbound" ? "TR" : "KT"), amount: tourTotal(x, f),
      done: "예약이 확정되었습니다", doneSub: "바우처는 내 예약에서 언제든 다시 열 수 있습니다.",
      meta: [["출발일", dateLbl(f.date || 3)], ["인원", pax + "인"], ["기간", daysLbl(x.days, x.nights)], ["상품코드", x.id.toUpperCase()]]
        .concat(A && A.isLoggedIn() ? [["예약자", A.clientName()]] : [])
    });
    openVoucher(b);
    K.toast("예약이 저장되었습니다");
  }

  /* ================= delegated clicks (data-mact) ================= */
  document.addEventListener("click", function (e) {
    const el = e.target.closest("[data-mact]");
    if (!el) return;
    const act = el.dataset.mact;
    const A = window.MODE_ACTS || {};
    if (!Object.prototype.hasOwnProperty.call(A, act)) return;
    e.preventDefault();
    A[act](el);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && qLayer && !qLayer.classList.contains("hidden")) closeQuote();
  });

  window.MODE_ACTS = Object.assign(window.MODE_ACTS || {}, ACTS);
  window.MI = Object.assign(window.MI || {}, {
    MODE: function () { return MODE; }, modes: MODES, tabs: TABS,
    setMode: setMode, goTab: goTab, paintChrome: paintChrome,
    data: data, part: part, F: F, save: save, won: won, nf: nf, esc: esc, ic: ic, code: code,
    dateLbl: dateLbl, dateISO: dateISO, daysLbl: daysLbl,
    sheet: sheet, resheet: resheet, repaint: repaint, closeSheet: closeSheetCtx,
    itinHTML: itinHTML, rowHTML: rowHTML, tourCard: tourCard, toursView: toursView,
    tourSheet: tourSheet, openTour: openTour, openItin: openItin,
    chipsRow: chipsRow, qtyRow: qtyRow, openBook: openBook,
    addBooking: addBooking, openVoucher: openVoucher, bookingsView: bookingsView, bookingById: bookingById,
    openQuote: openQuote, closeQuote: closeQuote, quoteFromTour: quoteFromTour, quoteFromB2B: quoteFromB2B,
    aiResultHTML: aiResultHTML, tourById: tourById, byId: byId,
    bkMeta: function (k) { return BK_META[k] || BK_META.tour; }
  });

  /* ================= boot ================= */
  if (MODE !== "inbound") {
    state.tab = (TABS[MODE].filter(function (t) { return t.id === state.tab; })[0] || TABS[MODE][0]).id;
    if (K.getLangIndex() !== 1) {
      /* Korean-first, but do not overwrite the inbound choice */
      inboundLang = K.getLangIndex();
      K.setLang(1);
    }
  }
  paintChrome();
  K.render();
  if (MODE !== "inbound") { const m = $("main"); if (m) m.scrollTop = 0; }
})();
