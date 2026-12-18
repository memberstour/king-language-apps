/* Korea Pass B2B — zero-stock supply core: wholesale flywheel tiers, data-sourcing metrics and margin pricing.
   Shared by the partner portal (b2b-supply.js) and the white-label storefront (storefront.js). */
window.B2B_SUPPLY = (function () {
  "use strict";
  const ST = window.B2B_STORE;

  /* 공동 바잉(플라이휠) 도매 티어 — 누적 공동 발주 실적이 커질수록 본사 도매 공급가가 내려간다 */
  const TIERS = [
    { lv: 1, key: "basic", name: "Lv.1 기본", nameEn: "Lv.1 Basic", min: 0, pct: 0, color: "#64708C" },
    { lv: 2, key: "silver", name: "Lv.2 실버", nameEn: "Lv.2 Silver", min: 5, pct: 2, color: "#3E5FA8" },
    { lv: 3, key: "gold", name: "Lv.3 골드", nameEn: "Lv.3 Gold", min: 8, pct: 4, color: "#D97706" },
    { lv: 4, key: "platinum", name: "Lv.4 플래티넘", nameEn: "Lv.4 Platinum", min: 12, pct: 6, color: "#6C5CE7" }
  ];
  const COLORS = ["#0B1B3B", "#0E4B72", "#1F5E4C", "#7A2F55", "#5A3A26", "#D9480F", "#6C5CE7"];

  function d() { return ST.load(); }

  /* pooled (shared) order volume of the marketplace — canceled orders do not count */
  function poolCount(db) {
    db = db || d();
    return (db.orders || []).filter(function (o) { return o.status !== "canceled"; }).length;
  }
  function tierOf(db) {
    db = db || d();
    const n = poolCount(db);
    let tier = TIERS[0], next = TIERS[1];
    for (let i = 0; i < TIERS.length; i++) {
      if (n >= TIERS[i].min) { tier = TIERS[i]; next = TIERS[i + 1] || null; }
    }
    return { tier: tier, next: next, count: n };
  }
  function tierName(x) { return window.B2B_DATA && window.B2B_DATA.lang() ? x.nameEn : x.name; }
  function round10(n) { return Math.round((Number(n) || 0) / 10) * 10; }

  /* HQ wholesale supply price after the current flywheel tier discount */
  function supplyPrice(pr, db) {
    const t = tierOf(db).tier;
    return round10((Number(pr && pr.wholesale) || 0) * (100 - t.pct) / 100);
  }
  /* link = { productId, marginType: "pct" | "flat", marginValue } */
  function calc(pr, link, db) {
    const sup = supplyPrice(pr, db);
    let sell = sup, profit = 0;
    if (link) {
      const v = Math.max(0, Number(link.marginValue) || 0);
      if (link.marginType === "flat") sell = round10(sup + v);
      else sell = round10(sup * (1 + v / 100));
      profit = Math.max(0, sell - sup);
    }
    return {
      sup: sup, base: Number(pr && pr.wholesale) || 0, sell: sell, profit: profit,
      rate: sup ? Math.round(profit / sup * 1000) / 10 : 0
    };
  }

  /* ---- data sourcing metrics (deterministic demo figures per product) ---- */
  function hash(s) {
    let h = 7;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 99991;
    return h;
  }
  function metrics(pr) {
    const h = hash(String(pr.id || "") + "|" + String(pr.titleKo || ""));
    const views = 600 + (h % 1900);
    const conv = Math.round((1.8 + (h % 410) / 100) * 10) / 10;
    const orders30 = Math.max(1, Math.round(views * conv / 100));
    const gap = Math.max(0, (Number(pr.retail) || 0) - (Number(pr.wholesale) || 0));
    const rate = pr.wholesale ? gap / pr.wholesale : 0;
    return {
      views: views, conv: conv, orders30: orders30, gap: gap, rate: rate,
      hot: orders30 >= 25, gem: rate >= 0.2 && gap >= 50000
    };
  }

  /* ---- partner white-label store config ---- */
  function storeOf(p) {
    if (!p) return null;
    if (!p.store || typeof p.store !== "object") p.store = {};
    const s = p.store;
    if (typeof s.brand !== "string" || !s.brand) s.brand = p.company || "";
    if (typeof s.tagline !== "string") s.tagline = "";
    if (!/^#[0-9a-fA-F]{6}$/.test(s.color || "")) s.color = "#0B1B3B";
    if (!Array.isArray(s.links)) s.links = [];
    return s;
  }
  function linkOf(p, productId) {
    const s = storeOf(p);
    return s.links.filter(function (l) { return l.productId === productId; })[0] || null;
  }
  /* approved products that any partner may pull into their store without stock:
     HQ direct listings or listings of an approved supplier partner (ST.liveProducts) */
  function catalog(db) {
    return ST.liveProducts();
  }
  function partnerApproved(pid) {
    if (!pid) return true;
    const p = d().partners.filter(function (x) { return x.id === pid; })[0];
    return !!(p && p.status === "approved");
  }
  function storeUrl(p, abs) {
    const rel = "store.html?p=" + encodeURIComponent(p.id);
    if (!abs) return rel;
    try { return new URL(rel, location.href).href; } catch (e) { return rel; }
  }

  return {
    TIERS: TIERS, COLORS: COLORS, poolCount: poolCount, tierOf: tierOf, tierName: tierName,
    supplyPrice: supplyPrice, calc: calc, metrics: metrics, storeOf: storeOf, linkOf: linkOf,
    catalog: catalog, partnerApproved: partnerApproved, storeUrl: storeUrl, round10: round10
  };
})();
