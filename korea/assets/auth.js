/* Korea Pass v7 — member / auth: social login, email login & signup, password reset,
   B2B partner conversion, my page (profile, points & coupons, travel info), auto-fill. */
(function () {
  "use strict";

  const K = window.KP;
  const t = K.t, esc = K.esc, ic = K.ic, state = K.state;
  const KEY = "koreapass.v7.auth";
  const $ = function (id) { return document.getElementById(id); };

  /* ============================================================
     storage
     ============================================================ */
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  const DB = load();
  if (!DB.users) DB.users = {};
  function saveDB() {
    try { localStorage.setItem(KEY, JSON.stringify({ session: DB.session || null, users: DB.users })); } catch (e) { /* storage full */ }
  }
  function me() {
    return DB.session && DB.users[DB.session] ? DB.users[DB.session] : null;
  }
  function isLoggedIn() { return !!me(); }

  function curLangCode() {
    const i = K.getLangIndex();
    return (K.LANGS && K.LANGS[i]) || "en";
  }
  function baseUser(o) {
    return Object.assign({
      name: "", email: "", phone: "", country: "KR", prefLang: curLangCode(),
      provider: "email", pass: "", phoneVerified: false, marketing: false,
      points: 1000, tier: "welcome", b2b: null,
      travel: { passportName: "", passportExp: "", seat: "any", meal: "std", emgName: "", emgPhone: "" },
      createdAt: Date.now()
    }, o);
  }

  /* demo social accounts (prototype: no OAuth keys needed) */
  const SOCIAL = {
    kakao: { name: "이승우", email: "seungwoo@kakao.demo", phone: "010-0000-0000" },
    naver: { name: "이승우", email: "seungwoo@naver.demo", phone: "010-0000-0000" },
    google: { name: "Seungwoo Lee", email: "seungwoo.lee@demo.koreapass.app", phone: "" },
    apple: { name: "Seungwoo Lee", email: "seungwoo.lee@privaterelay.demo", phone: "" }
  };

  const COUNTRIES = [
    { code: "KR", ko: "대한민국", en: "South Korea" }, { code: "US", ko: "미국", en: "United States" },
    { code: "JP", ko: "일본", en: "Japan" }, { code: "CN", ko: "중국", en: "China" },
    { code: "TW", ko: "대만", en: "Taiwan" }, { code: "TH", ko: "태국", en: "Thailand" },
    { code: "VN", ko: "베트남", en: "Vietnam" }, { code: "ID", ko: "인도네시아", en: "Indonesia" },
    { code: "PH", ko: "필리핀", en: "Philippines" }, { code: "IN", ko: "인도", en: "India" },
    { code: "AU", ko: "호주", en: "Australia" }, { code: "GB", ko: "영국", en: "United Kingdom" },
    { code: "FR", ko: "프랑스", en: "France" }, { code: "DE", ko: "독일", en: "Germany" },
    { code: "ES", ko: "스페인", en: "Spain" }, { code: "RU", ko: "러시아", en: "Russia" },
    { code: "SA", ko: "사우디아라비아", en: "Saudi Arabia" }, { code: "AE", ko: "아랍에미리트", en: "United Arab Emirates" },
    { code: "MN", ko: "몽골", en: "Mongolia" }, { code: "CA", ko: "캐나다", en: "Canada" }
  ];
  function countryLabel(code) {
    const c = COUNTRIES.filter(function (x) { return x.code === code; })[0];
    if (!c) return code || "";
    return K.getLangIndex() === 1 ? c.ko : c.en;
  }

  /* ============================================================
     membership tier, coupons, bookings
     ============================================================ */
  function modeBookings() {
    let out = [];
    try {
      const st = JSON.parse(localStorage.getItem("koreapass.v6") || "{}") || {};
      ["domestic", "outbound"].forEach(function (m) {
        const list = (st[m] && st[m].bookings) || [];
        list.forEach(function (b) { out.push(Object.assign({ _mode: m }, b)); });
      });
    } catch (e) { /* ignore */ }
    return out;
  }
  function bookingCount() {
    return ((state.passes || []).length) + ((state.bookings || []).length) + modeBookings().length;
  }
  function tierOf(u) {
    if (!u) return null;
    if (u.b2b) return "b2b";
    if (bookingCount() >= 1) return "vip";
    return "welcome";
  }
  function tierName(tier) { return t("auth_tier_" + tier); }
  function tierBadge(tier) {
    if (tier === "b2b") return "B2B";
    if (tier === "vip") return "VIP";
    return "Welcome";
  }
  function couponsOf(u, tier) {
    const list = [{ id: "KP-WELCOME5", t: "auth_coupon_1", d: "2027-03-31" }];
    if (tier === "vip") list.push({ id: "KP-VIPLOUNGE", t: "auth_coupon_vip", d: "2027-03-31" });
    if (tier === "b2b") list.push({ id: "KP-B2B3", t: "auth_coupon_2", d: "2027-06-30" });
    return list;
  }
  function bookingList() {
    const out = [];
    const TRIP = window.TRIP || {};
    (state.passes || []).forEach(function (p) {
      out.push({
        title: TRIP.passTitle ? TRIP.passTitle(p) : p.code,
        sub: (TRIP.passSub ? TRIP.passSub(p) : "") + " · " + p.code
      });
    });
    (state.bookings || []).forEach(function (b) {
      out.push({ title: K.L(b.name), sub: b.date + " · " + b.time + " · " + b.code });
    });
    modeBookings().slice().reverse().forEach(function (b) {
      out.push({ title: b.title || b.code, sub: (b.sub || "") + " · " + (b.code || "") });
    });
    return out;
  }

  /* ============================================================
     profile helpers (used by booking / quote sheets for auto-fill)
     ============================================================ */
  function initial(name) {
    const s = String(name || "?").trim();
    return s ? s.slice(0, 1).toUpperCase() : "?";
  }
  function shortName(name) {
    const s = String(name || "").trim();
    if (s.length <= 9) return s;
    const first = s.split(/\s+/)[0];
    if (first && first.length <= 9) return first;
    return s.slice(0, 8) + "…";
  }
  function passportName() {
    const u = me();
    if (!u) return "";
    const tr = u.travel || {};
    return (tr.passportName || u.name || "");
  }
  function clientName(fallback) {
    const u = me();
    if (!u) return fallback || "";
    if (u.b2b && u.b2b.company) return u.b2b.company;
    return (u.travel && u.travel.passportName) || u.name || fallback || "";
  }
  function companyName() {
    const u = me();
    return u && u.b2b ? u.b2b.company : "";
  }
  function bizNo() { const u = me(); return u && u.b2b ? u.b2b.bizNo : ""; }
  function userEmail() { const u = me(); return u ? u.email : ""; }
  function travel() { const u = me(); return u ? (u.travel || {}) : null; }
  function mealKey() { const tr = travel(); return tr && tr.meal ? tr.meal : "std"; }
  function formatBizNo(v) {
    const d = String(v || "").replace(/[^0-9]/g, "");
    if (d.length === 10) return d.slice(0, 3) + "-" + d.slice(3, 5) + "-" + d.slice(5);
    return d;
  }

  /* auto-filled traveller block shown inside booking / quote sheets */
  function travelerCard(kind) {
    const u = me();
    if (!u) return "";
    const tr = u.travel || {};
    const rows = [];
    if (kind === "flight") {
      rows.push([t("auth_passport_name"), passportName()]);
      if (tr.passportExp) rows.push([t("auth_passport_exp"), tr.passportExp]);
      rows.push([t("auth_seat"), t("auth_seat_" + (tr.seat || "any"))]);
      rows.push([t("auth_meal"), t("auth_meal_" + (tr.meal || "std"))]);
    } else {
      rows.push([t("auth_su_name"), u.name]);
      if (u.phone) rows.push([t("auth_su_phone"), u.phone]);
      if (u.b2b) rows.push([t("auth_b2b_company"), u.b2b.company + " · " + u.b2b.bizNo]);
    }
    if (tr.emgName || tr.emgPhone) rows.push([t("auth_emergency"), (tr.emgName || "") + (tr.emgPhone ? " · " + tr.emgPhone : "")]);
    return '<div class="auth-auto">' +
      '<div class="auth-auto-head">' + ic("check", 12, 3) + "<b>" + esc(t("auth_autofill")) + "</b><span>" + esc(u.name) + "</span></div>" +
      rows.map(function (r) { return '<div class="kv"><span>' + esc(r[0]) + "</span><b>" + esc(r[1]) + "</b></div>"; }).join("") +
      "</div>";
  }

  /* compact B2B / member notice inside the domestic & outbound quote forms */
  function b2bRow() {
    const u = me();
    if (!u) return "";
    if (u.b2b) {
      return '<div class="auth-auto">' +
        '<div class="auth-auto-head">' + ic("check", 12, 3) + "<b>" + esc(t("auth_b2b_linked")) + "</b><span>" + esc(u.name) + "</span></div>" +
        '<div class="kv"><span>' + esc(t("auth_b2b_company")) + "</span><b>" + esc(u.b2b.company) + "</b></div>" +
        '<div class="kv"><span>' + esc(t("auth_b2b_bizno")) + "</span><b>" + esc(u.b2b.bizNo) + "</b></div></div>";
    }
    return '<div class="auth-auto">' +
      '<div class="auth-auto-head">' + ic("check", 12, 3) + "<b>" + esc(t("auth_autofill")) + "</b></div>" +
      '<div class="kv"><span>' + esc(t("auth_su_name")) + "</span><b>" + esc(u.name) + "</b></div>" +
      (u.email ? '<div class="kv"><span>' + esc(t("auth_email")) + "</span><b>" + esc(u.email) + "</b></div>" : "") + "</div>";
  }

  /* guest prompt banner on booking lists */
  function loginBanner() {
    if (me()) return "";
    return '<div class="auth-banner">' +
      '<span class="auth-banner-ic">' + ic("users", 17) + "</span>" +
      '<span class="auth-banner-body"><b>' + esc(t("auth_prompt_title")) + "</b><span>" + esc(t("auth_prompt_sub")) + "</span></span>" +
      '<button class="btn btn-coral" type="button" data-mact="authOpen" data-from="bookings">' + esc(t("auth_login")) + "</button></div>";
  }

  /* ============================================================
     header account button
     ============================================================ */
  const USER_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c.9-3.6 3.7-5.5 7.2-5.5s6.3 1.9 7.2 5.5"/></svg>';
  function syncFab() {
    const mode = (window.MI && window.MI.MODE) ? window.MI.MODE() : "inbound";
    const onMy = state.tab === "mypage";
    const ipPage = state.tab === "interp";
    const setH = function (id, hide) { const el = $(id); if (el) el.classList.toggle("hidden", hide); };
    setH("fab", onMy || mode !== "inbound" || state.tab === "ai");
    setH("fabInterp", onMy || mode !== "inbound" || state.tab === "ai" || ipPage || state.tab === "admin");
    setH("maFab", onMy || mode === "inbound" || ipPage);
    setH("maFab2", onMy || mode === "inbound" || ipPage);
  }

  function paintAuth() {
    const btn = $("authBtn");
    syncFab();
    if (!btn) return;
    const u = me();
    if (!u) {
      btn.className = "auth-btn";
      btn.setAttribute("aria-label", t("auth_login_signup"));
      btn.setAttribute("aria-haspopup", "dialog");
      btn.innerHTML = '<span class="auth-ic">' + USER_SVG + '</span><span class="auth-label">' + esc(t("auth_login_short")) + "</span>";
      return;
    }
    const tier = tierOf(u);
    btn.className = "auth-btn on t-" + tier;
    btn.setAttribute("aria-label", t("auth_my_page") + " · " + u.name + " · " + tierName(tier));
    btn.setAttribute("aria-haspopup", "dialog");
    btn.innerHTML = '<span class="auth-av">' + esc(initial(u.name)) + '</span>' +
      '<span class="auth-id">' +
        '<span class="auth-name">' + esc(shortName(u.name)) + "</span>" +
        '<span class="auth-tier t-' + tier + '">' + esc(tierBadge(tier)) + "</span>" +
      "</span>";
  }

  /* ============================================================
     icons for the 4 social buttons
     ============================================================ */
  const SOC_SVG = {
    kakao: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#191600" d="M12 3.5C7.1 3.5 3.1 6.6 3.1 10.5c0 2.5 1.6 4.7 4.1 6l-.9 3.2c-.1.4.3.7.7.5l3.7-2.4c.4.1.9.1 1.3.1 4.9 0 8.9-3.1 8.9-7.4S16.9 3.5 12 3.5z"/><circle cx="8.2" cy="10.4" r="1.05" fill="#FEE500"/><circle cx="12" cy="10.4" r="1.05" fill="#FEE500"/><circle cx="15.8" cy="10.4" r="1.05" fill="#FEE500"/></svg>',
    naver: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#fff" d="M5.4 4.8h4.2l5 7.1V4.8h3.9v14.4h-4.2l-5-7.1v7.1H5.4z"/></svg>',
    google: '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.5 30.1 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.3 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.4c-.5 2.9-2.1 5.3-4.6 7l7.5 5.8c4.4-4.1 6.8-10 6.8-16.8z"/><path fill="#FBBC05" d="M10.4 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6.1C1 16.5 0 20.1 0 24s1 7.5 2.6 10.8z"/><path fill="#34A853" d="M24 48c6.1 0 11.2-2 14.9-5.5l-7.5-5.8c-2.1 1.4-4.7 2.2-7.4 2.2-6.3 0-11.7-3.8-13.6-9.2l-7.8 6.1C6.5 42.6 14.6 48 24 48z"/></svg>',
    apple: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M16.4 12.7c0-2.5 2-3.7 2.1-3.8-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.6.9-.7 0-1.9-.9-3.1-.8-1.6 0-3.1.9-3.9 2.4-1.7 2.9-.4 7.2 1.2 9.5.8 1.2 1.7 2.5 3 2.4 1.2 0 1.6-.8 3.1-.8s1.9.8 3.1.8c1.3 0 2.1-1.2 2.9-2.3.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.6-1-2.6-3.5zM14 5.1c.7-.8 1.1-2 1-3.1-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z"/></svg>'
  };
  const SOC_CLASS = { kakao: "soc-kakao", naver: "soc-naver", google: "soc-google", apple: "soc-apple" };

  /* ============================================================
     terms (full text, Korean + English)
     ============================================================ */
  const TERMS = {
    terms: {
      ko: [
        ["제1조 (목적)", "이 약관은 주식회사 멤버스투어(이하 \"회사\")가 제공하는 Korea Pass 서비스(이하 \"서비스\")의 이용 조건과 절차, 회사와 회원의 권리·의무를 정하는 것을 목적으로 합니다."],
        ["제2조 (정의)", "① \"회원\"은 본 약관에 동의하고 회원가입을 마친 자를 말합니다. ② \"비회원\"은 회원가입 없이 서비스를 둘러보고 장바구니·견적 기능을 이용하는 자를 말합니다. ③ \"B2B 파트너\"는 사업자등록번호를 인증하고 기업·여행사 회원으로 전환한 회원을 말합니다."],
        ["제3조 (약관의 효력)", "본 약관은 회원가입 화면에 게시함으로써 효력이 발생합니다. 회사는 필요한 경우 약관을 변경할 수 있으며, 변경 시 시행 7일 전부터 공지합니다."],
        ["제4조 (회원가입 및 탈퇴)", "① 회원은 이름, 이메일, 휴대폰 번호 등 회사가 요청한 정보를 정확하게 제공해야 합니다. ② 회원은 언제든 마이페이지에서 로그아웃하거나 회원 탈퇴를 요청할 수 있습니다."],
        ["제5조 (서비스의 제공)", "회사는 여행 상품·교통·숙소 예약, 견적서·인보이스 발급, AI 일정 설계, 통역 등 서비스를 제공합니다. 현재 화면은 디자인 프로토타입으로, 실제 결제나 예약 확정은 이루어지지 않습니다."],
        ["제6조 (회원의 의무)", "회원은 타인의 정보를 도용하거나 서비스 운영을 방해하는 행위를 해서는 안 됩니다."],
        ["제7조 (책임의 제한)", "회사는 천재지변, 통신 장애 등 회사의 통제를 벗어난 사유로 서비스를 제공하지 못한 경우 책임을 지지 않습니다."],
        ["제8조 (준거법 및 관할)", "본 약관은 대한민국 법령에 따라 해석되며, 분쟁은 서울중앙지방법원을 제1심 관할 법원으로 합니다."]
      ],
      en: [
        ["1. Purpose", "These terms set out the conditions and procedure for using the Korea Pass service (the \"Service\") provided by Memberstour Co., Ltd. (the \"Company\"), and the rights and duties of the Company and its members."],
        ["2. Definitions", "① \"Member\" means a person who agrees to these terms and completes sign-up. ② \"Guest\" means a person who browses the Service and uses the cart or quote features without sign-up. ③ \"B2B Partner\" means a member who has verified a business registration number and converted to a corporate / agency account."],
        ["3. Effect", "These terms take effect when posted on the sign-up screen. The Company may amend them and will give 7 days' notice before any change takes effect."],
        ["4. Sign-up and withdrawal", "① Members must provide accurate information requested by the Company, such as name, email and mobile number. ② Members may log out at any time, or request account deletion from My page."],
        ["5. Service", "The Company provides travel products, transport and stay booking, quotes and invoices, AI itinerary design and interpretation. This screen is a design prototype — no real payment or booking confirmation takes place."],
        ["6. Member duties", "Members must not use another person's details or interfere with the operation of the Service."],
        ["7. Limitation of liability", "The Company is not liable where the Service cannot be provided for reasons beyond its control, such as natural disasters or network failures."],
        ["8. Governing law", "These terms are governed by the laws of the Republic of Korea, with the Seoul Central District Court as the court of first instance."]
      ]
    },
    privacy: {
      ko: [
        ["1. 수집하는 개인정보 항목", "이름, 이메일, 휴대폰 번호, 국적, 선호 언어, 로그인 수단(카카오·네이버·구글·애플·이메일), (선택) 여권 영문명·만료일, 선호 좌석·기내식, 비상연락처, (B2B) 회사명·사업자등록번호."],
        ["2. 수집 및 이용 목적", "회원 식별 및 로그인, 예약·견적서·인보이스 작성 시 정보 자동 입력, B2B 파트너 혜택 제공, 고객 지원, (동의 시) 마케팅 정보 발송."],
        ["3. 보유 및 이용 기간", "회원 탈퇴 시까지 보관하며, 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다. 이 프로토타입에서는 입력한 정보가 현재 브라우저의 localStorage에만 저장됩니다."],
        ["4. 제3자 제공", "법령에 근거하거나 회원의 별도 동의가 있는 경우를 제외하고 개인정보를 제3자에게 제공하지 않습니다."],
        ["5. 이용자의 권리", "회원은 언제든 마이페이지에서 자신의 정보를 조회·수정할 수 있으며, 마케팅 수신 동의를 철회할 수 있습니다."],
        ["6. 안전성 확보 조치", "실제 서비스에서는 비밀번호 암호화, 접근 통제 등 안전성 확보 조치를 적용합니다."]
      ],
      en: [
        ["1. What we collect", "Name, email, mobile number, nationality, preferred language, sign-in method (Kakao, Naver, Google, Apple or email); optionally passport name and expiry, preferred seat and meal and emergency contact; for B2B, company name and business registration number."],
        ["2. Why we use it", "To identify members and sign them in, auto-fill booking and quote forms, provide B2B partner benefits, give customer support, and (with consent) send marketing messages."],
        ["3. Retention", "Kept until the member closes their account, or for any period required by law. In this prototype the information you enter stays only in this browser's localStorage."],
        ["4. Third parties", "We do not provide personal information to third parties except as required by law or with separate consent."],
        ["5. Your rights", "Members can view and edit their information on My page at any time and withdraw marketing consent."],
        ["6. Security", "The live service applies password encryption, access controls and other safeguards."]
      ]
    },
    marketing: {
      ko: [
        ["1. 수신 내용", "Korea Pass의 신규 여행 상품, 할인 쿠폰, B2B 견적 혜택, 시즌 프로모션 소식을 이메일·문자 메시지로 보내 드립니다."],
        ["2. 수신 동의 및 철회", "마케팅 수신 동의는 선택 사항이며, 동의하지 않아도 회원가입과 모든 예약·견적 기능을 이용할 수 있습니다. 동의 후에도 마이페이지 또는 메시지 하단의 수신 거부로 언제든 철회할 수 있습니다."]
      ],
      en: [
        ["1. What you receive", "Korea Pass news about new travel products, discount coupons, B2B quote offers and seasonal promotions by email or text message."],
        ["2. Consent and opt-out", "Marketing consent is optional — you can sign up and use all booking and quote features without it. You can withdraw at any time from My page or the unsubscribe link in each message."]
      ]
    }
  };

  /* ============================================================
     sheet state & rendering
     ============================================================ */
  let ctx = { from: "header" };
  let sheetView = "login";
  let termsKey = "terms";

  const loginDraft = { email: "", pw: "", err: "" };
  const resetDraft = { step: 1, email: "", pw: "", err: "", msg: "" };
  const signupDraft = { name: "", email: "", phone: "", code: "", codeSent: "", verified: false, pw: "", country: "KR", prefLang: "", agree: { terms: false, privacy: false, marketing: false }, err: "", msg: "" };
  const b2bDraft = { company: "", bizNo: "", name: "", email: "", err: "" };

  function prefLangDefault() {
    const code = curLangCode();
    return (K.LANGS || []).indexOf(code) >= 0 ? code : "ko";
  }
  function resetSignup() {
    signupDraft.name = ""; signupDraft.email = ""; signupDraft.phone = ""; signupDraft.code = "";
    signupDraft.codeSent = ""; signupDraft.verified = false; signupDraft.pw = "";
    signupDraft.country = "KR"; signupDraft.prefLang = prefLangDefault();
    signupDraft.agree = { terms: false, privacy: false, marketing: false };
    signupDraft.err = ""; signupDraft.msg = "";
  }
  function resetB2B() {
    const u = me();
    b2bDraft.company = u && u.b2b ? u.b2b.company : "";
    b2bDraft.bizNo = u && u.b2b ? u.b2b.bizNo : "";
    b2bDraft.name = u ? u.name : "";
    b2bDraft.email = u ? u.email : "";
    b2bDraft.err = "";
  }
  function openAuth(view, opts) {
    opts = opts || {};
    if (opts.from) ctx.from = opts.from;
    sheetView = view || "login";
    if (sheetView === "signup") resetSignup();
    if (sheetView === "reset") { resetDraft.step = 1; resetDraft.email = loginDraft.email || ""; resetDraft.pw = ""; resetDraft.err = ""; resetDraft.msg = ""; }
    if (sheetView === "b2b") resetB2B();
    loginDraft.err = "";
    renderSheet();
  }
  function titleFor(view) {
    if (view === "signup") return t("auth_t_signup");
    if (view === "reset") return t("auth_t_reset");
    if (view === "b2b") return t("auth_t_b2b");
    if (view === "terms") return t("auth_t_" + termsKey);
    return t("auth_t_login");
  }
  function renderSheet() {
    K.openSheet(titleFor(sheetView), htmlFor(sheetView));
    const body = $("sheetBody");
    if (body) body.scrollTop = 0;
  }
  function htmlFor(view) {
    if (view === "signup") return signupHTML();
    if (view === "reset") return resetHTML();
    if (view === "b2b") return b2bHTML();
    if (view === "terms") return termsHTML();
    return loginHTML();
  }

  /* ---------- login sheet ---------- */
  function socialButtons() {
    return '<div class="auth-social">' + ["kakao", "naver", "google", "apple"].map(function (p) {
      return '<button class="soc-btn ' + SOC_CLASS[p] + '" type="button" data-mact="authSocial" data-p="' + p + '">' +
        SOC_SVG[p] + "<span>" + esc(t("auth_" + p)) + "</span></button>";
    }).join("") + "</div>";
  }
  function loginHTML() {
    return '<div class="auth-tabs">' +
        '<button class="auth-tab on" type="button" data-mact="authToLogin">' + esc(t("auth_login")) + "</button>" +
        '<button class="auth-tab" type="button" data-mact="authToSignup">' + esc(t("auth_t_signup")) + "</button>" +
      "</div>" +
      socialButtons() +
      '<div class="auth-note">' + ic("info", 14, 2) + "<span>" + esc(t("auth_demo_note")) + "</span></div>" +
      '<div class="auth-or"><i></i><span>' + esc(t("auth_or")) + "</span><i></i></div>" +
      '<div class="auth-form">' +
        '<div class="field"><label for="authEmail">' + esc(t("auth_email")) + "</label>" +
          '<input class="input" id="authEmail" type="email" autocomplete="email" inputmode="email" placeholder="' + esc(t("auth_email_ph")) + '" value="' + esc(loginDraft.email) + '"></div>' +
        '<div class="field"><label for="authPw">' + esc(t("auth_password")) + "</label>" +
          '<input class="input" id="authPw" type="password" autocomplete="current-password" placeholder="' + esc(t("auth_pw_ph")) + '" value="' + esc(loginDraft.pw) + '"></div>' +
        (loginDraft.err ? '<div class="auth-err">' + ic("alert", 13, 2) + "<span>" + esc(loginDraft.err) + "</span></div>" : "") +
        '<button class="btn btn-primary btn-block" type="button" data-mact="authEmailLogin">' + ic("key", 15) + esc(t("auth_email_login")) + "</button>" +
        '<div class="auth-links">' +
          '<button class="link-btn" type="button" data-mact="authForgot">' + esc(t("auth_forgot")) + "</button>" +
          '<button class="link-btn" type="button" data-mact="authToSignup">' + esc(t("auth_no_account")) + "</button>" +
        "</div>" +
      "</div>" +
      '<button class="auth-b2b-link" type="button" data-mact="authB2B">' +
        '<span class="ab-ic">' + ic("doc", 15) + "</span>" +
        '<span class="ab-body"><b>' + esc(t("auth_b2b_cta")) + "</b><span>" + esc(t("auth_b2b_sub")) + "</span></span>" +
        '<span class="ab-go">' + ic("chevron", 15, 2.2) + "</span></button>" +
      '<button class="btn btn-ghost btn-block" type="button" data-mact="authClose">' + esc(t("auth_guest_note")) + "</button>";
  }

  /* ---------- reset sheet ---------- */
  function resetHTML() {
    if (resetDraft.step === 1) {
      return '<div class="auth-note">' + ic("info", 14, 2) + "<span>" + esc(t("auth_reset_intro")) + "</span></div>" +
        '<div class="auth-form">' +
          '<div class="field"><label for="resetEmail">' + esc(t("auth_email")) + "</label>" +
            '<input class="input" id="resetEmail" type="email" autocomplete="email" inputmode="email" placeholder="' + esc(t("auth_email_ph")) + '" value="' + esc(resetDraft.email) + '"></div>' +
          (resetDraft.err ? '<div class="auth-err">' + ic("alert", 13, 2) + "<span>" + esc(resetDraft.err) + "</span></div>" : "") +
          '<button class="btn btn-primary btn-block" type="button" data-mact="authResetSend">' + ic("arrow", 15) + esc(t("auth_reset_send")) + "</button>" +
          '<div class="auth-links"><button class="link-btn" type="button" data-mact="authToLogin">← ' + esc(t("auth_t_login")) + "</button></div>" +
        "</div>";
    }
    return '<div class="auth-hint">' + esc(t("auth_reset_sent")) + "</div>" +
      '<div class="auth-form">' +
        '<div class="field"><label for="resetPw">' + esc(t("auth_reset_newpw")) + "</label>" +
          '<input class="input" id="resetPw" type="password" autocomplete="new-password" placeholder="' + esc(t("auth_pw_ph")) + '" value="' + esc(resetDraft.pw) + '"></div>' +
        (resetDraft.err ? '<div class="auth-err">' + ic("alert", 13, 2) + "<span>" + esc(resetDraft.err) + "</span></div>" : "") +
        '<button class="btn btn-coral btn-block" type="button" data-mact="authResetConfirm">' + ic("check", 15) + esc(t("auth_reset_confirm")) + "</button>" +
        '<div class="auth-links"><button class="link-btn" type="button" data-mact="authToLogin">← ' + esc(t("auth_t_login")) + "</button></div>" +
      "</div>";
  }

  /* ---------- signup sheet ---------- */
  function chkBox(on) {
    return '<span class="chk' + (on ? " on" : "") + '">' + (on ? ic("check", 12, 3.4) : "") + "</span>";
  }
  function signupHTML() {
    const cSel = signupDraft.country || "KR";
    const plSel = signupDraft.prefLang || prefLangDefault();
    const a = signupDraft.agree || {};
    const allOn = !!(a.terms && a.privacy && a.marketing);
    const pwOk = (signupDraft.pw || "").length >= 8;
    const countryOpts = COUNTRIES.map(function (c) {
      return '<option value="' + c.code + '"' + (c.code === cSel ? " selected" : "") + ">" + esc(countryLabel(c.code)) + "</option>";
    }).join("");
    const langOpts = (K.LANGS || []).map(function (code, i) {
      return '<option value="' + esc(code) + '"' + (code === plSel ? " selected" : "") + ">" + esc(K.LANG_META[i].name) + "</option>";
    }).join("");
    return '<div class="auth-tabs">' +
        '<button class="auth-tab" type="button" data-mact="authToLogin">' + esc(t("auth_login")) + "</button>" +
        '<button class="auth-tab on" type="button" data-mact="authToSignup">' + esc(t("auth_t_signup")) + "</button>" +
      "</div>" +
      '<div class="auth-form">' +
        '<div class="field"><label for="suName">' + esc(t("auth_su_name")) + "</label>" +
          '<input class="input" id="suName" type="text" autocomplete="name" value="' + esc(signupDraft.name) + '"></div>' +
        '<div class="field"><label for="suEmail">' + esc(t("auth_email")) + "</label>" +
          '<input class="input" id="suEmail" type="email" autocomplete="email" inputmode="email" placeholder="' + esc(t("auth_email_ph")) + '" value="' + esc(signupDraft.email) + '"></div>' +
        '<div class="field"><label for="suPhone">' + esc(t("auth_su_phone")) + "</label>" +
          (signupDraft.verified
            ? '<div class="auth-ok">' + ic("check", 13, 3.2) + esc(t("auth_code_ok")) + " · " + esc(signupDraft.phone) + "</div>"
            : '<div class="auth-row"><input class="input" id="suPhone" type="tel" autocomplete="tel" inputmode="tel" placeholder="' + esc(t("auth_su_phone_ph")) + '" value="' + esc(signupDraft.phone) + '">' +
              '<button class="btn btn-ghost" type="button" data-mact="authSendCode">' + esc(t("auth_send_code")) + "</button></div>") +
        "</div>" +
        (!signupDraft.verified && signupDraft.codeSent
          ? '<div class="auth-hint">' + esc(t("auth_resent", { c: signupDraft.codeSent })) + "</div>" +
            '<div class="auth-row"><input class="input" id="suCode" type="text" inputmode="numeric" maxlength="6" placeholder="' + esc(t("auth_code_ph")) + '" value="' + esc(signupDraft.code) + '">' +
            '<button class="btn btn-primary" type="button" data-mact="authVerifyCode">' + esc(t("auth_verify")) + "</button></div>"
          : "") +
        '<div class="field"><label for="suPw">' + esc(t("auth_password")) + "</label>" +
          '<input class="input" id="suPw" type="password" autocomplete="new-password" placeholder="' + esc(t("auth_pw_ph")) + '" value="' + esc(signupDraft.pw) + '">' +
          '<div class="pw-rule' + (signupDraft.pw ? (pwOk ? " ok" : " bad") : "") + '" id="pwRule">' +
            (signupDraft.pw && pwOk ? ic("check", 12, 3.2) : "") + esc(t(pwOk && signupDraft.pw ? "auth_pw_ok" : "auth_pw_rule")) + "</div></div>" +
        '<div class="two">' +
          '<div class="field"><label for="suCountry">' + esc(t("auth_nationality")) + '</label><select class="input" id="suCountry">' + countryOpts + "</select></div>" +
          '<div class="field"><label for="suPrefLang">' + esc(t("auth_pref_lang")) + '</label><select class="input" id="suPrefLang">' + langOpts + "</select></div>" +
        "</div>" +
        '<div class="card tight" style="background:#F7F9FD;border-color:#E7ECF7;padding:8px 10px;gap:3px">' +
          '<button class="term-all" type="button" data-mact="authAgreeAll" style="background:#fff;border-color:#E3E9F5">' + chkBox(allOn) + "<b>" + esc(t("auth_terms_all")) + "</b></button>" +
          [["terms", "auth_terms_required"], ["privacy", "auth_terms_privacy"], ["marketing", "auth_terms_marketing"]].map(function (r) {
            return '<div class="term-row">' +
              '<button class="term-main" type="button" data-mact="authAgree" data-k="' + r[0] + '">' + chkBox(!!a[r[0]]) + '<span class="t">' + esc(t(r[1])) + "</span></button>" +
              '<button class="link-btn" type="button" data-mact="authTerms" data-t="' + r[0] + '">' + esc(t("auth_view")) + "</button></div>";
          }).join("") +
        "</div>" +
        (signupDraft.err ? '<div class="auth-err">' + ic("alert", 13, 2) + "<span>" + esc(signupDraft.err) + "</span></div>" : "") +
        '<button class="btn btn-coral btn-block" type="button" data-mact="authSignup">' + ic("check", 15) + esc(t("auth_signup_cta")) + "</button>" +
        '<div class="auth-links" style="justify-content:center"><button class="link-btn" type="button" data-mact="authToLogin">' + esc(t("auth_have_account")) + "</button></div>" +
      "</div>" +
      '<div class="auth-note">' + ic("info", 14, 2) + "<span>" + esc(t("auth_demo_note")) + "</span></div>";
  }

  /* ---------- terms sheet ---------- */
  function termsHTML() {
    const doc = TERMS[termsKey] || TERMS.terms;
    const li = K.getLangIndex() === 1 ? doc.ko : doc.en;
    return '<div class="terms-body">' +
      '<button class="btn btn-sm btn-ghost" type="button" data-mact="authTermsBack" style="align-self:flex-start">← ' + esc(t("auth_back")) + "</button>" +
      '<div class="card-title" style="font-size:14.5px">' + esc(t("auth_t_" + termsKey)) + "</div>" +
      li.map(function (row) { return "<h4>" + esc(row[0]) + "</h4><p>" + esc(row[1]) + "</p>"; }).join("") +
      "</div>";
  }

  /* ---------- B2B conversion sheet ---------- */
  function b2bHTML() {
    const u = me();
    return '<div class="auth-note">' + ic("doc", 14, 2) + "<span>" + esc(t("auth_b2b_sub")) + "</span></div>" +
      '<div class="auth-form">' +
        '<div class="field"><label for="b2bCompany">' + esc(t("auth_b2b_company")) + "</label>" +
          '<input class="input" id="b2bCompany" type="text" autocomplete="organization" value="' + esc(b2bDraft.company) + '"></div>' +
        '<div class="field"><label for="b2bBizNo">' + esc(t("auth_b2b_bizno")) + "</label>" +
          '<input class="input" id="b2bBizNo" type="text" inputmode="numeric" autocomplete="off" placeholder="000-00-00000" value="' + esc(b2bDraft.bizNo) + '"></div>' +
        (u ? "" :
          '<div class="field"><label for="b2bName">' + esc(t("auth_b2b_name")) + "</label>" +
            '<input class="input" id="b2bName" type="text" autocomplete="name" value="' + esc(b2bDraft.name) + '"></div>' +
          '<div class="field"><label for="b2bEmail">' + esc(t("auth_b2b_email")) + "</label>" +
            '<input class="input" id="b2bEmail" type="email" inputmode="email" autocomplete="email" placeholder="' + esc(t("auth_email_ph")) + '" value="' + esc(b2bDraft.email) + '"></div>') +
        (b2bDraft.err ? '<div class="auth-err">' + ic("alert", 13, 2) + "<span>" + esc(b2bDraft.err) + "</span></div>" : "") +
        '<button class="btn btn-coral btn-block" type="button" data-mact="authB2BSubmit">' + ic("shield", 15) + esc(t("auth_b2b_submit")) + "</button>" +
        '<div class="auth-links" style="justify-content:center">' +
          '<button class="link-btn" type="button" data-mact="authTermsBack">← ' + esc(t(u ? "auth_mp_title" : "auth_t_login")) + "</button>" +
        "</div>" +
      "</div>" +
      (u ? "" : '<div class="auth-note">' + ic("info", 14, 2) + "<span>" + esc(t("auth_demo_note")) + "</span></div>");
  }
  /* ============================================================
     login / signup / reset / B2B logic
     ============================================================ */
  function goMyPage() {
    ctx.from = "mypage";
    if (K.state.tab === "mypage") {
      K.closeSheet();
      K.render();
      paintAuth();
    } else {
      K.setTab("mypage");
      paintAuth();
    }
    const m = $("main");
    if (m) m.scrollTop = 0;
  }
  function goModeHome() {
    const m = (window.MI && window.MI.MODE) ? window.MI.MODE() : "inbound";
    if (m === "inbound") K.setTab("home");
    else if (m === "domestic") window.MI.goTab("d_home");
    else window.MI.goTab("o_home");
    paintAuth();
  }
  function goBookings() {
    const m = (window.MI && window.MI.MODE) ? window.MI.MODE() : "inbound";
    if (m === "inbound") K.setTab("wallet");
    else if (m === "domestic") window.MI.goTab("d_book");
    else window.MI.goTab("o_book");
    paintAuth();
  }
  function afterLogin(u, isNew) {
    saveDB();
    K.closeSheet();
    if (ctx.from === "header" || ctx.from === "mypage") {
      goMyPage();
    } else {
      K.render();
      paintAuth();
    }
    K.toast(t(isNew ? "auth_welcome_new" : "auth_welcome_back", { n: u.name }));
  }
  function socialLogin(provider) {
    const p = SOCIAL[provider];
    if (!p) return;
    const id = p.email.toLowerCase();
    let u = DB.users[id];
    const isNew = !u;
    if (!u) {
      u = baseUser({ name: p.name, email: p.email, phone: p.phone, provider: provider, phoneVerified: true });
      DB.users[id] = u;
    }
    DB.session = id;
    afterLogin(u, isNew);
  }
  function emailLogin() {
    const email = (loginDraft.email || "").trim().toLowerCase();
    const pw = loginDraft.pw || "";
    const errEl = $("authEmail");
    if (errEl) loginDraft.email = errEl.value.trim();
    const pwEl = $("authPw");
    if (pwEl) loginDraft.pw = pwEl.value;
    const em = loginDraft.email.toLowerCase();
    const p = loginDraft.pw;
    if (!em) { loginDraft.err = t("auth_err_email"); renderSheet(); return; }
    const u = DB.users[em];
    if (!u) { loginDraft.err = t(p || pw ? "auth_wrong_pw" : "auth_need_account"); renderSheet(); return; }
    if (!u.pass) { loginDraft.err = t(u.provider !== "email" ? "auth_wrong_pw" : "auth_wrong_pw"); renderSheet(); return; }
    if (u.pass !== p) { loginDraft.err = t("auth_wrong_pw"); renderSheet(); return; }
    loginDraft.err = "";
    DB.session = em;
    afterLogin(u, false);
  }
  function signupSubmit() {
    // pull any remaining DOM values
    if ($("suName")) signupDraft.name = $("suName").value;
    if ($("suEmail")) signupDraft.email = $("suEmail").value;
    if ($("suPhone")) signupDraft.phone = $("suPhone").value;
    if ($("suPw")) signupDraft.pw = $("suPw").value;
    if ($("suCountry")) signupDraft.country = $("suCountry").value;
    if ($("suPrefLang")) signupDraft.prefLang = $("suPrefLang").value;
    const name = (signupDraft.name || "").trim();
    const email = (signupDraft.email || "").trim().toLowerCase();
    const pw = signupDraft.pw || "";
    const agree = signupDraft.agree || {};
    signupDraft.err = "";
    if (!name) { signupDraft.err = t("auth_err_name"); renderSheet(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { signupDraft.err = t("auth_err_email"); renderSheet(); return; }
    if (DB.users[email]) { signupDraft.err = t("auth_err_email_dup"); renderSheet(); return; }
    if (!signupDraft.verified) { signupDraft.err = t("auth_err_phone"); renderSheet(); return; }
    if (pw.length < 8) { signupDraft.err = t("auth_pw_short"); renderSheet(); return; }
    if (!agree.terms || !agree.privacy) { signupDraft.err = t("auth_terms_need"); renderSheet(); return; }
    const u = baseUser({
      name: name, email: email, phone: signupDraft.phone.trim(), provider: "email", pass: pw,
      phoneVerified: true, marketing: !!agree.marketing, country: signupDraft.country, prefLang: signupDraft.prefLang
    });
    DB.users[email] = u;
    DB.session = email;
    const prefIdx = (K.LANGS || []).indexOf(signupDraft.prefLang);
    if (prefIdx >= 0 && prefIdx !== K.getLangIndex()) K.setLang(prefIdx);
    afterLogin(u, true);
  }
  function applyB2B(u, company, bizFormatted) {
    if (!u.b2b) u.points = (Number(u.points) || 0) + 2000;
    u.b2b = { company: company, bizNo: bizFormatted };
  }
  function b2bSubmit() {
    if ($("b2bCompany")) b2bDraft.company = $("b2bCompany").value;
    if ($("b2bBizNo")) b2bDraft.bizNo = $("b2bBizNo").value;
    if ($("b2bName")) b2bDraft.name = $("b2bName").value;
    if ($("b2bEmail")) b2bDraft.email = $("b2bEmail").value;
    const company = (b2bDraft.company || "").trim();
    const digits = String(b2bDraft.bizNo || "").replace(/[^0-9]/g, "");
    b2bDraft.err = "";
    if (!company || digits.length !== 10) { b2bDraft.err = t("auth_b2b_err"); renderSheet(); return; }
    const biz = formatBizNo(digits);
    const u = me();
    if (u) {
      applyB2B(u, company, biz);
      saveDB();
      K.closeSheet();
      K.render();
      paintAuth();
      K.toast(t("auth_b2b_done"));
      return;
    }
    const email = (b2bDraft.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { b2bDraft.err = t("auth_err_email"); renderSheet(); return; }
    let target = DB.users[email];
    const isNew = !target;
    if (!target) {
      target = baseUser({ name: (b2bDraft.name || "").trim() || company, email: email, phone: "", provider: "email", pass: "", phoneVerified: false });
      DB.users[email] = target;
    }
    applyB2B(target, company, biz);
    DB.session = email;
    afterLogin(target, isNew);
  }

  /* ============================================================
     my page view
     ============================================================ */
  function escAttr(v) { return esc(v == null ? "" : v); }
  function fmtMemberSince(ts) {
    try {
      return new Date(ts || Date.now()).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    } catch (e) { return ""; }
  }
  function countrySelect(id, cur) {
    return '<select class="input" id="' + id + '">' + COUNTRIES.map(function (c) {
      return '<option value="' + c.code + '"' + (c.code === cur ? " selected" : "") + ">" + esc(countryLabel(c.code)) + "</option>";
    }).join("") + "</select>";
  }
  function langSelect(id, cur) {
    return '<select class="input" id="' + id + '">' + (K.LANGS || []).map(function (code, i) {
      return '<option value="' + esc(code) + '"' + (code === cur ? " selected" : "") + ">" + esc(K.LANG_META[i].name) + "</option>";
    }).join("") + "</select>";
  }
  function options(list, cur) {
    return list.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === cur ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("");
  }

  function guestMyPage() {
    return '<div class="view mp-view">' +
      '<div class="page-head"><h1>' + esc(t("auth_my_page")) + "</h1><p>" + esc(t("auth_mp_sub")) + "</p></div>" +
      '<div class="mp-card guest">' +
        '<span class="mp-av">' + ic("users", 24) + "</span>" +
        '<b class="g-t">' + esc(t("auth_guest_title")) + "</b>" +
        "<p>" + esc(t("auth_guest_sub")) + "</p>" +
        '<button class="btn btn-coral btn-block" type="button" data-mact="authOpen" data-from="mypage">' + ic("key", 15) + esc(t("auth_login_signup")) + "</button>" +
      "</div>" +
      '<div class="mp-quick"><div class="tiny h" style="margin:0">' + esc(t("auth_one_tap")) + "</div>" +
        '<div class="mp-quick-grid">' + ["kakao", "naver", "google", "apple"].map(function (p) {
          return '<button class="soc-mini ' + SOC_CLASS[p] + '" type="button" data-mact="authSocial" data-p="' + p + '" data-from="mypage">' + SOC_SVG[p] + "<span>" + esc(t("auth_provider_" + p)) + "</span></button>";
        }).join("") + "</div>" +
      "</div>" +
      '<div class="auth-note">' + ic("info", 14, 2) + "<span>" + esc(t("auth_demo_note")) + "</span></div>" +
      '<button class="btn btn-ghost btn-block" type="button" data-mact="authGoHome">' + ic("home", 15) + esc(t("auth_home")) + "</button>" +
      "</div>";
  }

  function myPageView() {
    const u = me();
    if (!u) return guestMyPage();
    const tier = tierOf(u);
    const tr = u.travel || {};
    const coupons = couponsOf(u, tier);
    const items = bookingList();
    const prov = t("auth_provider_" + (u.provider || "email"));
    const provCls = ["kakao", "naver", "google", "apple"].indexOf(u.provider) >= 0 ? u.provider : "email";

    return '<div class="view mp-view">' +
      '<div class="mp-head"><div class="page-head"><h1>' + esc(t("auth_my_page")) + "</h1><p>" + esc(t("auth_mp_sub")) + "</p></div>" +
        '<button class="btn btn-ghost mp-back" type="button" data-mact="authGoHome">' + ic("home", 13) + esc(t("auth_home")) + "</button></div>" +

      /* profile card */
      '<div class="mp-card t-' + tier + '">' +
        '<div class="mp-card-top"><span class="mp-av">' + esc(initial(u.name)) + "</span>" +
          '<div class="mp-id"><b>' + esc(u.name) + "</b>" +
            '<span class="mp-mail">' + esc(u.email) + "</span>" +
            '<div class="mp-badges"><span class="mp-prov prov-' + provCls + '">' + esc(prov) + "</span>" +
              '<span class="mp-tier">' + esc(tierName(tier)) + "</span></div></div></div>" +
        (u.b2b ? '<div class="mp-b2b"><b>' + esc(u.b2b.company) + "</b><span>" + esc(u.b2b.bizNo) + " · " + esc(t("auth_b2b_linked")) + "</span></div>" : "") +
        '<div class="mp-since">' + esc(t("auth_member_since", { d: fmtMemberSince(u.createdAt) })) + "</div>" +
        '<div class="mp-tier-note">' + esc(t("auth_tier_note_" + tier)) + "</div>" +
      "</div>" +

      /* points & coupons */
      '<div class="mp-stats">' +
        '<div class="mp-stat"><span class="mp-stat-ic">' + ic("star", 15) + "</span><b>" + esc(K.nf(u.points || 0)) + "P</b><span class=\"l\">" + esc(t("auth_points")) + "</span></div>" +
        '<div class="mp-stat"><span class="mp-stat-ic">' + ic("ticket", 15) + "</span><b>" + coupons.length + "</b><span class=\"l\">" + esc(t("auth_coupons")) + "</span></div>" +
      "</div>" +
      '<div class="card tight mp-coupons">' + coupons.map(function (c) {
        return '<div class="mp-coupon"><span class="mp-coupon-ic">' + ic("ticket", 15) + "</span>" +
          '<span class="mp-coupon-body"><b>' + esc(t(c.t)) + "</b><span>" + esc(t("auth_until", { d: c.d })) + "</span></span>" +
          '<span class="mp-coupon-code">' + esc(c.id) + "</span></div>";
      }).join("") + "</div>" +

      /* my travel info */
      '<section class="mp-sec"><div class="mp-sec-head"><div><h2>' + esc(t("auth_sec_travel")) + "</h2><p>" + esc(t("auth_travel_sub")) + "</p></div></div>" +
        '<div class="card mp-form">' +
          '<div class="field"><label for="mpPassportName">' + esc(t("auth_passport_name")) + "</label>" +
            '<input class="input" id="mpPassportName" type="text" autocomplete="off" placeholder="' + esc(t("auth_passport_ph")) + '" value="' + escAttr(tr.passportName || "") + '"></div>' +
          '<div class="field"><label for="mpPassportExp">' + esc(t("auth_passport_exp")) + "</label>" +
            '<input class="input" id="mpPassportExp" type="date" value="' + escAttr(tr.passportExp || "") + '"></div>' +
          '<div class="two">' +
            '<div class="field"><label for="mpSeat">' + esc(t("auth_seat")) + '</label><select class="input" id="mpSeat">' +
              options([["window", t("auth_seat_window")], ["aisle", t("auth_seat_aisle")], ["any", t("auth_seat_any")]], tr.seat || "any") + "</select></div>" +
            '<div class="field"><label for="mpMeal">' + esc(t("auth_meal")) + '</label><select class="input" id="mpMeal">' +
              options([["std", t("auth_meal_std")], ["veg", t("auth_meal_veg")], ["halal", t("auth_meal_halal")]], tr.meal || "std") + "</select></div>" +
          "</div>" +
          '<div class="two">' +
            '<div class="field"><label for="mpEmgName">' + esc(t("auth_emg_name")) + "</label>" +
              '<input class="input" id="mpEmgName" type="text" autocomplete="off" value="' + escAttr(tr.emgName || "") + '"></div>' +
            '<div class="field"><label for="mpEmgPhone">' + esc(t("auth_emg_phone")) + "</label>" +
              '<input class="input" id="mpEmgPhone" type="tel" inputmode="tel" autocomplete="off" value="' + escAttr(tr.emgPhone || "") + '"></div>' +
          "</div>" +
          '<button class="btn btn-primary btn-block" type="button" data-mact="authSaveTravel">' + ic("check", 15) + esc(t("auth_save")) + "</button>" +
        "</div></section>" +

      /* my bookings */
      '<section class="mp-sec"><div class="mp-sec-head"><div><h2>' + esc(t("auth_sec_bookings")) + "</h2>" +
          "<p>" + esc(items.length ? t("auth_bookings_n", { n: items.length }) : t("auth_bookings_none")) + "</p></div>" +
          '<button class="link-btn" type="button" data-mact="authGoBookings">' + esc(t("auth_view_bookings")) + "</button></div>" +
        (items.length ? '<div class="rows">' + items.slice(0, 3).map(function (it) {
          return '<button class="row" type="button" data-mact="authGoBookings">' +
            '<span class="row-ic coral">' + ic("ticket", 16) + "</span>" +
            '<span class="row-body"><span class="row-t">' + esc(it.title) + '</span><span class="row-s">' + esc(it.sub) + "</span></span>" +
            '<span class="chev">' + ic("chevron", 15, 2.2) + "</span></button>";
        }).join("") + "</div>" : "") +
      "</section>" +

      /* account edit */
      '<section class="mp-sec"><div class="mp-sec-head"><div><h2>' + esc(t("auth_sec_account")) + "</h2></div></div>" +
        '<div class="card mp-form">' +
          '<div class="field"><label for="mpName">' + esc(t("auth_su_name")) + "</label>" +
            '<input class="input" id="mpName" type="text" autocomplete="name" value="' + escAttr(u.name) + '"></div>' +
          '<div class="field"><label for="mpPhone">' + esc(t("auth_su_phone")) + "</label>" +
            '<input class="input" id="mpPhone" type="tel" inputmode="tel" autocomplete="tel" value="' + escAttr(u.phone || "") + '"></div>' +
          '<div class="two">' +
            '<div class="field"><label for="mpCountry">' + esc(t("auth_nationality")) + "</label>" + countrySelect("mpCountry", u.country || "KR") + "</div>" +
            '<div class="field"><label for="mpPrefLang">' + esc(t("auth_pref_lang")) + "</label>" + langSelect("mpPrefLang", u.prefLang || prefLangDefault()) + "</div>" +
          "</div>" +
          '<button class="btn btn-ghost btn-block" type="button" data-mact="authSaveProfile">' + ic("check", 15) + esc(t("auth_save")) + "</button>" +
          (u.b2b ? "" :
            '<button class="auth-b2b-link" type="button" data-mact="authB2B">' +
              '<span class="ab-ic">' + ic("doc", 15) + "</span>" +
              '<span class="ab-body"><b>' + esc(t("auth_b2b_cta")) + "</b><span>" + esc(t("auth_b2b_sub")) + "</span></span>" +
              '<span class="ab-go">' + ic("chevron", 15, 2.2) + "</span></button>") +
        "</div></section>" +

      '<div class="mp-actions">' +
        '<button class="btn btn-ghost btn-block" type="button" data-mact="authLogout">' + ic("key", 15) + esc(t("auth_logout")) + "</button>" +
      "</div>" +
      '<p class="tiny" style="text-align:center;padding:0 0 4px">' + esc(t("auth_demo_note")) + "</p>" +
      "</div>";
  }

  function saveTravel() {
    const u = me();
    if (!u) return;
    const first = !(u.travel && u.travel._saved);
    const g = function (id) { const el = $(id); return el ? el.value : ""; };
    u.travel = {
      passportName: g("mpPassportName").trim().toUpperCase(),
      passportExp: g("mpPassportExp"),
      seat: g("mpSeat") || "any",
      meal: g("mpMeal") || "std",
      emgName: g("mpEmgName").trim(),
      emgPhone: g("mpEmgPhone").trim(),
      _saved: true
    };
    if (first) u.points = (Number(u.points) || 1000) + 500;
    saveDB();
    K.render();
    paintAuth();
    K.toast(t("auth_saved") + (first ? " · +500P" : ""));
  }
  function saveProfile() {
    const u = me();
    if (!u) return;
    const g = function (id) { const el = $(id); return el ? el.value : ""; };
    const nm = g("mpName").trim();
    if (nm) u.name = nm;
    u.phone = g("mpPhone").trim();
    u.country = g("mpCountry") || u.country;
    const pl = g("mpPrefLang");
    if (pl) u.prefLang = pl;
    saveDB();
    const idx = (K.LANGS || []).indexOf(pl);
    if (idx >= 0 && idx !== K.getLangIndex()) K.setLang(idx);
    else K.render();
    paintAuth();
    K.toast(t("auth_saved_profile"));
  }
  function logout() {
    DB.session = null;
    saveDB();
    K.render();
    paintAuth();
    K.toast(t("auth_logged_out"));
  }

  /* ============================================================
     delegated actions (picked up by modes.js data-mact dispatcher)
     ============================================================ */
  const ACTS = {
    authOpen: function (el) {
      if (me()) { goMyPage(); return; }
      openAuth("login", { from: (el && el.dataset && el.dataset.from) || "header" });
    },
    authToLogin: function () { sheetView = "login"; loginDraft.err = ""; renderSheet(); },
    authToSignup: function () { sheetView = "signup"; resetSignup(); renderSheet(); },
    authClose: function () { K.closeSheet(); },
    authSocial: function (el) {
      if (el && el.dataset && el.dataset.from) ctx.from = el.dataset.from;
      socialLogin(el.dataset.p);
    },
    authEmailLogin: function () { emailLogin(); },
    authForgot: function () { sheetView = "reset"; resetDraft.step = 1; resetDraft.email = loginDraft.email || ""; resetDraft.pw = ""; resetDraft.err = ""; renderSheet(); },
    authResetSend: function () {
      const el = $("resetEmail");
      if (el) resetDraft.email = el.value;
      const em = (resetDraft.email || "").trim().toLowerCase();
      resetDraft.err = "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { resetDraft.err = t("auth_err_email"); renderSheet(); return; }
      if (!DB.users[em]) { resetDraft.err = t("auth_need_account"); renderSheet(); return; }
      resetDraft.email = em;
      resetDraft.step = 2;
      renderSheet();
    },
    authResetConfirm: function () {
      const el = $("resetPw");
      if (el) resetDraft.pw = el.value;
      resetDraft.err = "";
      if ((resetDraft.pw || "").length < 8) { resetDraft.err = t("auth_pw_short"); renderSheet(); return; }
      const u = DB.users[resetDraft.email];
      if (!u) { resetDraft.err = t("auth_need_account"); renderSheet(); return; }
      u.pass = resetDraft.pw;
      saveDB();
      loginDraft.email = resetDraft.email;
      loginDraft.pw = "";
      loginDraft.err = "";
      sheetView = "login";
      renderSheet();
      K.toast(t("auth_reset_done"));
    },
    authAgreeAll: function () {
      const a = signupDraft.agree || (signupDraft.agree = {});
      const on = !(a.terms && a.privacy && a.marketing);
      a.terms = on; a.privacy = on; a.marketing = on;
      signupDraft.err = "";
      renderSheet();
    },
    authAgree: function (el) {
      const a = signupDraft.agree || (signupDraft.agree = {});
      const k = el.dataset.k;
      a[k] = !a[k];
      signupDraft.err = "";
      renderSheet();
    },
    authTerms: function (el) { termsKey = el.dataset.t || "terms"; sheetView = "terms"; renderSheet(); },
    authTermsBack: function () {
      if (sheetView === "terms") { sheetView = "signup"; renderSheet(); return; }
      if (sheetView === "b2b") {
        if (me()) { K.closeSheet(); K.render(); paintAuth(); }
        else { sheetView = "login"; renderSheet(); }
      }
    },
    authSendCode: function () {
      if ($("suPhone")) signupDraft.phone = $("suPhone").value;
      const phone = (signupDraft.phone || "").trim();
      if (phone.replace(/[^0-9]/g, "").length < 8) { signupDraft.err = t("auth_err_phone"); renderSheet(); return; }
      signupDraft.err = "";
      signupDraft.codeSent = String(Math.floor(100000 + Math.random() * 900000));
      signupDraft.verified = false;
      signupDraft.code = "";
      renderSheet();
    },
    authVerifyCode: function () {
      if ($("suCode")) signupDraft.code = $("suCode").value;
      if (!signupDraft.codeSent) { signupDraft.err = t("auth_code_first"); renderSheet(); return; }
      if (String(signupDraft.code || "").trim() !== String(signupDraft.codeSent)) { signupDraft.err = t("auth_code_bad"); renderSheet(); return; }
      signupDraft.err = "";
      signupDraft.verified = true;
      renderSheet();
    },
    authSignup: function () { signupSubmit(); },
    authB2B: function () { sheetView = "b2b"; resetB2B(); renderSheet(); },
    authB2BSubmit: function () { b2bSubmit(); },
    authLogout: function () { logout(); },
    authGoHome: function () { K.closeSheet(); goModeHome(); },
    authGoBookings: function () { K.closeSheet(); goBookings(); },
    authSaveTravel: function () { saveTravel(); },
    authSaveProfile: function () { saveProfile(); }
  };
  window.MODE_ACTS = Object.assign(window.MODE_ACTS || {}, ACTS);

  /* ============================================================
     live inputs (keep drafts while the sheet re-renders)
     ============================================================ */
  function syncInput(e) {
    const id = e.target && e.target.id;
    const v = e.target ? e.target.value : "";
    if (id === "authEmail") loginDraft.email = v;
    else if (id === "authPw") loginDraft.pw = v;
    else if (id === "resetEmail") resetDraft.email = v;
    else if (id === "resetPw") resetDraft.pw = v;
    else if (id === "suName") signupDraft.name = v;
    else if (id === "suEmail") signupDraft.email = v;
    else if (id === "suPhone") signupDraft.phone = v;
    else if (id === "suCode") signupDraft.code = v;
    else if (id === "suPw") {
      signupDraft.pw = v;
      const r = $("pwRule");
      if (r) {
        const ok = v.length >= 8;
        r.className = "pw-rule" + (v ? (ok ? " ok" : " bad") : "");
        r.innerHTML = (v && ok ? ic("check", 12, 3.2) : "") + esc(t(v && ok ? "auth_pw_ok" : "auth_pw_rule"));
      }
    }
    else if (id === "suCountry") signupDraft.country = v;
    else if (id === "suPrefLang") signupDraft.prefLang = v;
    else if (id === "b2bCompany") b2bDraft.company = v;
    else if (id === "b2bBizNo") b2bDraft.bizNo = v;
    else if (id === "b2bName") b2bDraft.name = v;
    else if (id === "b2bEmail") b2bDraft.email = v;
  }
  document.addEventListener("input", syncInput);
  document.addEventListener("change", function (e) {
    const id = e.target && e.target.id;
    if (id === "suCountry" || id === "suPrefLang") syncInput(e);
  });

  /* ============================================================
     view routing & chrome sync
     ============================================================ */
  const prevRenderView = window.renderView;
  window.renderView = function (tab) {
    if (tab === "mypage") return myPageView();
    return prevRenderView ? prevRenderView.apply(this, arguments) : "";
  };
  const prevRender = K.render;
  K.render = function () {
    prevRender.apply(K, arguments);
    paintAuth();
  };
  const prevSetLang = K.setLang;
  K.setLang = function (i) {
    prevSetLang.apply(K, arguments);
    paintAuth();
  };
  const prevSetTab = K.setTab;
  K.setTab = function (tab) {
    prevSetTab.apply(K, arguments);
    paintAuth();
  };
  const prevSetTripPill = K.setTripPill;
  K.setTripPill = function (pill) {
    prevSetTripPill.apply(K, arguments);
    paintAuth();
  };

  window.AUTH = {
    isLoggedIn: isLoggedIn,
    user: me,
    tier: function () { return tierOf(me()); },
    tierName: tierName,
    clientName: clientName,
    passportName: passportName,
    email: userEmail,
    companyName: companyName,
    bizNo: bizNo,
    travel: travel,
    mealKey: mealKey,
    travelerCard: travelerCard,
    b2bRow: b2bRow,
    loginBanner: loginBanner,
    open: openAuth,
    goMyPage: goMyPage,
    bookingCount: bookingCount,
    bookingList: bookingList,
    logout: logout,
    _db: DB
  };

  /* boot: paint the account button for the first time */
  paintAuth();
})();
