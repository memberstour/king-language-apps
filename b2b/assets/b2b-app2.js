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
  /* photos shipped with the traveller app — same origin, so the storefront can use them as-is */
  const MEDIA_PRESETS = [
    "assets/img/jeju_city.jpg", "assets/img/seongsan.jpg", "assets/img/hallasan.jpg",
    "assets/img/gyeongbokgung.jpg", "assets/img/haeundae.jpg", "assets/img/bukchon.jpg",
    "assets/img/bali.jpg", "assets/img/tokyo_shibuya.jpg"
  ];
  /* stored cover image: dataURL (uploaded) or a path relative to korea/ (preset) */
  function imgSrc(img) {
    if (!img) return "";
    return String(img).indexOf("data:") === 0 ? img : "../korea/" + img;
  }
  function emptyLive() {
    return { title: "", url: "", deal: "", status: "standby", approved: false, video: null };
  }
  function liveVideoSrc(l) {
    if (!l) return "";
    return l.videoPreview || (l.video && l.video.data) || "";
  }
  function shrinkImage(file, cb) {
    const r = new FileReader();
    r.onload = function () {
      const im = new Image();
      im.onload = function () {
        try {
          const maxW = 720;
          const scale = Math.min(1, maxW / (im.width || maxW));
          const w = Math.max(1, Math.round((im.width || maxW) * scale));
          const h = Math.max(1, Math.round((im.height || maxW) * scale));
          const cv = document.createElement("canvas");
          cv.width = w; cv.height = h;
          cv.getContext("2d").drawImage(im, 0, 0, w, h);
          let out = cv.toDataURL("image/jpeg", 0.78);
          if (out.length > 260000) out = cv.toDataURL("image/jpeg", 0.62);
          cb(out);
        } catch (e) { cb(r.result); }
      };
      im.onerror = function () { cb(r.result); };
      im.src = r.result;
    };
    r.onerror = function () { cb(""); };
    r.readAsDataURL(file);
  }
  function readVideo(file, cb) {
    const rec = { name: file.name, type: file.type, size: file.size };
    try { rec.preview = URL.createObjectURL(file); } catch (e) {}
    if (file.size <= 900 * 1024) {
      const r = new FileReader();
      r.onload = function () { rec.data = r.result; cb(rec); };
      r.onerror = function () { cb(rec); };
      r.readAsDataURL(file);
    } else { cb(rec); }
  }
  function liveOf(pr) {
    const l = pr && pr.live;
    return l && (l.title || l.url || (l.video && l.video.name) || l.status !== "standby" || l.approved) ? l : null;
  }
  function liveAiring(pr) {
    const l = liveOf(pr);
    return l && l.approved && l.status !== "standby" ? l : null;
  }
  function liveBadge(l) {
    if (!l) return "";
    if (!l.approved) return '<span class="bchip amber">⏳ ' + esc(t("live_pending")) + "</span>";
    if (l.status === "live") return '<span class="bchip red">' + esc(t("p_live_on")) + "</span>";
    if (l.status === "vod") return '<span class="bchip teal">' + esc(t("p_live_vod")) + "</span>";
    return '<span class="bchip ghost">' + esc(t("live_ready")) + "</span>";
  }
  function partnerOfSession() {
    const s = ST.session();
    return s && s.role === "partner" ? ST.partnerById(s.partnerId) : null;
  }
  function newPform(p) {
    return {
      id: null, partnerId: p ? p.id : null, channel: "domestic", category: "tour", region: "",
      days: 2, nights: 1, titleKo: "", titleEn: "", descKo: "", descEn: "", route: "", badges: "",
      itin: [{ c: "1일차", h: "", rows: [["09:30", "sg", "", ""]] }],
      stock: 20, departures: [], cost: null, wholesale: null, retail: null,
      image: "", live: null, createdAt: null
    };
  }
  function pformFromProduct(pr) {
    const itin = pr.itin && pr.itin.length ? pr.itin : [{ c: "1일차", h: "", rows: [["09:30", "sg", "", ""]] }];
    const f = {
      id: pr.id, partnerId: pr.partnerId || null, channel: pr.channel, category: pr.category,
      region: pr.region || "", days: pr.days || 1, nights: pr.nights || 0,
      titleKo: pr.titleKo || "", titleEn: pr.titleEn || "",
      descKo: pr.descKo || "", descEn: pr.descEn || "",
      route: pr.route || "", badges: (pr.badges || []).join(", "),
      itin: JSON.parse(JSON.stringify(itin.map(function (d) {
        return { c: d.c || "", h: d.h || "", rows: (d.rows || []).map(function (r) { return [r[0] || "", r[1] || "sg", r[2] || "", r[3] == null ? "" : r[3]]; }) };
      }))),
      stock: pr.stock || 20, departures: (pr.departures || []).slice(),
      cost: pr.cost, wholesale: pr.wholesale, retail: pr.retail,
      image: pr.image || "",
      live: liveOf(pr) ? JSON.parse(JSON.stringify(liveOf(pr))) : null,
      createdAt: pr.createdAt || null
    };
    return f;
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
    /* admin: listing partner ("" = HQ direct) */
    if ($("pfPartner")) f.partnerId = g("pfPartner") || null;
    /* live channel block */
    if ($("pfLiveTitle") || $("pfLiveUrl") || $("pfLiveDeal")) {
      if (!f.live) f.live = emptyLive();
      if ($("pfLiveTitle")) f.live.title = g("pfLiveTitle");
      if ($("pfLiveUrl")) f.live.url = g("pfLiveUrl");
      if ($("pfLiveDeal")) f.live.deal = g("pfLiveDeal");
    }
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
  function imageBox(f) {
    const img = f.image || "";
    return '<div class="bcard-sub">🖼 ' + esc(t("p_image")) + "</div>" +
      '<div class="bimg">' +
      '<div class="bimg-prev">' + (img
        ? '<img src="' + esc(imgSrc(img)) + '" alt="">'
        : '<span class="btiny">' + esc(t("p_image_none")) + "</span>") + "</div>" +
      '<div class="bimg-side">' +
      '<div class="bchips">' +
      '<label class="bbtn sm line up-label">' + ic("upload", 13) + esc(t("p_image_up")) + '<input type="file" accept="image/*" data-pimg="1" hidden></label>' +
      (img ? '<button class="bbtn xs ghost" type="button" data-b="pImgClear">' + ic("x", 12) + esc(t("p_image_clear")) + "</button>" : "") +
      "</div>" +
      '<div class="bimg-thumbs">' + MEDIA_PRESETS.map(function (src) {
        return '<button class="bimg-th' + (img === src ? " on" : "") + '" type="button" data-b="pImgPick" data-src="' + esc(src) + '" aria-label="' + esc(src) + '"><img src="' + esc(imgSrc(src)) + '" alt="" loading="lazy"></button>';
      }).join("") + "</div>" +
      '<div class="btiny">' + esc(t("p_image_hint")) + "</div>" +
      "</div></div>";
  }
  function liveBox(f, admin) {
    const l = f.live || emptyLive();
    const v = l.video || {};
    const vsrc = liveVideoSrc(l);
    return '<div class="bcard-sub">📡 ' + esc(t("p_live")) + "</div>" +
      '<div class="blive">' +
      '<div class="bchips">' + [["live", "p_live_on"], ["vod", "p_live_vod"], ["standby", "p_live_standby"]].map(function (k) {
        return '<button class="bpick' + ((l.status || "standby") === k[0] ? " on" : "") + '" type="button" data-b="pLiveSet" data-v="' + k[0] + '">' + esc(t(k[1])) + "</button>";
      }).join("") + "</div>" +
      '<div class="bgrid2 tight">' +
      '<label class="bfield"><span>' + esc(t("p_live_title")) + '</span><input id="pfLiveTitle" value="' + esc(l.title || "") + '" placeholder="예) 제주 동쪽 미식 라이브 특가"></label>' +
      '<label class="bfield"><span>' + esc(t("p_live_url")) + '</span><input id="pfLiveUrl" value="' + esc(l.url || "") + '" placeholder="https://youtu.be/… · https://youtube.com/shorts/…"></label>' +
      "</div>" +
      '<label class="bfield"><span>' + esc(t("p_live_deal")) + '</span><textarea id="pfLiveDeal" rows="2" placeholder="예) 라이브 한정 1인 39,000원 할인 · 예약 시 기프티콘">' + esc(l.deal || "") + "</textarea></label>" +
      '<div class="blive-vid">' +
      '<div class="bchips">' +
      '<label class="bbtn sm line up-label">' + ic("upload", 13) + esc(t("p_live_video")) + '<input type="file" accept="video/mp4,video/webm" data-pvid="1" hidden></label>' +
      (v.name ? '<span class="btiny">🎞 ' + esc(v.name) + " · " + Math.round((v.size || 0) / 1024) + "KB" + (v.data ? "" : " (미리보기만 · 저장 안 됨)") + "</span>" : '<span class="btiny">mp4 · webm</span>') +
      (v.name ? '<button class="bbtn xs ghost" type="button" data-b="pLiveVideoClear">' + ic("x", 12) + "영상 제거</button>" : "") +
      "</div>" +
      (vsrc ? '<video class="bvid" src="' + esc(vsrc) + '" controls playsinline preload="metadata"></video>' : "") +
      "</div>" +
      '<div class="btiny">' + esc(t("p_live_note")) + "</div>" +
      (admin
        ? '<button class="bbtn sm ' + (l.approved ? "primary" : "line") + '" type="button" data-b="pLiveApprove">' + esc(t(l.approved ? "p_live_approve_on" : "p_live_approve_off")) + "</button>"
        : '<div>' + liveBadge(l) + "</div>") +
      "</div>";
  }
  function productForm() {
    const s = ST.session();
    const admin = !!(s && s.role === "admin");
    const p = partnerOfSession();
    if (!admin) {
      if (!p) return '<div class="bwarn">' + ic("alert", 16) + "<span>" + esc(t("p_need_partner")) + "</span></div>";
      if (p.status !== "approved") return '<div class="bwarn">' + ic("alert", 16) + "<span>" + esc(t("p_need_partner")) + " (" + esc(t(APP.ST_P[p.status])) + ")</span></div>";
    }
    if (!APP.V.pform) APP.V.pform = newPform(p);
    const f = APP.V.pform;
    const cur = f.id ? ST.productById(f.id) : null;
    const partners = db().partners.filter(function (x) { return x.status === "approved"; });
    return '<button class="bbtn sm ghost" type="button" data-b="pCancel">' + ic("back", 14) + esc(t("p_cancel")) + "</button>" +
      '<div class="bcard"><div class="bcard-h">' + esc(f.id ? t("p_edit_product") : t("p_new_product")) + " " + (cur ? APP.statusChip("pr", cur.status) : "") + "</div>" +
      (admin
        ? '<div class="bcard-note top">' + esc(t("p_hq_note")) + "</div>" +
          '<label class="bfield"><span>' + esc(t("p_partner_sel")) + '</span><select id="pfPartner"><option value=""' + (!f.partnerId ? " selected" : "") + ">" + esc(t("p_hq_direct")) + "</option>" +
          partners.map(function (x) { return '<option value="' + esc(x.id) + '"' + (f.partnerId === x.id ? " selected" : "") + ">" + esc(x.company) + (x.kind === "global" ? " (" + esc(x.country) + ")" : "") + "</option>"; }).join("") + "</select></label>"
        : '<div class="bform-s">' + esc(t("p_review_check")) + "</div>") +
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
      imageBox(f) +
      liveBox(f, admin) +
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
      (admin
        ? '<button class="bbtn primary" type="button" data-b="pSave" data-status="approved">' + ic("check", 15) + esc(t("p_save_live")) + "</button>" +
          '<button class="bbtn sm line" type="button" data-b="pSave" data-status="pending">' + ic("clock", 14) + esc(t("p_save_pending")) + "</button>"
        : '<button class="bbtn primary" type="button" data-b="pSave">' + ic("upload", 15) + esc(f.id ? t("p_edit_resubmit") : t("p_submit")) + "</button>") +
      '<button class="bbtn sm ghost" type="button" data-b="pCancel">' + esc(t("p_cancel")) + "</button>" +
      "</div></div>";
  }
  function productRow(pr, showPartner) {
    const pt = ST.partnerById(pr.partnerId);
    const air = liveAiring(pr);
    return '<button class="brow big" type="button" data-b="selProduct" data-id="' + esc(pr.id) + '">' +
      '<span class="brow-ic' + (pr.image ? " has-img" : "") + '">' + (pr.image
        ? '<img src="' + esc(imgSrc(pr.image)) + '" alt="">'
        : esc(APP.CH_IP[pr.channel] ? APP.CH_IP[pr.channel].split(" ")[0] : "📦")) + "</span>" +
      '<span class="brow-mid"><span class="brow-t">' + esc(pr.titleKo) + (air ? ' <i class="blive-pip">' + (air.status === "live" ? "🔴 LIVE" : "🎬 VOD") + "</i>" : "") + "</span>" +
      '<span class="brow-s">' + esc(APP.catLbl(pr.category)) + " · " + esc(pr.region) + " · " + won(pr.retail) + " · " + (showPartner ? (pt ? esc(pt.company) : esc(t("p_hq"))) : esc(t(APP.ST_PR[pr.status]))) + "</span></span>" +
      APP.statusChip("pr", pr.status) + "</button>";
  }
  function productsAdmin() {
    if (APP.V.pform) return productForm();
    if (APP.V.productSel) return productDetail(ST.productById(APP.V.productSel));
    const pend = APP.db().products.filter(function (p) { return p.status === "pending"; });
    const rest = APP.db().products.filter(function (p) { return p.status !== "pending"; });
    return '<div class="bcard-note top">' + esc(t("p_review_check")) + "</div>" +
      '<div class="bbtn-row2"><button class="bbtn primary" type="button" data-b="pNew">' + ic("plus", 15) + esc(t("p_new_product")) + "</button>" +
      '<span class="btiny">' + esc(t("p_hq_note")) + "</span></div>" +
      '<div class="bcard"><div class="bcard-h">' + esc(t("pending_queue")) + " <b class=\"bbadge\">" + pend.length + "</b></div>" +
      (pend.length ? pend.map(function (p) { return productRow(p, true); }).join("") : APP.emptyBox(t("none"))) + "</div>" +
      '<div class="bcard"><div class="bcard-h">' + esc(t("all_products")) + "</div>" +
      (rest.length ? rest.map(function (p) { return productRow(p, true); }).join("") : APP.emptyBox(t("none"))) + "</div>";
  }
  function myproducts() {
    const p = partnerOfSession();
    if (!p) return '<div class="bwarn">' + ic("alert", 16) + "<span>" + esc(t("p_need_partner")) + "</span></div>";
    if (APP.V.pform) return productForm();
    if (APP.V.productSel) return productDetail(ST.productById(APP.V.productSel));
    const mine = APP.db().products.filter(function (x) { return x.partnerId === p.id; });
    return '<button class="bbtn primary" type="button" data-b="pNew">' + ic("plus", 15) + esc(t("p_new_product")) + "</button>" +
      (p.status !== "approved" ? '<div class="bwarn">' + ic("alert", 16) + "<span>" + esc(t("p_need_partner")) + "</span></div>" : "") +
      '<div class="bcard"><div class="bcard-h">' + esc(t("my_products")) + "</div>" +
      (mine.length ? mine.map(function (x) { return productRow(x, false); }).join("") : APP.emptyBox(t("none"))) + "</div>";
  }
  function productDetail(pr) {
    if (!pr) return APP.emptyBox("-");
    const s = ST.session();
    const isPartner = !!(s && s.role === "partner");
    const own = !isPartner || pr.partnerId === s.partnerId;
    const pt = ST.partnerById(pr.partnerId);
    const l = liveOf(pr);
    const v = (l && l.video) || {};
    const vsrc = liveVideoSrc(l);
    const liveCard = l
      ? '<div class="bcard"><div class="bcard-h">📡 ' + esc(t("live_channel")) + " " + liveBadge(l) + "</div>" +
        '<div class="bkv4">' +
        "<div><span>" + esc(t("p_live_title")) + "</span><b>" + esc(l.title || "-") + "</b></div>" +
        "<div><span>" + esc(t("p_live_status")) + "</span><b>" + esc(t(l.status === "live" ? "p_live_on" : l.status === "vod" ? "p_live_vod" : "p_live_standby")) + "</b></div>" +
        "<div><span>URL</span><b>" + (l.url ? '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(String(l.url).slice(0, 46)) + "</a>" : "-") + "</b></div>" +
        "<div><span>" + esc(t("p_live_deal")) + "</span><b>" + esc(l.deal || "-") + "</b></div>" +
        (v.name ? "<div><span>영상 파일</span><b>" + esc(v.name) + "</b></div>" : "") +
        "</div>" +
        (vsrc ? '<video class="bvid" src="' + esc(vsrc) + '" controls playsinline preload="metadata"></video>' : "") +
        (isPartner ? "" : '<div class="bbtn-row2">' +
          (!l.approved
            ? '<button class="bbtn sm primary" type="button" data-b="prLiveApprove" data-id="' + esc(pr.id) + '">' + ic("check", 14) + esc(t("live_approve")) + "</button>" +
              '<button class="bbtn sm ghost" type="button" data-b="prLiveReject" data-id="' + esc(pr.id) + '">' + esc(t("live_reject")) + "</button>"
            : (l.status === "standby"
              ? '<button class="bbtn sm line" type="button" data-b="prLiveStart" data-id="' + esc(pr.id) + '">' + ic("check", 14) + esc(t("live_start")) + "</button>"
              : '<button class="bbtn sm red" type="button" data-b="prLiveStop" data-id="' + esc(pr.id) + '">' + ic("x", 14) + esc(t("live_stop")) + "</button>")) +
          "</div>") +
        "</div>"
      : "";
    const adminActions = '<div class="bcard"><label class="bfield"><span>' + esc(t("review_note")) + '</span><textarea id="prNote" rows="2">' + esc(pr.note || "") + "</textarea></label>" +
      '<div class="bbtn-row3">' +
      '<button class="bbtn primary" type="button" data-b="prApprove" data-id="' + esc(pr.id) + '">' + ic("check", 15) + esc(t("approve_sell")) + "</button>" +
      '<button class="bbtn violet" type="button" data-b="prFix" data-id="' + esc(pr.id) + '">' + ic("alert", 15) + esc(t("request_fix")) + "</button>" +
      (pr.status === "approved"
        ? '<button class="bbtn red" type="button" data-b="prPause" data-id="' + esc(pr.id) + '">' + ic("x", 15) + esc(t("pause_sell")) + "</button>"
        : (pr.status === "paused" ? '<button class="bbtn teal" type="button" data-b="prResume" data-id="' + esc(pr.id) + '">' + ic("check", 15) + esc(t("resume_sell")) + "</button>"
          : '<button class="bbtn red" type="button" data-b="prReject" data-id="' + esc(pr.id) + '">' + ic("x", 15) + esc(t("decide_reject")) + "</button>")) +
      "</div></div>" +
      '<div class="bcard"><div class="bcard-h">상품 데이터 관리</div>' +
      '<div class="bbtn-row3">' +
      '<button class="bbtn line" type="button" data-b="pEdit" data-id="' + esc(pr.id) + '">✏️ ' + esc(t("edit")) + "</button>" +
      '<button class="bbtn red" type="button" data-b="prDelete" data-id="' + esc(pr.id) + '">🗑️ ' + esc(t("delete")) + "</button>" +
      "</div>" +
      '<div class="btiny">' + esc(t("p_delete_note")) + "</div></div>";
    const partnerActions = own
      ? '<div class="bcard"><div class="bcard-h">내 상품 관리 ' + APP.statusChip("pr", pr.status) + "</div>" +
        '<div class="bcard-note">' + esc(pr.status === "approved" ? "판매중 — 소비자 화면에 노출되고 있습니다. 수정하면 재승인 요청으로 넘어갑니다."
          : pr.status === "paused" ? "판매중지 — 소비자 화면에서 내려가 있습니다. 수정 후 다시 승인을 요청하세요."
          : pr.status === "rejected" ? "반려된 상품입니다. 내용을 수정해 다시 승인을 요청할 수 있습니다."
          : "본사 승인 대기 중입니다. 승인 전까지 소비자 화면에 노출되지 않습니다.") + "</div>" +
        '<div class="bbtn-row3">' +
        '<button class="bbtn primary" type="button" data-b="pEdit" data-id="' + esc(pr.id) + '">✏️ ' + esc(t("edit")) + "</button>" +
        '<button class="bbtn red" type="button" data-b="prDelete" data-id="' + esc(pr.id) + '">🗑️ ' + esc(t("delete")) + "</button>" +
        (pr.status === "approved" ? '<button class="bbtn violet" type="button" data-b="prPause" data-id="' + esc(pr.id) + '">' + ic("x", 15) + esc(t("pause_sell")) + "</button>"
          : pr.status === "paused" ? '<button class="bbtn teal" type="button" data-b="prResume" data-id="' + esc(pr.id) + '">' + ic("check", 15) + esc(t("resume_sell")) + "</button>" : "") +
        "</div>" +
        '<div class="btiny">' + esc(t("p_delete_note")) + "</div></div>"
      : '<div class="bwarn">' + ic("alert", 16) + "<span>" + esc(t("p_need_partner")) + "</span></div>";
    return '<button class="bbtn sm ghost" type="button" data-b="backList">' + ic("back", 14) + esc(t("back_list")) + "</button>" +
      '<div class="bcard"><div class="bcard-h">' + esc(pr.titleKo) + " " + APP.statusChip("pr", pr.status) + "</div>" +
      '<div class="bform-s">' + esc(pr.titleEn) + "</div>" +
      (pr.image ? '<div class="bhero"><img src="' + esc(imgSrc(pr.image)) + '" alt=""></div>' : "") +
      '<div class="bkv4">' +
      "<div><span>" + esc(t("channel")) + "</span><b>" + esc(APP.chLbl(pr.channel)) + "</b></div>" +
      "<div><span>" + esc(t("category")) + "</span><b>" + esc(APP.catLbl(pr.category)) + "</b></div>" +
      "<div><span>" + esc(t("p_region")) + "</span><b>" + esc(pr.region) + "</b></div>" +
      "<div><span>" + esc(t("partner")) + "</span><b>" + (pt ? esc(pt.company) + " " + APP.statusChip("p", pt.status) : esc(t("p_hq"))) + "</b></div>" +
      "<div><span>" + esc(t("p_cost")) + "</span><b>" + won(pr.cost) + "</b></div>" +
      "<div><span>" + esc(t("p_wholesale")) + "</span><b>" + won(pr.wholesale) + "</b></div>" +
      "<div><span>" + esc(t("p_retail")) + "</span><b>" + won(pr.retail) + "</b></div>" +
      "<div><span>" + esc(t("p_commission")) + "</span><b>" + ST.feePct(pr) + "% · " + won(pr.retail - pr.wholesale) + "</b></div>" +
      "<div><span>" + esc(t("p_stock")) + "</span><b>" + esc(pr.stock) + "</b></div>" +
      "<div><span>" + esc(t("p_departures")) + "</span><b>" + esc((pr.departures || []).map(APP.dLbl).join(" · ") || t("none")) + "</b></div>" +
      "</div></div>" +
      liveCard +
      '<div class="bcard"><div class="bcard-h">' + esc(t("p_itin")) + " (본사 검수: 호텔 · 식당 실명)</div>" +
      '<div class="bp-itin">' + pr.itin.map(function (day, i) {
        return '<div class="bitin-day ro"><div class="bitin-head"><b>' + (i + 1) + "일차</b><span>" + esc(day.c) + "</span>" + (day.h ? '<span class="bhotel">' + ic("bed", 12) + " " + esc(day.h) + "</span>" : "") + "</div>" +
          day.rows.map(function (r) {
            const meta = D.KIND_ROWS.filter(function (k) { return k[0] === r[1]; })[0];
            return '<div class="bitin-row ro"><span class="w-t">' + esc(r[0]) + "</span><span class=\"bkind\">" + esc(meta ? meta[1] : r[1]) + "</span><span>" + esc(r[2]) + "</span></div>";
          }).join("") + "</div>";
      }).join("") + "</div></div>" +
      (isPartner ? partnerActions : adminActions);
  }

  A.pNew = function () { APP.V.pform = newPform(partnerOfSession()); APP.V.productSel = null; render(); };
  A.pCancel = function () { APP.V.pform = null; render(); };
  A.selProduct = function (el) { APP.V.productSel = el.dataset.id; APP.V.pform = null; render(); };
  A.pEdit = function (el) {
    const pr = ST.productById(el.dataset.id);
    if (!pr) return;
    const s = ST.session();
    if (s && s.role === "partner" && pr.partnerId !== s.partnerId) { alert("내 상품만 수정할 수 있습니다"); return; }
    APP.V.pform = pformFromProduct(pr);
    APP.V.productSel = null;
    render();
  };
  A.prDelete = function (el) {
    const pr = ST.productById(el.dataset.id);
    if (!pr) return;
    const s = ST.session();
    if (s && s.role === "partner" && pr.partnerId !== s.partnerId) { alert("내 상품만 삭제할 수 있습니다"); return; }
    if (!confirm("「" + pr.titleKo + "」 상품을 완전히 삭제합니까?\n삭제하면 소비자 화면에서도 즉시 사라지며 복구할 수 없습니다.")) return;
    const i = db().products.findIndex(function (x) { return x.id === pr.id; });
    if (i >= 0) db().products.splice(i, 1);
    APP.V.productSel = null;
    APP.V.pform = null;
    ST.save();
    render();
  };
  A.pImgPick = function (el) { pformSync(); APP.V.pform.image = el.dataset.src || ""; render(); };
  A.pImgClear = function () { pformSync(); APP.V.pform.image = ""; render(); };
  A.pLiveSet = function (el) {
    pformSync();
    const f = APP.V.pform;
    if (!f.live) f.live = emptyLive();
    f.live.status = el.dataset.v || "standby";
    render();
  };
  A.pLiveVideoClear = function () {
    pformSync();
    const f = APP.V.pform;
    if (f.live) { f.live.video = null; f.live.videoPreview = null; }
    render();
  };
  A.pLiveApprove = function () {
    pformSync();
    const f = APP.V.pform;
    if (!f) return;
    if (!f.live || !(f.live.title || f.live.url || (f.live.video && f.live.video.name))) { alert("라이브 제목이나 영상 URL을 먼저 입력하세요"); return; }
    f.live.approved = !f.live.approved;
    render();
  };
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
  A.pSave = function (el) {
    pformSync();
    const f = APP.V.pform;
    const s = ST.session();
    const admin = !!(s && s.role === "admin");
    const p = partnerOfSession();
    if (!admin && (!p || p.status !== "approved")) { alert(t("p_need_partner")); return; }
    if (!f.titleKo || !f.region || !f.retail || !f.wholesale || !f.cost) { alert("필수: 제목(한국어) · 지역 · 원가 · 도매가 · 소비자가"); return; }
    if (f.wholesale > f.retail) { alert("도매가가 소비자가보다 큽니다"); return; }
    const prev = f.id ? ST.productById(f.id) : null;
    let partnerId = admin ? (f.partnerId || null) : p.id;
    let status = admin ? ((el && el.dataset && el.dataset.status) || (prev ? prev.status : "pending")) : "pending";
    if (partnerId) {
      const pt = ST.partnerById(partnerId);
      if (!pt) { alert("선택한 파트너를 찾을 수 없습니다"); return; }
      if (status === "approved" && pt.status !== "approved") {
        alert(pt.company + " 파트너가 아직 승인 상태가 아닙니다. 승인대기로 저장합니다.");
        status = "pending";
      }
    }
    if (status === "approved" && partnerId === null) {
      /* HQ direct listing — allowed */
    }
    /* live channel: only keep it when something was entered */
    let live = null;
    if (f.live) {
      const l = f.live;
      const hasContent = !!(l.title || l.url || (l.video && l.video.name) || l.deal || l.approved);
      if (hasContent) {
        if (l.status !== "standby" && !l.title) { alert("라이브 방송 제목을 입력하세요"); return; }
        if (l.status !== "standby" && !l.url && !(l.video && l.video.name)) { alert("라이브/영상 URL 또는 영상 파일을 첨부하세요"); return; }
        live = {
          title: l.title || "", url: l.url || "", deal: l.deal || "",
          status: l.status || "standby", approved: !!l.approved,
          video: l.video ? { name: l.video.name, type: l.video.type, size: l.video.size, data: l.video.data || null } : null,
          updatedAt: Date.now()
        };
      }
    }
    const rec = {
      id: f.id || ST.nextId("pr"), partnerId: partnerId, channel: f.channel, category: f.category,
      region: f.region, days: f.days || 1, nights: f.nights || 0,
      titleKo: f.titleKo, titleEn: f.titleEn || f.titleKo, descKo: f.descKo || "", descEn: f.descEn || "",
      route: f.route || "", badges: (f.badges || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean),
      itin: JSON.parse(JSON.stringify(f.itin)), stock: f.stock || 20, departures: f.departures.slice(),
      cost: f.cost, wholesale: f.wholesale, retail: f.retail,
      image: f.image || "", live: live,
      status: status, note: prev ? (prev.note || "") : "",
      createdAt: f.id ? (f.createdAt || (prev && prev.createdAt) || Date.now()) : Date.now()
    };
    /* a partner changing broadcast content has to be re-approved by HQ */
    if (!admin && live && prev && prev.live) {
      const sig = function (x) { return [x.title, x.url, x.deal, x.status, (x.video && x.video.name) || ""].join("|"); };
      if (sig(prev.live) !== sig(live)) rec.live.approved = false;
    }
    if (admin && rec.status === "approved" && rec.live && rec.live.status !== "standby" && !prev) rec.reviewedAt = Date.now();
    const i = db().products.findIndex(function (x) { return x.id === rec.id; });
    if (i >= 0) db().products[i] = rec; else db().products.unshift(rec);
    APP.V.pform = null;
    if (admin && APP.V.view === "products") APP.V.productSel = rec.id;
    ST.save();
    render();
    if (admin && status === "approved") alert("상품을 「판매중」으로 저장했습니다. 소비자 화면에 즉시 노출됩니다." + (rec.live && rec.live.status !== "standby" ? (rec.live.approved ? "\n라이브 채널도 함께 송출 중입니다." : "\n라이브는 「라이브 채널」 탭에서 승인하면 송출됩니다.") : ""));
    else if (admin) alert("상품을 「승인대기」로 저장했습니다.");
    else alert(prev ? "수정 내용을 저장하고 재승인을 요청했습니다. 본사 승인 후 소비자 화면에 반영됩니다." : "상품이 등록되어 승인대기 큐에 들어갔습니다. 본사 최종 승인 후 소비자 화면에 노출됩니다.");
  };
  /* ---- live channel control (admin / partner) ---- */
  function liveTarget(id) {
    const pr = ST.productById(id);
    if (!pr || !liveOf(pr)) return null;
    return pr;
  }
  A.prLiveApprove = function (el) {
    const pr = liveTarget(el.dataset.id); if (!pr) return;
    pr.live.approved = true; pr.live.approvedAt = Date.now();
    ST.save(); render();
  };
  A.prLiveReject = function (el) {
    const pr = liveTarget(el.dataset.id); if (!pr) return;
    pr.live.approved = false; pr.live.rejectedAt = Date.now();
    ST.save(); render();
  };
  A.prLiveStop = function (el) {
    const pr = liveTarget(el.dataset.id); if (!pr) return;
    pr.live.status = "standby";
    ST.save(); render();
  };
  A.prLiveStart = function (el) {
    const pr = liveTarget(el.dataset.id); if (!pr) return;
    if (pr.live.url || (pr.live.video && pr.live.video.name) || pr.live.title) {
      pr.live.status = "live";
      ST.save(); render();
    }
  };
  function prNote(id) {
    const pr = ST.productById(id);
    const note = document.getElementById("prNote");
    if (pr && note) pr.note = note.value;
  }
  A.prApprove = function (el) {
    const pr = ST.productById(el.dataset.id);
    if (!pr) return;
    const pt = pr.partnerId ? ST.partnerById(pr.partnerId) : null;
    if (pr.partnerId && (!pt || pt.status !== "approved")) { alert("파트너가 승인 상태가 아니므로 상품을 판매할 수 없습니다"); return; }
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
  /* the OMS shows marketplace orders and B2E corporate closed-mall bookings together */
  function corpOrdersSorted() {
    return (APP.db().corpOrders || []).slice().sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
  }
  function findOrder(id) {
    const d = APP.db();
    return d.orders.filter(function (x) { return x.id === id; })[0] ||
      (d.corpOrders || []).filter(function (x) { return x.id === id; })[0] || null;
  }
  /* ---------- 🔔 알림 · 예약금 입금 확인 (OMS ↔ 알림 센터 연동) ---------- */
  function notifyApi() { return window.B2B_NOTIFY || null; }
  function depositBlock(o) {
    const N = notifyApi();
    if (!N) return "";
    const dep = o.deposit;
    if (o.status === "canceled") {
      return (dep && dep.paid)
        ? '<div class="bnt-dep paid" data-dep="refund"><div class="bnt-dep-h"><span class="bchip red">💳 예약금 입금 후 취소 · 환불</span><b>' + won(dep.amount) + '</b><span>입금자 ' + esc(dep.payer) + ' · 환불 규정에 따라 반환 처리</span></div></div>'
        : "";
    }
    if (dep && dep.paid) {
      const total = N.orderTotal(o);
      return '<div class="bnt-dep paid" data-dep="paid"><div class="bnt-dep-h"><span class="bchip green">💳 예약금 입금 완료</span><b>' + won(dep.amount) + '</b>' +
        '<span>입금자 ' + esc(dep.payer) + ' · 잔금기한 ' + esc(APP.dLbl(dep.dueISO)) + ' · 잔금 ' + won(Math.max(0, total - dep.amount)) + '</span></div>' +
        '<div class="btiny">예약금 입금 확인 알림이 고객·판매사·파트너사에게 자동 발송되어 발송 로그에 적재되었습니다.</div></div>';
    }
    const defAmt = N.defaultDeposit(o), defPayer = N.custName(o), defDue = N.defaultDue(o);
    return '<div class="bnt-dep" data-dep="pending"><div class="bnt-dep-h"><span class="bchip amber">💳 예약금 입금 대기</span>' +
      '<span class="btiny">금액·입금자·잔금일을 지정하고 「💳 예약금 입금 확인」을 누르면 3종 알림이 즉시 발송됩니다.</span></div>' +
      '<div class="bnt-dep-f">' +
      '<label class="bfield"><span>예약금 (₩)</span><input id="od_' + esc(o.id) + '_amt" type="number" min="0" step="1000" value="' + defAmt + '"></label>' +
      '<label class="bfield"><span>입금자</span><input id="od_' + esc(o.id) + '_payer" value="' + esc(defPayer) + '"></label>' +
      '<label class="bfield"><span>잔금기한</span><input id="od_' + esc(o.id) + '_due" type="date" value="' + esc(defDue) + '"></label>' +
      '<button class="bbtn sm primary bnt-dep-btn" type="button" data-b="oDeposit" data-id="' + esc(o.id) + '">💳 예약금 입금 확인</button>' +
      '</div></div>';
  }
  function fireOrderNotify(trigger, o, extra) {
    const N = notifyApi();
    if (!N) return null;
    const opts = Object.assign({ source: "oms" }, extra || {});
    const res = N.fire(trigger, o, opts);
    o.notified = o.notified || {};
    o.notified[trigger] = Date.now();
    return res;
  }
  function afterOrderNotify(res, label) {
    if (!res || !res.items.length || !window.B2B_NOTIFY_UI) return;
    window.B2B_NOTIFY_UI.setLastGroup(res.groupId);
    window.B2B_NOTIFY_UI.UI.previewGroup = res.groupId;
    window.B2B_NOTIFY_UI.toast("🔔 " + esc(label) + " 알림 <b>" + res.items.length + "건</b> 자동 발송 — 발송 로그 적재 완료" +
      '<button class="bbtn xs line" type="button" data-b="nToastOpen" data-g="' + esc(res.groupId) + '">미리보기</button>');
    setTimeout(function () {
      const p = document.getElementById("bntOmsPanel");
      if (p && p.scrollIntoView) { try { p.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {} }
    }, 60);
  }

  function ordersView() {
    const s = ST.session();
    if (s.role === "partner") {
      const plist = APP.db().orders.filter(function (o) { return o.partnerId === s.partnerId; });
      if (!plist.length) return APP.emptyBox(t("no_orders"));
      return plist.slice().reverse().map(function (o) { return orderCard(o); }).join("");
    }
    const list = APP.db().orders.slice().reverse().concat(corpOrdersSorted());
    if (!list.length) return APP.emptyBox(t("no_orders"));
    const panel = window.B2B_NOTIFY_UI ? window.B2B_NOTIFY_UI.omsPanel() : "";
    return panel + list.map(function (o) { return o.corpId ? corpOrderCard(o) : orderCard(o); }).join("");
  }
  function corpOrderCard(o) {
    const CORP = window.B2B_CORP;
    const c = ST.corpById(o.corpId);
    const next = { new: "confirmed", confirmed: "ongoing", ongoing: "done" }[o.status];
    const apLbl = CORP ? CORP.approvalLabel(o) : (o.approval || "-");
    const apTone = CORP ? CORP.approvalTone(o) : "ghost";
    return '<div class="bcard border bc-oms-card" data-order="' + esc(o.id) + '" style="--cc:' + esc((c && c.color) || "#0B1B3B") + '">' +
      '<div class="bcard-h">' + esc(o.title) + APP.statusChip("o", o.status) +
      '<span class="bchip ' + apTone + '">' + esc(apLbl) + '</span>' +
      '<span class="bchip ghost">' + esc(o.no) + "</span></div>" +
      '<div class="bkv4">' +
      "<div><span>" + esc(t("o_customer")) + "</span><b>" + esc(o.employee) + " · " + esc(o.dept) + (o.employeeId ? " (" + esc(o.employeeId) + ")" : "") + " · " + o.pax + "인</b></div>" +
      "<div><span>이용일</span><b>" + esc(APP.dLbl(o.dateISO)) + "</b></div>" +
      "<div><span>기업 폐쇄몰</span><b>" + esc(c ? c.name : o.corpId) + "</b></div>" +
      "<div><span>결제수단</span><b>" + esc((CORP && CORP.PAY_LBL[o.payment]) || o.payment || "-") + "</b></div>" +
      "<div><span>" + esc(t("o_requests")) + "</span><b>" + esc(o.requests || "-") + "</b></div>" +
      "<div><span>품목</span><b>" + esc(o.subtitle || "-") + "</b></div>" +
      "<div><span>수량 · 단가</span><b>" + o.units + " × " + won(o.unitPrice) + "</b></div>" +
      "<div><span>" + esc(t("total")) + "</span><b>" + won(o.total) + "</b></div>" +
      "</div>" +
      depositBlock(o) +
      ((o.flags && o.flags.length) ? '<div class="bc-flags">' + o.flags.map(function (f) { return '<span class="bc-flag">⚠️ ' + esc(f.msg) + "</span>"; }).join("") + "</div>" : "") +
      '<div class="bbtn-row4">' +
      (next ? '<button class="bbtn primary" type="button" data-b="oAdvance" data-id="' + esc(o.id) + '">' + ic("check", 14) + esc(t(APP.ST_O[next])) + "</button>" : "") +
      '<button class="bbtn sm line" type="button" data-b="oVoucher" data-id="' + esc(o.id) + '">' + ic("qr", 14) + esc(t("o_voucher")) + "</button>" +
      (["confirmed", "ongoing"].indexOf(o.status) >= 0 ? '<button class="bbtn sm line" type="button" data-b="oRemind" data-id="' + esc(o.id) + '">⏰ D-1 리마인드</button>' : "") +
      (["new", "confirmed", "ongoing"].indexOf(o.status) >= 0 ? '<button class="bbtn sm red" type="button" data-b="oCancel" data-id="' + esc(o.id) + '">' + esc(t("o_cancel")) + "</button>" : "") +
      "</div></div>";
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
      "<div><span>" + esc(t("channel")) + "</span><b>" + esc(APP.chLbl(o.channel)) + " · " + esc(o.source === "app" ? t("o_from_app") : o.source === "whitelabel" ? t("o_whitelabel_src") : t("o_manual")) + "</b></div>" +
      "<div><span>" + esc(t("partner")) + "</span><b>" + esc(pt ? pt.company : "-") + "</b></div>" +
      "<div><span>" + esc(t("o_passport")) + "</span><b>" + esc(o.passport || "-") + "</b></div>" +
      "<div><span>" + esc(t("o_flight")) + "</span><b>" + esc(o.flight || "-") + "</b></div>" +
      "<div><span>" + esc(t("o_requests")) + "</span><b>" + esc(o.requests || "-") + "</b></div>" +
      "<div><span>" + esc(t("p_wholesale")) + "</span><b>" + won(o.wholesale) + "</b></div>" +
      "</div>" +
      (o.margin != null
        ? '<div class="bwl-break">' +
          '<div><span>고객 결제가 (내 판매가)</span><b>' + won(o.retail) + '</b></div>' +
          '<div><span>본사 공급가 (정산)</span><b>' + won(o.wholesale) + '</b></div>' +
          '<div><span>파트너 마진 (수익)</span><b class="teal">' + won(o.margin) + '</b></div>' +
          '<div><span>판매 스토어</span><b>' + esc(o.store || '-') + '</b></div>' +
          '</div>'
        : '') +
      depositBlock(o) +
      '<div class="bassign">' +
      '<label class="bfield"><span>' + esc(t("o_driver")) + '</span><input id="od_' + esc(o.id) + '_d" value="' + esc(o.driver || "") + '" placeholder="예) 김기사 (발렌 22가 7182)"></label>' +
      '<label class="bfield"><span>' + esc(t("o_guide")) + '</span><input id="od_' + esc(o.id) + '_g" value="' + esc(o.guide || "") + '" placeholder="예) 정가이드 (영어)"></label>' +
      '<button class="bbtn sm line" type="button" data-b="oAssign" data-id="' + esc(o.id) + '">배정 저장</button></div>' +
      '<div class="bbtn-row4">' +
      (next ? '<button class="bbtn primary" type="button" data-b="oAdvance" data-id="' + esc(o.id) + '">' + ic("check", 14) + esc(t(APP.ST_O[next])) + "</button>" : "") +
      '<button class="bbtn sm line" type="button" data-b="oVoucher" data-id="' + esc(o.id) + '">' + ic("qr", 14) + esc(t("o_voucher")) + "</button>" +
      '<button class="bbtn sm line" type="button" data-b="oInvoice" data-id="' + esc(o.id) + '">' + ic("doc", 14) + esc(t("o_invoice")) + "</button>" +
      (["confirmed", "ongoing"].indexOf(o.status) >= 0 ? '<button class="bbtn sm line" type="button" data-b="oRemind" data-id="' + esc(o.id) + '">⏰ D-1 리마인드</button>' : "") +
      (["new", "confirmed", "ongoing"].indexOf(o.status) >= 0 ? '<button class="bbtn sm red" type="button" data-b="oCancel" data-id="' + esc(o.id) + '">' + esc(t("o_cancel")) + "</button>" : "") +
      "</div></div>";
  }
  A.selOrder = function (el) { APP.V.view = "orders"; render(); setTimeout(function () { const c = document.getElementById("bcontent"); if (c) { const card = c.querySelector('[data-b="oVoucher"][data-id="' + el.dataset.id + '"]'); if (card && card.scrollIntoView) card.scrollIntoView({ block: "center" }); } }, 30); };
  A.oAssign = function (el) {
    const o = findOrder(el.dataset.id);
    if (!o) return;
    const d = document.getElementById("od_" + o.id + "_d"), g = document.getElementById("od_" + o.id + "_g");
    if (d) o.driver = d.value; if (g) o.guide = g.value;
    ST.save(); render();
  };
  A.oAdvance = function (el) {
    const o = findOrder(el.dataset.id);
    if (!o) return;
    const next = { new: "confirmed", confirmed: "ongoing", ongoing: "done" }[o.status];
    if (!next) return;
    o.status = next;
    /* ③ 최종 확정: new → confirmed 전환 시 고객(확정 바우처)·파트너사(정산 예정) 알림 자동 발송 */
    let res = null;
    if (next === "confirmed" && !(o.notified && o.notified.confirmed)) res = fireOrderNotify("confirmed", o);
    ST.save();
    if (res) afterOrderNotify(res, "최종 확정");
    render();
  };
  A.oDeposit = function (el) {
    const o = findOrder(el.dataset.id);
    if (!o) return;
    if (o.deposit && o.deposit.paid) return;
    const N = notifyApi();
    const amtEl = document.getElementById("od_" + o.id + "_amt");
    const payerEl = document.getElementById("od_" + o.id + "_payer");
    const dueEl = document.getElementById("od_" + o.id + "_due");
    const total = N ? N.orderTotal(o) : (o.retail != null ? o.retail : (o.total || 0));
    let amount = amtEl ? Number(String(amtEl.value).replace(/[^0-9.]/g, "")) : 0;
    if (!(amount > 0)) amount = N ? N.defaultDeposit(o) : Math.round(total * 0.1);
    const payer = (payerEl && String(payerEl.value).trim()) || (N ? N.custName(o) : (o.customer || "-"));
    const dueISO = (dueEl && dueEl.value) || (N ? N.defaultDue(o) : ST.iso(3));
    o.deposit = { paid: true, amount: amount, payer: payer, paidAt: Date.now(), dueISO: dueISO };
    /* ② 예약금 입금 확인 → 고객(영수증·잔금기한) + 판매사(수배/출발 준비 개시) + 파트너사(마진/커미션 확정 대기) */
    let res = null;
    if (N) res = fireOrderNotify("deposit", o, { deposit: o.deposit });
    if (res && window.B2B_NOTIFY_UI) {
      window.B2B_NOTIFY_UI.UI.lastGroup = res.groupId;
      window.B2B_NOTIFY_UI.UI.previewGroup = res.groupId;
    }
    ST.save();
    if (res) afterOrderNotify(res, "예약금 입금 확인");
    render();
  };
  A.oRemind = function (el) {
    const o = findOrder(el.dataset.id);
    if (!o) return;
    /* ④ 출발 1일 전 리마인드 → 고객(집합 장소·담당/가이드) + 판매사(최종 인원·특이사항 재확인) */
    const res = fireOrderNotify("remind", o);
    ST.save();
    if (res) afterOrderNotify(res, "출발 1일 전 리마인드");
    render();
  };
  A.oCancel = function (el) {
    const o = findOrder(el.dataset.id);
    if (!o) return;
    if (!confirm("이 오더를 취소·환불 처리합니까?")) return;
    o.status = "canceled"; o.refund = o.retail != null ? o.retail : (o.total || 0);
    /* ⑤ 취소 · 환불 → 고객(환불 규정·예약금 반환) + 판매사/파트너사(취소 통보) */
    let res = null;
    if (!(o.notified && o.notified.canceled)) res = fireOrderNotify("canceled", o);
    ST.save();
    if (res) afterOrderNotify(res, "취소 · 환불");
    render();
  };
  A.oVoucher = function (el) {
    const o = findOrder(el.dataset.id);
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
    const o = findOrder(el.dataset.id);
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
    const wlRow = !!sv.marginKrw;
    return '<div class="bset-row">' +
      '<div class="bset-main"><b>' + esc(pt.company || "-") + (wlRow ? ' <span class="bchip coral">화이트라벨</span>' : "") + "</b><span>" + esc(ST.ymLbl(sv.month)) + " · " + (sv.orderIds || []).length + " " + esc(t("s_orders")) + " · " + esc(isG ? "해외 · " + sv.currency : "국내 · KRW") + "</span></div>" +
      '<div class="bset-num"><span>' + esc(wlRow ? "본사 공급가 (정산)" : t("s_amount")) + "</span><b>" + esc(won(sv.amountKrw)) + "</b>" +
      (wlRow
        ? '<small class="bset-wl">파트너 마진 (수익) ' + esc(won(sv.marginKrw)) + (sv.grossKrw ? " · 고객 결제 " + esc(won(sv.grossKrw)) : "") + "</small>"
        : (isG
          ? "<small>FX " + esc(String(ST.rate(sv.currency))) + " → " + esc(ST.money(sv.currency, netCur)) + " · T/T -" + esc(won(sv.ttFee || 0)) + "</small>"
          : "<small>공급가액 " + esc(won(supply)) + " · 부가세 " + esc(won(vat)) + "</small>")) + "</div>" +
      '<div class="bset-act">' + docs + APP.statusChip("s", sv.status) +
      (sv.status !== "paid" ? '<button class="bbtn xs primary" type="button" data-b="sAdvance" data-id="' + esc(sv.id) + '">' + esc(t("s_next")) + "</button>" : "") +
      "</div></div>";
  }
  function settleAdmin() {
    const AR = db().orders.reduce(function (a, o) { return a + (["new", "confirmed", "ongoing"].indexOf(o.status) >= 0 ? o.retail : 0); }, 0);
    const AP = db().orders.reduce(function (a, o) { return a + (o.status === "done" && !o.settled ? o.wholesale : 0); }, 0);
    const rows = db().settlements.slice().sort(function (a, b) { return a.id < b.id ? 1 : -1; });
    const wl = db().orders.filter(function (o) { return o.source === "whitelabel" && o.status !== "canceled"; });
    const wlSupply = wl.reduce(function (a, o) { return a + (Number(o.wholesale) || 0); }, 0);
    const wlMargin = wl.reduce(function (a, o) { return a + (Number(o.margin) || 0); }, 0);
    return fxCard() +
      '<div class="bkpis">' +
      kpi(t("s_ar"), won(AR), "amber", "receivable") +
      kpi(t("s_ap"), won(AP), "violet", "payable") +
      kpi(t("s_rows"), String(rows.length), "", "all time") +
      "</div>" +
      '<div class="bkpis two">' +
      kpi(t("sup_settle_supply"), won(wlSupply), "teal", wl.length + " 화이트라벨 오더") +
      kpi(t("sup_settle_margin"), won(wlMargin), "coral", "파트너 수익분 · 분리 집계") +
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
    const wl = APP.db().orders.filter(function (o) { return o.partnerId === p.id && o.source === "whitelabel" && o.status !== "canceled"; });
    const wlSupply = wl.reduce(function (a, o) { return a + (Number(o.wholesale) || 0); }, 0);
    const wlMargin = wl.reduce(function (a, o) { return a + (Number(o.margin) || 0); }, 0);
    return fxCard() +
      '<div class="bcard-note top">' + esc(isG ? t("s_global") : t("s_domestic")) + " · " + esc(p.currency) + "</div>" +
      '<div class="bkpis two">' +
      kpi(t("sup_settle_supply"), won(wlSupply), "teal", wl.length + " 화이트라벨 오더") +
      kpi(t("sup_settle_margin"), won(wlMargin), "coral", "내 수익분 · 분리 집계") +
      "</div>" +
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
      const marginKrw = done.reduce(function (a, o) { return a + (Number(o.margin) || 0); }, 0);
      const grossKrw = done.reduce(function (a, o) { return a + (Number(o.retail) || 0); }, 0);
      db().settlements.push({
        id: ST.nextId("s"), partnerId: pt.id, kind: pt.kind, month: month,
        orderIds: done.map(function (o) { return o.id; }),
        amountKrw: amountKrw, vat: pt.kind === "global" ? 0 : Math.round(amountKrw * D.VAT / 1.1),
        marginKrw: marginKrw, grossKrw: grossKrw,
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

  /* ================= LIVE CHANNEL (방송 관리) ================= */
  function liveRow(pr, admin) {
    const pt = ST.partnerById(pr.partnerId);
    const l = pr.live || {};
    const v = l.video || {};
    const air = l.approved && l.status !== "standby";
    const acts = [];
    if (admin && !l.approved) {
      acts.push('<button class="bbtn xs primary" type="button" data-b="prLiveApprove" data-id="' + esc(pr.id) + '">' + ic("check", 12) + esc(t("live_approve")) + "</button>");
      acts.push('<button class="bbtn xs ghost" type="button" data-b="prLiveReject" data-id="' + esc(pr.id) + '">' + esc(t("live_reject")) + "</button>");
    }
    if (air) acts.push('<button class="bbtn xs red" type="button" data-b="prLiveStop" data-id="' + esc(pr.id) + '">' + ic("x", 12) + esc(t("live_stop")) + "</button>");
    else if (l.approved) acts.push('<button class="bbtn xs line" type="button" data-b="prLiveStart" data-id="' + esc(pr.id) + '">' + ic("check", 12) + esc(t("live_start")) + "</button>");
    acts.push('<button class="bbtn xs line" type="button" data-b="pEdit" data-id="' + esc(pr.id) + '">✏️ ' + esc(t("edit")) + "</button>");
    const vsrc = liveVideoSrc(l);
    return '<div class="blive-row">' +
      '<div class="blive-thumb">' + (pr.image
        ? '<img src="' + esc(imgSrc(pr.image)) + '" alt="">'
        : '<span>📡</span>') + (air ? '<i class="blive-live-tag">' + (l.status === "live" ? "🔴 LIVE" : "VOD") + "</i>" : "") + "</div>" +
      '<div class="blive-info">' +
      '<div class="blive-row-h"><b>' + esc(l.title || pr.titleKo) + "</b>" + liveBadge(l) + "</div>" +
      '<div class="btiny">' + esc(pr.titleKo) + " · " + (pt ? esc(pt.company) : esc(t("p_hq"))) + " · " + esc(APP.chLbl(pr.channel)) + " · " + won(pr.retail) + "</div>" +
      (l.deal ? '<div class="blive-deal">🎁 ' + esc(l.deal) + "</div>" : "") +
      (l.url ? '<div class="btiny blive-url">🔗 ' + esc(l.url) + "</div>" : "") +
      (v.name ? '<div class="btiny">🎞 ' + esc(v.name) + " · " + Math.round((v.size || 0) / 1024) + "KB</div>" : "") +
      (vsrc ? '<video class="bvid sm" src="' + esc(vsrc) + '" controls playsinline preload="metadata"></video>' : "") +
      '<div class="bbtn-row2">' + acts.join("") + "</div>" +
      "</div></div>";
  }
  function livesView(admin) {
    if (APP.V.pform) return productForm();
    const p = partnerOfSession();
    if (!admin && !p) return '<div class="bwarn">' + ic("alert", 16) + "<span>" + esc(t("p_need_partner")) + "</span></div>";
    const base = db().products.filter(function (x) { return admin || x.partnerId === p.id; });
    const withLive = base.filter(function (x) { return liveOf(x); });
    const pend = withLive.filter(function (x) { return !x.live.approved; });
    const air = withLive.filter(function (x) { return x.live.approved && x.live.status !== "standby"; });
    const idle = withLive.filter(function (x) { return x.live.approved && x.live.status === "standby"; });
    const attachable = base.filter(function (x) { return !liveOf(x) && x.status !== "rejected"; });
    return '<div class="bcard-note top">' + esc(t("p_live_note")) + "</div>" +
      '<div class="bkpis">' +
      kpi(t("live_onair"), String(air.length), air.length ? "coral" : "", air.length ? "LIVE 중계" : "") +
      kpi(t("live_ready"), String(idle.length), idle.length ? "teal" : "", idle.length ? "승인 후 대기" : "") +
      kpi(t("live_pending"), String(pend.length), pend.length ? "amber" : "", pend.length ? "본사 승인 필요" : "") +
      "</div>" +
      (air.length ? '<div class="bcard"><div class="bcard-h">🔴 ' + esc(t("live_onair")) + ' <b class="bbadge">' + air.length + "</b>" +
        '<a class="bbtn xs line blive-open" href="../korea/" target="_blank" rel="noopener">↗ ' + esc(t("consumer_link")) + "</a></div>" +
        air.map(function (x) { return liveRow(x, admin); }).join("") + "</div>" : "") +
      (pend.length ? '<div class="bcard"><div class="bcard-h">⏳ ' + esc(t("live_pending")) + ' <b class="bbadge">' + pend.length + "</b></div>" +
        pend.map(function (x) { return liveRow(x, admin); }).join("") + "</div>" : "") +
      (idle.length ? '<div class="bcard"><div class="bcard-h">⏸ ' + esc(t("live_ready")) + "</div>" +
        idle.map(function (x) { return liveRow(x, admin); }).join("") + "</div>" : "") +
      (!withLive.length ? '<div class="bcard">' + APP.emptyBox(t("live_none")) + "</div>" : "") +
      '<div class="bcard"><div class="bcard-h">' + esc(t("live_attach_title")) + "</div>" +
      (attachable.length ? attachable.map(function (x) {
        return '<div class="brow"><span class="brow-mid"><span class="brow-t">' + esc(x.titleKo) + "</span>" +
          '<span class="brow-s">' + esc(APP.catLbl(x.category)) + " · " + esc(x.region) + " · " + esc(t(APP.ST_PR[x.status])) + "</span></span>" +
          '<button class="bbtn xs primary" type="button" data-b="pEdit" data-id="' + esc(x.id) + '">📡 ' + esc(t("live_attach")) + "</button></div>";
      }).join("") : APP.emptyBox(t("none"))) + "</div>" +
      '<div class="bbtn-row2"><button class="bbtn primary" type="button" data-b="pNew">' + ic("plus", 15) + esc(t("p_new_product")) + "</button></div>";
  }
  function livesAdmin() { return livesView(true); }
  function livesPartner() { return livesView(false); }

  window.B2B_VIEWS = { products: productsAdmin, myproducts: myproducts, lives: livesAdmin, mylive: livesPartner, orders: ordersView, settle: settleAdmin, mysettle: settlePartner };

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
  /* cover image upload (resized to 720px before it is stored) */
  document.addEventListener("change", function (e) {
    const el = e.target;
    if (!el || !el.dataset || el.dataset.pimg == null) return;
    const file = el.files && el.files[0];
    if (!file) return;
    pformSync();
    shrinkImage(file, function (dataUrl) {
      if (!APP.V.pform) return;
      if (!dataUrl) { alert("이미지를 읽을 수 없습니다"); return; }
      APP.V.pform.image = dataUrl;
      render();
    });
  });
  /* live video upload (mp4 / webm preview) */
  document.addEventListener("change", function (e) {
    const el = e.target;
    if (!el || !el.dataset || el.dataset.pvid == null) return;
    const file = el.files && el.files[0];
    if (!file) return;
    pformSync();
    readVideo(file, function (rec) {
      if (!APP.V.pform) return;
      const f = APP.V.pform;
      if (!f.live) f.live = emptyLive();
      f.live.video = { name: rec.name, type: rec.type, size: rec.size, data: rec.data || null };
      f.live.videoPreview = rec.preview || null;
      if (f.live.status === "standby") f.live.status = "live";
      if (!f.live.title) f.live.title = f.titleKo ? f.titleKo + " 라이브" : "";
      render();
    });
  });
  document.addEventListener("koreapass-b2b-changed", render);
  window.addEventListener("storage", function (e) { if (!e || !e.key || e.key === ST.KEY) { ST.reload(); render(); } });

  APP.db(); /* load + seed */
  render();
})();
