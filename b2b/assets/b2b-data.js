/* Korea Pass B2B — static config: FX table, fee rules, categories, i18n (KO/EN). */
window.B2B_DATA = (function () {
  "use strict";

  /* demo FX table — base KRW per 1 unit, "live" refresh jitters these */
  const FX_BASE = { USD: 1380, EUR: 1500, JPY: 9.5, CNY: 190, SGD: 1030, KRW: 1 };
  const TT_FEE_KRW = 25000;        /* outgoing T/T charge */
  const TT_INTERMEDIARY_KRW = 15000; /* correspondent bank deduction */
  const VAT = 0.1;

  const CATEGORIES = [
    { id: "tour", ko: "투어 · 패키지", en: "Tour · Package" },
    { id: "stay", ko: "숙소", en: "Stay" },
    { id: "car", ko: "차량 · 기사", en: "Car · Driver" },
    { id: "guide", ko: "가이드", en: "Guide" },
    { id: "ticket", ko: "티켓 · 입장", en: "Ticket" }
  ];
  const CHANNELS = [
    { id: "inbound", ko: "방한 인바운드 (외국인)", en: "Korea Inbound" },
    { id: "domestic", ko: "국내 여행 (내국인)", en: "Domestic" },
    { id: "outbound", ko: "해외 아웃바운드", en: "Outbound" }
  ];
  const CURRENCIES = ["KRW", "USD", "EUR", "JPY", "CNY", "SGD"];

  const KIND_ROWS = [
    ["sg", "관광", "tour"], ["mv", "이동", "arrow"], ["fl", "항공", "plane"], ["tn", "열차", "train"],
    ["lu", "중식", "eat"], ["dn", "석식", "eat"], ["bf", "조식", "eat"], ["cf", "카페", "eat"],
    ["ck", "체크인", "bed"], ["co", "체크아웃", "bed"], ["ex", "체험", "star"], ["shop", "쇼핑", "bag"],
    ["free", "자유시간", "clock"], ["end", "일정 종료", "check"]
  ];

  /* -------- i18n (KO default) -------- */
  const S = {
    brand: ["Korea Pass B2B · ERP", "Korea Pass B2B · ERP"],
    sub_brand: ["파트너 포털 · 통합 ERP", "Partner Portal · Integrated ERP"],
    login_title: ["B2B 파트너 포털 · 통합 ERP", "B2B Partner Portal · ERP"],
    login_sub: ["국내·해외 파트너 입점부터 상품 승인, 오더, 정산까지 한 곳에서.", "Onboarding, product approval, orders and settlement in one place."],
    login_admin: ["최고 관리자 (본사 총괄) 입장", "Super Admin (HQ) sign in"],
    login_admin_sub: ["입점 심사 · 상품 승인 · 전사 정산", "KYB review · product approval · settlement"],
    login_partner: ["데모 파트너로 입장", "Demo partner sign in"],
    login_partner_sub: ["승인된 파트너 계정으로 상품·오더·정산 확인", "Use an approved partner account"],
    login_signup: ["파트너 입점 신청 (KYB)", "Partner onboarding (KYB)"],
    login_signup_sub: ["증빙 제출 → 본사 심사 → 승인 후 판매 개시", "Submit documents → HQ review → activate"],
    consumer_link: ["소비자 앱 열기", "Open traveller app"],
    nav_dash: ["대시보드", "Dashboard"],
    nav_partners: ["파트너 · 입점 심사", "Partners · KYB"],
    nav_products: ["상품 · PIM", "Products · PIM"],
    nav_orders: ["오더 · 운영", "Orders · OMS"],
    nav_settle: ["정산 · 회계", "Settlement · ERP"],
    role_admin: ["본사 총괄 관리자", "Super Admin"],
    role_partner: ["입점 파트너", "Partner"],
    switch_role: ["계정 전환", "Switch account"],
    logout: ["로그아웃", "Log out"],
    lang_btn: ["EN", "한국어"],
    /* dashboard */
    dash_rev: ["이번 달 소비자 매출", "Consumer sales (MTD)"],
    dash_fee: ["플랫폼 수수료", "Platform commission"],
    dash_payout: ["파트너 정산액", "Partner payout"],
    dash_profit: ["순이익 (수수료 기준)", "Net profit (commission)"],
    dash_pend_p: ["승인대기 파트너", "Pending partners"],
    dash_pend_pr: ["승인대기 상품", "Pending products"],
    dash_live_pr: ["판매중 상품", "Live products"],
    dash_orders: ["진행 중 오더", "Open orders"],
    dash_month: ["월별 매출 추이", "Monthly sales"],
    dash_channel: ["채널별 매출", "Sales by channel"],
    dash_recent: ["최근 오더", "Recent orders"],
    /* partner statuses */
    st_review: ["심사중", "Under review"],
    st_info: ["서류 보완 요청", "Docs requested"],
    st_approved: ["승인 · 활성", "Approved · Active"],
    st_rejected: ["반려 · 차단", "Rejected · Blocked"],
    st_pending: ["승인대기", "Pending"],
    st_live: ["판매중", "Selling"],
    st_paused: ["판매중지", "Paused"],
    /* partner review checklist */
    chk_title: ["최고 관리자 실사 체크리스트", "Super Admin due-diligence checklist"],
    chk_nts: ["국세청 사업자 상태 확인 (계속사업자 / 휴폐업)", "NTS business status checked (active / closed)"],
    chk_docs: ["등록증 진위·대조 확인", "Certificates verified (authenticity)"],
    chk_insurance: ["영업보증보험 · 공제증서 확인", "Liability bond / insurance verified"],
    chk_bank: ["법인 · 대표 통장사본 확인", "Corporate / CEO bank record verified"],
    chk_call: ["대표자 연락 · 현장 실사 확인", "CEO contact & on-site check done"],
    chk_license: ["현지 여행업 · 인바운드 라이선스 검증", "Local travel / inbound licence verified"],
    chk_refs: ["홈페이지 · 실적 레퍼런스 확인", "Website & reference sales verified"],
    chk_swift: ["SWIFT / IBAN 계좌 검증", "SWIFT / IBAN account verified"],
    chk_local: ["현지 통화 · 실사 확인", "Local call / field check done"],
    decide_approve: ["최종 승인 (활성화)", "Final approval (activate)"],
    decide_info: ["서류 보완 요청", "Request documents"],
    decide_reject: ["반려 · 차단", "Reject · Block"],
    decide_need_all: ["체크리스트를 모두 확인해야 최종 승인할 수 있습니다", "Check every item before final approval"],
    review_note: ["심사 메모", "Review note"],
    partner_kind: ["파트너 구분", "Partner type"],
    kind_domestic: ["국내 여행사 · 공급사", "Domestic agency · supplier"],
    kind_global: ["해외 글로벌 파트너 · 랜드사", "Global partner · land operator"],
    doc_review: ["제출 증빙", "Submitted documents"],
    no_docs: ["제출된 증빙이 없습니다", "No documents submitted"],
    /* KYB fields */
    f_company: ["상호 (법인명)", "Company name"],
    f_ceo: ["대표자", "CEO"],
    f_phone: ["대표자 연락처", "CEO contact"],
    f_email: ["이메일", "Email"],
    f_country: ["국가 · 지역", "Country · Region"],
    f_bizno: ["사업자등록번호", "Business registration no."],
    f_tourism: ["관광사업등록증 번호", "Tourism business licence no."],
    f_mailorder: ["통신판매업신고번호", "Mail-order sales report no."],
    f_insurance: ["영업보증보험 · 공제증서 번호", "Liability bond / guarantee no."],
    f_bankcopy: ["법인 · 대표 통장사본", "Corporate / CEO bank record"],
    f_license: ["현지 법인등록증 (Certificate of Incorporation)", "Certificate of Incorporation"],
    f_travellicense: ["인바운드 · 여행업 라이선스", "Inbound / travel licence"],
    f_refs: ["공식 홈페이지 · 실적 레퍼런스", "Official website · track record"],
    f_swift: ["SWIFT 코드", "SWIFT code"],
    f_iban: ["해외계좌 (IBAN · 계좌번호)", "Bank account (IBAN / no.)"],
    f_currency: ["정산 통화", "Settlement currency"],
    doc_bizcert: ["사업자등록증", "Business licence"],
    submit: ["제출하고 심사 받기", "Submit for review"],
    draft_save: ["임시저장", "Save draft"],
    /* products */
    p_channel: ["판매 채널", "Sales channel"],
    p_category: ["카테고리", "Category"],
    p_title_ko: ["제목 (한국어)", "Title (Korean)"],
    p_title_en: ["제목 (영어)", "Title (English)"],
    p_desc_ko: ["설명 (한국어)", "Description (Korean)"],
    p_desc_en: ["설명 (영어)", "Description (English)"],
    p_region: ["지역 · 도착지", "Region · destination"],
    p_days: ["일수", "Days"],
    p_nights: ["박수", "Nights"],
    p_cost: ["원가", "Net cost"],
    p_wholesale: ["B2B 도매가 (파트너 정산 기준)", "B2B wholesale (payout base)"],
    p_retail: ["B2C 소비자가", "B2C retail price"],
    p_commission: ["플랫폼 수수료율 (자동)", "Commission rate (auto)"],
    p_stock: ["재고 (인원/팀)", "Stock (pax / units)"],
    p_route_row: ["동선 (Route)", "Route"],
    p_badges_row: ["배지 (콤마 구분)", "Badges (comma separated)"],
    p_departures: ["출발일 캘린더", "Departure dates"],
    p_add_date: ["출발일 추가", "Add date"],
    p_itin: ["일정 (시간 · 일자별 스톱 · 호텔 · 식당)", "Itinerary (day / time stops, hotels, meals)"],
    p_add_day: ["일차 추가", "Add day"],
    p_add_row: ["스톱 추가", "Add stop"],
    p_time: ["시간", "Time"],
    p_stop: ["장소 · 내용 (실명)", "Place · description (real name)"],
    p_hotel: ["숙소 (실명)", "Hotel (real name)"],
    p_translate: ["AI 번역 미리보기", "AI translation preview"],
    p_submit: ["등록 · 승인 요청", "Register · request approval"],
    p_need_partner: ["상품 등록은 승인된 파트너만 가능합니다. 먼저 입점 심사를 통과하세요.", "Only approved partners can register products. Pass KYB review first."],
    p_review_check: ["본사 검수 항목: 일정표 · 호텔/식당 실명 · 원가/도매가/소비자가 · 수수료율", "HQ checks: itinerary, real hotel/meal names, cost/wholesale/retail, commission"],
    approve_sell: ["최종 승인 및 판매 개시", "Approve & go live"],
    request_fix: ["보완 요청", "Request fixes"],
    pause_sell: ["판매중지 (화면에서 즉시 내리기)", "Pause (pull from storefront)"],
    resume_sell: ["판매 재개", "Resume selling"],
    my_products: ["내 상품", "My products"],
    all_products: ["전체 상품 목록", "All products"],
    pending_queue: ["승인대기 큐", "Pending queue"],
    /* orders */
    o_new: ["접수", "Received"],
    o_confirmed: ["확정", "Confirmed"],
    o_ongoing: ["진행중", "Ongoing"],
    o_done: ["완료", "Completed"],
    o_canceled: ["취소 · 환불", "Cancelled · refunded"],
    o_customer: ["고객", "Customer"],
    o_pax: ["인원", "Pax"],
    o_passport: ["여권", "Passport"],
    o_flight: ["항공편", "Flight"],
    o_requests: ["특별요청", "Special requests"],
    o_driver: ["기사 배정", "Driver"],
    o_guide: ["가이드 배정", "Guide"],
    o_voucher: ["바우처 (QR)", "Voucher (QR)"],
    o_invoice: ["B2B 인보이스", "B2B invoice"],
    o_advance: ["다음 단계로", "Advance"],
    o_cancel: ["취소 · 환불 처리", "Cancel · refund"],
    o_from_app: ["소비자 앱 접수", "From traveller app"],
    o_manual: ["B2B 접수", "B2B entered"],
    no_orders: ["오더가 없습니다", "No orders yet"],
    /* settlement */
    s_domestic: ["국내 정산 (KRW)", "Domestic settlement (KRW)"],
    s_global: ["해외 정산 (다통화)", "Global settlement (multi-currency)"],
    s_month: ["정산 월", "Month"],
    s_partner: ["파트너", "Partner"],
    s_orders: ["오더", "Orders"],
    s_retail: ["소비자 매출", "Retail sales"],
    s_payout: ["파트너 정산액", "Partner payout"],
    s_vat: ["부가세 (10%)", "VAT (10%)"],
    s_fee: ["플랫폼 수수료", "Commission"],
    s_fx: ["적용 환율", "FX applied"],
    s_tt: ["T/T 수수료 공제", "T/T fee deducted"],
    s_net: ["실지급액", "Net payout"],
    s_wait: ["정산대기", "Awaiting"],
    s_sched: ["지급예정", "Scheduled"],
    s_paid: ["지급완료", "Paid"],
    s_next: ["다음 상태로", "Advance status"],
    s_taxdoc: ["전자세금계산서 발행 요청서", "E-tax invoice request"],
    s_commdoc: ["Commercial Invoice (영문)", "Commercial Invoice"],
    s_payoutdoc: ["Payout Statement (영문)", "Payout Statement"],
    s_ar: ["미수금 (AR) — 소비자 · B2B 미수", "AR — consumer & B2B receivables"],
    s_ap: ["미지급금 (AP) — 파트너 미지급", "AP — partner payables"],
    s_gen: ["이번 달 정산서 생성", "Generate this month's statements"],
    s_fx_refresh: ["환율 새로고침 (데모)", "Refresh FX (demo)"],
    s_rate_note: ["데모 환율입니다 · 실시간 시세 아님", "Demo rates · not live market data"],
    s_amount: ["정산액", "Settlement"],
    s_rows: ["정산서", "Statements"],
    s_status: ["상태", "Status"],
    s_doc: ["서류", "Document"],
    /* misc */
    print: ["인쇄 · PDF", "Print · PDF"],
    close: ["닫기", "Close"],
    total: ["합계", "Total"],
    memberstour: ["MEMBERSTOUR Co., Ltd. · Korea Pass", "MEMBERSTOUR Co., Ltd. · Korea Pass"],
    demo_note: ["샘플 데이터 · 실제 정산이 이뤄지지 않습니다", "Sample data · no real settlement"],
    savings_note: ["승인되지 않은 파트너와 승인대기 상품은 소비자 화면에 노출되지 않습니다", "Unapproved partners and pending products never appear on the storefront"],
    none: ["없음", "None"],
    edit: ["수정", "Edit"],
    delete: ["삭제", "Delete"],
    view: ["보기", "View"],
    submitted: ["제출일", "Submitted"],
    partner: ["파트너", "Partner"],
    product: ["상품", "Product"],
    channel: ["채널", "Channel"],
    category: ["카테고리", "Category"],
    price: ["가격", "Price"],
    status: ["상태", "Status"],
    actions: ["처리", "Actions"],
    back_list: ["목록으로", "Back to list"],
    /* order fields in doc */
    open_app: ["소비자 화면에서 확인", "See it on the storefront"]
  };

  let LI = 0;
  function t(key) {
    const row = S[key];
    if (!row) return key;
    return row[LI] || row[0] || key;
  }
  function setLang(i) { LI = i ? 1 : 0; try { localStorage.setItem("koreapass.b2b.lang", String(LI)); } catch (e) {} }
  try { LI = Number(localStorage.getItem("koreapass.b2b.lang") || 0) ? 1 : 0; } catch (e) {}

  return {
    FX_BASE: FX_BASE, TT_FEE_KRW: TT_FEE_KRW, TT_INTERMEDIARY_KRW: TT_INTERMEDIARY_KRW, VAT: VAT,
    CATEGORIES: CATEGORIES, CHANNELS: CHANNELS, CURRENCIES: CURRENCIES, KIND_ROWS: KIND_ROWS,
    t: t, setLang: setLang, lang: function () { return LI; }
  };
})();
