/* Korea Pass — AI Genie: travel concierge chat + menu & sign lens. */
(function () {
  "use strict";
  const K = window.KP;
  const state = K.state, t = K.t, L = K.L, won = K.won, nf = K.nf, esc = K.esc, ic = K.ic,
    sceneSVG = K.sceneSVG, D = K.D;

  let aiTab = "chat";
  let lensId = null;
  let typing = false;
  let msgs = [];
  let timer = null;

  const layer = document.getElementById("aiLayer");
  const body = document.getElementById("aiBody");
  const inputBar = document.getElementById("aiInputBar");
  const input = document.getElementById("aiInput");

  function openAI(tab) {
    if (!layer) return;
    aiTab = tab || "chat";
    layer.classList.remove("hidden");
    const fb = document.getElementById("fab");
    if (fb) fb.classList.add("hidden");
    renderAI();
    if (aiTab === "chat") setTimeout(function () { if (input) input.focus(); }, 120);
  }
  function closeAI() {
    if (!layer) return;
    layer.classList.add("hidden");
    const fb = document.getElementById("fab");
    if (fb) fb.classList.remove("hidden");
    if (timer) { clearTimeout(timer); timer = null; }
    typing = false;
  }
  function scrollDown() {
    if (body) body.scrollTop = body.scrollHeight;
  }

  /* ---------- reply engine ---------- */
  function pickRoute(q) {
    const lower = q.toLowerCase();
    const hit = D.routes.filter(function (r) {
      const names = L(r.from).toLowerCase() + " " + L(r.to).toLowerCase();
      return lower.split(/[^a-z0-9가-힣]+/).some(function (w) {
        return w.length > 2 && names.indexOf(w) >= 0;
      });
    });
    if (hit.length) return hit[0];
    if (/airport|incheon|공항|공항|空港|机场|aéroport|aeropuerto|t1|t2/.test(lower)) return D.routes[0];
    return D.routes[0];
  }

  function card(opt) {
    return '<div class="ai-card">' +
      '<div class="ai-card-top"><b>' + esc(opt.title) + "</b>" +
      (opt.tag ? '<span class="tag navy">' + esc(opt.tag) + "</span>" : "") + "</div>" +
      (opt.lines || []).map(function (l) {
        return '<div class="ai-line"><span class="dot"></span><span>' + l + "</span></div>";
      }).join("") +
      (opt.body || "") +
      (opt.actions ? '<div class="ai-actions">' + opt.actions.map(function (a) {
        return '<button class="btn btn-sm ' + (a.primary ? "btn-primary" : "btn-ghost") + '" type="button" data-act="' + a.act + '"' +
          (a.data ? Object.keys(a.data).map(function (k) { return ' data-' + k + '="' + esc(a.data[k]) + '"'; }).join("") : "") + ">" + esc(a.label) + "</button>";
      }).join("") + "</div>" : "") + "</div>";
  }

  function planReply() {
    const plan = [
      { day: 1, items: [{ id: "myeongdong", time: "12:00" }, { id: "hongdae", time: "19:00" }] },
      { day: 2, items: [{ id: "gyeongbokgung", time: "10:00" }, { id: "bukchon", time: "14:00" }] },
      { day: 3, items: [{ id: "seongsu", time: "10:30" }] }
    ];
    let cards = "";
    plan.forEach(function (d) {
      let lines = "";
      d.items.forEach(function (it) {
        const s = D.spots.filter(function (x) { return x.id === it.id; })[0];
        if (!s) return;
        lines += '<div class="ai-line"><span class="dot"></span><span><b>' + esc(it.time) + "</b> · " + esc(L(s.name)) +
          " — " + esc(L(s.tagline)) +
          ' <button class="btn btn-sm btn-ghost" style="padding:3px 7px;margin-left:4px;font-size:10.4px" type="button" data-act="aiAddSpot" data-id="' + s.id + '" data-day="' + d.day + '" data-time="' + it.time + '">+ ' + esc(t("ai_add_itin")) + "</button></span></div>";
      });
      cards += card({
        title: t("day_l", { n: d.day }),
        tag: d.day === 1 ? "Seoul" : "",
        body: lines,
        actions: [{ label: t("ai_open_wallet"), act: "goWallet" }]
      });
    });
    return { text: t("ai_plan_intro"), cards: cards };
  }

  function routeReply(q) {
    const r = pickRoute(q);
    const steps = r.steps.map(function (s, i) {
      return '<div class="ai-line"><span class="dot"></span><span><b>' + (i + 1) + ".</b> " + esc(L(s)) + "</span></div>";
    }).join("");
    return {
      text: t("ai_route_intro"),
      cards: card({
        title: L(r.from) + " → " + L(r.to),
        tag: r.time,
        body: steps,
        lines: ['<b>' + esc(L(r.mode)) + "</b> · " + won(r.fare) + " · " +
          (r.transfers ? esc(t("route_transfers", { n: r.transfers })) : esc(t("a2c_direct")))],
        actions: [{ label: t("ai_open_move"), act: "goMove", primary: true }, { label: t("show_qr"), act: "ride" }]
      })
    };
  }

  function pharmacyReply() {
    const places = D.places.filter(function (p) { return p.type === "pharmacy" || p.type === "hospital"; });
    return {
      text: t("ai_pharm_intro"),
      cards: places.map(function (p) {
        return card({
          title: L(p.name),
          tag: p.open ? t("open_now") : t("closed"),
          lines: [esc(p.dist) + " · " + esc(p.hours) + " · " + esc(L(p.note))]
        });
      }).join("") + card({
        title: t("allergy_card"),
        lines: ['<b>' + esc(t("allergy_body")) + "</b>"],
        actions: [{ label: t("speak"), act: "speak", data: { ko: t("allergy_body") } }, { label: t("ai_open_help"), act: "goHelp" }]
      })
    };
  }

  function foodReply() {
    const r = D.food[1]; // BBQ
    return {
      text: t("ai_food_intro"),
      cards: card({
        title: L(r.name),
        tag: r.rating + " ★",
        lines: [
          "<b>" + esc(L(r.menu[0].name)) + "</b> · " + won(r.menu[0].price),
          "<b>" + esc(L(r.menu[1].name)) + "</b> · " + won(r.menu[1].price),
          "<b>" + esc(L(r.menu[2].name)) + "</b> · " + won(r.menu[2].price)
        ],
        actions: [
          { label: t("speak"), act: "speak", data: { ko: "삼겹살 2인분이랑 된장찌개 하나 주세요" } },
          { label: t("ai_open_eat"), act: "goEat", primary: true }
        ]
      })
    };
  }

  function bookReply() {
    const b = D.bookings.filter(function (x) { return x.id === "hanbok"; })[0];
    return {
      text: t("ai_book_intro"),
      cards: card({
        title: L(b.name),
        tag: L(b.badge),
        lines: [won(b.price) + " · " + esc(b.dur) + " · 09:30", esc(L(b.about))],
        actions: [{ label: t("ai_open_book"), act: "book", data: { id: b.id }, primary: true }]
      })
    };
  }

  function taxReply() {
    const amt = 150000, r = K.taxRefund(amt);
    return {
      text: t("tax_sub"),
      cards: card({
        title: t("tax_title"),
        tag: "8%",
        lines: [esc(t("tax_amount")) + " <b>" + won(amt) + "</b>", esc(t("tax_vat")) + " <b>" + won(r.vat) + "</b>",
          esc(t("tax_refund")) + ' <b style="color:#0B6B3A">' + won(r.refund) + "</b>"],
        actions: [{ label: t("tax_qr"), act: "qr", data: { kind: "tax" }, primary: true }, { label: t("ai_open_wallet"), act: "goWallet" }]
      })
    };
  }

  function flightReply() {
    const list = (window.TRIP ? window.TRIP.options() : []).slice(0, 2);
    const intro = card({
      title: t("pill_flights"),
      tag: "LAX → ICN",
      lines: list.map(function (f) {
        return "<b>" + esc(L(f.airline.name)) + "</b> · " + esc(window.TRIP.hhmm(f.dep)) + "–" + esc(window.TRIP.hhmm(f.arr)) +
          " · " + esc(f.stops ? t("fl_stop1") : t("fl_direct")) + ' <b style="color:#0B6B3A">' + won(f.price) + "</b>";
      }),
      actions: [{ label: t("ai_open_trip"), act: "tripGo", data: { pill: "flights" }, primary: true }]
    });
    return { text: t("ai_flight_intro"), cards: intro };
  }

  function stayReply() {
    const list = D.stays.filter(function (s) { return s.type === "long"; }).slice(0, 3);
    return {
      text: t("ai_stay_intro"),
      cards: list.map(function (s) {
        return card({
          title: L(s.name),
          tag: s.deposit ? won(s.deposit) : t("stb_nodeposit"),
          lines: [esc(L(s.area)) + " · " + won(s.price) + " / " + esc(t("st_month")), esc(L(s.feats[0]))],
          actions: [{ label: t("gd_book"), act: "tripGo", data: { pill: "stays" } }]
        });
      }).join("") + card({
        title: t("vs_pass_title"),
        lines: ['<b>' + esc(t("vs_arc_title")) + "</b> — " + esc(t("vs_arc_sub"))],
        actions: [{ label: t("ai_open_visa"), act: "tripGo", data: { pill: "visa" }, primary: true }]
      })
    };
  }

  function carReply() {
    const c = D.carClasses[1], v = D.chauffeurs[3] || D.chauffeurs[0];
    return {
      text: t("ai_car_intro"),
      cards: card({
        title: L(c.name),
        tag: won(c.per) + " " + t("cr_per_day"),
        lines: [esc(t("cr_pax", { n: c.pax })) + " · " + esc(t("cr_bags", { n: c.bags })), '<b>' + esc(t("cr_idp_title")) + "</b>", esc(t("cr_idp_1"))],
        actions: [{ label: t("ai_open_trip"), act: "tripGo", data: { pill: "cars" }, primary: true }]
      }) + card({
        title: L(v.name),
        tag: won(v.price),
        lines: [esc(L(v.vehicle)) + " · " + esc(v.dur), esc(t("cr_driver_note"))],
        actions: [{ label: t("gd_book"), act: "tripGo", data: { pill: "cars" } }]
      })
    };
  }

  function guideReply() {
    const code = ["EN", "KO", "JA", "ZH", "ES", "FR", "AR", "RU", "VI", "TH", "ID"][K.getLangIndex()] || "EN";
    let list = D.guides.filter(function (g) { return g.langs.indexOf(code) >= 0; });
    if (!list.length) list = D.guides;
    return {
      text: t("ai_guide_intro"),
      cards: list.slice(0, 2).map(function (g) {
        const spec = D.guideSpecs.filter(function (s) { return s.id === g.spec; })[0];
        return card({
          title: L(g.name),
          tag: "★ " + g.rating,
          lines: [esc(spec ? L(spec.label) : "") + " · " + esc(g.langs.join(" / ")), won(g.half) + " / " + esc(t("gd_half_short")) + " · " + won(g.full) + " / " + esc(t("gd_full_short"))],
          actions: [{ label: t("gd_book"), act: "tripGo", data: { pill: "guides" }, primary: true }]
        });
      }).join("")
    };
  }

  function visaReply() {
    const tr = state.trip || {};
    const v = D.visaTypes.filter(function (x) { return x.id === (tr.vsPurpose || "keta"); })[0] || D.visaTypes[0];
    const r = D.visaRegions.filter(function (x) { return x.id === (tr.vsRegion || "us"); })[0] || D.visaRegions[0];
    return {
      text: t("ai_visa_intro"),
      cards: card({
        title: L(v.name),
        tag: v.code,
        lines: ['<b>' + nf(v.days) + " " + esc(t("vs_days")) + "</b> · " + esc(r.keta && v.ketaOk ? t("vs_keta_ok") : t("vs_keta_no")),
          esc(L(r.note)), esc(L(v.extend))],
        actions: [{ label: t("ai_open_visa"), act: "tripGo", data: { pill: "visa" }, primary: true }, { label: t("vs_dday_add"), act: "vsDday" }]
      })
    };
  }

  function lensReply() {
    return {
      text: t("lens_hint"),
      cards: card({
        title: t("lens_title"),
        tag: "AI",
        lines: [esc(t("lens_sub"))],
        actions: [{ label: t("ai_tab_lens"), act: "aiTab", data: { tab: "lens" }, primary: true }]
      })
    };
  }

  /* ---------- tours & AI trip builder ---------- */
  function tourReply(theme, dur) {
    const mk = window.TOURS ? window.TOURS.activeMarket() : "all";
    let list = window.TOURS ? window.TOURS.list(mk, dur || "all", theme || "all") : [];
    if (!list.length && window.TOURS) list = window.TOURS.list("all", dur || "all", theme || "all");
    if (!list.length && window.TOURS) list = window.TOURS.list("all", "all", "all");
    const introKey = {
      medical: "ai_med_intro", beauty: "ai_med_intro", golf: "ai_golf_intro", trek: "ai_trek_intro",
      mice: "ai_mice_intro", inst: "ai_mice_intro", school: "ai_mice_intro"
    }[theme] || (dur === "jeju" ? "ai_jeju_intro" : dur === "nation" ? "ai_nation_intro" : "ai_tours_intro");
    const per = function (x) { return x.theme === "school" ? t("tour_per_student") : t("tour_per_person"); };
    const cards = list.slice(0, 3).map(function (x) {
      return card({
        title: L(x.name),
        tag: t("tour_days_n", { n: x.days }),
        lines: [esc(L(x.tag)), "<b>" + esc(t("from")) + " " + won(x.price) + " " + esc(per(x)) + "</b> · " + esc(x.glangs.slice(0, 3).join(" / "))],
        actions: [{ label: t("tour_book"), act: "tourOpen", data: { id: x.id }, primary: true }]
      });
    }).join("");
    const bridge = card({
      title: t("builder_title"),
      tag: "AI",
      lines: [esc(t("builder_home_sub"))],
      actions: [
        { label: t("ai_build"), act: "builderOpen", data: { preset: "tour", theme: theme || "any", dur: dur || "any" }, primary: true },
        { label: t("ai_open_tours"), act: "toursGo", data: { theme: theme || "all", dur: dur || "all" } }
      ]
    });
    return { text: t(introKey), cards: cards + bridge };
  }

  function fallbackReply() {
    return { text: t("ai_fallback_intro"), cards: "", prompts: true };
  }

  function replyFor(q) {
    const s = q.toLowerCase();
    if (/medical|clinic|check.?up|health screen|dermat|plastic|surgery|beauty|skin|의료|검진|성형|피부|뷰티|メディカル|健診|美容|医療|医疗|体检|整形|美容|médic|clínica|belleza|médical|clinique|beauté/.test(s)) {
      const beauty = /beauty|skin|뷰티|피부|美容|beauty|belleza|beauté/.test(s);
      return tourReply(beauty ? "beauty" : "medical", "all");
    }
    if (/golf|골프|ゴルフ|高尔夫|golf/.test(s)) return tourReply("golf", "all");
    if (/trek|hiking|hike|mountain|등산|트레킹|산행|ハイキング|登山|トレッキング|徒步|登山|senderismo|trek|randonnée/.test(s)) return tourReply("trek", "all");
    if (/mice|conference|seminar|congress|incentive|학회|세미나|인센티브|기관방문|학단|수학여행|단체|学会|セミナー|会議|会议|研讨|奖励|机构|考察|congreso|seminario|séminaire|incentive|school group|student group|grupo escolar|groupe scolaire/.test(s)) {
      const school = /school|student|학단|수학여행|学生团|學校|学校団体|grupo escolar|groupe scolaire/.test(s);
      const inst = /institution|기관방문|visit|視察|考察|institutionnel|institucional/.test(s) && !school;
      return tourReply(school ? "school" : inst ? "inst" : "mice", "all");
    }
    if (/jeju|제주|済州|济州/.test(s)) return tourReply("all", "jeju");
    if (/nationwide|all.?korea|전국|全国|6.?day|6일|six days|circuit|paquete|circuito/.test(s)) return tourReply("all", "nation");
    if (/tour|package|투어|상품|パッケージ|ツアー|旅游|paquete|forfait|circuit/.test(s)) return tourReply("all", "all");
    if (/visa|k-?eta|keta|immigration|arc\b|hikorea|비자|체류|입국|출국|入国|ビザ|ビザ|签证|入境|visado|entrada|séjour|sejour/.test(s)) return visaReply();
    if (/flight|airfare|fly\b|airline|항공|비행기|飛行機|航班|飞机|vuelo|vol\b/.test(s)) return flightReply();
    if (/rental|rent a car|rent car|chauffeur|driver|렌터카|차량|기사|レンタカー|運転手|チャーター|租车|司机|alquiler|coche|voiture|chauffeur/.test(s)) return carReply();
    if (/long.?term|monthly|month|3 months|숙소|호텔|장기|월세|셰어|宿泊|ホテル|長期|長期滞在|住宿|长期|alojamiento|logement|hébergement|colocation/.test(s)) return stayReply();
    if (/guide|tour\b|가이드|투어|ガイド|ツアー|导游|游|guía|guia|visite/.test(s)) return guideReply();
    if (/ktx|srt|train|rail|기차|열차|列車|高铁|tren|train/.test(s)) return { text: t("rl_sub"), cards: card({ title: t("pill_rail"), tag: "KTX · SRT", lines: [esc(t("rl_sub")), esc(t("rl_tip"))], actions: [{ label: t("ai_open_trip"), act: "tripGo", data: { pill: "rail" }, primary: true }] }) };
    if (/3[- ]?day|three|3일|3日|3天|plan|itinerary|일정|プラン|行程|programa/.test(s)) return planReply();
    if (/route|how do i get|get to|가는|가는법|行き方|怎么走|どうやって|cómo voy|comment aller|t2|t1|airport|공항|空港|机场|aéroport|aeropuerto/.test(s)) return routeReply(q);
    if (/pharmacy|약국|薬局|药店|farmacia|pharmacie|hospital|병원|病院|医院|clinic/.test(s)) return pharmacyReply();
    if (/bbq|barbecue|고기|삼겹|焼肉|烤肉|asado|order|주문|注文|点餐|commander/.test(s)) return foodReply();
    if (/hanbok|한복|韓服|韩服|gyeongbok|경복궁|景福|book|reserve|예약|予約|预订|réserver|reservar/.test(s)) return bookReply();
    if (/tax|refund|환급|리펀드|還付|退税|détaxe|reembolso|iva/.test(s)) return taxReply();
    if (/menu|sign|lens|렌즈|メニュー|菜单|carta|menu|번역|翻訳|翻译|traduire/.test(s)) return lensReply();
    return fallbackReply();
  }

  function pushAI(reply) {
    const textHtml = '<div class="bubble">' + esc(reply.text) + "</div>";
    const cardsHtml = reply.cards ? '<div style="display:flex;flex-direction:column;gap:8px">' + reply.cards + "</div>" : "";
    const promptsHtml = reply.prompts ? promptList() : "";
    msgs.push({ who: "ai", html: textHtml + cardsHtml + promptsHtml });
  }

  const PROMPTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
  const PROMPT_ICON = { 1: "book", 2: "train", 3: "pin", 4: "eat", 5: "ticket", 6: "plane", 7: "bed", 8: "car", 9: "guide", 10: "passport", 11: "plus", 12: "golf", 13: "globe", 14: "mountain", 15: "users" };
  function promptList() {
    return '<div class="ai-prompts">' + PROMPTS.map(function (i) {
      return '<button class="prompt" type="button" data-act="aiPrompt" data-i="' + i + '">' +
        '<span class="p-ic">' + ic(PROMPT_ICON[i], 14) + "</span>" +
        "<span>" + esc(t("ai_p" + i)) + "</span>" +
        '<span class="chev">' + ic("chevron", 14) + "</span></button>";
    }).join("") + "</div>";
  }

  function ask(text) {
    const q = String(text || "").trim();
    if (!q) return;
    msgs.push({ who: "me", html: '<div class="bubble">' + esc(q) + "</div>" });
    typing = true;
    renderAI();
    scrollDown();
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      typing = false;
      pushAI(replyFor(q));
      renderAI();
      scrollDown();
      timer = null;
    }, 780);
  }

  function askIndex(i) {
    ask(t("ai_p" + i));
  }

  /* ---------- lens ---------- */
  function photoOf(s, big) {
    const lines = s.detected.split("\n");
    const shown = big ? lines : lines.slice(0, 3);
    return '<span class="photo' + (big ? " big" : "") + '" style="--p1:' + s.palette[0] + ';--p2:' + s.palette[1] + '">' +
      '<span class="photo-board">' + shown.map(function (l) {
        return '<span class="photo-line">' + esc(l) + "</span>";
      }).join("") + "</span>" +
      '<span class="lens-scan"></span>' +
      "</span>";
  }

  function lensGrid() {
    return '<div class="warn amber" style="padding:9px 11px">' + ic("camera", 16) +
      "<span>" + esc(t("lens_hint2")) + "</span></div>" +
      '<div class="lens-grid">' + D.lens.map(function (s) {
        return '<button class="lens" type="button" data-act="lensOpen" data-id="' + s.id + '">' +
          '<span class="lens-art">' + photoOf(s, false) + "</span>" +
          '<span class="lens-body"><span class="lens-t">' + esc(L(s.title)) + "</span>" +
          '<span class="lens-s">' + esc(L(s.place)) + "</span></span></button>";
      }).join("") + "</div>" +
      '<div class="card tight" style="display:flex;gap:10px;align-items:center">' +
      '<span class="row-ic coral">' + ic("speaker", 17) + "</span>" +
      '<span class="row-body"><span class="row-t">' + esc(t("allergy_card")) + "</span>" +
      '<span class="row-s">' + esc(t("allergy_body")) + "</span></span>" +
      '<button class="btn btn-sm btn-ghost" type="button" data-act="allergy">' + esc(t("loc_show")) + "</button></div>" +
      '<p class="tiny" style="text-align:center">' + esc(t("lens_realtime")) + "</p>";
  }

  function lensDetail(id) {
    const s = D.lens.filter(function (x) { return x.id === id; })[0];
    if (!s) return lensGrid();
    return '<button class="btn btn-sm btn-ghost" type="button" data-act="lensBack" style="align-self:flex-start">' +
      '<span style="transform:rotate(180deg);display:inline-flex">' + ic("chevron", 14) + "</span> " + esc(t("lens_scan_again")) + "</button>" +
      photoOf(s, true) +
      '<div class="detect"><span class="k">' + esc(t("lens_detected")) + "</span>" +
      '<span class="v" style="white-space:pre-line">' + esc(s.detected) + "</span>" +
      '<span class="r">' + esc(s.roman) + "</span></div>" +
      '<div class="ai-card"><div class="ai-card-top"><b>' + esc(t("lens_translation")) + '</b><span class="tag navy">AI</span></div>' +
      '<div class="ai-line"><span class="dot"></span><span style="white-space:pre-line">' + esc(L(s.translation[0])) + "</span></div></div>" +
      '<div class="warn ' + s.warn.kind + '">' + ic(s.warn.kind === "green" ? "check" : "alert", 16) + '<span><b>' + esc(t("lens_warnings")) + "</b><br>" + esc(L(s.warn.text[0])) + "</span></div>" +
      (s.ingredients.length ? '<div><div class="tiny" style="font-weight:750;color:#0B1B3B;margin-bottom:5px">' + esc(t("lens_ingredients")) + "</div>" +
        '<div class="ing">' + s.ingredients.map(function (x) { return "<span>" + esc(L(x)) + "</span>"; }).join("") + "</div></div>" : "") +
      '<div class="two">' +
      '<div class="kv"><span>' + esc(t("spice")) + "</span><b>" + esc(t("lens_spice", { n: s.spice })) + "</b></div>" +
      '<div class="kv"><span>' + esc(t("lens_price")) + "</span><b>" + esc(s.price || "—") + "</b></div></div>" +
      '<div class="card tight" style="background:#F7F9FD;border-color:#EDF1F8;display:flex;flex-direction:column;gap:8px">' +
      '<div class="tiny" style="font-weight:750;color:#0B1B3B">' + esc(t("lens_staff")) + "</div>" +
      '<div style="font-size:14px;font-weight:750;color:#0B1B3B;line-height:1.4">' + esc(s.staff.ko) + "</div>" +
      '<div class="tiny">' + esc(L(s.staff.en)) + "</div>" +
      '<button class="btn btn-coral" type="button" data-act="lensSpeak" data-ko="' + esc(s.staff.ko) + '">' + ic("speaker", 16) + esc(t("speak")) + "</button></div>";
  }

  /* ---------- render ---------- */
  function renderAI() {
    if (!layer || layer.classList.contains("hidden")) return;
    const head = layer.querySelector(".ai-head");
    if (head) {
      head.innerHTML =
        '<div class="ai-head-row"><span class="ai-avatar">' + ic("sparkle", 19) + "</span>" +
        '<div class="ai-title"><b>' + esc(t("ai_name")) + '</b><span>' + esc(t("ai_status")) + "</span></div>" +
        '<button class="ai-close" type="button" data-act="closeAI" aria-label="' + esc(t("close")) + '">' + ic("x", 16) + "</button></div>" +
        '<div class="ai-tabs">' +
        '<button class="ai-tab' + (aiTab === "chat" ? " on" : "") + '" type="button" data-act="aiTab" data-tab="chat">' + ic("sparkle", 14) + esc(t("ai_tab_chat")) + "</button>" +
        '<button class="ai-tab' + (aiTab === "lens" ? " on" : "") + '" type="button" data-act="aiTab" data-tab="lens">' + ic("camera", 14) + esc(t("ai_tab_lens")) + "</button>" +
        "</div>" +
        '<button class="ai-build-cta" type="button" data-act="aiBuilder">' + ic("sparkle", 14) + esc(t("builder_cta")) + ic("chevron", 14) + "</button>";
    }
    if (!msgs.length) {
      msgs.push({
        who: "ai",
        html: '<div class="bubble"><b>' + esc(t("ai_hello")) + "</b><br>" + esc(t("ai_hello_sub")) + "</div>" + promptList()
      });
    }
    if (aiTab === "chat") {
      if (inputBar) inputBar.classList.remove("hidden");
      body.innerHTML = msgs.map(function (m) {
        if (m.who === "me") return '<div class="msg me">' + m.html + "</div>";
        return '<div class="msg ai"><span class="ai-ic">' + ic("sparkle", 13) + "</span>" +
          '<div style="flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:8px;max-width:88%">' + m.html + "</div></div>";
      }).join("") +
        (typing ? '<div class="msg ai"><span class="ai-ic">' + ic("sparkle", 13) + "</span>" +
          '<div class="bubble"><div class="typing"><i></i><i></i><i></i></div></div></div>' : "");
    } else {
      if (inputBar) inputBar.classList.add("hidden");
      body.innerHTML = lensId ? lensDetail(lensId) : lensGrid();
    }
    scrollDown();
  }

  document.addEventListener("click", function (e) {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const act = el.dataset.act;
    if (act === "openAI") { openAI("chat"); }
    else if (act === "aiBuilder") { closeAI(); if (window.BUILDER) window.BUILDER.preset({}); }
    else if (act === "lensTile") { openAI("lens"); }
    else if (act === "closeAI") { closeAI(); }
    else if (act === "aiTab") { aiTab = el.dataset.tab; lensId = null; renderAI(); }
    else if (act === "aiPrompt") { askIndex(Number(el.dataset.i)); }
    else if (act === "aiSend") {
      const v = input ? input.value : "";
      if (input) input.value = "";
      ask(v);
    }
    else if (act === "lensOpen") { lensId = el.dataset.id; renderAI(); }
    else if (act === "lensBack") { lensId = null; renderAI(); }
    else if (act === "lensSpeak") { speakKo(el.dataset.ko); }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && document.activeElement === input) {
      e.preventDefault();
      const v = input.value;
      input.value = "";
      ask(v);
    }
    if (e.key === "Escape" && layer && !layer.classList.contains("hidden")) closeAI();
  });

  function speakKo(text) {
    if (!("speechSynthesis" in window)) { K.toast(t("no_audio")); return; }
    try {
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = "ko-KR";
      u.rate = 0.92;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
      K.toast(t("playing"));
    } catch (err) { K.toast(t("no_audio")); }
  }

  window.renderAI = renderAI;
  window.openAI = openAI;
  window.closeAI = closeAI;
  window.speakKo = speakKo;
  window.KP.speak = speakKo;
  window.KP.aiTab = function (tab) { openAI(tab); };
  window.KP.aiAsk = ask;
})();
