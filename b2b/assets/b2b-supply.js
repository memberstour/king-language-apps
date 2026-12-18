/* Korea Pass B2B — 무재고 공급 · 오토링크 (zero-stock supply, margin simulator, white-label link).
   Partner view: sourcing catalog, one-click auto-link, margin editor + simulator, white-label brand & link.
   Admin view: partner white-label stores overview + catalog linkage. Registered into B2B_VIEWS.supply. */
(function () {
  "use strict";
  const APP = window.B2B_APP, ST = APP.ST, D = APP.D, SC = window.B2B_SUPPLY;
  const esc = APP.esc, won = APP.won, ic = APP.ic, t = function (k) { return D.t(k); };
  const kpi = APP.kpi;
  const A = {};
  /* local UI state (does not need to persist) */
  const U = { filter: "all", bulkType: "pct", bulkVal: 10, flash: "", flashAt: 0 };

  function db() { return APP.db(); }
  function nf(n) { return Math.round(Number(n) || 0).toLocaleString("en-US"); }
  function partnerOfSession() {
    const s = ST.session();
    return s && s.role === "partner" ? ST.partnerById(s.partnerId) : null;
  }
  function imgSrc(img) {
    if (!img) return "";
    return String(img).indexOf("data:") === 0 ? img : "../korea/" + img;
  }
  function flash(msg) { U.flash = msg; U.flashAt = Date.now(); }
  function flashHTML() {
    if (!U.flash || Date.now() - U.flashAt > 4000) return "";
    return ' <span class="bchip green">' + esc(U.flash) + "</span>";
  }
  function setTxt(id, txt) { const el = document.getElementById(id); if (el) el.textContent = txt; }

  const FILTERS = [
    ["all", "sup_filter_all"], ["hot", "sup_filter_hot"], ["gem", "sup_filter_gem"], ["linked", "sup_filter_linked"],
    ["inbound", "sup_filter_inbound"], ["domestic", "sup_filter_domestic"], ["outbound", "sup_filter_outbound"]
  ];

  /* ---------- aggregate of a partner's linked products ---------- */
  function partnerSummary(p) {
    const dbv = db();
    const links = SC.storeOf(p).links;
    const linkedIds = {};
    links.forEach(function (l) { linkedIds[l.productId] = true; });
    const cat = SC.catalog(dbv).filter(function (pr) { return linkedIds[pr.id]; });
    let m10 = 0, m30 = 0, rateSum = 0, n = 0;
    cat.forEach(function (pr) {
      const l = SC.linkOf(p, pr.id);
      const c = SC.calc(pr, l, dbv);
      m10 += c.profit * 10; m30 += c.profit * 30; rateSum += c.rate; n++;
    });
    return {
      count: links.length, liveCount: cat.length, m10: m10, m30: m30,
      avg: n ? Math.round(rateSum / n * 10) / 10 : 0
    };
  }
  function liveRefresh(p, id) {
    const pr = ST.productById(id), link = SC.linkOf(p, id);
    if (!pr || !link) return;
    const c = SC.calc(pr, link);
    setTxt("wlSell_" + id, won(c.sell));
    setTxt("wlProfit_" + id, won(c.profit) + " (" + c.rate + "%)");
    setTxt("wlM10_" + id, won(c.profit * 10));
    setTxt("wlM30_" + id, won(c.profit * 30));
    const s = partnerSummary(p);
    setTxt("supKpiAvg", s.avg + "%");
    setTxt("supKpiM10", won(s.m10));
    setTxt("supKpiM30", won(s.m30));
  }

  /* ---------- 공동 바잉(플라이휠) 도매 티어 ---------- */
  function tierBlock() {
    const info = SC.tierOf(db());
    const tier = info.tier, next = info.next;
    let bar = "";
    if (next) {
      const span = Math.max(1, next.min - tier.min);
      const prog = Math.min(100, Math.round((info.count - tier.min) / span * 100));
      bar = '<div class="bsup-prog"><i style="width:' + Math.max(4, prog) + '%"></i></div>' +
        '<div class="btiny"><b>' + esc(t("sup_tier_tonext")) + " " + (next.min - info.count) + "건</b> → " +
        esc(SC.tierName(next)) + " (−" + next.pct + "%) · " + esc(t("sup_tier_cur")) + " " + info.count + "건</div>";
    } else {
      bar = '<div class="btiny"><b>' + esc(SC.tierName(tier)) + " (−" + tier.pct + "%)</b> · " + esc(t("sup_tier_cur")) + " " + info.count + "건</div>";
    }
    return '<div class="bcard bsup-tier" id="supTier">' +
      '<div class="bcard-h">' + ic("sparkle", 16) + " " + esc(t("sup_tier_title")) +
      '<span class="bchip violet">' + esc(SC.tierName(tier)) + " · 도매 공급가 −" + tier.pct + "%</span>" +
      '<span class="bchip ghost" style="margin-left:auto">' + esc(t("sup_tier_cur")) + " " + info.count + "건</span></div>" +
      '<div class="bsup-tier-row">' + SC.TIERS.map(function (x) {
        const on = x.lv === tier.lv, done = x.lv < tier.lv;
        return '<div class="bsup-tier-i' + (on ? " on" : "") + (done ? " done" : "") + '" style="--tc:' + x.color + '">' +
          "<b>" + esc(SC.tierName(x)) + "</b>" +
          "<span>" + (x.min === 0 ? "0건~" : x.min + "건~") + "</span>" +
          "<em>−" + x.pct + "%</em>" +
          (on ? '<i class="bsup-tier-cur">' + (D.lang() ? "NOW" : "현재") + "</i>" : "") + "</div>";
      }).join("") + "</div>" + bar +
      '<div class="btiny" style="margin-top:6px">' + esc(t("sup_tier_note")) + "</div></div>";
  }

  /* ---------- 화이트라벨 전용 판매 링크 · 브랜드 ---------- */
  function whitelabelCard(p) {
    const s = SC.storeOf(p);
    const url = SC.storeUrl(p, true);
    const swatches = SC.COLORS.map(function (c) {
      return '<button class="bsup-sw-color' + (String(s.color).toLowerCase() === c.toLowerCase() ? " on" : "") +
        '" type="button" data-b="wlColorPick" data-c="' + c + '" style="background:' + c + '" aria-label="' + c + '"></button>';
    }).join("");
    return '<div class="bcard bsup-wl" id="supWhitelabel">' +
      '<div class="bcard-h">' + ic("globe", 16) + " " + esc(t("sup_wl_title")) + flashHTML() + "</div>" +
      '<div class="bcard-note">' + esc(t("sup_wl_note")) + "</div>" +
      '<div class="bgrid2 tight">' +
        '<label class="bfield"><span>' + esc(t("sup_wl_brand")) + '</span><input id="wlBrand" value="' + esc(s.brand) + '" placeholder="예) 제주공작소 트래블"></label>' +
        '<label class="bfield"><span>' + esc(t("sup_wl_tagline")) + '</span><input id="wlTagline" value="' + esc(s.tagline) + '" placeholder="예) 제주 프라이빗 투어 전문"></label>' +
      "</div>" +
      '<div class="bsup-colorrow"><span class="btiny">' + esc(t("sup_wl_color")) + "</span>" + swatches +
        '<input id="wlColor" type="color" value="' + esc(s.color) + '" aria-label="brand color"></div>' +
      '<div class="bbtn-row2"><button class="bbtn sm primary" type="button" data-b="wlSave">' + ic("check", 13) + esc(t("sup_wl_save")) + "</button>" +
        '<span class="btiny">브랜드명 · 컬러는 전용 스토어 상단과 버튼에 즉시 반영됩니다</span></div>' +
      '<div class="bcard-sub">' + esc(t("sup_wl_link")) + "</div>" +
      '<div class="bsup-linkrow">' +
        '<input id="wlLink" readonly value="' + esc(url) + '" aria-label="white-label link">' +
        '<button class="bbtn sm line" type="button" data-b="wlCopy">' + ic("doc", 13) + "<span>" + esc(t("sup_wl_copy")) + "</span></button>" +
        '<a class="bbtn sm primary" id="wlOpen" href="' + esc(SC.storeUrl(p)) + '" target="_blank" rel="noopener">↗ ' + esc(t("sup_wl_open")) + "</a>" +
      "</div>" +
      '<div class="btiny" style="margin-top:6px">' + esc(url) + "</div>" +
      "</div>";
  }

  /* ---------- 일괄 마진 설정 ---------- */
  function bulkCard(p) {
    const linked = SC.storeOf(p).links.length;
    return '<div class="bcard bsup-bulk" id="supBulk">' +
      '<div class="bcard-h">' + ic("coins", 16) + " " + esc(t("sup_bulk_title")) +
      '<span class="bchip ghost" style="margin-left:auto">' + esc(t("sup_bulk_note")) + "</span></div>" +
      '<div class="bsup-bulkrow">' +
      '<div class="bchips">' +
      [["pct", "sup_margin_type_pct"], ["flat", "sup_margin_type_flat"]].map(function (k) {
        return '<button class="bpick' + (U.bulkType === k[0] ? " on" : "") + '" type="button" data-b="supBulkType" data-v="' + k[0] + '">' + esc(t(k[1])) + "</button>";
      }).join("") + "</div>" +
      '<input id="supBulkVal" type="number" min="0" step="' + (U.bulkType === "flat" ? "1000" : "0.5") + '" value="' + esc(U.bulkVal) + '" inputmode="decimal" aria-label="bulk margin">' +
      '<button class="bbtn sm primary" type="button" data-b="supBulkApply">' + ic("check", 13) + esc(t("sup_bulk_apply")) + "</button>" +
      '<span class="btiny">' + esc(t("sup_kpi_linked")) + " " + linked + "개</span>" +
      "</div></div>";
  }

  /* ---------- 무재고 공급 카탈로그 카드 ---------- */
  function catalogCard(pr, p) {
    const dbv = db();
    const link = SC.linkOf(p, pr.id);
    const c = SC.calc(pr, link, dbv);
    const m = SC.metrics(pr);
    const tier = SC.tierOf(dbv).tier;
    const pt = pr.partnerId ? ST.partnerById(pr.partnerId) : null;
    const id = esc(pr.id);
    const isFlat = !!(link && link.marginType === "flat");
    return '<div class="bsup-card' + (link ? " on" : "") + '" data-card="' + id + '">' +
      '<div class="bsup-top">' +
      '<div class="bsup-thumb">' + (pr.image ? '<img src="' + esc(imgSrc(pr.image)) + '" alt="">' : esc(APP.CH_IP[pr.channel] ? APP.CH_IP[pr.channel].split(" ")[0] : "📦")) + "</div>" +
      '<div class="bsup-mid">' +
        '<div class="bsup-title">' + esc(pr.titleKo) +
          (m.hot ? '<span class="bchip coral">' + esc(t("sup_badge_hot")) + "</span>" : "") +
          (m.gem ? '<span class="bchip violet">' + esc(t("sup_badge_gem")) + "</span>" : "") +
        "</div>" +
        '<div class="btiny">' + esc(APP.chLbl(pr.channel)) + " · " + esc(APP.catLbl(pr.category)) + " · " + esc(pr.region) + " · " + (pr.days || 1) + "일" +
          (pr.days > 1 ? " " + ((pr.days || 1) - 1) + "박" : "") +
          " · " + esc(t("sup_supplied_by")) + " " + esc(pt ? pt.company : t("p_hq")) + "</div>" +
        '<div class="bsup-metrics"><span>📈 ' + esc(t("sup_demand_views")) + " " + nf(m.views) + "</span>" +
          "<span>🎯 " + esc(t("sup_demand_conv")) + " " + m.conv + "%</span>" +
          "<span>🧾 " + esc(t("sup_demand_orders")) + " " + m.orders30 + "건</span></div>" +
      "</div>" +
      '<button class="bsup-sw' + (link ? " on" : "") + '" type="button" data-b="supToggle" data-id="' + id + '" aria-pressed="' + (link ? "true" : "false") + '">' +
        "<i></i><span>" + esc(link ? t("sup_link_on") : t("sup_link_off")) + "</span></button>" +
      "</div>" +
      '<div class="bsup-nums">' +
        "<div><span>" + esc(t("sup_supply")) + "</span><b>" + won(c.sup) + "</b>" + (tier.pct ? "<s>" + won(c.base) + " −" + tier.pct + "%</s>" : "") + "</div>" +
        '<div><span>' + esc(t("sup_sell")) + '</span><b id="wlSell_' + id + '">' + (link ? won(c.sell) : "–") + "</b></div>" +
        '<div><span>' + esc(t("sup_margin_unit")) + '</span><b class="teal" id="wlProfit_' + id + '">' + (link ? won(c.profit) + " (" + c.rate + "%)" : "–") + "</b></div>" +
        '<div><span>' + esc(t("sup_profit10")) + '</span><b id="wlM10_' + id + '">' + (link ? won(c.profit * 10) : "–") + "</b></div>" +
        '<div><span>' + esc(t("sup_profit30")) + '</span><b id="wlM30_' + id + '">' + (link ? won(c.profit * 30) : "–") + "</b></div>" +
      "</div>" +
      (link
        ? '<div class="bsup-edit">' +
          '<div class="bchips">' +
            '<button class="bpick' + (!isFlat ? " on" : "") + '" type="button" data-b="supType" data-id="' + id + '" data-v="pct">' + esc(t("sup_margin_type_pct")) + "</button>" +
            '<button class="bpick' + (isFlat ? " on" : "") + '" type="button" data-b="supType" data-id="' + id + '" data-v="flat">' + esc(t("sup_margin_type_flat")) + "</button>" +
          "</div>" +
          '<label class="bfield bsup-mf"><span>' + esc(isFlat ? t("sup_margin_flat_lbl") : t("sup_margin_pct_lbl")) + "</span>" +
            '<input type="number" min="0" step="' + (isFlat ? "1000" : "0.5") + '" data-wlm="1" data-id="' + id + '" value="' + esc(link.marginValue) + '" inputmode="decimal" aria-label="margin"></label>' +
          '<button class="bbtn xs ghost" type="button" data-b="supUnlink" data-id="' + id + '">' + ic("x", 11) + " " + esc(t("sup_link_remove")) + "</button>" +
          "</div>"
        : "") +
      "</div>";
  }
  function filteredCatalog(p) {
    const f = U.filter;
    const list = SC.catalog(db()).filter(function (pr) {
      const m = SC.metrics(pr);
      if (f === "hot") return m.hot;
      if (f === "gem") return m.gem;
      if (f === "linked") return !!SC.linkOf(p, pr.id);
      if (f === "inbound" || f === "domestic" || f === "outbound") return pr.channel === f;
      return true;
    });
    /* data-sourcing ranking: hot first, then high-margin, then expected bookings */
    return list.slice().sort(function (a, b) {
      const ma = SC.metrics(a), mb = SC.metrics(b);
      return (Number(mb.hot) - Number(ma.hot)) || (Number(mb.gem) - Number(ma.gem)) || (mb.orders30 - ma.orders30);
    });
  }
  function catalogSection(p) {
    const list = filteredCatalog(p);
    const total = SC.catalog(db()).length;
    return '<div class="bcard bsup-cat" id="supCatalog">' +
      '<div class="bcard-h">' + ic("box", 16) + " " + esc(t("sup_catalog_title")) +
      '<span class="bchip ghost" style="margin-left:auto">' + total + "개 본사 승인 상품</span></div>" +
      '<div class="bchips bsup-filters">' + FILTERS.map(function (f) {
        return '<button class="bpick' + (U.filter === f[0] ? " on" : "") + '" type="button" data-b="supFilter" data-v="' + f[0] + '">' + esc(t(f[1])) + "</button>";
      }).join("") + "</div>" +
      (list.length ? '<div class="bsup-list">' + list.map(function (pr) { return catalogCard(pr, p); }).join("") + "</div>"
        : APP.emptyBox(t("sup_no_store"))) +
      "</div>";
  }

  /* ---------- partner: locked (KYB not approved) ---------- */
  function locked(p) {
    const st = p ? APP.statusChip("p", p.status) : "";
    return '<div class="bcard bsup-lock" id="supLocked">' +
      '<div class="bsup-lock-ic">🔒</div>' +
      "<h2>" + esc(t("sup_wl_locked_title")) + "</h2>" +
      "<p>" + esc(t("sup_wl_locked_note")) + "</p>" +
      (p ? '<div class="bsup-lock-st">' + st + "<span>" + esc(p.company) + "</span></div>" : "") +
      '<div class="bbtn-row2" style="justify-content:center"><button class="bbtn sm line" type="button" data-b="nav" data-v="mypage">' + ic("shield", 13) + esc(t("sup_lock_go")) + "</button></div>" +
      "</div>";
  }

  /* ---------- partner view ---------- */
  function partnerSupply() {
    const p = partnerOfSession();
    if (!p || p.status !== "approved") return locked(p);
    const s = partnerSummary(p);
    const total = SC.catalog(db()).length;
    return '<div class="bcard-note top">' + esc(t("sup_catalog_note")) + "</div>" +
      '<div class="bkpis">' +
        kpi(t("sup_kpi_linked"), '<span id="supKpiLinked">' + s.count + "</span>", "teal", s.liveCount + " / " + total) +
        kpi(t("sup_kpi_avg"), '<span id="supKpiAvg">' + s.avg + "%</span>", "violet", "") +
        kpi(t("sup_kpi_m10"), '<span id="supKpiM10">' + won(s.m10) + "</span>", "coral", "월 10건 기준") +
        kpi(t("sup_kpi_m30"), '<span id="supKpiM30">' + won(s.m30) + "</span>", "green", "월 30건 기준") +
      "</div>" +
      tierBlock() +
      whitelabelCard(p) +
      bulkCard(p) +
      catalogSection(p);
  }

  /* ---------- admin view: partner white-label stores + catalog linkage ---------- */
  function adminSupply() {
    const dbv = db();
    const approved = dbv.partners.filter(function (x) { return x.status === "approved"; });
    let linkedTotal = 0;
    approved.forEach(function (p) { linkedTotal += SC.storeOf(p).links.length; });
    const wl = dbv.orders.filter(function (o) { return o.source === "whitelabel" && o.status !== "canceled"; });
    const marginTotal = wl.reduce(function (a, o) { return a + (Number(o.margin) || 0); }, 0);
    const supplyTotal = wl.reduce(function (a, o) { return a + (Number(o.wholesale) || 0); }, 0);
    return '<div class="bcard-note top">' + esc(t("sup_admin_note")) + flashHTML() + "</div>" +
      '<div class="bkpis">' +
        kpi(t("sup_admin_stores"), String(approved.length), "teal", "KYB 승인 파트너") +
        kpi(t("sup_admin_linked"), String(linkedTotal), "violet", "전체 연동 상품") +
        kpi(t("sup_admin_orders"), String(wl.length), "coral", "화이트라벨 예약") +
        kpi(t("sup_admin_margin"), won(marginTotal), "green", "본사 공급가 정산 " + won(supplyTotal)) +
      "</div>" +
      tierBlock() +
      '<div class="bcard"><div class="bcard-h">' + ic("users", 16) + " " + esc(t("sup_admin_stores")) + "</div>" +
      (approved.length ? approved.map(function (p) {
        const st = SC.storeOf(p);
        const pMargin = wl.filter(function (o) { return o.partnerId === p.id; }).reduce(function (a, o) { return a + (Number(o.margin) || 0); }, 0);
        const url = SC.storeUrl(p, true);
        return '<div class="bsup-store-row">' +
          '<span class="bsup-store-dot" style="background:' + esc(st.color) + '"></span>' +
          '<div class="bsup-store-main"><b>' + esc(st.brand || p.company) + "</b>" +
          '<span class="btiny">' + esc(p.company) + " · " + esc(p.country) + " · 연동 상품 " + st.links.length + " · 파트너 마진 " + won(pMargin) + "</span></div>" +
          '<button class="bbtn xs line" type="button" data-b="wlCopy" data-url="' + esc(url) + '">' + ic("doc", 11) + "<span>" + esc(t("sup_wl_copy")) + "</span></button>" +
          '<a class="bbtn xs primary" href="' + esc(SC.storeUrl(p)) + '" target="_blank" rel="noopener">↗ ' + esc(t("sup_wl_open")) + "</a>" +
          "</div>";
      }).join("") : APP.emptyBox(t("none"))) + "</div>" +
      '<div class="bcard"><div class="bcard-h">' + ic("box", 16) + " " + esc(t("sup_catalog_title")) + "</div>" +
      (SC.catalog(dbv).map(function (pr) {
        const m = SC.metrics(pr);
        const linkedBy = approved.filter(function (p) { return !!SC.linkOf(p, pr.id); }).length;
        return '<div class="brow"><span class="brow-mid"><span class="brow-t">' + esc(pr.titleKo) + "</span>" +
          '<span class="brow-s">' + esc(APP.chLbl(pr.channel)) + " · " + esc(APP.catLbl(pr.category)) + " · 공급가 " + won(SC.supplyPrice(pr, dbv)) + " · 연동 파트너 " + linkedBy + "명 · 최근 30일 예약 " + m.orders30 + "건</span></span>" +
          (m.hot ? '<span class="bchip coral">' + esc(t("sup_badge_hot")) + "</span>" : "") +
          (m.gem ? '<span class="bchip violet">' + esc(t("sup_badge_gem")) + "</span>" : "") +
          "</div>";
      }).join("") || APP.emptyBox(t("none"))) + "</div>";
  }

  function supplyView() {
    const s = ST.session();
    if (!s) return "";
    if (s.role === "admin") return adminSupply();
    return partnerSupply();
  }

  /* ---------- clipboard ---------- */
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

  /* ---------- actions ---------- */
  A.supFilter = function (el) { U.filter = el.dataset.v || "all"; render(); };
  A.supToggle = function (el) {
    const p = partnerOfSession();
    if (!p || p.status !== "approved") { alert(t("p_need_partner")); return; }
    const pr = ST.productById(el.dataset.id);
    if (!pr || pr.status !== "approved") { alert("본사 승인 상품만 연동할 수 있습니다"); return; }
    const st = SC.storeOf(p);
    const i = st.links.findIndex(function (l) { return l.productId === pr.id; });
    if (i >= 0) {
      st.links.splice(i, 1);
      flash("연동 해제됨 · " + pr.titleKo);
    } else {
      st.links.push({ productId: pr.id, marginType: "pct", marginValue: 10, linkedAt: Date.now() });
      flash("내 스토어에 연동됨 · " + pr.titleKo);
    }
    ST.save(); render();
  };
  A.supUnlink = function (el) {
    const p = partnerOfSession();
    if (!p || p.status !== "approved") { alert(t("p_need_partner")); return; }
    const st = SC.storeOf(p);
    const i = st.links.findIndex(function (l) { return l.productId === el.dataset.id; });
    if (i >= 0) { st.links.splice(i, 1); flash("연동 해제됨"); ST.save(); render(); }
  };
  A.supType = function (el) {
    const p = partnerOfSession();
    if (!p || p.status !== "approved") return;
    const pr = ST.productById(el.dataset.id);
    const link = pr && SC.linkOf(p, pr.id);
    if (!pr || !link) return;
    const next = el.dataset.v === "flat" ? "flat" : "pct";
    if (link.marginType === next) return;
    const c = SC.calc(pr, link);
    if (next === "flat") link.marginValue = c.profit;          /* 현재 마진 금액을 정액으로 전환 */
    else link.marginValue = c.sup ? Math.round(c.profit / c.sup * 1000) / 10 : 10; /* 현재 마진 금액을 %로 전환 */
    link.marginType = next;
    ST.save(); render();
  };
  A.supBulkType = function (el) { U.bulkType = el.dataset.v === "flat" ? "flat" : "pct"; render(); };
  A.supBulkApply = function () {
    const p = partnerOfSession();
    if (!p || p.status !== "approved") { alert(t("p_need_partner")); return; }
    const inp = document.getElementById("supBulkVal");
    const v = Math.max(0, Number(String((inp && inp.value) || "").replace(/[^0-9.]/g, "")) || 0);
    U.bulkVal = v;
    const st = SC.storeOf(p);
    if (!st.links.length) { flash(t("sup_bulk_none")); render(); return; }
    st.links.forEach(function (l) { l.marginType = U.bulkType; l.marginValue = v; });
    flash((U.bulkType === "flat" ? "정액 마진 " + won(v) : "마진율 " + v + "%") + " 일괄 적용 ✓");
    ST.save(); render();
  };
  A.wlColorPick = function (el) {
    const inp = document.getElementById("wlColor");
    if (inp) inp.value = el.dataset.c || "#0B1B3B";
    const box = el.parentNode;
    if (box) box.querySelectorAll(".bsup-sw-color").forEach(function (b) { b.classList.remove("on"); });
    el.classList.add("on");
  };
  A.wlSave = function () {
    const p = partnerOfSession();
    if (!p || p.status !== "approved") { alert(t("p_need_partner")); return; }
    const st = SC.storeOf(p);
    const brand = (document.getElementById("wlBrand") || {}).value || "";
    const tag = (document.getElementById("wlTagline") || {}).value || "";
    const col = (document.getElementById("wlColor") || {}).value || "#0B1B3B";
    st.brand = String(brand).trim() || p.company;
    st.tagline = String(tag).trim();
    st.color = /^#[0-9a-fA-F]{6}$/.test(col) ? col : "#0B1B3B";
    st.updatedAt = Date.now();
    flash(t("sup_wl_saved"));
    ST.save(); render();
  };
  A.wlCopy = function (el) {
    const linkEl = document.getElementById("wlLink");
    const txt = el.dataset.url || (linkEl && linkEl.value) || "";
    const ok = copyText(txt);
    const txtEl = el.querySelector("span") || el;
    const prev = txtEl.textContent;
    txtEl.textContent = ok ? t("sup_wl_copied") : "복사 실패";
    el.classList.add("copied");
    setTimeout(function () {
      if (txtEl && txtEl.isConnected) { txtEl.textContent = prev; el.classList.remove("copied"); }
    }, 1800);
    if (!ok) alert("링크를 복사할 수 없습니다. 링크를 길게 눌러 복사하세요: " + txt);
  };

  /* ---------- real-time margin input (no re-render while typing) ---------- */
  document.addEventListener("input", function (e) {
    const el = e.target;
    if (!el || !el.dataset) return;
    if (el.dataset.wlm) {
      const p = partnerOfSession();
      if (!p) return;
      const link = SC.linkOf(p, el.dataset.id);
      if (!link) return;
      link.marginValue = Math.max(0, Number(String(el.value).replace(/[^0-9.]/g, "")) || 0);
      liveRefresh(p, el.dataset.id);
    } else if (el.id === "supBulkVal") {
      U.bulkVal = Math.max(0, Number(String(el.value).replace(/[^0-9.]/g, "")) || 0);
    }
  });
  document.addEventListener("change", function (e) {
    const el = e.target;
    if (el && el.dataset && el.dataset.wlm) { ST.save(); }
  });

  /* ---------- register ---------- */
  window.B2B_VIEWS = window.B2B_VIEWS || {};
  window.B2B_VIEWS.supply = supplyView;
  Object.assign(APP.actions, A);
  window.B2B_SUPPLY_UI = { U: U, summary: partnerSummary };

  function render() { APP.render(); }
})();
