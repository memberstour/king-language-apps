/* Korea Pass v6 — photo layer.
   Real travel photos shipped inside the app (korea/assets/img/, Wikimedia Commons lead images,
   see CREDITS.md). Never hotlinked; every <img> degrades to the illustrated scene if it fails. */
(function () {
  "use strict";

  const BASE = "assets/img/";

  /* file names, one per card */
  const DOM_TOUR = {
    jeju_family: "seongsan",
    jeju_hallasan: "hallasan",
    seorak_gangneung: "seoraksan",
    gangwon_hyodo: "daegwallyeong",
    busan_night: "gwangalli",
    busan_family: "haeundae",
    gyeongju_hist: "bulguksa",
    yeosu_namhae: "yeosu",
    seoul_day: "gyeongbokgung",
    jeonju_hanok: "jeonju",
    ulleung_2n3d: "ulleungdo",
    golf_1n2d: "golf",
    workshop_1n2d: "alpensia",
    school_2n3d: "cheomseongdae",
    couple_gapyeong: "nami"
  };
  const DOM_STAY = {
    jeju_shilla: "jungmun",
    busan_park: "haeundae",
    seorak_kensington: "yongpyong",
    jeonju_hakindang: "hanok",
    gyeongju_hanok: "gyeongju_hist",
    gapyeong_pool: "pool",
    taean_pension: "taean",
    jeju_workation: "jeju_city",
    gangwon_workation: "yangyang"
  };
  const OUT_TOUR = {
    tokyo_free: "tokyo_shibuya",
    osaka_kyoto: "osaka_castle",
    fukuoka: "yufuin",
    sapporo: "otaru",
    danang: "danang",
    bangkok: "bangkok",
    bali_honeymoon: "bali",
    singapore: "singapore",
    westeurope: "paris",
    spain: "barcelona",
    swiss: "jungfrau",
    hawaii: "waikiki",
    uswest: "grand_canyon",
    taipei: "taipei101",
    hongkong: "victoria_harbour",
    sydney: "sydney_opera",
    guam: "guam",
    bangkok_golf: "golf",
    tokyo_business: "marunouchi"
  };
  const OUT_HOTEL = {
    shinjuku_w: "shinjuku",
    osaka_namba: "dotonbori",
    sapporo_gr: "odori",
    danang_hyatt: "danang_city",
    bangkok_kemp: "bangkok_city",
    bali_ayana: "jimbaran",
    paris_opera: "opera_garnier",
    oahu_sheraton: "waikiki",
    taipei_caesar: "taipei",
    sydney_darling: "darling_harbour"
  };
  const OUT_CITY = {
    "도쿄": "tokyo_shibuya", "오사카·교토": "osaka_castle", "후쿠오카": "yufuin", "삿포로": "otaru",
    "다낭": "danang", "방콕": "bangkok", "발리": "bali", "싱가포르": "singapore",
    "서유럽": "paris", "스페인": "barcelona", "스위스": "jungfrau", "하와이": "waikiki",
    "미서부": "grand_canyon", "타이베이": "taipei101", "홍콩": "victoria_harbour",
    "시드니": "sydney_opera", "괌": "guam"
  };
  const HERO = { inbound: "seoul", domestic: "seongsan", outbound: "incheon_airport" };

  /* inbound tours: route keywords first, then the tour's illustration motif */
  const MOTIF = {
    gate: "gyeongbokgung", roof: "bukchon", city: "seoul", neon: "hongdae", wave: "seongsan",
    mountain: "seoraksan", snow: "yongpyong", dome: "bulguksa", leaf: "nami", sign: "dmz",
    pill: "myeongdong", fabric: "hanok", tower: "namsan", stage: "hongdae", grill: "myeongdong",
    brick: "seoul", golf: "golf"
  };
  const KEYS = [
    ["jeju", "seongsan"], ["제주", "seongsan"], ["busan", "busan_gamcheon"], ["부산", "busan_gamcheon"],
    ["gyeongju", "bulguksa"], ["경주", "bulguksa"], ["dmz", "dmz"], ["seorak", "seoraksan"], ["설악", "seoraksan"],
    ["jeonju", "jeonju"], ["전주", "jeonju"], ["nami", "nami"], ["남이", "nami"], ["incheon", "incheon_airport"],
    ["인천", "incheon_airport"], ["ski", "yongpyong"], ["스키", "yongpyong"], ["평창", "yongpyong"],
    ["golf", "golf"], ["골프", "golf"], ["temple", "bulguksa"], ["사찰", "bulguksa"], ["hanok", "hanok"], ["한옥", "bukchon"]
  ];
  function inboundFile(x) {
    const hay = ((x.route && (x.route[0] || x.route)) || "") + " " + ((x.name && (x.name[0] || x.name)) || "");
    const low = String(hay).toLowerCase();
    for (let i = 0; i < KEYS.length; i++) {
      if (low.indexOf(KEYS[i][0]) >= 0) return KEYS[i][1];
    }
    return MOTIF[x.motif] || "seoul";
  }

  function img(file, alt, cls) {
    if (!file) return "";
    return '<img class="ph-img' + (cls ? " ph-" + cls : "") + '" src="' + BASE + file + '.jpg" alt="' + String(alt || "").replace(/"/g, "") +
      '" loading="lazy" decoding="async" onerror="this.remove()">';
  }

  window.PHOTO = {
    img: img,
    hero: function (mode) { return HERO[mode] || "seoul"; },
    tour: function (x, mode) {
      if (!x) return "";
      const m = mode || (window.MI && window.MI.MODE());
      if (m === "domestic") return DOM_TOUR[x.id] || "";
      if (m === "outbound") return OUT_TOUR[x.id] || OUT_CITY[x.region] || "";
      return inboundFile(x);
    },
    stay: function (s) { return (s && DOM_STAY[s.id]) || ""; },
    hotel: function (h) { return (h && (OUT_HOTEL[h.id] || OUT_CITY[h.area ? String(h.area).split(" ")[0] : ""])) || ""; },
    city: function (name) { return OUT_CITY[name] || ""; },
    files: { domestic: DOM_TOUR, domesticStay: DOM_STAY, outbound: OUT_TOUR, outboundHotel: OUT_HOTEL }
  };
})();
