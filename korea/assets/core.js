/* Korea Pass — core: state, i18n helpers, icons, scenes, router, sheets. */
(function () {
  "use strict";

  const LANGS = window.LANGS;
  const LANG_META = window.LANG_META;
  const D = window.DATA;
  const KEY = "koreapass.v4";

  const defaults = {
    lang: -1,
    tab: "home",
    balance: 12000,
    cart: null,
    order: null,
    bookings: [],
    receipts: [],
    done: {},
    plan: null,
    climate: null,
    arex: 0,
    fxCur: null,
    fxKrw: 100000,
    taxiDest: "t1",
    loc: null,
    passes: [],
    entryDone: {},
    walletTab: "overview",
    trip: null
  };
  const tripDefaults = {
    pill: "flights",
    fFrom: "lax", fTo: "icn", fTrip: "round", fSort: "best", fPax: 1, fDate: 3, fRet: 10, fAddons: {},
    stayMode: "short", stayId: null, stayIn: 3, stayNights: 3, stayMonths: 1, stayGuests: 2,
    carMode: "rental", carPick: "seoul", carDays: 3, carIns: false,
    chDate: 3, chTime: "09:00", chPax: 2,
    railDate: 3, railClass: "std", railPax: 1, railTime: null,
    gLang: "all", gSpec: "all", gDate: 3, gDur: "half", gGroup: 2,
    vsRegion: "us", vsPurpose: "keta", vsEntry: 0, vsSteps: "in",
    toursMarket: "auto", toursDur: "all", toursTheme: "all", tourDate: 3, tourPax: 2, tourGLang: null, tourNotes: {},
    builder: { market: "auto", dur: "any", purpose: "any", pax: 2, needs: {} }
  };

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { saved = {}; }
  const state = Object.assign({}, defaults, saved);
  if (!Array.isArray(state.bookings)) state.bookings = [];
  if (!Array.isArray(state.receipts)) state.receipts = [];
  if (!state.done) state.done = {};
  if (!Array.isArray(state.passes)) state.passes = [];
  if (!state.entryDone) state.entryDone = {};
  state.trip = Object.assign({}, tripDefaults, state.trip || {});
  if (!state.trip.fAddons) state.trip.fAddons = {};
  if (!state.trip.tourNotes) state.trip.tourNotes = {};
  state.trip.builder = Object.assign({ market: "auto", dur: "any", purpose: "any", pax: 2, needs: {} }, state.trip.builder || {});
  if (!state.trip.builder.needs) state.trip.builder.needs = {};
  if (["tour", "tourDone", "builder"].indexOf(state.trip.pill) >= 0) state.trip.pill = "tours";
  if (!state.plan) state.plan = D.defaults.map(function (p) { return Object.assign({}, p); });

  function persist() {
    try {
      const slim = {
        lang: state.lang, tab: state.tab, balance: state.balance, cart: state.cart,
        order: state.order, bookings: state.bookings, receipts: state.receipts,
        done: state.done, plan: state.plan, climate: state.climate, arex: state.arex,
        fxCur: state.fxCur, fxKrw: state.fxKrw, taxiDest: state.taxiDest, loc: state.loc,
        passes: state.passes, entryDone: state.entryDone, trip: state.trip, walletTab: state.walletTab
      };
      localStorage.setItem(KEY, JSON.stringify(slim));
    } catch (e) { /* storage can be full or blocked — the app still works */ }
  }

  /* ---------- language ---------- */
  function detectLang() {
    const raw = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    const i = LANGS.indexOf(raw.slice(0, 2));
    if (i >= 0) return i;
    if (raw.indexOf("zh") === 0) return 3;
    return 0;
  }
  let LI = state.lang >= 0 && state.lang < LANGS.length ? state.lang : detectLang();
  if (state.lang < 0) state.lang = LI;

  function t(key, vars) {
    const row = window.STR[key];
    if (!row) return key;
    let s = row[LI] || row[0] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split("{" + k + "}").join(vars[k]);
      });
    }
    return s;
  }
  function L(arr) {
    if (!arr) return "";
    if (typeof arr === "string") return arr;
    return arr[LI] || arr[0] || "";
  }
  function nf(n) {
    return Math.round(Number(n) || 0).toLocaleString("en-US");
  }
  function won(n) { return "₩" + nf(n); }
  function curByCode(code) {
    return D.currencies.filter(function (c) { return c.code === code; })[0] || D.currencies[0];
  }
  function money(n, cur) {
    const c = typeof cur === "string" ? curByCode(cur) : cur;
    const v = Number(n) || 0;
    return c.symbol + v.toLocaleString("en-US", { minimumFractionDigits: c.dec, maximumFractionDigits: c.dec });
  }
  function autoCurrency() {
    return ["USD", "USD", "JPY", "CNY", "EUR", "EUR", "AED", "USD", "USD", "USD", "USD", "INR", "EUR", "USD"][LI] || "USD";
  }
  function isRTL() { return LANGS[LI] === "ar" || LANGS[LI] === "he"; }
  function applyDir() {
    const html = document.documentElement;
    html.lang = LANGS[LI];
    html.dir = isRTL() ? "rtl" : "ltr";
    if (app) app.dataset.rtl = isRTL() ? "1" : "0";
  }
  if (!state.fxCur) state.fxCur = autoCurrency();

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  /* ---------- icons ---------- */
  const P = {
    home: '<path d="M4 10.6 12 4l8 6.6V20a1 1 0 0 1-1 1h-4.6v-6.2H9.6V21H5a1 1 0 0 1-1-1z"/>',
    train: '<rect x="4.5" y="3.5" width="15" height="13" rx="3.5"/><path d="M4.5 10.5h15M8.5 17.5 6 21M15.5 17.5 18 21"/><circle cx="9" cy="13.6" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="13.6" r="1" fill="currentColor" stroke="none"/>',
    eat: '<path d="M7 3v5.6a2.2 2.2 0 0 0 4.4 0V3M9.2 3v5.4M9.2 10.8V21M16.8 3c2 2.4 2 5.6 0 8v10"/>',
    wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 16.5z"/><path d="M4 8.2h13.2"/><circle cx="16.2" cy="12.4" r="1.1" fill="currentColor" stroke="none"/>',
    help: '<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3.4v5M12 15.6v5M3.4 12h5M15.6 12h5"/>',
    sparkle: '<path d="M12 3.2l1.9 5.2 5.2 1.9-5.2 1.9L12 17.4l-1.9-5.2L4.9 10.3l5.2-1.9z"/><path d="M18.4 15.2l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z"/>',
    sim: '<path d="M7 3.5h7.3L19 8v12.4a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z"/><path d="M9.5 11.5h5M9.5 15h5M14 3.5V8h4.6"/>',
    scooter: '<circle cx="5.6" cy="17.5" r="2.6"/><circle cx="18.4" cy="17.5" r="2.6"/><path d="M8.2 17.5h7.6M16.2 17.5 14 9.5h-2.6M14 9.5h3.2"/>',
    ticket: '<path d="M4 9V7.6a1.1 1.1 0 0 1 1.1-1.1h13.8A1.1 1.1 0 0 1 20 7.6V9a3 3 0 0 0 0 6v1.4a1.1 1.1 0 0 1-1.1 1.1H5.1A1.1 1.1 0 0 1 4 16.4V15a3 3 0 0 0 0-6Z"/><path d="M14.6 7.2v9.6" stroke-dasharray="1.6 2.2"/>',
    lang: '<path d="M4 6.5h7.6M7.8 4.4v2.1c0 3.8-1.9 6.4-4.3 7.9M5.6 10.2c1.3 2.3 3.2 3.8 5.6 4.7"/><path d="M12.8 20.2 16.2 11l3.4 9.2M14.1 17.1h4.3"/>',
    receipt: '<path d="M6 3.6h12v17l-3-2-3 2-3-2-3 2z"/><path d="M9 8.2h6M9 11.8h6M9 15.4h3.4"/>',
    alert: '<path d="M12 3.6 2.9 20h18.2z"/><path d="M12 9.4v4.6"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/>',
    pin: '<path d="M12 21s6.4-5.4 6.4-10.4a6.4 6.4 0 1 0-12.8 0C5.6 15.6 12 21 12 21Z"/><circle cx="12" cy="10.4" r="2.4"/>',
    clock: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.2V12l3.2 1.9"/>',
    chevron: '<path d="M9.5 5.8 15.7 12l-6.2 6.2"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5.5v13M5.5 12h13"/>',
    minus: '<path d="M5.5 12h13"/>',
    check: '<path d="M5 12.6 9.6 17 19 7"/>',
    speaker: '<path d="M4 9.4h3.1L11.4 6v12L7.1 14.6H4z"/><path d="M14.8 8.6a4.8 4.8 0 0 1 0 6.8M17.4 6a8.4 8.4 0 0 1 0 12"/>',
    phone: '<path d="M6.6 3.9 9 3.3l2 4.4-1.8 1.4a12.4 12.4 0 0 0 5.7 5.7l1.4-1.8 4.4 2-.6 2.4a2 2 0 0 1-2.2 1.5C11.6 18.2 5.8 12.4 5.1 6.1a2 2 0 0 1 1.5-2.2Z"/>',
    arrow: '<path d="M4.5 12h14M12.5 6l6 6-6 6"/>',
    qr: '<rect x="3.5" y="3.5" width="6.4" height="6.4" rx="1.4"/><rect x="14.1" y="3.5" width="6.4" height="6.4" rx="1.4"/><rect x="3.5" y="14.1" width="6.4" height="6.4" rx="1.4"/><path d="M14.1 14.1h6.4v6.4h-2.6M14.1 17.6h2.8M20.5 17.6v0"/>',
    globe: '<circle cx="12" cy="12" r="8.6"/><path d="M3.6 9.2h16.8M3.6 14.8h16.8M12 3.4c2.4 2.3 3.6 5.3 3.6 8.6s-1.2 6.3-3.6 8.6c-2.4-2.3-3.6-5.3-3.6-8.6S9.6 5.7 12 3.4Z"/>',
    star: '<path d="M12 3.6l2.6 5.4 5.9.9-4.3 4.1 1 5.9-5.2-2.9-5.2 2.9 1-5.9L3.5 9.9l5.9-.9z"/>',
    camera: '<path d="M4 8.6h3.2l1.3-2h7l1.3 2H20v10.1H4z"/><circle cx="12" cy="13.4" r="3.1"/>',
    cart: '<path d="M6.2 8h11.6l-1.1 12H7.3z"/><path d="M9.2 8V6.6a2.8 2.8 0 0 1 5.6 0V8"/>',
    key: '<circle cx="8.5" cy="8.5" r="4"/><path d="M11.4 11.4 20 20M16.4 16.4l2-2M18.8 18.8l1.6-1.6"/>',
    info: '<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5.4"/><circle cx="12" cy="7.9" r="1" fill="currentColor" stroke="none"/>',
    book: '<path d="M5 5.2h5.4A2.6 2.6 0 0 1 13 7.8v11.4a2 2 0 0 0-2-2H5z"/><path d="M19 5.2h-1.4A2.6 2.6 0 0 0 15 7.8v11.4a2 2 0 0 1 2-2h2z"/>',
    bag: '<path d="M5.6 8h12.8l-1 12H6.6z"/><path d="M9 8V6.6a3 3 0 0 1 6 0V8"/>',
    trash: '<path d="M5 7h14M9.6 7V4.8h4.8V7M7.2 7l.9 13h7.8l.9-13"/>',
    plane: '<path d="M12 3.4 13.9 9.2l6.4 3v2.2l-6.4-.6-1.9 4.4 2.1 1.9v1.4L12 20.1l-2.1 1.4v-1.4l2.1-1.9-1.9-4.4-6.4.6v-2.2l6.4-3z"/>',
    bed: '<path d="M3.6 18.4v-7.6h16.8v7.6"/><path d="M3.6 14.4h16.8M6.6 10.8V8a1.3 1.3 0 0 1 1.3-1.3h2.2a1.3 1.3 0 0 1 1.3 1.3v2.8"/>',
    car: '<path d="M4.4 16.4h15.2M5.4 16.4v2.1M18.6 16.4v2.1"/><path d="M4.6 16.4 5.9 11l1.6-3.3h9L18.1 11l1.3 5.4z"/><circle cx="8.3" cy="13.6" r=".9" fill="currentColor" stroke="none"/><circle cx="15.7" cy="13.6" r=".9" fill="currentColor" stroke="none"/>',
    guide: '<circle cx="12" cy="8.2" r="3.3"/><path d="M5.6 20c.7-3.5 3.3-5.3 6.4-5.3s5.7 1.8 6.4 5.3"/>',
    passport: '<rect x="5" y="3.5" width="14" height="17" rx="2.2"/><circle cx="12" cy="10.4" r="3"/><path d="M12 7.4v6M9.3 10.4h5.4M8.6 17.4h6.8"/>',
    search: '<circle cx="11" cy="11" r="6.3"/><path d="M15.6 15.6 20.4 20.4"/>',
    calendar: '<rect x="4" y="5.6" width="16" height="14.8" rx="2.2"/><path d="M4 10.2h16M8.4 3.6v4M15.6 3.6v4"/>',
    users: '<circle cx="9.4" cy="8.6" r="2.9"/><path d="M3.8 19c.6-3 2.9-4.6 5.6-4.6s5 1.6 5.6 4.6"/><path d="M15.5 6.2a2.9 2.9 0 0 1 0 5.6M17.6 14.6c1.5.5 2.5 1.7 2.9 4.4"/>',
    shield: '<path d="M12 3.4 19 6v6c0 4.2-3 7-7 8.6C8 19 5 16.2 5 12V6z"/><path d="M9 12.2 11.2 14.4 15.2 10"/>',
    doc: '<path d="M6.5 3.5h7.2L18 7.8v12.7H6.5z"/><path d="M13.6 3.5v4.4H18M9 12h6M9 15.2h6"/>',
    swap: '<path d="M6.5 8.5h11l-3-3M17.5 15.5h-11l3 3"/>',
    tour: '<path d="M6 3.8v16.4"/><path d="M6 4.8h10.6l-2 3.3 2 3.3H6z"/>',
    golf: '<path d="M9 3.8v16.4M9 4.4l8.4 3.4L9 11.2"/><circle cx="6.4" cy="20" r="1.5"/><circle cx="11.6" cy="20" r="1.5"/>'
  };
  function ic(name, size, stroke) {
    const s = size || 22;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' +
      (stroke || 1.7) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || P.info) + "</svg>";
  }

  /* ---------- illustrated scenes (no external images, never broken) ---------- */
  let seq = 0;
  const MOTIFS = {
    brick: function (c) {
      return '<g fill="#10203c" opacity=".55"><rect x="0" y="74" width="200" height="46"/></g>' +
        '<g opacity=".92">' +
        '<rect x="10" y="58" width="42" height="38" rx="2" fill="#2A1A14"/>' +
        '<rect x="58" y="48" width="34" height="48" rx="2" fill="#3A241B"/>' +
        '<rect x="98" y="64" width="46" height="32" rx="2" fill="#2A1A14"/>' +
        '<rect x="150" y="44" width="40" height="52" rx="2" fill="#3A241B"/>' +
        '</g><g fill="' + c + '" opacity=".85">' +
        '<rect x="16" y="66" width="8" height="9" rx="1"/><rect x="30" y="66" width="8" height="9" rx="1"/>' +
        '<rect x="64" y="56" width="7" height="8" rx="1"/><rect x="76" y="56" width="7" height="8" rx="1"/>' +
        '<rect x="104" y="72" width="9" height="9" rx="1"/><rect x="122" y="72" width="9" height="9" rx="1"/>' +
        '<rect x="156" y="52" width="8" height="8" rx="1"/><rect x="170" y="52" width="8" height="8" rx="1"/>' +
        '</g><g stroke="#F3D9C6" stroke-width="1.6" opacity=".5" fill="none"><path d="M0 96h200M0 108h200"/></g>';
    },
    roof: function (c) {
      return '<g fill="#151E33" opacity=".9">' +
        '<path d="M4 74 Q28 58 52 74 L52 78 Q28 66 4 78Z"/>' +
        '<path d="M62 68 Q92 48 122 68 L122 73 Q92 56 62 73Z"/>' +
        '<path d="M132 76 Q158 60 184 76 L184 80 Q158 68 132 80Z"/></g>' +
        '<g fill="#E8D6C3" opacity=".8">' +
        '<rect x="16" y="78" width="24" height="26"/><rect x="76" y="72" width="32" height="32"/>' +
        '<rect x="146" y="80" width="24" height="24"/></g>' +
        '<g fill="#3B2C26" opacity=".7"><rect x="26" y="88" width="7" height="16"/><rect x="88" y="84" width="8" height="20"/><rect x="156" y="90" width="7" height="14"/></g>' +
        '<path d="M0 104h200v16H0z" fill="#241C22" opacity=".55"/>';
    },
    neon: function (c) {
      return '<g fill="#0B1B3B" opacity=".72"><rect x="0" y="40" width="200" height="80"/></g>' +
        '<g opacity=".95">' +
        '<rect x="14" y="30" width="16" height="52" rx="3" fill="#FF5A57" opacity=".85"/>' +
        '<rect x="38" y="22" width="12" height="60" rx="3" fill="' + c + '" opacity=".8"/>' +
        '<rect x="162" y="34" width="14" height="50" rx="3" fill="#00B7A6" opacity=".8"/>' +
        '<rect x="184" y="44" width="9" height="40" rx="2" fill="#FFD166" opacity=".85"/></g>' +
        '<g stroke="#FFE9B0" stroke-width="1.4" opacity=".55" fill="none"><rect x="52" y="46" width="40" height="20" rx="3"/><rect x="100" y="30" width="46" height="16" rx="3"/></g>' +
        '<g fill="#FFF3D0" opacity=".75"><circle cx="28" cy="96" r="3"/><circle cx="72" cy="90" r="2.4"/><circle cx="120" cy="98" r="2.8"/><circle cx="168" cy="94" r="2.4"/></g>';
    },
    gate: function (c) {
      return '<g fill="#1B2440" opacity=".9"><path d="M20 78 Q100 48 180 78 L180 84 Q100 58 20 84Z"/></g>' +
        '<g fill="#E9C9A0" opacity=".85"><rect x="34" y="84" width="16" height="26"/><rect x="150" y="84" width="16" height="26"/><rect x="88" y="86" width="24" height="24"/></g>' +
        '<g fill="#2A2338" opacity=".8"><rect x="30" y="86" width="6" height="24"/><rect x="56" y="86" width="6" height="24"/><rect x="138" y="86" width="6" height="24"/><rect x="164" y="86" width="6" height="24"/></g>' +
        '<path d="M0 108h200v12H0z" fill="#221A2A" opacity=".6"/>' +
        '<g fill="' + c + '" opacity=".55"><circle cx="26" cy="30" r="12"/></g>';
    },
    wave: function (c) {
      return '<g fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity=".35"><path d="M0 70q26-10 52 0t52 0 52 0 44 0"/><path d="M0 84q26-10 52 0t52 0 52 0 44 0"/></g>' +
        '<path d="M0 92q40-16 82-2t58 2 60-6v34H0z" fill="#08364F" opacity=".85"/>' +
        '<path d="M0 100q46-12 90 0t110-4v24H0z" fill="' + c + '" opacity=".55"/>' +
        '<g fill="#0B1B3B" opacity=".9"><rect x="128" y="46" width="8" height="34"/><rect x="150" y="34" width="10" height="46"/><rect x="168" y="52" width="12" height="28"/></g>';
    },
    mountain: function (c) {
      return '<path d="M0 96 54 40l30 34 24-20 44 42 20-16 28 26v14H0z" fill="#123A46" opacity=".9"/>' +
        '<path d="M54 40 40 56l14-4 12 10z" fill="#E9F7F4" opacity=".85"/>' +
        '<path d="M0 106h200v14H0z" fill="#0B2A33" opacity=".9"/>' +
        '<circle cx="158" cy="30" r="13" fill="' + c + '" opacity=".6"/>' +
        '<g fill="' + c + '" opacity=".55"><circle cx="30" cy="104" r="4"/><circle cx="112" cy="108" r="3"/><circle cx="176" cy="104" r="3.4"/></g>';
    },
    stage: function (c) {
      return '<path d="M52 0 26 92h28L74 0z" fill="' + c + '" opacity=".35"/><path d="M148 0 174 92h-28L126 0z" fill="' + c + '" opacity=".3"/>' +
        '<path d="M100 0 88 92h24L116 0z" fill="#FFFFFF" opacity=".16"/>' +
        '<g fill="#0B1B3B" opacity=".85"><rect x="0" y="88" width="200" height="32"/></g>' +
        '<g fill="#F4D7F0" opacity=".8"><circle cx="42" cy="98" r="4"/><circle cx="70" cy="104" r="3"/><circle cx="126" cy="102" r="3.6"/><circle cx="158" cy="96" r="4.4"/></g>';
    },
    grill: function (c) {
      return '<g fill="#0B1B3B" opacity=".78"><rect x="0" y="84" width="200" height="36"/></g>' +
        '<g stroke="#3B241A" stroke-width="3" opacity=".9"><path d="M0 92h200M0 102h200"/></g>' +
        '<g fill="' + c + '" opacity=".9"><rect x="24" y="46" width="46" height="30" rx="6"/><rect x="82" y="38" width="52" height="34" rx="6"/><rect x="146" y="52" width="38" height="26" rx="6"/></g>' +
        '<g stroke="#FFFFFF" stroke-width="1.3" opacity=".4" fill="none"><path d="M40 58h18M96 50h24M158 62h14"/></g>' +
        '<g fill="#FFFFFF" opacity=".22"><circle cx="52" cy="24" r="8"/><circle cx="74" cy="16" r="6"/><circle cx="132" cy="20" r="7"/></g>';
    },
    snow: function (c) {
      return '<g fill="#FFFFFF" opacity=".22"><circle cx="34" cy="28" r="16"/><circle cx="66" cy="20" r="10"/><circle cx="164" cy="26" r="14"/></g>' +
        '<g fill="' + c + '" opacity=".9"><path d="M100 38 76 82h48z"/></g>' +
        '<g fill="#FFFFFF" opacity=".85"><circle cx="100" cy="62" r="7"/><circle cx="86" cy="74" r="5"/><circle cx="114" cy="74" r="5"/></g>' +
        '<g fill="#FFFFFF" opacity=".5"><circle cx="24" cy="62" r="2.4"/><circle cx="46" cy="96" r="2"/><circle cx="150" cy="66" r="2.6"/><circle cx="176" cy="94" r="2"/><circle cx="120" cy="104" r="1.8"/></g>' +
        '<path d="M0 104h200v16H0z" fill="#FFFFFF" opacity=".2"/>';
    },
    dome: function (c) {
      return '<g fill="#0E3A2E" opacity=".85"><path d="M40 96a40 40 0 0 1 80 0z"/></g>' +
        '<g fill="' + c + '" opacity=".95"><path d="M58 96a22 22 0 0 1 44 0z"/></g>' +
        '<g fill="#0E3A2E" opacity=".85"><rect x="30" y="96" width="100" height="6"/></g>' +
        '<g fill="#0E3A2E" opacity=".9"><rect x="146" y="34" width="9" height="64"/><rect x="170" y="48" width="7" height="50"/><circle cx="150.5" cy="30" r="5"/><circle cx="173.5" cy="44" r="3.6"/></g>' +
        '<circle cx="30" cy="26" r="12" fill="' + c + '" opacity=".5"/>';
    },
    leaf: function (c) {
      return '<g fill="#123B1E" opacity=".8"><rect x="0" y="96" width="200" height="24"/></g>' +
        '<g fill="' + c + '" opacity=".85">' +
        '<path d="M100 92C64 86 46 58 52 26c34 2 52 26 52 56z"/>' +
        '<path d="M104 92c36-6 54-34 48-66-34 2-52 26-52 56z" opacity=".7"/></g>' +
        '<g stroke="#0B3B18" stroke-width="1.6" opacity=".55" fill="none"><path d="M100 92V36M104 92V36"/></g>' +
        '<circle cx="164" cy="26" r="10" fill="#FFFFFF" opacity=".18"/>';
    },
    sign: function (c) {
      return '<g fill="#0B1B3B" opacity=".9"><rect x="96" y="60" width="8" height="54"/></g>' +
        '<circle cx="100" cy="46" r="30" fill="' + c + '" opacity=".9"/>' +
        '<circle cx="100" cy="46" r="22" fill="none" stroke="#FFFFFF" stroke-width="3" opacity=".9"/>' +
        '<path d="M85 31 115 61" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>' +
        '<g fill="#0B1B3B" opacity=".55"><rect x="0" y="112" width="200" height="8"/></g>';
    },
    pill: function (c) {
      return '<g transform="rotate(-24 100 60)"><rect x="56" y="40" width="88" height="38" rx="19" fill="' + c + '" opacity=".95"/><path d="M100 40v38" stroke="#FFFFFF" stroke-width="2.2" opacity=".8"/></g>' +
        '<g fill="#FFFFFF" opacity=".3"><circle cx="40" cy="92" r="9"/><circle cx="160" cy="30" r="7"/></g>' +
        '<g fill="#0B1B3B" opacity=".5"><rect x="0" y="104" width="200" height="16"/></g>';
    },
    fabric: function (c) {
      return '<g stroke="' + c + '" stroke-width="10" fill="none" opacity=".85"><path d="M-10 40q60-30 110 0t110 0"/><path d="M-10 66q60-30 110 0t110 0" opacity=".7"/><path d="M-10 92q60-30 110 0t110 0" opacity=".5"/></g>' +
        '<circle cx="168" cy="26" r="12" fill="#FFFFFF" opacity=".25"/>';
    },
    tower: function (c) {
      return '<g fill="#0B1B3B" opacity=".9"><path d="M96 8h8l6 74h-20z"/><rect x="88" y="34" width="24" height="6" rx="3"/></g>' +
        '<g fill="#123A46" opacity=".9"><path d="M0 96q40-24 84-12t116-8v24H0z"/></g>' +
        '<circle cx="100" cy="14" r="4" fill="' + c + '"/>' +
        '<g fill="' + c + '" opacity=".6"><circle cx="34" cy="26" r="10"/><circle cx="166" cy="38" r="7"/></g>' +
        '<g fill="#FFFFFF" opacity=".2"><rect x="120" y="70" width="10" height="26"/><rect x="138" y="62" width="8" height="34"/><rect x="152" y="76" width="12" height="20"/></g>';
    },
    city: function (c) {
      return '<g fill="#0B1B3B" opacity=".9"><rect x="20" y="52" width="26" height="56"/><rect x="54" y="34" width="22" height="74"/><rect x="84" y="62" width="30" height="46"/><rect x="122" y="42" width="24" height="66"/><rect x="154" y="58" width="28" height="50"/></g>' +
        '<g fill="' + c + '" opacity=".8"><rect x="26" y="60" width="6" height="7"/><rect x="36" y="60" width="6" height="7"/><rect x="60" y="42" width="5" height="6"/><rect x="68" y="42" width="5" height="6"/><rect x="128" y="50" width="5" height="6"/><rect x="138" y="50" width="5" height="6"/><rect x="160" y="66" width="6" height="7"/></g>' +
        '<circle cx="170" cy="22" r="12" fill="' + c + '" opacity=".5"/>';
    }
  };

  function sceneSVG(palette, motif) {
    const p = palette || ["#1B3B87", "#4A6FB5", "#DCE6F8"];
    const id = "kg" + (seq++);
    const art = (MOTIFS[motif] || MOTIFS.city)(p[2]);
    return '<svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0.4" y2="1">' +
      '<stop offset="0" stop-color="' + p[0] + '"/><stop offset="1" stop-color="' + p[1] + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="200" height="120" fill="url(#' + id + ')"/>' +
      '<circle cx="42" cy="24" r="17" fill="' + p[2] + '" opacity=".35"/>' +
      art + "</svg>";
  }

  /* ---------- containers ---------- */
  const app = document.getElementById("app");
  const main = document.getElementById("main");
  const tabbar = document.getElementById("tabbar");
  const langLabel = document.getElementById("langLabel");
  const sheetLayer = document.getElementById("sheetLayer");
  const sheetTitle = document.getElementById("sheetTitle");
  const sheetBody = document.getElementById("sheetBody");
  const toastEl = document.getElementById("toast");
  const fab = document.getElementById("fab");
  const cartbarSlot = document.createElement("div");
  cartbarSlot.id = "cartbarSlot";
  app.appendChild(cartbarSlot);

  let toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  function openSheet(title, html, opts) {
    if (!sheetLayer) return;
    sheetTitle.textContent = title || "";
    sheetBody.innerHTML = html || "";
    sheetLayer.classList.remove("hidden");
    sheetBody.scrollTop = 0;
    if (window.KP && window.KP.onSheetOpen) window.KP.onSheetOpen(opts || {});
  }
  function closeSheet() {
    if (!sheetLayer) return;
    sheetLayer.classList.add("hidden");
    if (window.KP && window.KP.onSheetClose) window.KP.onSheetClose();
  }
  function sheetIsOpen() { return sheetLayer && !sheetLayer.classList.contains("hidden"); }

  /* ---------- tabs ---------- */
  const TABS = [
    { id: "home", icon: "home", label: "tab_home" },
    { id: "trip", icon: "plane", label: "tab_trip" },
    { id: "move", icon: "train", label: "tab_move" },
    { id: "eat", icon: "eat", label: "tab_eat" },
    { id: "wallet", icon: "wallet", label: "tab_wallet" }
  ];

  function renderTabbar() {
    tabbar.innerHTML = TABS.map(function (tb) {
      const on = state.tab === tb.id ? " on" : "";
      return '<button class="tab' + on + '" type="button" data-act="tab" data-tab="' + tb.id + '" aria-current="' + (on ? "page" : "false") + '">' +
        '<span class="tab-ic">' + ic(tb.icon, 21) + "</span><span>" + esc(t(tb.label)) + "</span></button>";
    }).join("");
  }

  function render() {
    if (typeof window.renderView !== "function") return;
    main.innerHTML = window.renderView(state.tab);
    main.dataset.tab = state.tab;
    renderTabbar();
    if (typeof window.renderCartbar === "function") window.renderCartbar();
    if (fab) fab.classList.toggle("hidden", state.tab === "ai");
    const fabInterpEl = document.getElementById("fabInterp");
    if (fabInterpEl) fabInterpEl.classList.toggle("hidden", state.tab === "ai" || state.tab === "interp" || state.tab === "admin");
    if (langLabel) langLabel.textContent = LANG_META[LI].code;
    applyDir();
    persist();
  }

  function setTab(tab) {
    if (state.tab === tab) return;
    state.tab = tab;
    if (tab !== "ai") closeSheet();
    render();
    main.scrollTop = 0;
  }

  function setLang(i) {
    if (i < 0 || i >= LANGS.length) return;
    LI = i;
    state.lang = i;
    render();
    if (typeof window.renderAI === "function") window.renderAI();
    persist();
  }

  function applyChrome() {
    if (langLabel) langLabel.textContent = LANG_META[LI].code;
    const lb = document.getElementById("langBtn");
    if (lb) lb.setAttribute("aria-label", t("tab_home") + " · " + LANG_META[LI].name);
    const fabText = document.getElementById("fabText");
    if (fabText) fabText.textContent = t("ai_short");
    applyDir();
  }

  window.KP = {
    state: state, t: t, L: L, nf: nf, won: won, money: money, esc: esc, ic: ic,
    sceneSVG: sceneSVG, render: render, renderTabbar: renderTabbar, setTab: setTab,
    setLang: setLang, toast: toast, openSheet: openSheet, closeSheet: closeSheet,
    sheetIsOpen: sheetIsOpen, persist: persist, autoCurrency: autoCurrency, isRTL: isRTL, applyDir: applyDir,
    curByCode: curByCode, getLangIndex: function () { return LI; }, applyChrome: applyChrome,
    setTripPill: function (pill) {
      if (!pill) return;
      state.trip.pill = pill;
      state.tab = "trip";
      render();
      if (main) main.scrollTop = 0;
    },
    D: D, LANGS: LANGS, LANG_META: LANG_META
  };
})();
