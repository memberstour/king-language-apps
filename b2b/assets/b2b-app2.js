/* Korea Pass B2B — products (PIM), orders (OMS), settlement (ERP), printable docs, boot. */
(function () {
  "use strict";
  const APP = window.B2B_APP, ST = APP.ST, D = APP.D;
  const openDoc = APP.openDoc;
  const kpi = APP.kpi;
  const db = APP.db;
  const esc = APP.esc, won = APP.won, ic = APP.ic, t = function (k) { return D.t(k); };
  const A = {};

  /* ================= PRODUCTS (PIM) ================= */
  function partnerOfSession() {
    const s = ST.session();
    return s && s.role === "partner" ? ST.partnerById(s.partnerId) : null;
  }
  function newPform(p) {
    return {
      id: null, partnerId: p ? p.id : null, channel: "domestic", category: "tour", region: "",
      days: 2, nights: 1, titleKo: "", titleEn: "", descKo: "", descEn: "", route: "", badges: "",
      itin: [{ c: "1일차", h: "", rows: [["09:30", "sg", "", ""]] }],
      stock: 20, departures: [], cost: null, wholesale: null, retail: null
    };
  }
  function pformSync() {
    const $ = function (id) { return document.getElementById(id); };
    const f = APP.V.pform;
    if (!f) return;
    const g = function (id) { const el = $(id); return el ? el.value : undefined; };
    if ($("pfChannel")) f.channel = g("pfChannel");
    if ($("pfCategory")) f.category = g("pfCategory");
    if ($("pfRegion")) f.region = g("pfRegion");
    if ($("pfTitleKo")) f.titleKo = g("pfTitleKo");
    if ($("pfTitleEn")) f.titleEn = g("pfTitleEn");
    if ($("pfDescKo")) f.descKo = g("pfDescKo");
    if ($("pfDescEn")) f.descEn = g("pfDescEn");
    if ($("pfRoute")) f.route = g("pfRoute");
    if ($("pfBadges")) f.badges = g("pfBadges");
    if ($("pfDays")) f.days = Number(g("pfDays")) || 1;
    if ($("pfNights")) f.nights = Number(g("pfNights")) || 0;
    if ($("pfStock")) f.stock = Number(g("pfStock")) || 0;
    f.cost = Number(String(g("pfCost") || "").replace(/[^0-9]/g, "")) || null;
    f.wholesale = Number(String(g("pfWholesale") || "").replace(/[^0-9]/g, "")) || null;
    f.retail = Number(String(g("pfRetail") || "").replace(/[^0-9]/g, "")) || null;
    /* live itinerary rows */
    document.querySelectorAll("[data-itin]").forEach(function (el) {
      const d = Number(el.dataset.d), r = Number(el.dataset.r), k = el.dataset.itin;
      if (f.itin[d] && f.itin[d].rows[r]) {
        if (k === "time") f.itin[d].rows[r][0] = el.value;
        if (k === "kind") f.itin[d].rows[r][1] = el.value;
        if (k === "text") f.itin[d].rows[r][2] = el.value;
        if (k === "min") f.itin[d].rows[r][3] = el.value;
      }
    });
    document.querySelectorAll("[data-itind]").forEach(function (el) {
      const d = Number(el.dataset.d), k = el.dataset.itind;
      if (f.itin[d] && k === "c") f.itin[d].c = el.value;
      if (f.itin[d] && k === "h") f.itin[d].h = el.value;
    });
    const fee = document.getElementById("pfFeeCalc");
    if (fee) fee.textContent = feeCalcText(f);
  }
  function feeCalcText(f) {
    if (!f.retail || !f.wholesale) return "-";
    const pct = ST.feePct(f);
    const fee = f.retail - f.wholesale;
    return "수수료율 " + pct + "% · 1인 수수료 " + won(fee) + " · 파트너 정산 " + won(f.wholesale);
  }
  function itinEditor(f) {
    return f.itin.map(function (day, di) {
      return '<div class="bitin-day">' +
        '<div class="bitin-head"><b>' + (di + 1) + "일차</b>" +
        '<input data-itind="c" data-d="' + di + '" value="' + esc(day.c) + '" placeholder="일차 제목 (예: 1일차 · 공항 → 성산)">' +
        '<input data-itind="h" data-d="' + di + '" value="' + esc(day.h || "") + '" placeholder="' + esc(t("p_hotel")) + '">' +
        '<button class="bbtn xs ghost" type="button" data-b="pDelDay" data-id="' + di + '">' + ic("x", 12) + "</button></div>" +
        day.rows.map(function (r, ri) {
          return '<div class="bitin-row">' +
            '<input class="w-t" data-itin="time" data-d="' + di + '" data-r="' + ri + '" value="' + esc(r[0]) + '" placeholder="09:30">' +
            '<select data-itin="kind" data-d="' + di + '" data-r="' + ri + '">' + D.KIND_ROWS.map(function (k) { return '<option value="' + k[0] + '"' + (r[1] === k[0] ? " selected" : "") + ">" + k[1] + "</option>"; }).join("") + "</select>" +
            '<input data-itin="text" data-d="' + di + '" data-r="' + ri + '" value="' + esc(r[2]) + '" placeholder="' + esc(t("p_stop")) + '">' +
            '<button class="bbtn xs ghost" type="button" data-b="pDelRow" data-id="' + di + ":" + ri + '">' + ic("x", 12) + "</button></div>";
        }).join("") +
        '<button class="bbtn xs line" type="button" data-b="pAddRow" data-id="' + di + '">' + ic("plus", 12) + esc(t("p_add_row")) + "</button></div>";
    }).join("");
  }
  function productForm() {
    const p = partnerOfSession();
    if (!p) return '<div class="bwarn">' + ic("alert", 16) + "<span>" + esc(t("p_need_partner")) + "</span></div>";
    if (p.status !== "approved") return '<div class="bwarn">' + ic("alert", 16) + "<span>" + esc(t("p_need_partner")) + " (" + esc(t(APP.ST_P[p.status])) + ")</span></div>";
    if (!APP.V.pform) APP.V.pform = newPform(p);
    const f = APP.V.pform;
    return '<div class="bcard"><div class="bcard-h">' + esc(t("nav_products")) + " · " + (f.id ? esc(t("edit")) : esc(t("p_submit"))) + "</div>" +
      '<div class="bform-s">' + esc(t("p_review_check")) + "</div>" +
      '<div class="bgrid2 tight">' +
      '<label class="bfield"><span>' + esc(t("p_channel")) + '</span><select id="pfChannel">' + D.CHANNELS.map(function (c) { return '<option value="' + c.id + '"' + (f.channel === c.id ? " selected" : "") + ">" + esc(D.lang() ? c.en : c.ko) + "</option>"; }).join("") + "</select></label>" +
      '<label class="bfield"><span>' + esc(t("p_category")) + '</span><select id="pfCategory">' + D.CATEGORIES.map(function (c) { return '<option value="' + c.id + '"' + (f.category === c.id ? " selected" : "") + ">" + esc(D.lang() ? c.en : c.ko) + "</option>"; }).join("") + "</select></label>" +
      APP.field("pfRegion", "p_region", f.region, "", "예) 제주 / 도쿄 / 방콕") +
      '<div class="bfield2"><label class="bfield"><span>' + esc(t("p_days")) + '</span><input id="pfDays" type="number" min="1" max="30" value="' + (f.days || 1) + '"></label>' +
      '<label class="bfield"><span>' + esc(t("p_nights")) + '</span><input id="pfNights" type="number" min="0" max="29" value="' + (f.nights || 0) + '"></label></div>' +
      "</div>" +
      '<div class="bgrid2 tight">' +
      '<label class="bfield"><span>' + esc(t("p_title_ko")) + '</span><input id="pfTitleKo" value="' + esc(f.titleKo) + '"></label>' +
      '<label class="bfield"><span>' + esc(t("p_title_en")) + '</span><input id="pfTitleEn" value="' + esc(f.titleEn) + '"></label>' +
      '<label class="bfield"><span>' + esc(t("p_desc_ko")) + '</span><textarea id="pfDescKo" rows="2">' + esc(f.descKo) + "</textarea></label>" +
      '<label class="bfield"><span>' + esc(t("p_desc_en")) + '<i class="bmini" id="pfTransHint"></i></span><textarea id="pfDescEn" rows="2">' + esc(f.descEn) + "</textarea></label>" +
      "</div>" +
      '<div class="bbtn-row2"><button class="bbtn sm line" type="button" data-b="pTranslate">' + ic("sparkle", 13) + esc(t("p_translate")) + "</button>" +
      '<span class="btiny">데모 기계번역 — 제목·설명의 한국어 → 영어 미리보기</span></div>' +
      APP.field("pfRoute", "p_route_row", f.route, "", "예) 제주공항 → 성산 → 우도") +
      APP.field("pfBadges", "p_badges_row", f.badges, "", "예) 미식, 전용 차량") +
      '<div class="bcard-sub">' + esc(t("p_itin")) + "</div>" +
      itinEditor(f) +
      '<div class="bbtn-row2"><button class="bbtn sm line" type="button" data-b="pAddDay">' + ic("plus", 13) + esc(t("p_add_day")) + "</button></div>" +
      '<div class="bgrid2 tight">' +
      '<label class="bfield"><span>' + esc(t("p_cost")) + ' (원)</span><input id="pfCost" inputmode="numeric" value="' + (f.cost || "") + '"></label>' +
      '<label class="bfield"><span>' + esc(t("p_wholesale")) + ' (원)</span><input id="pfWholesale" inputmode="numeric" value="' + (f.wholesale || "") + '"></label>' +
      '<label class="bfield"><span>' + esc(t("p_retail")) + ' (원)</span><input id="pfRetail" inputmode="numeric" value="' + (f.retail || "") + '"></label>' +
      '<label class="bfield"><span>' + esc(t("p_stock")) + '</span><input id="pfStock" type="number" min="1" value="' + (f.stock || 20) + '"></label></div>' +
      '<div class="bfee" id="pfFeeCalc">' + feeCalcText(f) + "</div>" +
      '<div class="bcard-sub">' + esc(t("p_departures")) + "</div>" +
      '<div class="bchips">' + (f.departures.length ? f.departures.map(function (d, i) {
        return '<button class="bpick on" type="button" data-b="pDelDep" data-id="' + i + '">' + esc(APP.dLbl(d)) + " " + ic("x", 11, 2.6) + "</button>";
      }).join("") : '<span class="btiny">' + esc(t("none")) + "</span>") +
      '<input id="pfDepDate" type="date" value="' + ST.iso(7) + '"><button class="bbtn sm line" type="button" data-b="pAddDep">' + ic("plus", 13) + esc(t("p_add_date")) + "</button></div>" +
      '<div class="bbtn-row3">' +
      '<button class="bbtn primary" type="button" data-b="pSave">' + ic("upload", 15) + esc(t("p_submit")) + "</button>" +
      (f.id ? '<button class="bbtn sm ghost" type="button" data-b="pNew">새 상품 작성</button>' : "") +
      "</div></div>";
  }
  function productRow(pr, showPartner) {
    const pt = ST.partnerById(pr.partnerId);
    return '<button class="brow big" type="button" data-b="selProduct" data-id="' + esc(pr.id) + '">' +
      '<span class="brow-ic">' + esc(APP.CH_IP[pr.channel] ? APP.CH_IP[pr.channel].split(" ")[0] : "📦") + "</span>" +
      '<span class="brow-mid"><span class="brow-t">' + esc(pr.titleKo) + "</span>" +
      '<span class="brow-s">' + esc(APP.catLbl(pr.category)) + " · " + esc(pr.region) + " · " + won(pr.retail) + " · " + (showPartner && pt ? esc(pt.company) : esc(t(APP.ST_PR[pr.status]))) + "</span></span>" +
      APP.statusChip("pr", pr.status) + "</button>";
  }
  function productsAdmin() {
    if (APP.V.productSel) return productDetail(ST.productById(APP.V.productSel));
    const pend = APP.db().products.filter(function (p) { return p.status === "pending"; });
    const rest = APP.db().products.filter(function (p) { return p.status !== "pending"; });
    return '<div class="bcard-note top">' + esc(t("p_review_check")) + "</div>" +
      '<div class="bcard"><div class="bcard-h">' + esc(t("pending_queue")) + " <b class=\"bbadge\">" + pend.length + "</b></div>" +
      (pend.length ? pend.map(function (p) { return productRow(p, true); }).join("") : APP.emptyBox(t("none"))) + "</div>" +
      '<div class="bcard"><div class="bcard-h">' + esc(t("all_products")) + "</div>" +
      (rest.length ? rest.map(function (p) { return productRow(p, true); }).join("") : APP.emptyBox(t("none"))) + "</div>";
  }
  function myproducts() {
    const p = partnerOfSession();
    if (!p) return '<div class="bwarn">' + ic("alert", 16) + "<span>" + esc(t("p_need_partner")) + "</span></div>";
    if (APP.V.pform) return productForm();
    const mine = APP.db().products.filter(function (x) { return x.partnerId === p.id; });
    return '<button class="bbtn primary" type="button" data-b="pNew">' + ic("plus", 15) + esc(t("p_submit")) + "</button>" +
      (p.status !== "approved" ? '<div class="bwarn">' + ic("alert", 16) + "<span>" + esc(t("p_need_partner")) + "</span></div>" : "") +
      '<div class="bcard"><div class="bcard-h">' + esc(t("my_products")) + "</div>" +
      (mine.length ? mine.map(function (x) { return productRow(x, false); }).join("") : APP.emptyBox(t("none"))) + "</div>";
  }
  function productDetail(pr) {
    if (!pr) return APP.emptyBox("-");
    const pt = ST.partnerById(pr.partnerId);
    return '<button class="bbtn sm ghost" type="button" data-b="backList">' + ic("back", 14) + esc(t("back_list")) + "</button>" +
      '<div class="bcard"><div class="bcard-h">' + esc(pr.titleKo) + " " + APP.statusChip("pr", pr.status) + "</div>" +
      '<div class="bform-s">' + esc(pr.titleEn) + "</div>" +
      '<div class="bkv4">' +
      "<div><span>" + esc(t("channel")) + "</span><b>" + esc(APP.chLbl(pr.channel)) + "</b></div>" +
      "<div><span>" + esc(t("category")) + "</span><b>" + esc(APP.catLbl(pr.category)) + "</b></div>" +
      "<div><span>" + esc(t("p_region")) + "</span><b>" + esc(pr.region) + "</b></div>" +
      "<div><span>" + esc(t("partner")) + "</span><b>" + esc(pt ? pt.company : "-") + " " + (pt ? APP.statusChip("p", pt.status) : "") + "</b></div>" +
      "<div><span>" + esc(t("p_cost")) + "</span><b>" + won(pr.cost) + "</b></div>" +
      "<div><span>" + esc(t("p_wholesale")) + "</span><b>" + won(pr.wholesale) + "</b></div>" +
      "<div><span>" + esc(t("p_retail")) + "</span><b>" + won(pr.retail) + "</b></div>" +
      "<div><span>" + esc(t("p_commission")) + "</span><b>" + ST.feePct(pr) + "% · " + won(pr.retail - pr.wholesale) + "</b></div>" +
      "<div><span>" + esc(t("p_stock")) + "</span><b>" + esc(pr.stock) + "</b></div>" +
      "<div><span>" + esc(t("p_departures")) + "</span><b>" + esc((pr.departures || []).map(APP.dLbl).join(" · ") || t("none")) + "</b></div>" +
      "</div></div>" +
      '<div class="bcard"><div class="bcard-h">' + esc(t("p_itin")) + " (본사 검수: 호텔 · 식당 실명)</div>" +
      '<div class="bp-itin">' + pr.itin.map(function (day, i) {
        return '<div class="bitin-day ro"><div class="bitin-head"><b>' + (i + 1) + "일차</b><span>" + esc(day.c) + "</span>" + (day.h ? '<span class="bhotel">' + ic("bed", 12) + " " + esc(day.h) + "</span>" : "") + "</div>" +
          day.rows.map(function (r) {
            const meta = D.KIND_ROWS.filter(function (k) { return k[0] === r[1]; })[0];
            return '<div class="bitin-row ro"><span class="w-t">' + esc(r[0]) + "</span><span class=\"bkind\">" + esc(meta ? meta[1] : r[1]) + "</span><span>" + esc(r[2]) + "</span></div>";
          }).join("") + "</div>";
      }).join("") + "</div></div>" +
      '<div class="bcard"><label class="bfield"><span>' + esc(t("review_note")) + '</span><textarea id="prNote" rows="2">' + esc(pr.note || "") + "</textarea></label>" +
      '<div class="bbtn-row3">' +
      '<button class="bbtn primary" type="button" data-b="prApprove" data-id="' + esc(pr.id) + '">' + ic("check", 15) + esc(t("approve_sell")) + "</button>" +
      '<button class="bbtn violet" type="button" data-b="prFix" data-id="' + esc(pr.id) + '">' + ic("alert", 15) + esc(t("request_fix")) + "</button>" +
      (pr.status === "approved"
        ? '<button class="bbtn red" type="button" data-b="prPause" data-id="' + esc(pr.id) + '">' + ic("x", 15) + esc(t("pause_sell")) + "</button>"
        : (pr.status === "paused" ? '<button class="bbtn teal" type="button" data-b="prResume" data-id="' + esc(pr.id) + '">' + ic("check", 15) + esc(t("resume_sell")) + "</button>"
          : '<button class="bbtn red" type="button" data-b="prReject" data-id="' + esc(pr.id) + '">' + ic("x", 15) + esc(t("decide_reject")) + "</button>")) +
      "</div></div>";
  }

  A.pNew = function () { APP.V.pform = newPform(partnerOfSession()); render(); };
  A.selProduct = function (el) { APP.V.productSel = el.dataset.id; APP.V.pform = null; render(); };
  A.pAddDep = function () {
    const el = document.getElementById("pfDepDate");
    pformSync();
    if (el && el.value) {
      const f = APP.V.pform;
      if (f.departures.indexOf(el.value) < 0) f.departures.push(el.value);
      f.departures.sort();
    }
    render();
  };
  A.pDelDep = function (el) { pformSync(); APP.V.pform.departures.splice(Number(el.dataset.id), 1); render(); };
  A.pAddDay = function () { pformSync(); APP.V.pform.itin.push({ c: (APP.V.pform.itin.length + 1) + "일차", h: "", rows: [["09:30", "sg", "", ""]] }); render(); };
  A.pDelDay = function (el) { pformSync(); APP.V.pform.itin.splice(Number(el.dataset.id), 1); if (!APP.V.pform.itin.length) APP.V.pform.itin.push({ c: "1일차", h: "", rows: [["09:30", "sg", "", ""]] }); render(); };
  A.pAddRow = function (el) { pformSync(); APP.V.pform.itin[Number(el.dataset.id)].rows.push(["12:00", "sg", "", ""]); render(); };
  A.pDelRow = function (el) { const d = el.dataset.id.split(":"); pformSync(); APP.V.pform.itin[Number(d[0])].rows.splice(Number(d[1]), 1); render(); };
  A.pTranslate = function () {
    pformSync();
    const f = APP.V.pform;
    const map = { "제주": "Jeju", "서울": "Seoul", "부산": "Busan", "도쿄": "Tokyo", "교토": "Kyoto", "오사카": "Osaka", "방콕": "Bangkok", "다낭": "Danang", "발리": "Bali", "파리": "Paris", "미식": "Gourmet", "야경": "Night view", "쇼핑": "Shopping", "투어": "Tour", "가족": "Family", "허니문": "Honeymoon", "일정": "Itinerary", "파트너": "Partner", "랜드사": "Land operator", "포함": "included" };
    const tr = function (s) {
      let out = String(s || "");
      Object.keys(map).forEach(function (k) { out = out.split(k).join(" " + map[k] + " "); });
      return out.replace(/\s+/g, " ").trim() || "(demo machine translation)";
    };
    if (!f.titleEn) f.titleEn = tr(f.titleKo);
    if (!f.descEn) f.descEn = tr(f.descKo);
    render();
  };
  A.pSave = function () {
    pformSync();
    const f = APP.V.pform;
    const p = partnerOfSession();
    if (!p || p.status !== "approved") { alert(t("p_need_partner")); return; }
    if (!f.titleKo || !f.region || !f.retail || !f.wholesale || !f.cost) { alert("필수: 제목(한국어) · 지역 · 원가 · 도매가 · 소비자가"); return; }
    if (f.wholesale > f.retail) { alert("도매가가 소비자가보다 큽니다"); return; }
    const rec = {
      id: f.id || ST.nextId("pr"), partnerId: p.id, channel: f.channel, category: f.category,
      region: f.region, days: f.days || 1, nights: f.nights || 0,
      titleKo: f.titleKo, titleEn: f.titleEn || f.titleKo, descKo: f.descKo || "", descEn: f.descEn || "",
      route: f.route || "", badges: (f.badges || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean),
      itin: JSON.parse(JSON.stringify(f.itin)), stock: f.stock || 20, departures: f.departures.slice(),
      cost: f.cost, wholesale: f.wholesale, retail: f.retail,
      status: "pending", note: "", createdAt: f.id ? (f.createdAt || Date.now()) : Date.now()
    };
    const i = db().products.findIndex(function (x) { return x.id === rec.id; });
    if (i >= 0) db().products[i] = rec; else db().products.unshift(rec);
    APP.V.pform = null;
    ST.save();
    render();
    alert("상품이 등록되어 승인대기 큐에 들어갔습니다. 본사 최종 승인 후 소비자 화면에 노출됩니다.");
  };
  function prNote(id) {
    const pr = ST.productById(id);
    const note = document.getElementById("prNote");
    if (pr && note) pr.note = note.value;
  }
  A.prApprove = function (el) {
    const pr = ST.productById(el.dataset.id);
    if (!pr) return;
    const pt = ST.partnerById(pr.partnerId);
    if (!pt || pt.status !== "approved") { alert("파트너가 승인 상태가 아니므로 상품을 판매할 수 없습니다"); return; }
    prNote(pr.id);
    pr.status = "approved"; pr.reviewedAt = Date.now();
    ST.save(); APP.V.productSel = null; render();
  };
  A.prFix = function (el) {
    const pr = ST.productById(el.dataset.id); if (!pr) return;
    prNote(pr.id); pr.status = "pending"; pr.note = pr.note || "보완 요청";
    ST.save(); APP.V.productSel = null; render();
  };
  A.prPause = function (el) {
    const pr = ST.productById(el.dataset.id); if (!pr) return;
    prNote(pr.id); pr.status = "paused";
    ST.save(); render();
  };
  A.prResume = function (el) {
    const pr = ST.productById(el.dataset.id); if (!pr) return;
    prNote(pr.id); pr.status = "approved";
    ST.save(); render();
  };
  A.prReject = function (el) {
    const pr = ST.productById(el.dataset.id); if (!pr) return;
    prNote(pr.id); pr.status = "rejected";
    ST.save(); APP.V.productSel = null; render();
  };

  /* ================= ORDERS (OMS) ================= */
  function ordersView() {
    const s = ST.session();
    const list = s.role === "partner" ? APP.db().orders.filter(function (o) { return o.partnerId === s.partnerId; }) : APP.db().orders;
    if (!list.length) return APP.emptyBox(t("no_orders"));
    return list.slice().reverse().map(function (o) { return orderCard(o); }).join("");
  }
  function orderCard(o) {
    const pt = ST.partnerById(o.partnerId);
    const next = { new: "confirmed", confirmed: "ongoing", ongoing: "done" }[o.status];
    return '<div class="bcard border">' +
      '<div class="bcard-h">' + esc(o.title) + APP.statusChip("o", o.status) +
      '<span class="bchip ghost">' + esc(o.no) + "</span></div>" +
      '<div class="bkv4">' +
      "<div><span>" + esc(t("o_customer")) + "</span><b>" + esc(o.customer) + " · " + o.pax + "인</b></div>" +
      "<div><span>이용일</span><b>" + esc(APP.dLbl(o.dateISO)) + "</b></div>" +
      "<div><span>" + esc(t("channel")) + "</span><b>" + esc(APP.chLbl(o.channel)) + " · " + esc(o.source === "app" ? t("o_from_app") : t("o_manual")) + "</b></div>" +
      "<div><span>" + esc(t("partner")) + "</span><b>" + esc(pt ? pt.company : "-") + "</b></div>" +
      "<div><span>" + esc(t("o_passport")) + "</span><b>" + esc(o.passport || "-") + "</b></div>" +
      "<div><span>" + esc(t("o_flight")) + "</span><b>" + esc(o.flight || "-") + "</b></div>" +
      "<div><span>" + esc(t("o_requests")) + "</span><b>" + esc(o.requests || "-") + "</b></div>" +
      "<div><span>" + esc(t("p_wholesale")) + "</span><b>" + won(o.wholesale) + "</b></div>" +
      "</div>" +
      '<div class="bassign">' +
      '<label class="bfield"><span>' + esc(t("o_driver")) + '</span><input id="od_' + esc(o.id) + '_d" value="' + esc(o.driver || "") + '" placeholder="예) 김기사 (발렌 22가 7182)"></label>' +
      '<label class="bfield"><span>' + esc(t("o_guide")) + '</span><input id="od_' + esc(o.id) + '_g" value="' + esc(o.guide || "") + '" placeholder="예) 정가이드 (영어)"></label>' +
      '<button class="bbtn sm line" type="button" data-b="oAssign" data-id="' + esc(o.id) + '">배정 저장</button></div>' +
      '<div class="bbtn-row4">' +
      (next ? '<button class="bbtn primary" type="button" data-b="oAdvance" data-id="' + esc(o.id) + '">' + ic("check", 14) + esc(t(APP.ST_O[next])) + "</button>" : "") +
      '<button class="bbtn sm line" type="button" data-b="oVoucher" data-id="' + esc(o.id) + '">' + ic("qr", 14) + esc(t("o_voucher")) + "</button>" +
      '<button class="bbtn sm line" type="button" data-b="oInvoice" data-id="' + esc(o.id) + '">' + ic("doc", 14) + esc(t("o_invoice")) + "</button>" +
      (["new", "confirmed", "ongoing"].indexOf(o.status) >= 0 ? '<button class="bbtn sm red" type="button" data-b="oCancel" data-id="' + esc(o.id) + '">' + esc(t("o_cancel")) + "</button>" : "") +
      "</div></div>";
  }
  A.selOrder = function (el) { APP.V.view = "orders"; render(); setTimeout(function () { const c = document.getElementById("bcontent"); if (c) { const card = c.querySelector('[data-b="oVoucher"][data-id="' + el.dataset.id + '"]'); if (card && card.scrollIntoView) card.scrollIntoView({ block: "center" }); } }, 30); };
  A.oAssign = function (el) {
    const o = APP.db().orders.filter(function (x) { return x.id === el.dataset.id; })[0];
    if (!o) return;
    const d = document.getElementById("od_" + o.id + "_d"), g = document.getElementById("od_" + o.id + "_g");
    if (d) o.driver = d.value; if (g) o.guide = g.value;
    ST.save(); render();
  };
  A.oAdvance = function (el) {
    const o = APP.db().orders.filter(function (x) { return x.id === el.dataset.id; })[0];
    if (!o) return;
    const next = { new: "confirmed", confirmed: "ongoing", ongoing: "done" }[o.status];
    if (next) { o.status = next; ST.save(); render(); }
  };
  A.oCancel = function (el) {
    const o = APP.db().orders.filter(function (x) { return x.id === el.dataset.id; })[0];
    if (!o) return;
    if (!confirm("이 오더를 취소·환불 처리합니까?")) return;
    o.status = "canceled"; o.refund = o.retail;
    ST.save(); render();
  };
  A.oVoucher = function (el) {
    const o = APP.db().orders.filter(function (x) { return x.id === el.dataset.id; })[0];
    if (!o) return;
    openDoc(APP.paper("이용 바우처 · Voucher", o.no,
      '<div class="bp-voucher">' + APP.qrHTML(o.no + o.customer) +
      '<div><div class="bp-vt">' + esc(o.title) + '</div><div class="bp-vs">' + esc(o.customer) + " · " + o.pax + "인</div>" +
      '<div class="bp-code">' + esc(o.no.replace(/-/g, "")) + "</div></div></div>" +
      '<table class="bp-table"><tbody>' +
      "<tr><td>이용일</td><td>" + esc(APP.dLbl(o.dateISO)) + "</td></tr>" +
      "<tr><td>파트너</td><td>" + esc((ST.partnerById(o.partnerId) || {}).company || "-") + "</td></tr>" +
      (o.driver ? "<tr><td>기사</td><td>" + esc(o.driver) + "</td></tr>" : "") +
      (o.guide ? "<tr><td>가이드</td><td>" + esc(o.guide) + "</td></tr>" : "") +
      "<tr><td>상태</td><td>" + esc(t(APP.ST_O[o.status])) + "</td></tr>" +
      "</tbody></table>"));
  };
  A.oInvoice = function (el) {
    const o = APP.db().orders.filter(function (x) { return x.id === el.dataset.id; })[0];
    if (!o) return;
    openDoc(b2bInvoice(o));
  };
  function b2bInvoice(o) {
    const pt = ST.partnerById(o.partnerId) || {};
    const supply = Math.round(o.retail / 1.1), vat = o.retail - supply;
    return APP.paper("B2B Invoice", o.no,
      '<div class="bp-parties"><div><span>From (Supplier)</span><b>' + esc(pt.company || "MEMBERSTOUR") + "</b><p>" + esc(pt.country || "Seoul, Korea") + " · 정산 " + esc(pt.currency || "KRW") + "</p></div>" +
      '<div><span>To (Buyer)</span><b>Memberstour Co., Ltd.</b><p>Korea Pass B2B Desk · Seoul</p></div></div>' +
      '<table class="bp-table"><thead><tr><th>Description</th><th class="n">Pax</th><th class="n">Unit (KRW)</th><th class="n">Amount (KRW)</th></tr></thead><tbody>' +
      "<tr><td>" + esc(o.title) + " · " + esc(APP.dLbl(o.dateISO)) + "</td><td class=\"n\">" + o.pax + '</td><td class="n">' + esc(won(Math.round(o.retail / o.pax))) + '</td><td class="n b">' + esc(won(o.retail)) + "</td></tr>" +
      "</tbody></table>" +
      '<div class="bp-sum">' +
      '<div class="bp-sum-row"><span>Subtotal (supply)</span><span>' + esc(won(supply)) + "</span></div>" +
      '<div class="bp-sum-row"><span>VAT (10%)</span><span>' + esc(won(vat)) + "</span></div>" +
      '<div class="bp-sum-row grand"><span>Total due</span><span>' + esc(won(o.retail)) + "</span></div></div>");
  }

  /* ================= SETTLEMENT (ERP) ================= */
  function fxCard() {
    return '<div class="bcard"><div class="bcard-h">' + esc(t("s_fx")) +
      '<button class="bbtn xs line" type="button" data-b="fxRefresh">' + ic("fx", 12) + esc(t("s_fx_refresh")) + "</button></div>" +
      '<div class="bfx">' + D.CURRENCIES.map(function (c) {
        return '<div class="bfx-i"><b>' + c + "</b><span>" + (ST.rate(c) === 1 ? "1" : ST.rate(c).toLocaleString("en-US", { maximumFractionDigits: 2 })) + " KRW</span></div>";
      }).join("") + "</div>" +
      '<div class="btiny">' + esc(t("s_rate_note")) + " · T/T 수수료 " + won(D.TT_FEE_KRW + D.TT_INTERMEDIARY_KRW) + " (수취 시 공제)</div></div>";
  }
  function settleRow(sv, mine) {
    const pt = ST.partnerById(sv.partnerId) || {};
    const isG = sv.kind === "global";
    const supply = Math.round(sv.amountKrw / 1.1), vat = sv.amountKrw - supply;
    const netKrw = sv.amountKrw - (sv.ttFee || 0);
    const netCur = isG ? ST.krwTo(sv.currency, netKrw) : 0;
    const docs = isG
      ? '<button class="bbtn xs line" type="button" data-b="sCommDoc" data-id="' + esc(sv.id) + '">CI</button><button class="bbtn xs line" type="button" data-b="sPayoutDoc" data-id="' + esc(sv.id) + '">Payout</button>'
      : '<button class="bbtn xs line" type="button" data-b="sTaxDoc" data-id="' + esc(sv.id) + '">' + esc(t("s_taxdoc").split(" ")[0]) + "</button>";
    return '<div class="bset-row">' +
      '<div class="bset-main"><b>' + esc(pt.company || "-") + "</b><span>" + esc(ST.ymLbl(sv.month)) + " · " + (sv.orderIds || []).length + " " + esc(t("s_orders")) + " · " + esc(isG ? "해외 · " + sv.currency : "국내 · KRW") + "</span></div>" +
      '<div class="bset-num"><span>' + esc(t("s_amount")) + "</span><b>" + esc(won(sv.amountKrw)) + "</b>" +
      (isG
        ? "<small>FX " + esc(String(ST.rate(sv.currency))) + " → " + esc(ST.money(sv.currency, netCur)) + " · T/T -" + esc(won(sv.ttFee || 0)) + "</small>"
        : "<small>공급가액 " + esc(won(supply)) + " · 부가세 " + esc(won(vat)) + "</small>") + "</div>" +
      '<div class="bset-act">' + docs + APP.statusChip("s", sv.status) +
      (sv.status !== "paid" ? '<button class="bbtn xs primary" type="button" data-b="sAdvance" data-id="' + esc(sv.id) + '">' + esc(t("s_next")) + "</button>" : "") +
      "</div></div>";
  }
  function settleAdmin() {
    const AR = db().orders.reduce(function (a, o) { return a + (["new", "confirmed", "ongoing"].indexOf(o.status) >= 0 ? o.retail : 0); }, 0);
    const AP = db().orders.reduce(function (a, o) { return a + (o.status === "done" && !o.settled ? o.wholesale : 0); }, 0);
    const rows = db().settlements.slice().sort(function (a, b) { return a.id < b.id ? 1 : -1; });
    return fxCard() +
      '<div class="bkpis">' +
      kpi(t("s_ar"), won(AR), "amber", "receivable") +
      kpi(t("s_ap"), won(AP), "violet", "payable") +
      kpi(t("s_rows"), String(rows.length), "", "all time") +
      "</div>" +
      '<div class="bcard"><div class="bcard-h">' + esc(t("nav_settle")) +
      '<button class="bbtn xs primary" type="button" data-b="sGen">' + ic("plus", 12) + esc(t("s_gen")) + "</button></div>" +
      (rows.length ? rows.map(function (sv) { return settleRow(sv); }).join("") : APP.emptyBox(t("none"))) + "</div>";
  }
  function settlePartner() {
    const p = partnerOfSession();
    if (!p) return APP.emptyBox("-");
    const rows = APP.db().settlements.filter(function (sv) { return sv.partnerId === p.id; }).sort(function (a, b) { return a.id < b.id ? 1 : -1; });
    const isG = p.kind === "global";
    return fxCard() +
      '<div class="bcard-note top">' + esc(isG ? t("s_global") : t("s_domestic")) + " · " + esc(p.currency) + "</div>" +
      '<div class="bcard"><div class="bcard-h">' + esc(t("nav_settle")) + "</div>" +
      (rows.length ? rows.map(function (sv) { return settleRow(sv, true); }).join("") : APP.emptyBox(t("none"))) + "</div>";
  }
  A.fxRefresh = function () { ST.refreshFx(); render(); };
  A.sGen = function () {
    const month = ST.ym();
    let made = 0;
    db().partners.forEach(function (pt) {
      const done = db().orders.filter(function (o) { return o.partnerId === pt.id && o.status === "done" && !o.settled; });
      if (!done.length) return;
      const amountKrw = done.reduce(function (a, o) { return a + o.wholesale; }, 0);
      db().settlements.push({
        id: ST.nextId("s"), partnerId: pt.id, kind: pt.kind, month: month,
        orderIds: done.map(function (o) { return o.id; }),
        amountKrw: amountKrw, vat: pt.kind === "global" ? 0 : Math.round(amountKrw * D.VAT / 1.1),
        currency: pt.currency, ttFee: pt.kind === "global" ? D.TT_FEE_KRW + D.TT_INTERMEDIARY_KRW : 0,
        status: "wait", docNo: ST.docNo()
      });
      done.forEach(function (o) { o.settled = true; });
      made++;
    });
    ST.save(); render();
    if (!made) alert("정산 대상 완료 오더가 없습니다. 오더를 완료 처리한 뒤 다시 시도하세요.");
  };
  A.sAdvance = function (el) {
    const sv = APP.db().settlements.filter(function (x) { return x.id === el.dataset.id; })[0];
    if (!sv) return;
    sv.status = sv.status === "wait" ? "scheduled" : "paid";
    ST.save(); render();
  };
  A.sTaxDoc = function (el) {
    const sv = APP.db().settlements.filter(function (x) { return x.id === el.dataset.id; })[0];
    const pt = sv && ST.partnerById(sv.partnerId);
    if (!sv || !pt) return;
    const supply = Math.round(sv.amountKrw / 1.1), vat = sv.amountKrw - supply;
    openDoc(APP.paper("전자세금계산서 발행 요청서", sv.docNo || ST.docNo(),
      '<div class="bp-parties"><div><span>공급자 (파트너)</span><b>' + esc(pt.company) + "</b><p>" + esc(pt.bizNo || "") + " · " + esc(pt.ceo || "") + "</p></div>" +
      '<div><span>공급받는자 (요청자)</span><b>Memberstour Co., Ltd.</b><p>플랫폼 수수료·도매 정산 대금</p></div></div>' +
      '<table class="bp-table"><thead><tr><th>작성일자</th><th>품목</th><th class="n">공급가액</th><th class="n">세액</th></tr></thead><tbody>' +
      "<tr><td>" + esc(ST.ymLbl(sv.month)) + "</td><td>여행 서비스 도매 공급 (" + esc(ST.ymLbl(sv.month)) + " 정산분)</td>" +
      '<td class="n">' + esc(won(supply)) + '</td><td class="n">' + esc(won(vat)) + "</td></tr></tbody></table>" +
      '<div class="bp-sum"><div class="bp-sum-row"><span>공급가액 합계</span><span>' + esc(won(supply)) + "</span></div>" +
      '<div class="bp-sum-row"><span>세액 합계</span><span>' + esc(won(vat)) + "</span></div>" +
      '<div class="bp-sum-row grand"><span>합계 (세액 포함)</span><span>' + esc(won(sv.amountKrw)) + "</span></div></div>" +
      "<p class=\"bp-p\">본 요청서는 " + esc(pt.company) + " 귀하로부터 " + ST.ymLbl(sv.month) + " 정산분 전자세금계산서 발행을 요청하는 서면입니다. 발행 후 24시간 이내 국세청 전자세금계산서 시스템에서 확인 가능합니다.</p>"));
  };
  A.sCommDoc = function (el) {
    const sv = APP.db().settlements.filter(function (x) { return x.id === el.dataset.id; })[0];
    const pt = sv && ST.partnerById(sv.partnerId);
    if (!sv || !pt) return;
    const amount = ST.krwTo(sv.currency, sv.amountKrw);
    openDoc(APP.paper("COMMERCIAL INVOICE", sv.docNo || ST.docNo(),
      '<div class="bp-parties"><div><span>Seller</span><b>' + esc(pt.company) + "</b><p>" + esc(pt.country) + " · " + esc(pt.swift || "-") + " / " + esc(pt.iban || "-") + "</p></div>" +
      '<div><span>Buyer</span><b>Memberstour Co., Ltd.</b><p>Seoul, Republic of Korea</p></div></div>' +
      '<table class="bp-table"><thead><tr><th>Description</th><th>Period</th><th class="n">Amount</th></tr></thead><tbody>' +
      "<tr><td>Wholesale travel services (B2B)</td><td>" + esc(ST.ymLbl(sv.month)) + '</td><td class="n b">' + esc(ST.money(sv.currency, amount)) + "</td></tr></tbody></table>" +
      '<div class="bp-sum"><div class="bp-sum-row grand"><span>Total (Incoterms: service)</span><span>' + esc(ST.money(sv.currency, amount)) + "</span></div></div>" +
      '<p class="bp-p">Payment by T/T to the seller\'s account. SWIFT: ' + esc(pt.swift || "-") + " · " + esc(pt.iban || "-") + "</p>"));
  };
  A.sPayoutDoc = function (el) {
    const sv = APP.db().settlements.filter(function (x) { return x.id === el.dataset.id; })[0];
    const pt = sv && ST.partnerById(sv.partnerId);
    if (!sv || !pt) return;
    const netKrw = sv.amountKrw - (sv.ttFee || 0);
    const net = ST.krwTo(sv.currency, netKrw);
    openDoc(APP.paper("PAYOUT STATEMENT", sv.docNo || ST.docNo(),
      '<div class="bp-parties"><div><span>Payee</span><b>' + esc(pt.company) + "</b><p>Settlement currency: " + esc(sv.currency) + "</p></div>" +
      '<div><span>Payer</span><b>Memberstour Co., Ltd.</b><p>Korea Pass B2B Desk</p></div></div>' +
      '<table class="bp-table"><tbody>' +
      "<tr><td>Period</td><td>" + esc(ST.ymLbl(sv.month)) + "</td></tr>" +
      "<tr><td>Gross partner payout</td><td>" + esc(ST.money("KRW", sv.amountKrw)) + "</td></tr>" +
      "<tr><td>FX applied (demo)</td><td>1 " + esc(sv.currency) + " = " + esc(String(ST.rate(sv.currency))) + " KRW</td></tr>" +
      "<tr><td>T/T fee deducted (incl. intermediary)</td><td>-" + esc(ST.money("KRW", sv.ttFee || 0)) + "</td></tr>" +
      "<tr><td>Status</td><td>" + esc(t(APP.ST_S[sv.status])) + "</td></tr>" +
      "</tbody></table>" +
      '<div class="bp-sum"><div class="bp-sum-row grand"><span>Net payout</span><span>' + esc(ST.money(sv.currency, net)) + "</span></div></div>"));
  };

  window.B2B_VIEWS = { products: productsAdmin, myproducts: myproducts, orders: ordersView, settle: settleAdmin, mysettle: settlePartner };

  /* ================= wire-up ================= */
  Object.assign(APP.actions, A);

  function render() { APP.render(); }
  document.addEventListener("click", function (e) {
    const el = e.target.closest("[data-b]");
    if (!el) return;
    const fn = APP.actions[el.dataset.b];
    if (typeof fn !== "function") return;
    e.preventDefault();
    fn(el, e);
  });
  document.addEventListener("input", function (e) {
    if (e.target && (e.target.dataset && (e.target.dataset.pf != null || e.target.dataset.itin != null || e.target.dataset.itind != null) || (e.target.id || "").indexOf("pf") === 0)) {
      pformSync();
    }
  });
  document.addEventListener("change", function (e) {
    if (e.target && e.target.id && e.target.id.indexOf("pf") === 0) pformSync();
  });
  document.addEventListener("koreapass-b2b-changed", render);
  window.addEventListener("storage", function (e) { if (!e || !e.key || e.key === ST.KEY) render(); });

  APP.db(); /* load + seed */
  render();
})();
