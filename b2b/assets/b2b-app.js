/* Korea Pass B2B — app core: session, shell, login, dashboard, partner KYB review.
   Views for products/orders/settlement live in b2b-app2.js and register themselves here. */
window.B2B_APP = (function () {
  "use strict";
  const ST = window.B2B_STORE, D = window.B2B_DATA;
  const t = function (k) { return D.t(k); };

  const V = { view: "dash", partnerSel: null, productSel: null, pform: null, kform: null, doc: null, pNote: {} };
  function db() { return ST.load(); }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function nf(n) { return Math.round(Number(n) || 0).toLocaleString("en-US"); }
  function won(n) { return "₩" + nf(n); }

  const P = {
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
    shield: '<path d="M12 3.4 19 6v6c0 4.2-3 7-7 8.6C8 19 5 16.2 5 12V6z"/><path d="M9 12.2 11.2 14.4 15.2 10"/>',
    box: '<path d="M12 3.6 19.4 7v10L12 20.4 4.6 17V7z"/><path d="M4.8 7.2 12 11l7.2-3.8M12 11v9"/>',
    cart: '<path d="M5 6h15l-1.8 9H7.4z"/><path d="M7.4 15 6.8 18h11"/><circle cx="9" cy="20.6" r="1.1"/><circle cx="16" cy="20.6" r="1.1"/>',
    coins: '<circle cx="9" cy="9" r="5.4"/><path d="M14.2 7.2a5.4 5.4 0 1 1-6.9 6.9"/>',
    users: '<circle cx="9.4" cy="8.6" r="2.9"/><path d="M3.8 19c.6-3 2.9-4.6 5.6-4.6s5 1.6 5.6 4.6"/><path d="M15.5 6.2a2.9 2.9 0 0 1 0 5.6M17.6 14.6c1.5.5 2.5 1.7 2.9 4.4"/>',
    doc: '<path d="M6.5 3.5h7.2L18 7.8v12.7H6.5z"/><path d="M13.6 3.5v4.4H18M9 12h6M9 15.2h6"/>',
    check: '<path d="M5 12.6 9.6 17 19 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5.5v13M5.5 12h13"/>',
    chevron: '<path d="M9.5 5.8 15.7 12l-6.2 6.2"/>',
    back: '<path d="M19.5 12h-14M12.5 6l-6 6 6 6"/>',
    print: '<path d="M7 8V3.6h10V8M7 17.4H4.6V9.8h14.8v7.6H17"/><path d="M7 14h10v6.4H7z"/>',
    qr: '<rect x="3.5" y="3.5" width="6.4" height="6.4" rx="1.4"/><rect x="14.1" y="3.5" width="6.4" height="6.4" rx="1.4"/><rect x="3.5" y="14.1" width="6.4" height="6.4" rx="1.4"/><path d="M14.1 14.1h6.4v6.4h-2.6M14.1 17.6h2.8"/>',
    globe: '<circle cx="12" cy="12" r="8.6"/><path d="M3.6 9.2h16.8M3.6 14.8h16.8M12 3.4c2.4 2.3 3.6 5.3 3.6 8.6s-1.2 6.3-3.6 8.6c-2.4-2.3-3.6-5.3-3.6-8.6S9.6 5.7 12 3.4Z"/>',
    swap: '<path d="M6.5 8.5h11l-3-3M17.5 15.5h-11l3 3"/>',
    upload: '<path d="M12 16.4V5M7.5 9 12 4.6 16.5 9"/><path d="M5 16.5v3h14v-3"/>',
    fx: '<path d="M4 7.5h9M10.5 4.5l3 3-3 3M20 16.5h-9M13.5 13.5l-3 3 3 3"/>',
    alert: '<path d="M12 3.6 2.9 20h18.2z"/><path d="M12 9.4v4.6"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/>',
    clock: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.2V12l3.2 1.9"/>',
    sparkle: '<path d="M12 3.2l1.9 5.2 5.2 1.9-5.2 1.9L12 17.4l-1.9-5.2L4.9 10.3l5.2-1.9z"/><path d="M18.4 15.2l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z"/>',
    live: '<circle cx="12" cy="12" r="2.3"/><path d="M8.1 8.1a5.5 5.5 0 0 0 0 7.8M15.9 8.1a5.5 5.5 0 0 1 0 7.8M5.2 5.2a9.6 9.6 0 0 0 0 13.6M18.8 5.2a9.6 9.6 0 0 1 0 13.6"/>',
    building: '<path d="M4.5 20.4V7.2L12 4l7.5 3.2v13.2z"/><path d="M9.5 20.4v-5.2h5v5.2M8.5 9.6h.01M12 9.6h.01M15.5 9.6h.01M8.5 12.6h.01M15.5 12.6h.01"/>',
    bell: '<path d="M6 16.4V11a6 6 0 0 1 12 0v5.4l1.6 2.2H4.4z"/><path d="M9.8 20.4a2.3 2.3 0 0 0 4.4 0"/>'
  };
  function ic(name, size, stroke) {
    const s = size || 18;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' +
      (stroke || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || P.doc) + "</svg>";
  }

  /* deterministic demo QR (same visual language as the traveller app) */
  function qrHTML(seed) {
    const N = 21, h = String(seed || "KX").split("").reduce(function (a, c) { return (a * 31 + c.charCodeAt(0)) % 99991; }, 7);
    let out = "";
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      let on;
      const inTL = x < 7 && y < 7, inTR = x > N - 8 && y < 7, inBL = x < 7 && y > N - 8;
      if (inTL || inTR || inBL) {
        const fx = inTL ? x : x - (N - 7), fy = inBL ? y - (N - 7) : y;
        const d = Math.max(Math.abs(fx - 3), Math.abs(fy - 3));
        on = d === 3 || d <= 1;
      } else {
        const n = Math.sin(h + x * 78.233 + y * 37.719) * 43758.5453;
        on = (n - Math.floor(n)) > 0.46;
      }
      out += '<i class="' + (on ? "b" : "") + '"></i>';
    }
    return '<div class="bqr" aria-hidden="true">' + out + "</div>";
  }

  const CH_IP = { inbound: "🌏 인바운드", domestic: "🇰🇷 국내", outbound: "✈️ 아웃바운드" };
  const ST_P = { review: "st_review", info: "st_info", approved: "st_approved", rejected: "st_rejected" };
  const TONE_P = { review: "amber", info: "violet", approved: "green", rejected: "red" };
  const ST_PR = { pending: "st_pending", approved: "st_live", paused: "st_paused", rejected: "st_rejected" };
  const TONE_PR = { pending: "amber", approved: "green", paused: "violet", rejected: "red" };
  const ST_O = { new: "o_new", confirmed: "o_confirmed", ongoing: "o_ongoing", done: "o_done", canceled: "o_canceled" };
  const TONE_O = { new: "amber", confirmed: "teal", ongoing: "violet", done: "green", canceled: "red" };
  const ST_S = { wait: "s_wait", scheduled: "s_sched", paid: "s_paid" };
  const TONE_S = { wait: "amber", scheduled: "teal", paid: "green" };

  function statusChip(kind, val) {
    const map = kind === "p" ? [ST_P, TONE_P] : kind === "pr" ? [ST_PR, TONE_PR] : kind === "o" ? [ST_O, TONE_O] : [ST_S, TONE_S];
    return '<span class="bchip ' + (map[1][val] || "amber") + '">' + esc(t(map[0][val] || val)) + "</span>";
  }
  function chLbl(ch) { return CH_IP[ch] || ch; }
  function catLbl(id) {
    const c = D.CATEGORIES.filter(function (x) { return x.id === id; })[0];
    return c ? (D.lang() ? c.en : c.ko) : id;
  }
  function dLbl(iso) {
    const p = String(iso || "").split("-");
    return p.length === 3 ? p[0] + "." + p[1] + "." + p[2] : (iso || "-");
  }

  /* ---------- shared row helpers ---------- */
  function emptyBox(msg) {
    return '<div class="bempty">' + ic("doc", 26) + "<p>" + esc(msg) + "</p></div>";
  }
  function kpi(label, value, tone, sub) {
    return '<div class="bkpi"><span class="bkpi-l">' + esc(label) + "</span>" +
      '<span class="bkpi-v ' + (tone || "") + '">' + value + "</span>" +
      (sub ? '<span class="bkpi-s">' + esc(sub) + "</span>" : "") + "</div>";
  }

  /* ---------- LOGIN ---------- */
  function loginScreen() {
    const approved = db().partners.filter(function (p) { return p.status === "approved"; });
    return '<div class="blogin">' +
      '<div class="blogin-card">' +
      '<div class="bbrand"><span class="bbrand-mark">' + ic("globe", 20) + "</span>" +
      "<div><b>" + esc(t("brand")) + "</b><i>" + esc(t("sub_brand")) + "</i></div></div>" +
      "<h1>" + esc(t("login_title")) + "</h1><p>" + esc(t("login_sub")) + "</p>" +
      '<button class="bbtn primary" type="button" data-b="loginAdmin">' + ic("shield") + "<span>" + esc(t("login_admin")) + "</span><small>" + esc(t("login_admin_sub")) + "</small></button>" +
      '<div class="blogin-partners">' +
      '<div class="bform-h">' + esc(t("login_partner")) + '</div><div class="bform-s">' + esc(t("login_partner_sub")) + "</div>" +
      (approved.length ? approved.map(function (p) {
        return '<button class="bbtn ghost" type="button" data-b="loginPartner" data-id="' + esc(p.id) + '">' + ic("users") +
          "<span>" + esc(p.company) + "</span><small>" + esc(p.kind === "global" ? "🌍 " + p.country + " · " + p.currency : "🇰🇷 국내 · KRW") + " · " + esc(t("st_approved")) + "</small></button>";
      }).join("") : '<div class="bform-s">' + esc(t("none")) + "</div>") +
      "</div>" +
      '<button class="bbtn line" type="button" data-b="kybStart">' + ic("upload") + "<span>" + esc(t("login_signup")) + "</span><small>" + esc(t("login_signup_sub")) + "</small></button>" +
      '<a class="blogin-app" href="../korea/">↗ ' + esc(t("consumer_link")) + "</a>" +
      '<p class="btiny center">' + esc(t("demo_note")) + "</p>" +
      "</div></div>";
  }

  /* ---------- SHELL ---------- */
  function navItems() {
    const s = ST.session();
    if (!s) return [];
    if (s.role === "admin") {
      return [["dash", "grid", "nav_dash"], ["partners", "shield", "nav_partners"], ["products", "box", "nav_products"], ["supply", "sparkle", "nav_supply"], ["lives", "live", "nav_live"], ["orders", "cart", "nav_orders"], ["settle", "coins", "nav_settle"], ["corp", "building", "nav_corp"], ["notify", "bell", "nav_notify"]];
    }
    return [["dash", "grid", "nav_dash"], ["mypage", "shield", "nav_partners"], ["supply", "sparkle", "nav_supply"], ["myproducts", "box", "nav_products"], ["mylive", "live", "nav_live"], ["orders", "cart", "nav_orders"], ["mysettle", "coins", "nav_settle"], ["notify", "bell", "nav_notify"]];
  }
  function shell(content) {
    const s = ST.session();
    const partner = s && s.role === "partner" ? ST.partnerById(s.partnerId) : null;
    const pendP = db().partners.filter(function (p) { return p.status === "review" || p.status === "info"; }).length;
    const pendPr = db().products.filter(function (p) { return p.status === "pending"; }).length;
    const pendCorp = (db().corpOrders || []).filter(function (o) { return o.approval === "pending" && o.status !== "canceled"; }).length;
    return '<div class="bshell" id="bshell">' +
      '<aside class="bside">' +
      '<div class="bbrand"><span class="bbrand-mark">' + ic("globe", 18) + "</span><div><b>" + esc(t("brand")) + "</b><i>" + esc(t("sub_brand")) + "</i></div></div>" +
      '<nav class="bnav">' + navItems().map(function (n) {
        const badge = n[0] === "partners" && pendP ? '<b class="bbadge">' + pendP + "</b>" : (n[0] === "products" && pendPr ? '<b class="bbadge">' + pendPr + "</b>" : (n[0] === "corp" && pendCorp ? '<b class="bbadge">' + pendCorp + "</b>" : ""));
        return '<button class="bnav-i' + (V.view === n[0] ? " on" : "") + '" type="button" data-b="nav" data-v="' + n[0] + '">' + ic(n[1], 17) + "<span>" + esc(t(n[2])) + "</span>" + badge + "</button>";
      }).join("") + "</nav>" +
      '<div class="bside-foot">' +
      '<a class="bfoot-link" href="../korea/">↗ ' + esc(t("consumer_link")) + "</a>" +
      '<button class="bfoot-btn" type="button" data-b="logout">' + ic("x", 14) + " " + esc(t("logout")) + "</button>" +
      "</div></aside>" +
      '<div class="bmain">' +
      '<header class="btop">' +
      "<h1>" + esc(t(navItems().filter(function (n) { return n[0] === V.view; }).map(function (n) { return n[2]; })[0] || "nav_dash")) + "</h1>" +
      '<div class="btop-r">' +
      (partner ? '<span class="brole">' + esc(t("role_partner")) + " · " + esc(partner.company) + "</span>" : '<span class="brole">' + ic("shield", 13) + " " + esc(t("role_admin")) + "</span>") +
      '<button class="bbtn xs ghost" type="button" data-b="switch">' + ic("swap", 13) + esc(t("switch_role")) + "</button>" +
      '<button class="bbtn xs ghost" type="button" data-b="lang">' + esc(t("lang_btn")) + "</button>" +
      "</div></header>" +
      '<main class="bcontent" id="bcontent">' + content + "</main>" +
      "</div></div>" + docLayer() ;
  }

  /* ---------- printable doc overlay ---------- */
  function docLayer() {
    if (!V.doc) return "";
    return '<div class="bdoc-layer"><div class="bdoc-bar">' +
      '<button class="bbtn sm ghost" type="button" data-b="docClose">' + esc(t("close")) + "</button>" +
      '<button class="bbtn sm primary" type="button" data-b="docPrint">' + ic("print", 14) + esc(t("print")) + "</button></div>" +
      '<div class="bdoc-scroll">' + V.doc + "</div></div>";
  }
  function openDoc(html) { V.doc = html; render(); }
  function paper(title, kind, body, foot) {
    return '<div class="bpaper">' +
      '<div class="bp-head"><div class="bp-brand"><span class="bp-mark">K</span><div><b>MEMBERSTOUR</b><i>Korea Pass · B2B Desk</i></div></div>' +
      '<div class="bp-kind"><b>' + esc(title) + "</b><span>" + esc(kind) + "</span></div></div>" + body +
      '<div class="bp-note">' + (foot || "") + "</div>" +
      '<div class="bp-foot"><span>' + esc(t("memberstour")) + "</span><span>" + esc(t("demo_note")) + "</span></div></div>";
  }

  /* ---------- DASHBOARD ---------- */
  function dash() {
    const s = ST.session();
    if (s.role === "partner") return dashPartner(ST.partnerById(s.partnerId));
    const orders = db().orders;
    const rev = orders.reduce(function (a, o) { return a + (o.status !== "canceled" ? o.retail : 0); }, 0);
    const payout = orders.reduce(function (a, o) { return a + (o.status !== "canceled" ? o.wholesale : 0); }, 0);
    const fee = rev - payout;
    const pendP = db().partners.filter(function (p) { return p.status === "review"; }).length + db().partners.filter(function (p) { return p.status === "info"; }).length;
    const pendPr = db().products.filter(function (p) { return p.status === "pending"; }).length;
    const live = ST.liveProducts().length;
    const open = orders.filter(function (o) { return ["new", "confirmed", "ongoing"].indexOf(o.status) >= 0; }).length;

    /* monthly bars: last 6 months by order dateISO */
    const months = [];
    for (let i = 5; i >= 0; i--) months.push(ST.ym(-i));
    const byM = months.map(function (m) {
      return { m: m, v: orders.reduce(function (a, o) { return a + ((o.dateISO || "").indexOf(m) === 0 && o.status !== "canceled" ? o.retail : 0); }, 0) };
    });
    const maxM = Math.max.apply(null, byM.map(function (x) { return x.v; }).concat([1]));
    const chans = ["inbound", "domestic", "outbound"].map(function (c) {
      return { c: c, v: orders.reduce(function (a, o) { return a + (o.channel === c && o.status !== "canceled" ? o.retail : 0); }, 0) };
    });
    const maxC = Math.max.apply(null, chans.map(function (x) { return x.v; }).concat([1]));
    const recent = orders.slice().sort(function (a, b) { return b.id < a.id ? -1 : 1; }).slice(0, 5);

    return '<div class="bkpis">' +
      kpi(t("dash_rev"), won(rev), "", orders.length + " " + esc(t("s_orders"))) +
      kpi(t("dash_fee"), won(fee), "teal", "commission") +
      kpi(t("dash_payout"), won(payout), "violet", "payout") +
      kpi(t("dash_profit"), won(fee), "coral", "net") +
      kpi(t("dash_pend_p"), String(pendP), pendP ? "amber" : "", "KYB") +
      kpi(t("dash_pend_pr"), String(pendPr), pendPr ? "amber" : "", "PIM") +
      kpi(t("dash_live_pr"), String(live), "green", "live") +
      kpi(t("dash_orders"), String(open), open ? "amber" : "", "OMS") +
      "</div>" +
      '<div class="bgrid2">' +
      '<div class="bcard"><div class="bcard-h">' + esc(t("dash_month")) + "</div>" +
      '<div class="bchart">' + byM.map(function (x) {
        return '<div class="bbar-c"><i class="bbar" style="height:' + Math.max(3, Math.round(x.v / maxM * 120)) + 'px"></i><span>' + ST.ymLbl(x.m).slice(2) + "</span></div>";
      }).join("") + "</div>" +
      '<div class="bchart-sum">' + byM.map(function (x) { return "<span>" + ST.ymLbl(x.m).slice(2) + " " + won(x.v) + "</span>"; }).join("") + "</div></div>" +
      '<div class="bcard"><div class="bcard-h">' + esc(t("dash_channel")) + "</div>" +
      chans.map(function (x) {
        return '<div class="bhrow"><span class="bhrow-l">' + esc(chLbl(x.c)) + '</span><span class="bhbar-w"><i class="bhbar" style="width:' + Math.max(2, Math.round(x.v / maxC * 100)) + '%"></i></span><span class="bhrow-v">' + won(x.v) + "</span></div>";
      }).join("") +
      '<div class="bcard-note">' + esc(t("savings_note")) + "</div></div>" +
      "</div>" +
      '<div class="bcard"><div class="bcard-h">' + esc(t("dash_recent")) + "</div>" +
      (recent.length ? recent.map(function (o) {
        return '<button class="brow" type="button" data-b="selOrder" data-id="' + esc(o.id) + '"><span class="brow-t">' + esc(o.title) + "</span>" +
          '<span class="brow-s">' + esc(o.customer) + " · " + esc(dLbl(o.dateISO)) + " · " + esc(chLbl(o.channel)) + "</span>" +
          '<span class="brow-e">' + won(o.retail) + " " + statusChip("o", o.status) + "</span></button>";
      }).join("") : emptyBox(t("no_orders"))) + "</div>";
  }
  function dashPartner(p) {
    if (!p) return emptyBox("-");
    const mine = db().orders.filter(function (o) { return o.partnerId === p.id; });
    const myPr = db().products.filter(function (x) { return x.partnerId === p.id; });
    const month = ST.ym();
    const mPayout = mine.reduce(function (a, o) { return a + ((o.dateISO || "").indexOf(month) === 0 && o.status !== "canceled" ? o.wholesale : 0); }, 0);
    const open = mine.filter(function (o) { return ["new", "confirmed", "ongoing"].indexOf(o.status) >= 0; }).length;
    return '<div class="bcard bp-status"><span class="bchip ' + TONE_P[p.status] + '">' + esc(t(ST_P[p.status])) + "</span>" +
      "<div><b>" + esc(p.company) + "</b><span>" + esc(p.kind === "global" ? "🌍 " + p.country + " · 정산 " + p.currency : "🇰🇷 국내 · KRW") + "</span></div></div>" +
      '<div class="bkpis">' +
      kpi(t("dash_rev"), won(mine.reduce(function (a, o) { return a + (o.status !== "canceled" ? o.retail : 0); }, 0)), "", "") +
      kpi(t("dash_payout") + " (" + ST.ymLbl(month) + ")", won(mPayout), "violet", "") +
      kpi(t("dash_orders"), String(open), open ? "amber" : "", "") +
      kpi(t("my_products"), String(myPr.filter(function (x) { return x.status === "approved"; }).length) + " / " + myPr.length, "green", "") +
      "</div>" +
      (p.status !== "approved" ? '<div class="bwarn">' + ic("alert", 16) + "<span>" + esc(t("p_need_partner")) + "</span></div>" : "") +
      '<div class="bcard"><div class="bcard-h">' + esc(t("dash_recent")) + "</div>" +
      (mine.length ? mine.slice(0, 5).map(function (o) {
        return '<button class="brow" type="button" data-b="selOrder" data-id="' + esc(o.id) + '"><span class="brow-t">' + esc(o.title) + "</span>" +
          '<span class="brow-s">' + esc(o.customer) + " · " + esc(dLbl(o.dateISO)) + "</span>" +
          '<span class="brow-e">' + won(o.wholesale) + " " + statusChip("o", o.status) + "</span></button>";
      }).join("") : emptyBox(t("no_orders"))) + "</div>";
  }

  /* ---------- PARTNERS (admin KYB review) ---------- */
  function partnersList() {
    const rows = db().partners.slice().sort(function (a, b) {
      const rank = { review: 0, info: 1, approved: 2, rejected: 3 };
      return rank[a.status] - rank[b.status];
    });
    return '<div class="bcard-note top">' + esc(t("savings_note")) + "</div>" +
      (rows.map(function (p) {
        return '<button class="brow big" type="button" data-b="selPartner" data-id="' + esc(p.id) + '">' +
          '<span class="brow-ic">' + (p.kind === "global" ? "🌍" : "🇰🇷") + "</span>" +
          '<span class="brow-mid"><span class="brow-t">' + esc(p.company) + "</span>" +
          '<span class="brow-s">' + esc(p.ceo) + " · " + esc(p.country) + " · 정산 " + esc(p.currency) + " · " + esc(p.bizNo || p.bizNo2 || "-") + "</span></span>" +
          statusChip("p", p.status) + "</button>";
      }).join("") || emptyBox("-"));
  }
  function docsList(p) {
    const keys = Object.keys(p.docs || {});
    if (!keys.length) return emptyBox(t("no_docs"));
    const LBL = {
      bizcert: "doc_bizcert", tourism: "f_tourism", mailorder: "f_mailorder", insurance: "f_insurance",
      bankcopy: "f_bankcopy", license: "f_license", travellicense: "f_travellicense", refs: "f_refs", bank: "f_swift"
    };
    return '<div class="bdocs">' + keys.map(function (k) {
      const d = p.docs[k];
      const prev = d.dataUrl ? '<img class="bdoc-img" src="' + d.dataUrl + '" alt="">' : "";
      return '<div class="bdoc"><span class="bdoc-ic">' + ic("doc", 15) + "</span>" +
        '<span class="bdoc-body"><b>' + esc(t(LBL[k] || "doc")) + "</b><span>" + esc(d.name) + "</span>" + prev + "</span>" +
        '<span class="bchip green">' + ic("check", 11, 3) + " 첨부</span></div>";
    }).join("") + "</div>";
  }
  function partnerDetail(p) {
    const isG = p.kind === "global";
    const CHECKS = isG
      ? [["license", "chk_license"], ["docs", "chk_docs"], ["refs", "chk_refs"], ["swift", "chk_swift"], ["local", "chk_call"]]
      : [["nts", "chk_nts"], ["docs", "chk_docs"], ["insurance", "chk_insurance"], ["bank", "chk_bank"], ["call", "chk_call"]];
    const allOn = CHECKS.every(function (c) { return p.checks[c[0]]; });
    return '<button class="bbtn sm ghost" type="button" data-b="backList">' + ic("back", 14) + esc(t("back_list")) + "</button>" +
      '<div class="bcard">' +
      '<div class="bcard-h">' + esc(p.company) + " " + statusChip("p", p.status) + "</div>" +
      '<div class="bkv4">' +
      "<div><span>" + esc(t("partner_kind")) + "</span><b>" + esc(isG ? t("kind_global") : t("kind_domestic")) + "</b></div>" +
      "<div><span>" + esc(t("f_ceo")) + "</span><b>" + esc(p.ceo) + "</b></div>" +
      "<div><span>" + esc(t("f_phone")) + "</span><b>" + esc(p.phone) + "</b></div>" +
      "<div><span>" + esc(t("f_email")) + "</span><b>" + esc(p.email) + "</b></div>" +
      "<div><span>" + esc(isG ? t("f_country") : t("f_bizno")) + "</span><b>" + esc(isG ? p.country + " · " + p.bizNo : p.bizNo) + "</b></div>" +
      (isG
        ? "<div><span>" + esc(t("f_license")) + "</span><b>" + esc(p.tourismNo) + "</b></div><div><span>" + esc(t("f_swift")) + "</span><b>" + esc(p.swift) + "</b></div><div><span>" + esc(t("f_iban")) + "</span><b>" + esc(p.iban) + "</b></div><div><span>" + esc(t("f_currency")) + "</span><b>" + esc(p.currency) + "</b></div>"
        : "<div><span>" + esc(t("f_tourism")) + "</span><b>" + esc(p.tourismNo) + "</b></div><div><span>" + esc(t("f_mailorder")) + "</span><b>" + esc(p.mailOrderNo) + "</b></div><div><span>" + esc(t("f_insurance")) + "</span><b>" + esc(p.insuranceNo) + "</b></div><div><span>" + esc(t("f_currency")) + "</span><b>KRW</b></div>") +
      "</div></div>" +
      '<div class="bcard"><div class="bcard-h">' + esc(t("doc_review")) + "</div>" + docsList(p) + "</div>" +
      '<div class="bcard"><div class="bcard-h">' + esc(t("chk_title")) + "</div>" +
      CHECKS.map(function (c) {
        const on = !!p.checks[c[0]];
        return '<button class="bchk' + (on ? " on" : "") + '" type="button" data-b="chk" data-id="' + esc(p.id) + '" data-f="' + c[0] + '">' +
          '<span class="bchk-box">' + (on ? ic("check", 13, 3) : "") + "</span><span>" + esc(t(c[1])) + "</span></button>";
      }).join("") +
      (!allOn ? '<div class="btiny" style="margin-top:8px">' + esc(t("decide_need_all")) + "</div>" : "") +
      '<label class="bfield" style="margin-top:12px"><span>' + esc(t("review_note")) + '</span><textarea id="pNote" rows="2">' + esc(p.reviewNote || "") + "</textarea></label>" +
      '<div class="bbtn-row3">' +
      '<button class="bbtn primary" type="button" data-b="pApprove" data-id="' + esc(p.id) + '"' + (allOn && p.status !== "approved" ? "" : " disabled") + ">" + ic("check", 15) + esc(t("decide_approve")) + "</button>" +
      '<button class="bbtn violet" type="button" data-b="pInfo" data-id="' + esc(p.id) + '">' + ic("alert", 15) + esc(t("decide_info")) + "</button>" +
      '<button class="bbtn red" type="button" data-b="pReject" data-id="' + esc(p.id) + '">' + ic("x", 15) + esc(t("decide_reject")) + "</button>" +
      "</div></div>";
  }

  /* ---------- PARTNER my page / KYB form ---------- */
  function partnerMyPage() {
    const s = ST.session();
    const p = ST.partnerById(s.partnerId);
    if (!p) return kybForm();
    return '<div class="bcard"><div class="bcard-h">' + esc(p.company) + " " + statusChip("p", p.status) + "</div>" +
      '<div class="bform-s">' + (p.status === "approved" ? "승인 완료 — 상품 등록과 판매가 가능합니다." : p.status === "review" ? "본사 심사가 진행 중입니다. 증빙 실사 후 결과가 여기 표시됩니다." : p.status === "info" ? "서류 보완 요청: " + (p.reviewNote || "-") : "반려·차단: " + (p.reviewNote || "-")) + "</div>" +
      '<div class="bkv4">' +
      "<div><span>" + esc(t("f_ceo")) + "</span><b>" + esc(p.ceo) + "</b></div>" +
      "<div><span>" + esc(t("f_phone")) + "</span><b>" + esc(p.phone) + "</b></div>" +
      "<div><span>" + esc(t("f_email")) + "</span><b>" + esc(p.email) + "</b></div>" +
      "<div><span>" + esc(t("f_currency")) + "</span><b>" + esc(p.currency) + "</b></div></div></div>" +
      '<div class="bcard"><div class="bcard-h">' + esc(t("doc_review")) + "</div>" + docsList(p) + "</div>";
  }
  function kybForm() {
    if (!V.kform) V.kform = { kind: "domestic", docs: {} };
    const f = V.kform;
    const isG = f.kind === "global";
    return '<div class="bcard"><div class="bcard-h">' + esc(t("login_signup")) + "</div>" +
      '<div class="bform-s">' + esc(isG ? t("f_currency") + " · SWIFT/IBAN 증빙 제출" : "사업자등록증 · 관광사업등록증 · 통신판매업 · 공제증서 · 통장사본 제출") + "</div>" +
      '<div class="bchips">' +
      [["domestic", "kind_domestic"], ["global", "kind_global"]].map(function (k) {
        return '<button class="bpick' + (f.kind === k[0] ? " on" : "") + '" type="button" data-b="kKind" data-v="' + k[0] + '">' + esc(t(k[1])) + "</button>";
      }).join("") + "</div>" +
      '<div class="bgrid2 tight">' +
      field("kCompany", "f_company", f.company) + field("kCeo", "f_ceo", f.ceo) +
      field("kPhone", "f_phone", f.phone) + field("kEmail", "f_email", f.email, "email") +
      (isG ? field("kCountry", "f_country", f.country) + field("kBizNo", "f_license_no", f.bizNo, "", "예) ID 9120.4488.772")
        : field("kBizNo", "f_bizno", f.bizNo, "", "예) 123-45-67890")) +
      (isG
        ? field("kTourism", "f_travellicense", f.tourismNo, "", "예) NIB 8120119022345") + field("kSwift", "f_swift", f.swift, "", "예) CENAIDJA")
        : field("kTourism", "f_tourism", f.tourismNo) + field("kMail", "f_mailorder", f.mailOrderNo)) +
      (isG ? field("kIban", "f_iban", f.iban) + field("kRefs", "f_refs", f.website, "url", "https://…")
        : field("kInsurance", "f_insurance", f.insuranceNo) + field("kWebsite", "f_refs", f.website, "url", "https://…")) +
      "</div>" +
      '<label class="bfield"><span>' + esc(t("f_currency")) + '</span><select id="kCurrency">' +
      D.CURRENCIES.map(function (c) { return '<option' + ((f.currency || (isG ? "USD" : "KRW")) === c ? " selected" : "") + ">" + c + "</option>"; }).join("") + "</select></label>" +
      '<div class="bdocs-up">' + upBox("bizcert", "doc_bizcert", f) + (isG ? upBox("travellicense", "f_travellicense", f) : upBox("tourism", "f_tourism", f)) +
      (isG ? upBox("refs", "f_refs", f) : upBox("mailorder", "f_mailorder", f)) +
      (isG ? upBox("bank", "f_swift", f) : upBox("insurance", "f_insurance", f)) +
      (isG ? "" : upBox("bankcopy", "f_bankcopy", f)) + "</div>" +
      '<button class="bbtn primary" type="button" data-b="kybSubmit">' + ic("upload", 15) + esc(t("submit")) + "</button>" +
      '<p class="btiny center">' + esc(t("savings_note")) + "</p></div>";
  }
  function field(id, label, val, type, ph) {
    return '<label class="bfield"><span>' + esc(t(label)) + '</span><input id="' + id + '" type="' + (type || "text") + '" value="' + esc(val || "") + '" placeholder="' + esc(ph || "") + '"></label>';
  }
  function upBox(key, label, f) {
    const d = f.docs && f.docs[key];
    return '<label class="bup"><input type="file" accept="application/pdf,image/*" data-bfile="' + key + '" hidden>' +
      '<span class="bup-ic">' + ic("upload", 15) + "</span><b>" + esc(t(label)) + "</b>" +
      "<span>" + (d ? "📎 " + esc(d.name) : "PDF · JPG 첨부") + "</span></label>";
  }

  /* ---------- render root ---------- */
  function render() {
    const root = document.getElementById("b2bRoot");
    if (!root) return;
    const s = ST.session();
    if (!s) { root.innerHTML = loginScreen(); return; }
    let body;
    switch (V.view) {
      case "partners": body = V.partnerSel ? partnerDetail(ST.partnerById(V.partnerSel)) : partnersList(); break;
      case "mypage": body = partnerMyPage(); break;
      case "products": body = window.B2B_VIEWS.products(); break;
      case "supply": body = window.B2B_VIEWS.supply(); break;
      case "myproducts": body = window.B2B_VIEWS.myproducts(); break;
      case "lives": body = window.B2B_VIEWS.lives(); break;
      case "mylive": body = window.B2B_VIEWS.mylive(); break;
      case "orders": body = window.B2B_VIEWS.orders(); break;
      case "settle": body = window.B2B_VIEWS.settle(); break;
      case "mysettle": body = window.B2B_VIEWS.mysettle(); break;
      case "corp": body = window.B2B_VIEWS.corp ? window.B2B_VIEWS.corp() : emptyBox("기업 전용 · 폐쇄몰 모듈을 불러오지 못했습니다"); break;
      case "notify": body = window.B2B_VIEWS.notify ? window.B2B_VIEWS.notify() : emptyBox("알림 · 메시징 모듈을 불러오지 못했습니다"); break;
      default: body = dash();
    }
    root.innerHTML = shell(body);
  }

  /* ---------- actions (core set) ---------- */
  function readKYB() {
    const $ = function (id) { return document.getElementById(id); };
    const f = V.kform || (V.kform = { kind: "domestic", docs: {} });
    f.company = ($("kCompany") || {}).value || "";
    f.ceo = ($("kCeo") || {}).value || "";
    f.phone = ($("kPhone") || {}).value || "";
    f.email = ($("kEmail") || {}).value || "";
    f.country = ($("kCountry") || {}).value || "";
    f.bizNo = ($("kBizNo") || {}).value || "";
    f.tourismNo = ($("kTourism") || {}).value || "";
    f.mailOrderNo = ($("kMail") || {}).value || "";
    f.insuranceNo = ($("kInsurance") || {}).value || "";
    f.swift = ($("kSwift") || {}).value || "";
    f.iban = ($("kIban") || {}).value || "";
    f.website = ($("kWebsite") || $("kRefs") || {}).value || "";
    f.currency = ($("kCurrency") || {}).value || (f.kind === "global" ? "USD" : "KRW");
    f.docs = f.docs || {};
  }
  const A = {
    lang: function () { D.setLang(D.lang() ? 0 : 1); render(); },
    nav: function (el) { V.view = el.dataset.v; V.partnerSel = null; V.productSel = null; V.pform = null; render(); },
    switch: function () { ST.setSession(null); V.view = "dash"; render(); },
    logout: function () { ST.setSession(null); render(); },
    loginAdmin: function () { ST.setSession({ role: "admin", lang: D.lang() }); V.view = "dash"; render(); },
    loginPartner: function (el) { ST.setSession({ role: "partner", partnerId: el.dataset.id }); V.view = "dash"; render(); },
    kybStart: function () { ST.setSession({ role: "partner", partnerId: null }); V.view = "mypage"; render(); },
    kKind: function (el) { readKYB(); V.kform.kind = el.dataset.v; render(); },
    kybSubmit: function () {
      readKYB();
      const f = V.kform;
      const isG = f.kind === "global";
      const need = isG ? ["company", "ceo", "phone", "email", "country", "bizNo", "tourismNo", "swift", "iban"] : ["company", "ceo", "phone", "email", "bizNo", "tourismNo", "mailOrderNo", "insuranceNo"];
      const missing = need.filter(function (k) { return !String(f[k] || "").trim(); });
      const needDoc = isG ? ["license", "travellicense", "refs", "bank"] : ["bizcert", "tourism", "mailorder", "insurance", "bankcopy"];
      const missDoc = needDoc.filter(function (k) { return !f.docs[k]; });
      if (missing.length || missDoc.length) { alert((missing.length ? "필수 입력: " + missing.join(", ") + "\n" : "") + (missDoc.length ? "필수 증빙 첨부: " + missDoc.join(", ") : "")); return; }
      const p = {
        id: ST.nextId("p"), kind: f.kind, company: f.company, ceo: f.ceo, phone: f.phone, email: f.email,
        country: f.country || (isG ? "-" : "대한민국"), currency: f.currency,
        bizNo: f.bizNo, tourismNo: f.tourismNo, mailOrderNo: f.mailOrderNo || "", insuranceNo: f.insuranceNo || "",
        website: f.website || "", swift: f.swift || "", iban: f.iban || "",
        docs: f.docs, status: "review", checks: isG ? { license: false, docs: false, refs: false, swift: false, local: false } : { nts: false, docs: false, insurance: false, bank: false, call: false },
        reviewNote: ""
      };
      db().partners.push(p);
      ST.save();
      ST.setSession({ role: "partner", partnerId: p.id });
      V.view = "mypage";
      render();
    },
    backList: function () { V.partnerSel = null; V.productSel = null; render(); },
    selPartner: function (el) { V.partnerSel = el.dataset.id; render(); },
    chk: function (el) {
      const p = ST.partnerById(el.dataset.id);
      if (!p) return;
      p.checks[el.dataset.f] = !p.checks[el.dataset.f];
      const note = document.getElementById("pNote");
      if (note) p.reviewNote = note.value;
      ST.save(); render();
    },
    pNoteSave: function () {
      const p = ST.partnerById(V.partnerSel);
      const note = document.getElementById("pNote");
      if (p && note) { p.reviewNote = note.value; ST.save(); }
    },
    pApprove: function (el) {
      const p = ST.partnerById(el.dataset.id);
      if (!p) return;
      const CHECKS = p.kind === "global" ? ["license", "docs", "refs", "swift", "local"] : ["nts", "docs", "insurance", "bank", "call"];
      if (!CHECKS.every(function (c) { return p.checks[c]; })) { alert(t("decide_need_all")); return; }
      const note = document.getElementById("pNote");
      if (note) p.reviewNote = note.value;
      p.status = "approved"; p.reviewedAt = Date.now();
      ST.save(); render();
    },
    pInfo: function (el) {
      const p = ST.partnerById(el.dataset.id);
      if (!p) return;
      const note = document.getElementById("pNote");
      p.reviewNote = note ? note.value : "";
      p.status = "info";
      ST.save(); render();
    },
    pReject: function (el) {
      const p = ST.partnerById(el.dataset.id);
      if (!p) return;
      const note = document.getElementById("pNote");
      p.reviewNote = note ? note.value : "";
      p.status = "rejected";
      ST.save(); render();
    },
    docClose: function () { V.doc = null; render(); },
    docPrint: function () { try { window.print(); } catch (e) {} }
  };

  /* file uploads (KYB) */
  document.addEventListener("change", function (e) {
    const el = e.target;
    if (!el || !el.dataset || !el.dataset.bfile) return;
    const key = el.dataset.bfile;
    const f = V.kform || (V.kform = { kind: "domestic", docs: {} });
    f.docs = f.docs || {};
    const file = el.files && el.files[0];
    if (!file) return;
    const rec = { name: file.name, size: file.size, type: file.type };
    /* paint the slot in place — replacing the whole form would drop the other file inputs
       a partner is attaching at the same moment */
    const finish = function () {
      readKYB();
      const box = el.closest ? el.closest(".bup") : null;
      if (!box) { render(); return; }
      const spans = box.querySelectorAll("span");
      const st = spans[spans.length - 1];
      if (st && f.docs[key]) st.textContent = "📎 " + f.docs[key].name;
      if (rec.dataUrl && !box.querySelector("img.bdoc-img")) {
        const im = document.createElement("img");
        im.className = "bdoc-img";
        im.src = rec.dataUrl;
        im.alt = "";
        box.appendChild(im);
      }
    };
    if (file.type.indexOf("image/") === 0 && file.size < 400 * 1024) {
      const r = new FileReader();
      r.onload = function () { rec.dataUrl = r.result; f.docs[key] = rec; finish(); };
      r.onerror = function () { f.docs[key] = rec; finish(); };
      r.readAsDataURL(file);
    } else {
      f.docs[key] = rec; finish();
    }
  });

  return {
    V: V, esc: esc, nf: nf, won: won, ic: ic, qrHTML: qrHTML,
    CH_IP: CH_IP, ST_P: ST_P, TONE_P: TONE_P, ST_PR: ST_PR, TONE_PR: TONE_PR, ST_O: ST_O, TONE_O: TONE_O, ST_S: ST_S, TONE_S: TONE_S,
    statusChip: statusChip, chLbl: chLbl, catLbl: catLbl, dLbl: dLbl, emptyBox: emptyBox, kpi: kpi,
    paper: paper, openDoc: openDoc, field: field,
    db: function () { return ST.load(); },
    ST: ST, D: D, t: t,
    render: render, actions: A
  };
})();
