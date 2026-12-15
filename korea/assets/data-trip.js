/* Korea Pass — Trip & Stay content: flights, stays, cars, rail, guides, visa.
   Arrays follow [en, ko, ja, zh, es, fr]; shorter arrays fall back to English.
   All figures are sample prototype data. */
(function () {
  "use strict";
  const extra = {
    /* ---------------- flights ---------------- */
    origins: [
      { id: "lax", code: "LAX", city: ["Los Angeles", "로스앤젤레스", "ロサンゼルス", "洛杉矶", "Los Ángeles", "Los Angeles"], hours: 12.4, fare: 812000, region: "na" },
      { id: "jfk", code: "JFK", city: ["New York", "뉴욕", "ニューヨーク", "纽约", "Nueva York", "New York"], hours: 14.6, fare: 948000, region: "na" },
      { id: "nrt", code: "NRT", city: ["Tokyo", "도쿄", "東京", "东京", "Tokio", "Tokyo"], hours: 2.4, fare: 214000, region: "asia" },
      { id: "cdg", code: "CDG", city: ["Paris", "파리", "パリ", "巴黎", "París", "Paris"], hours: 11.8, fare: 862000, region: "eu" },
      { id: "sin", code: "SIN", city: ["Singapore", "싱가포르", "シンガポール", "新加坡", "Singapur", "Singapour"], hours: 6.4, fare: 486000, region: "asia" },
      { id: "syd", code: "SYD", city: ["Sydney", "시드니", "シドニー", "悉尼", "Sídney", "Sydney"], hours: 10.2, fare: 694000, region: "oceania" },
      { id: "hkg", code: "HKG", city: ["Hong Kong", "홍콩", "香港", "香港", "Hong Kong", "Hong Kong"], hours: 3.6, fare: 322000, region: "asia" },
      { id: "bkk", code: "BKK", city: ["Bangkok", "방콕", "バンコク", "曼谷", "Bangkok", "Bangkok"], hours: 5.4, fare: 396000, region: "asia" }
    ],
    dests: [
      { id: "icn", code: "ICN", city: ["Seoul Incheon", "서울 인천", "ソウル仁川", "首尔仁川", "Seúl Incheon", "Séoul"], term: "T1" },
      { id: "gmp", code: "GMP", city: ["Seoul Gimpo", "서울 김포", "ソウル金浦", "首尔金浦", "Seúl Gimpo", "Gimpo"], term: "I" },
      { id: "pus", code: "PUS", city: ["Busan Gimhae", "부산 김해", "釜山金海", "釜山金海", "Busan Gimhae", "Busan Gimhae"], term: "I" },
      { id: "cju", code: "CJU", city: ["Jeju", "제주", "済州", "济州", "Jeju", "Jeju"], term: "D" }
    ],
    airlines: [
      { code: "KE", name: ["Korean Air", "대한항공", "大韓航空", "大韩航空", "Korean Air", "Korean Air"], color: "#0B4DA2" },
      { code: "OZ", name: ["Asiana Airlines", "아시아나항공", "アシアナ航空", "韩亚航空", "Asiana", "Asiana"], color: "#C8102E" },
      { code: "DL", name: ["Delta Air Lines", "델타항공", "デルタ航空", "达美航空", "Delta", "Delta"], color: "#12395F" },
      { code: "SQ", name: ["Singapore Airlines", "싱가포르항공", "シンガポール航空", "新加坡航空", "Singapore Airlines", "Singapore Airlines"], color: "#8A6A16" },
      { code: "AF", name: ["Air France", "에어프랑스", "エールフランス", "法国航空", "Air France", "Air France"], color: "#00296B" },
      { code: "JL", name: ["Japan Airlines", "일본항공", "日本航空", "日本航空", "Japan Airlines", "Japan Airlines"], color: "#A5121C" }
    ],
    flightAddons: [
      { id: "bag", price: 60000 },
      { id: "lounge", price: 45000 },
      { id: "fast", price: 25000 }
    ],

    /* ---------------- stays ---------------- */
    stays: [
      {
        id: "l7", type: "short", price: 185000, rating: 4.6,
        kindName: ["Hotel", "호텔", "ホテル", "酒店", "Hotel", "Hôtel"],
        name: ["L7 Myeongdong by LOTTE", "L7 명동 바이 롯데", "L7明洞バイロッテ", "L7 明洞乐天", "L7 Myeongdong", "L7 Myeongdong"],
        area: ["Myeongdong, Seoul", "서울 명동", "ソウル明洞", "首尔明洞", "Myeongdong, Seúl", "Myeongdong, Séoul"],
        feats: [
          ["Subway line 4 in the basement", "지하에 4호선 명동역", "地下に4号線明洞駅", "地下一层是4号线明洞站", "Metro L4 en el sótano", "Métro L4 au sous-sol"],
          ["24h front desk, English & Japanese", "24시간 프런트, 영어·일본어", "24時間フロント、英・日", "24小时前台，英日双语", "Recepción 24 h en inglés", "Réception 24h en anglais"],
          ["Rooftop bar, luggage storage", "루프탑 바, 짐 보관", "ルーフトップバー、荷物預かり", "屋顶酒吧、行李寄存", "Bar en azotea, consigna", "Bar sur le toit, consigne"]
        ],
        palette: ["#1B3B87", "#4A6FB5", "#DCE6F8"], motif: "city"
      },
      {
        id: "hanokstay", type: "short", price: 240000, rating: 4.8,
        kindName: ["Hanok stay", "한옥 스테이", "韓屋ステイ", "韩屋住宿", "Estancia hanok", "Séjour hanok"],
        name: ["Bukchon Hanok Stay", "북촌 한옥 스테이", "北村韓屋ステイ", "北村韩屋住宿", "Bukchon Hanok Stay", "Bukchon Hanok Stay"],
        area: ["Bukchon, Seoul", "서울 북촌", "ソウル北村", "首尔北村", "Bukchon, Seúl", "Bukchon, Séoul"],
        feats: [
          ["1930s hanok, ondol floor heating", "1930년대 한옥, 온돌 난방", "1930年代の韓屋、オンドル", "1930年代韩屋，地暖", "Hanok de 1930 con ondol", "Hanok de 1930, chauffage ondol"],
          ["Korean breakfast included", "한식 조식 포함", "韓国式朝食込み", "含韩式早餐", "Desayuno coreano incluido", "Petit-déjeuner coréen inclus"],
          ["Courtyard, 2 rooms only", "마당, 2객실뿐", "中庭、2室のみ", "庭院，仅2间房", "Patio, solo 2 habitaciones", "Cour, 2 chambres seulement"]
        ],
        palette: ["#4A4F73", "#8C90B8", "#E8D6C3"], motif: "roof"
      },
      {
        id: "guesthouse", type: "short", price: 78000, rating: 4.5,
        kindName: ["Guesthouse", "게스트하우스", "ゲストハウス", "民宿", "Guesthouse", "Guesthouse"],
        name: ["Seongsu Boutique Guesthouse", "성수 부티크 게스트하우스", "聖水ブティックゲストハウス", "圣水精品民宿", "Seongsu Boutique Guesthouse", "Seongsu Boutique Guesthouse"],
        area: ["Seongsu-dong, Seoul", "서울 성수동", "ソウル聖水洞", "首尔圣水洞", "Seongsu-dong, Seúl", "Seongsu-dong, Séoul"],
        feats: [
          ["English-speaking host", "영어 가능 호스트", "英語対応のホスト", "会说英语的房东", "Anfitrión que habla inglés", "Hôte anglophone"],
          ["Shared kitchen & laundry", "공용 주방·세탁", "共用キッチン・洗濯", "共用厨房与洗衣", "Cocina y lavandería comunes", "Cuisine et lessive partagées"],
          ["Single & twin rooms from ₩78,000", "1인·트윈룸 ₩78,000부터", "シングル・ツイン ₩78,000〜", "单人／双床 ₩78,000起", "Individual y doble desde ₩78,000", "Simple et twin dès ₩78,000"]
        ],
        palette: ["#7A4B3A", "#C98D6B", "#F3D9C6"], motif: "brick"
      },
      {
        id: "haeundae", type: "short", price: 120000, rating: 4.4,
        kindName: ["Beach hotel", "해변 호텔", "ビーチホテル", "海边酒店", "Hotel de playa", "Hôtel de plage"],
        name: ["Haeundae Ocean Hotel", "해운대 오션 호텔", "海雲台オーシャンホテル", "海云台海洋酒店", "Haeundae Ocean Hotel", "Haeundae Ocean Hotel"],
        area: ["Haeundae, Busan", "부산 해운대", "釜山海雲台", "釜山海云台", "Haeundae, Busan", "Haeundae, Busan"],
        feats: [
          ["3 min walk to the beach", "해변까지 도보 3분", "ビーチまで徒歩3分", "步行3分钟到海滩", "A 3 min de la playa", "À 3 min de la plage"],
          ["Sea-view rooms, breakfast buffet", "오션뷰, 조식 뷔페", "オーシャンビュー、朝食ビュッフェ", "海景房、自助早餐", "Vistas al mar y buffet", "Vue mer et petit-déj buffet"],
          ["KTX Busan Station 25 min by taxi", "부산역 택시 25분", "釜山駅からタクシー25分", "釜山站打车25分钟", "Estación de Busan a 25 min", "Gare de Busan à 25 min"]
        ],
        palette: ["#0E4B72", "#2E8FB8", "#BFE3EE"], motif: "wave"
      },
      {
        id: "fraser", type: "long", price: 1450000, deposit: 1000000, util: true, minMonths: 1, foreigner: true, rating: 4.7,
        kindName: ["Serviced residence", "서비스 레지던스", "サービスレジデンス", "服务式公寓", "Residencia con servicios", "Résidence hôtelière"],
        name: ["Fraser Place Central Seoul", "프레이저 플레이스 센트럴", "フレイザープレイス中央", "辉盛坊首尔中心", "Fraser Place Central", "Fraser Place Central"],
        area: ["Jung-gu, Seoul", "서울 중구", "ソウル中区", "首尔中区", "Jung-gu, Seúl", "Jung-gu, Séoul"],
        feats: [
          ["Full kitchen, washer & dryer in unit", "객실 내 주방·세탁건조기", "室内にキッチン・洗濯乾燥機", "房内厨房与洗烘一体机", "Cocina y lavadora en la unidad", "Cuisine et lave-linge inclus"],
          ["Weekly cleaning, gym, indoor pool", "주 1회 청소, 헬스·수영장", "週1清掃、ジム・プール", "每周清洁、健身房与泳池", "Limpieza semanal, gimnasio", "Ménage hebdo, salle de sport"],
          ["English lease, tax invoice for business", "영문 계약서, 사업자 세금계산서", "英文契約、事業者向け請求書", "英文合同、可开发票", "Contrato en inglés y factura", "Bail en anglais et facture"]
        ],
        tip: ["1-month stays are accepted with a passport copy; after 90 days HiKorea wants your ARC number on the contract.", "여권 사본으로 1개월 계약이 됩니다. 90일이 넘으면 계약서에 외국인등록번호가 필요해요.", "パスポート写しで1か月契約が可能。90日を超えると契約書に外国人登録番号が必要です。", "凭护照复印件即可签1个月；超过90天后合同需填外国人登录号。", "Con 1 mes basta el pasaporte; pasados 90 días el contrato pide el número de ARC.", "Un mois suffit avec le passeport ; après 90 jours le bail exige le numéro ARC."],
        palette: ["#22324F", "#5C7699", "#E4EBF5"], motif: "city"
      },
      {
        id: "sindang", type: "long", price: 620000, deposit: 0, util: false, minMonths: 1, foreigner: true, rating: 4.3,
        kindName: ["No-deposit studio", "보증금 0원 원룸", "保証金0のワンルーム", "零押金单间", "Estudio sin depósito", "Studio sans dépôt"],
        name: ["Sindang No-deposit Studio", "신당 보증금 0원 스튜디오", "新堂 保証金0スタジオ", "新堂零押金工作室", "Sindang sin depósito", "Sindang sans dépôt"],
        area: ["Sindang, Seoul", "서울 신당", "ソウル新堂", "首尔新堂", "Singdang, Seúl", "Sindang, Séoul"],
        feats: [
          ["30-day contract, no key money", "30일 계약, 보증금 없음", "30日契約、保証金なし", "30天合同，无押金", "Contrato de 30 días, sin fianza", "Contrat de 30 jours, sans caution"],
          ["Furnished: bed, desk, fridge, wi-fi", "풀옵션: 침대·책상·냉장고·와이파이", "家具付き：ベッド・机・冷蔵庫・Wi-Fi", "全配：床、书桌、冰箱、Wi-Fi", "Amueblado: cama, escritorio, wifi", "Meublé : lit, bureau, frigo, wifi"],
          ["Line 6, 5 min walk · utilities ₩80,000", "6호선 도보 5분 · 관리비 ₩80,000", "6号線徒歩5分・管理費₩80,000", "6号线步行5分钟 · 管理费 ₩80,000", "Línea 6 a 5 min · gastos ₩80,000", "Ligne 6 à 5 min · charges ₩80,000"]
        ],
        tip: ["Landlords ask only for a passport copy and a 30-day deposit-free contract — the cheapest way to test long-term life in Seoul.", "여권 사본만으로 30일 무보증 계약이 됩니다. 서울 장기 체류를 가장 싸게 시작하는 방법이에요.", "パスポート写しだけで30日の無保証契約。ソウル長期滞在を最も安く試せます。", "只需护照复印件即可签30天无押金合同，是试住首尔最便宜的方式。", "Solo piden el pasaporte: la forma más barata de probar vivir en Seúl.", "Un simple passeport suffit : la façon la moins chère d'essayer Séoul."],
        palette: ["#7A4B3A", "#C98D6B", "#F3D9C6"], motif: "brick"
      },
      {
        id: "workation", type: "long", price: 780000, deposit: 0, util: true, minWeeks: 2, foreigner: true, rating: 4.8,
        kindName: ["Workation studio", "워케이션 스튜디오", "ワーケーションスタジオ", "工作度假工作室", "Estudio workation", "Studio workation"],
        name: ["Jeju Workation Studio", "제주 워케이션 스튜디오", "済州ワーケーションスタジオ", "济州工作度假工作室", "Estudio workation en Jeju", "Studio workation à Jeju"],
        area: ["Seogwipo, Jeju", "제주 서귀포", "済州西帰浦", "济州西归浦", "Seogwipo, Jeju", "Seogwipo, Jeju"],
        feats: [
          ["Sea-view desk, 300 Mbps fibre", "오션뷰 책상, 300Mbps 인터넷", "オーシャンビューの机、300Mbps", "海景书桌、300Mbps 网络", "Escritorio con vistas, 300 Mbps", "Bureau vue mer, 300 Mbps"],
          ["Utilities & cleaning included", "공과금·청소 포함", "光熱費・清掃込み", "含水电与清洁", "Suministros y limpieza incluidos", "Charges et ménage inclus"],
          ["From 2 weeks, monthly discount", "2주부터, 월 단위 할인", "2週間から、月割引", "2周起租，月租优惠", "Desde 2 semanas, descuento mensual", "Dès 2 semaines, remise mensuelle"]
        ],
        tip: ["Workation needs a visa that allows local income-free remote work — F-1-D for 1 year, or 90 days visa-free with a short stay.", "워케이션은 현지 소득 없는 원격근무 비자(F-1-D, 1년)가 맞아요. 90일 무비자로는 짧게만 가능합니다.", "ワーケーションはF-1-D（1年）が基本。ビザ免除90日なら短期のみです。", "工作度假建议办 F-1-D（1年）；免签90天只适合短期。", "Para workation, visado F-1-D (1 año); 90 días sin visado solo para estancias cortas.", "Workation : visa F-1-D (1 an) ; 90 jours sans visa pour un court séjour."],
        palette: ["#14524A", "#2F9E8C", "#CFEDE2"], motif: "mountain"
      },
      {
        id: "sharehouse", type: "long", price: 380000, deposit: 300000, util: true, minMonths: 1, foreigner: true, rating: 4.4,
        kindName: ["Share house", "셰어하우스", "シェアハウス", "合租房", "Casa compartida", "Colocation"],
        name: ["Hongdae Share House", "홍대 셰어하우스", "弘大シェアハウス", "弘大合租房", "Casa compartida Hongdae", "Colocation Hongdae"],
        area: ["Hongdae, Seoul", "서울 홍대", "ソウル弘大", "首尔弘大", "Hongdae, Seúl", "Hongdae, Séoul"],
        feats: [
          ["Private room, shared kitchen & lounge", "1인실, 공용 주방·라운지", "個室、共用キッチン・ラウンジ", "独立房间，共用厨房与客厅", "Habitación privada y zonas comunes", "Chambre privée, cuisine commune"],
          ["8 housemates from 5 countries", "5개국 8명이 함께 살아요", "5か国8人が同居", "来自5国的8位室友", "8 compañeros de 5 países", "8 colocataires de 5 pays"],
          ["No agent fee, 1-month minimum", "중개수수료 없음, 최소 1개월", "仲介手数料なし、最低1か月", "无中介费，1个月起", "Sin comisión, mínimo 1 mes", "Sans frais d'agence, 1 mois min."]
        ],
        tip: ["Share houses sign with a passport and a small deposit; register the address at HiKorea within 14 days of moving in.", "여권과 소액 보증금으로 계약해요. 입주 후 14일 안에 하이코리아에 체류지 변경 신고를 하세요.", "パスポートと少額保証金で契約。入居後14日以内にHiKoreaへ住所変更届を。", "凭护照和小额押金签约；入住后14天内到HiKorea申报住址变更。", "Se firma con pasaporte y fianza pequeña; declara la dirección en HiKorea en 14 días.", "Passeport et petite caution ; déclarez l'adresse à HiKorea sous 14 jours."],
        palette: ["#2B5B2E", "#66B36B", "#E4F6E0"], motif: "leaf"
      }
    ],

    /* ---------------- cars ---------------- */
    carSpots: [
      { id: "seoul", name: ["Seoul · Gimpo Airport / Gangnam", "서울 · 김포공항 / 강남", "ソウル · 金浦空港 / 江南", "首尔 · 金浦机场 / 江南", "Seúl · Gimpo / Gangnam", "Séoul · Gimpo / Gangnam"] },
      { id: "jeju", name: ["Jeju Airport", "제주공항", "済州空港", "济州机场", "Aeropuerto de Jeju", "Aéroport de Jeju"] },
      { id: "busan", name: ["Busan · Gimhae Airport", "부산 · 김해공항", "釜山 · 金海空港", "釜山 · 金海机场", "Busan · Gimhae", "Busan · Gimhae"] }
    ],
    carClasses: [
      { id: "compact", name: ["Compact · Avante", "소형 · 아반떼", "コンパクト · アバンテ", "小型 · 伊兰特", "Compacto · Avante", "Compacte · Avante"], pax: 5, bags: 2, per: 58000 },
      { id: "suv", name: ["SUV · Sorento", "SUV · 쏘렌토", "SUV · ソレント", "SUV · 索兰托", "SUV · Sorento", "SUV · Sorento"], pax: 5, bags: 4, per: 89000 },
      { id: "ev", name: ["EV · Ioniq 5", "전기차 · 아이오닉 5", "EV · アイオニック5", "电动车 · IONIQ 5", "Eléctrico · Ioniq 5", "Électrique · Ioniq 5"], pax: 5, bags: 3, per: 96000, ev: true },
      { id: "van", name: ["Van · Staria 9-seat", "승합 · 스타리아 9인승", "バン · スターリア9人乗り", "厢式车 · Staria 9座", "Furgoneta · Staria 9", "Van · Staria 9 places"], pax: 9, bags: 6, per: 145000 }
    ],
    chauffeurs: [
      { id: "vipS", price: 120000, pax: 3, dur: "60 min", name: ["Airport VIP pickup · Sedan", "공항 VIP 픽업 · 세단", "空港VIP送迎 · セダン", "机场 VIP 接机 · 轿车", "Recogida VIP · sedán", "Accueil VIP · berline"], vehicle: ["Genesis G80 · 3 seats", "제네시스 G80 · 3인승", "ジェネシスG80 · 3名", "捷尼赛思 G80 · 3座", "Genesis G80 · 3 plazas", "Genesis G80 · 3 places"] },
      { id: "vipV", price: 160000, pax: 6, dur: "70 min", name: ["Airport VIP pickup · Van", "공항 VIP 픽업 · 밴", "空港VIP送迎 · バン", "机场 VIP 接机 · 商务车", "Recogida VIP · furgoneta", "Accueil VIP · van"], vehicle: ["Kia Carnival · 6 seats + luggage", "기아 카니발 · 6인승 + 짐", "起亜カーニバル · 6名＋荷物", "起亚嘉华 · 6座＋行李", "Kia Carnival · 6 plazas", "Kia Carnival · 6 places"] },
      { id: "tourS", price: 260000, pax: 3, dur: "8 h", name: ["Private day tour · Sedan", "전용 데이투어 · 세단", "貸切デイツアー · セダン", "私人一日游 · 轿车", "Tour privado · sedán", "Tour privé · berline"], vehicle: ["Genesis G80 · English driver", "제네시스 G80 · 영어 기사", "ジェネシスG80 · 英語ドライバー", "捷尼赛思 G80 · 英语司机", "Genesis G80 · chófer en inglés", "Genesis G80 · chauffeur anglophone"] },
      { id: "tourV", price: 320000, pax: 6, dur: "8 h", name: ["Private day tour · Carnival", "전용 데이투어 · 카니발", "貸切デイツアー · カーニバル", "私人一日游 · 嘉华", "Tour privado · Carnival", "Tour privé · Carnival"], vehicle: ["Kia Carnival · 6 seats", "기아 카니발 · 6인승", "起亜カーニバル · 6名", "起亚嘉华 · 6座", "Kia Carnival · 6 plazas", "Kia Carnival · 6 places"] },
      { id: "tourX", price: 380000, pax: 9, dur: "8 h", name: ["Private day tour · Staria", "전용 데이투어 · 스타리아", "貸切デイツアー · スターリア", "私人一日游 · Staria", "Tour privado · Staria", "Tour privé · Staria"], vehicle: ["Hyundai Staria · 9 seats", "현대 스타리아 · 9인승", "ヒョンデ・スターリア · 9名", "现代 Staria · 9座", "Hyundai Staria · 9 plazas", "Hyundai Staria · 9 places"] }
    ],

    /* ---------------- rail ---------------- */
    railRoutes: [
      { id: "busan", to: ["Busan", "부산", "釜山", "釜山", "Busan", "Busan"], ktx: "2h 40m", ktxFare: 59800, srt: "2h 10m", srtFare: 52800, times: ["05:50", "06:40", "07:30", "09:00", "11:20", "14:00", "17:30", "19:40"] },
      { id: "gangneung", to: ["Gangneung", "강릉", "江陵", "江陵", "Gangneung", "Gangneung"], ktx: "1h 55m", ktxFare: 27600, times: ["06:10", "08:20", "10:40", "13:20", "16:50", "19:10"] },
      { id: "gyeongju", to: ["Gyeongju", "경주", "慶州", "庆州", "Gyeongju", "Gyeongju"], ktx: "2h 05m", ktxFare: 47900, srt: "1h 50m", srtFare: 42800, times: ["06:30", "08:50", "11:10", "14:30", "18:00"] },
      { id: "jeonju", to: ["Jeonju", "전주", "全州", "全州", "Jeonju", "Jeonju"], ktx: "1h 40m", ktxFare: 36400, times: ["07:00", "09:30", "12:10", "15:40", "18:30"] }
    ],

    /* ---------------- guides ---------------- */
    guideSpecs: [
      { id: "food", label: ["Food & night market", "먹거리·야시장", "グルメ・夜市", "美食与夜市", "Comida y mercados", "Gastronomie & marchés"] },
      { id: "palace", label: ["Royal palaces & history", "궁궐·역사", "宮殿・歴史", "宫殿与历史", "Palacios e historia", "Palais & histoire"] },
      { id: "kpop", label: ["K-POP & Seongsu", "K팝·성수", "K-POP・聖水", "K-pop 与圣水", "K-pop y Seongsu", "K-pop & Seongsu"] },
      { id: "medical", label: ["Medical, beauty & shopping", "의료·뷰티·쇼핑", "医療・美容・買い物", "医疗、美容与购物", "Médico, belleza y compras", "Médical, beauté & shopping"] }
    ],
    guides: [
      { id: "jiwoo", spec: "food", langs: ["EN", "JA"], rating: 4.9, tours: 312, half: 90000, full: 160000, name: ["Ji-woo K.", "김지우", "キム・ジウ", "金智友", "Ji-woo K.", "Ji-woo K."], about: ["Gwangjang market at 20:00, then a makgeolli alley nobody finds alone.", "20시 광장시장, 그다음 아무도 혼자 못 찾는 막걸리 골목.", "20時の広蔵市場、その後の知る人ぞ知るマッコリ横丁。", "20点广藏市场，再去无人知晓的米酒小巷。", "Mercado Gwangjang a las 20:00 y una calle de makgeolli escondida.", "Marché Gwangjang à 20h, puis une ruelle de makgeolli cachée."] },
      { id: "minseo", spec: "palace", langs: ["EN", "ZH"], rating: 4.8, tours: 268, half: 95000, full: 170000, name: ["Min-seo P.", "박민서", "パク・ミンソ", "朴敏书", "Min-seo P.", "Min-seo P."], about: ["Gyeongbokgung, Bukchon and the story behind each gate.", "경복궁·북촌, 문 하나하나에 담긴 이야기.", "景福宮・北村、門ごとの物語。", "景福宫、北村，每道门背后的故事。", "Gyeongbokgung, Bukchon y la historia de cada puerta.", "Gyeongbokgung, Bukchon et l'histoire de chaque porte."] },
      { id: "daniel", spec: "kpop", langs: ["EN", "ES"], rating: 4.9, tours: 197, half: 100000, full: 180000, name: ["Daniel S.", "다니엘 S.", "ダニエル・S", "丹尼尔 S.", "Daniel S.", "Daniel S."], about: ["Seongsu pop-ups, dance studios and a Hongdae busking route.", "성수 팝업, 댄스 스튜디오, 홍대 버스킹 코스.", "聖水ポップアップ、ダンススタジオ、弘大路上ライブ。", "圣水快闪店、舞蹈室与弘大街头演出路线。", "Pop-ups de Seongsu, estudios de baile y busking en Hongdae.", "Pop-ups de Seongsu, studios de danse et busking à Hongdae."] },
      { id: "hana", spec: "medical", langs: ["EN", "JA", "ZH"], rating: 4.7, tours: 154, half: 110000, full: 190000, name: ["Hana L.", "이하나", "イ・ハナ", "李荷娜", "Hana L.", "Hana L."], about: ["Clinic and duty-free interpreter — prices, consent forms, aftercare.", "피부과·면세점 통역, 가격·동의서·사후관리까지.", "皮膚科・免税店の通訳、価格・同意書・アフターケア。", "皮肤科与免税店口译，价格、同意书、术后护理。", "Intérprete en clínicas y duty-free: precios y consentimientos.", "Interprète clinique et duty-free : prix et consentements."] },
      { id: "camille", spec: "food", langs: ["FR", "EN"], rating: 4.8, tours: 121, half: 95000, full: 175000, name: ["Camille D.", "카미유 D.", "カミーユ・D", "卡米耶 D.", "Camille D.", "Camille D."], about: ["Market brunch, temple food and a natural-wine bar in Ikseon-dong.", "시장 브런치, 사찰음식, 익선동 내추럴와인 바.", "市場ブランチ、寺の精進料理、益善洞のナチュラルワイン。", "市场早午餐、寺院素斋与益善洞自然酒吧。", "Brunch de mercado, comida de templo y vino natural en Ikseon.", "Brunch du marché, cuisine de temple et vin nature à Ikseon."] }
    ],

    /* ---------------- visa ---------------- */
    visaRegions: [
      { id: "us", keta: true, name: ["United States / Canada", "미국 / 캐나다", "アメリカ / カナダ", "美国 / 加拿大", "EE. UU. / Canadá", "États-Unis / Canada"], note: ["US and Canadian passports travel visa-free for 90 days with an approved K-ETA (₩10,000, apply 72h before the flight).", "미국·캐나다 여권은 K-ETA 승인만 받으면 90일 무비자예요 (₩10,000, 출발 72시간 전 신청).", "米国・カナダはK-ETA承認で90日ビザ免除（₩10,000、出発72時間前までに申請）。", "美国、加拿大护照办理 K-ETA 后可免签90天（₩10,000，起飞前72小时申请）。", "EE. UU. y Canadá: 90 días sin visado con K-ETA aprobada (₩10,000, 72 h antes).", "États-Unis et Canada : 90 jours sans visa avec un K-ETA validé (₩10,000, 72 h avant)."] },
      { id: "eu", keta: true, name: ["EU / Schengen", "EU / 솅겐", "EU / シェンゲン", "欧盟 / 申根", "UE / Schengen", "UE / Schengen"], note: ["Most EU passports are K-ETA countries: 90 days visa-free, K-ETA valid 2 years.", "대부분의 EU 여권은 K-ETA 대상으로 90일 무비자, K-ETA는 2년 유효해요.", "多くのEUパスポートはK-ETA対象で90日ビザ免除、有効期間2年。", "多数欧盟护照属 K-ETA 对象，免签90天，有效期2年。", "La mayoría de pasaportes UE usan K-ETA: 90 días, válido 2 años.", "La plupart des passeports UE : K-ETA, 90 jours, valable 2 ans."] },
      { id: "uk", keta: true, name: ["United Kingdom", "영국", "イギリス", "英国", "Reino Unido", "Royaume-Uni"], note: ["UK passports: 90 days visa-free with K-ETA; no visa needed for tourism.", "영국 여권은 K-ETA로 90일 무비자, 관광 비자는 필요 없어요.", "英国はK-ETAで90日ビザ免除、観光ビザ不要。", "英国护照凭 K-ETA 免签90天，旅游无需签证。", "Reino Unido: 90 días con K-ETA, sin visado turístico.", "Royaume-Uni : 90 jours avec K-ETA, sans visa touristique."] },
      { id: "jp", keta: false, name: ["Japan", "일본", "日本", "日本", "Japón", "Japon"], note: ["Japanese passports enter visa-free for 90 days — K-ETA is not required.", "일본 여권은 90일 무비자 입국, K-ETA가 필요 없어요.", "日本パスポートは90日ビザ免除、K-ETA不要。", "日本护照免签90天，无需 K-ETA。", "Pasaporte japonés: 90 días sin visado, sin K-ETA.", "Passeport japonais : 90 jours sans visa, sans K-ETA."] },
      { id: "cn", keta: false, name: ["China", "중국", "中国", "中国", "China", "Chine"], note: ["Chinese passports need a visa (C-3 tourist) unless travelling on a group or transit exemption; K-ETA does not apply.", "중국 여권은 단체·환승 면제가 아니면 비자(C-3 관광)가 필요해요. K-ETA 대상이 아닙니다.", "中国パスポートは団体・乗継免除以外はビザ（C-3観光）が必要。K-ETA対象外。", "中国护照除团体或过境免签外需办理 C-3 旅游签证，K-ETA 不适用。", "Pasaporte chino: visado C-3 salvo exenciones de grupo o tránsito; K-ETA no aplica.", "Passeport chinois : visa C-3 sauf exemptions groupe/transit ; K-ETA non applicable."] },
      { id: "sea", keta: true, name: ["Southeast Asia (TH · VN · PH · ID · MY)", "동남아 (태·베·필·인·말)", "東南アジア（タイ・ベトナム・フィリピン・インドネシア・マレーシア）", "东南亚（泰、越、菲、印尼、马）", "Sudeste asiático (TH · VN · PH · ID · MY)", "Asie du Sud-Est (TH · VN · PH · ID · MY)"], note: ["Several ASEAN passports are K-ETA countries; others need a C-3 visa — check your passport on the K-ETA site.", "일부 동남아 여권은 K-ETA 대상, 나머지는 C-3 비자가 필요해요. K-ETA 사이트에서 여권을 확인하세요.", "一部のASEANパスポートはK-ETA対象、それ以外はC-3ビザ。K-ETAサイトで確認を。", "部分东南亚护照属 K-ETA，其他需 C-3 签证，请在 K-ETA 官网确认。", "Algunos pasaportes ASEAN usan K-ETA; otros necesitan C-3. Consúltalo.", "Certains passeports ASEAN : K-ETA ; d'autres : visa C-3. Vérifiez."] },
      { id: "oceania", keta: true, name: ["Australia / New Zealand", "호주 / 뉴질랜드", "オーストラリア / ニュージーランド", "澳大利亚 / 新西兰", "Australia / Nueva Zelanda", "Australie / Nouvelle-Zélande"], note: ["Australian and New Zealand passports: 90 days visa-free with K-ETA.", "호주·뉴질랜드 여권은 K-ETA로 90일 무비자예요.", "豪州・NZはK-ETAで90日ビザ免除。", "澳大利亚、新西兰凭 K-ETA 免签90天。", "Australia y Nueva Zelanda: 90 días con K-ETA.", "Australie et Nouvelle-Zélande : 90 jours avec K-ETA."] },
      { id: "latam", keta: true, name: ["Latin America (BR · MX · AR · CL)", "중남미 (브·멕·아르·칠)", "中南米（ブラジル・メキシコ・アルゼンチン・チリ）", "拉美（巴西、墨西哥、阿根廷、智利）", "Latinoamérica (BR · MX · AR · CL)", "Amérique latine (BR · MX · AR · CL)"], note: ["Brazil, Mexico, Argentina and Chile are K-ETA countries: 90 days visa-free.", "브라질·멕시코·아르헨티나·칠레는 K-ETA 대상으로 90일 무비자예요.", "ブラジル・メキシコ・アルゼンチン・チリはK-ETA対象で90日ビザ免除。", "巴西、墨西哥、阿根廷、智利属 K-ETA，免签90天。", "Brasil, México, Argentina y Chile: 90 días con K-ETA.", "Brésil, Mexique, Argentine et Chili : 90 jours avec K-ETA."] },
      { id: "me", keta: true, name: ["Middle East (AE · IL · TR · SA)", "중동 (아랍에미리트·이스라엘·튀르키예·사우디)", "中東（UAE・イスラエル・トルコ・サウジ）", "中东（阿联酋、以色列、土耳其、沙特）", "Oriente Medio (AE · IL · TR · SA)", "Moyen-Orient (AE · IL · TR · SA)"], note: ["UAE, Israel and Türkiye passports are K-ETA countries; Saudi passports usually need a visa.", "UAE·이스라엘·튀르키예는 K-ETA 대상, 사우디는 보통 비자가 필요해요.", "UAE・イスラエル・トルコはK-ETA対象、サウジは通常ビザが必要。", "阿联酋、以色列、土耳其属 K-ETA；沙特通常需签证。", "EAU, Israel y Türkiye usan K-ETA; Arabia Saudí suele necesitar visado.", "EAU, Israël et Türkiye : K-ETA ; Arabie saoudite : visa en général."] },
      { id: "africa", keta: false, name: ["Africa (ZA · EG · MA · NG)", "아프리카 (남아공·이집트·모로코·나이지리아)", "アフリカ（南ア・エジプト・モロッコ・ナイジェリア）", "非洲（南非、埃及、摩洛哥、尼日利亚）", "África (ZA · EG · MA · NG)", "Afrique (ZA · EG · MA · NG)"], note: ["South Africa is a K-ETA country; Egypt, Morocco and Nigeria usually need a C-3 visa.", "남아공은 K-ETA 대상, 이집트·모로코·나이지리아는 보통 C-3 비자가 필요해요.", "南アフリカはK-ETA対象、エジプト・モロッコ・ナイジェリアは通常C-3ビザ。", "南非属 K-ETA；埃及、摩洛哥、尼日利亚通常需 C-3 签证。", "Sudáfrica usa K-ETA; Egipto, Marruecos y Nigeria suelen necesitar C-3.", "Afrique du Sud : K-ETA ; Égypte, Maroc, Nigeria : visa C-3."] }
    ],
    visaTypes: [
      {
        id: "keta", short: ["K-ETA · 90 days", "K-ETA · 90일", "K-ETA・90日", "K-ETA·90天", "K-ETA · 90 días", "K-ETA · 90 jours"], code: "K-ETA", days: 90, ketaOk: true,
        name: ["Visa-free · K-ETA 90 days", "무비자 · K-ETA 90일", "ビザ免除 · K-ETA 90日", "免签 · K-ETA 90天", "Sin visado · K-ETA 90 días", "Sans visa · K-ETA 90 jours"],
        about: ["Tourism, visiting family and short business meetings. No ARC needed.", "관광·방문·단기 상업 미팅. 외국인등록증 필요 없음.", "観光・親族訪問・短期商談。外国人登録証は不要。", "旅游、探亲与短期商务会议，无需办理外国人登录证。", "Turismo, familia y reuniones cortas. Sin ARC.", "Tourisme, famille et réunions courtes. Sans ARC."],
        docs: [
          ["Passport valid 6+ months", "여권 잔여 유효기간 6개월 이상", "パスポート残存6か月以上", "护照有效期6个月以上", "Pasaporte válido 6+ meses", "Passeport valable 6 mois+"],
          ["Approved K-ETA (apply 72h before)", "K-ETA 승인 (72시간 전 신청)", "K-ETA承認（72時間前申請）", "K-ETA 批准（提前72小时申请）", "K-ETA aprobada (72 h antes)", "K-ETA validé (72 h avant)"],
          ["Return or onward ticket", "귀국·출국 항공권", "帰国・出国航空券", "回程或续程机票", "Billete de salida", "Billet de retour ou de continuation"],
          ["Accommodation address for the arrival card", "입국신고서에 쓸 숙소 주소", "入国カード用の宿泊先住所", "入境卡需填写的住宿地址", "Dirección de alojamiento", "Adresse d'hébergement"]
        ],
        extend: ["One extension of up to 90 days at HiKorea before the 90th day — apply 7 days early.", "90일이 되기 전 하이코리아에서 1회 90일 연장이 가능해요. 7일 전에 신청하세요.", "90日前にHiKoreaで1回90日まで延長可。7日前までに申請。", "第90天前可在 HiKorea 申请一次最多90天延期，建议提前7天。", "Una prórroga de hasta 90 días en HiKorea antes del día 90.", "Une prolongation de 90 jours à HiKorea avant le 90e jour."],
        arc: false
      },
      {
        id: "c3", short: ["C-3 · tourist", "C-3 · 관광", "C-3・観光", "C-3·旅游", "C-3 · turista", "C-3 · tourisme"], code: "C-3", days: 90, ketaOk: false,
        name: ["Tourist visa C-3 (short stay)", "관광 단기비자 C-3", "観光短期ビザ C-3", "旅游短期签证 C-3", "Visado turístico C-3", "Visa touristique C-3"],
        about: ["Single or double entry, up to 90 days. Apply at a Korean embassy or the e-Visa portal.", "단수·2회 입국, 최대 90일. 한국 대사관이나 전자비자 포털에서 신청.", "単数・2回入国、最大90日。韓国大使館か電子ビザで申請。", "单次或两次入境，最长90天，可在韩国使馆或电子签证系统申请。", "Entrada única o doble, hasta 90 días. Embajada o e-Visa.", "Entrée simple ou double, jusqu'à 90 jours. Ambassade ou e-Visa."],
        docs: [
          ["Visa application form + photo", "비자 신청서 + 사진", "ビザ申請書＋写真", "签证申请表与照片", "Formulario y foto", "Formulaire et photo"],
          ["Flight itinerary and hotel booking", "항공 일정·호텔 예약", "航空日程・ホテル予約", "机票行程与酒店预订", "Itinerario y reserva de hotel", "Itinéraire et réservation d'hôtel"],
          ["Bank statement (last 3 months)", "은행 잔고증명 (최근 3개월)", "残高証明（直近3か月）", "银行流水（近3个月）", "Extracto bancario (3 meses)", "Relevé bancaire (3 mois)"],
          ["Employment or student certificate", "재직·재학 증명서", "在職・在学証明", "在职或在读证明", "Certificado laboral o de estudios", "Attestation de travail ou d'études"]
        ],
        extend: ["Extensions are rare for C-3; plan the trip within 90 days or change status at HiKorea.", "C-3 연장은 드물어요. 90일 안에 여행을 마치거나 하이코리아에서 체류자격 변경을 하세요.", "C-3の延長はまれ。90日以内で計画するかHiKoreaで在留資格変更を。", "C-3 极少允许延期，请在90天内完成行程，或在 HiKorea 变更居留资格。", "C-3 rara vez se prorroga; planifica 90 días o cambia de estatus.", "Le C-3 se prolonge rarement ; prévoyez 90 jours ou changez de statut."],
        arc: false
      },
      {
        id: "f1d", short: ["F-1-D · workation", "F-1-D · 워케이션", "F-1-D・ワーケーション", "F-1-D·工作度假", "F-1-D · workation", "F-1-D · workation"], code: "F-1-D", days: 365, ketaOk: false,
        name: ["Workation F-1-D (1 year)", "워케이션 F-1-D (1년)", "ワーケーション F-1-D（1年）", "工作度假 F-1-D（1年）", "Workation F-1-D (1 año)", "Workation F-1-D (1 an)"],
        about: ["Stay up to a year while working remotely for a company outside Korea. No local income allowed.", "한국 밖 회사에서 원격근무하며 최대 1년 체류. 국내 소득은 안 됩니다.", "海外の会社で遠隔勤務しながら最大1年滞在。国内収入は不可。", "为境外公司远程工作，最长停留1年，不得有韩国境内收入。", "Un año trabajando en remoto para una empresa extranjera, sin ingresos locales.", "Un an pour travailler à distance pour une entreprise étrangère, sans revenu local."],
        docs: [
          ["Remote-work contract or employer letter", "원격근무 계약서·재직 증명", "遠隔勤務契約・在職証明", "远程工作合同或在职证明", "Contrato o carta del empleador", "Contrat ou attestation de l'employeur"],
          ["Proof of income (last 6 months)", "소득 증빙 (최근 6개월)", "収入証明（直近6か月）", "收入证明（近6个月）", "Prueba de ingresos (6 meses)", "Justificatif de revenus (6 mois)"],
          ["Accommodation contract 1 month or longer", "1개월 이상 숙소 계약서", "1か月以上の住居契約", "1个月以上住宿合同", "Contrato de alojamiento de 1 mes+", "Bail d'au moins 1 mois"],
          ["Travel insurance covering Korea", "한국 보장 여행자보험", "韓国を対象とする旅行保険", "覆盖韩国的旅行保险", "Seguro de viaje para Corea", "Assurance voyage couvrant la Corée"]
        ],
        extend: ["Renew up to 1 more year with the same proof of remote income; apply at HiKorea 1 month before expiry.", "같은 소득 증빙으로 1년 더 연장할 수 있어요. 만료 1개월 전 하이코리아 신청.", "同じ収入証明でさらに1年更新可。満了1か月前にHiKoreaで申請。", "凭同样收入证明可再延长1年，到期前1个月在 HiKorea 申请。", "Se renueva hasta 1 año más; solicita en HiKorea 1 mes antes.", "Renouvelable 1 an de plus ; demande à HiKorea 1 mois avant."],
        arc: true
      },
      {
        id: "d4", short: ["D-4 · language study", "D-4 · 어학연수", "D-4・語学留学", "D-4·语言研修", "D-4 · idiomas", "D-4 · langues"], code: "D-4", days: 180, ketaOk: false,
        name: ["Language study D-4 (6 months)", "어학연수 D-4 (6개월)", "語学留学 D-4（6か月）", "语言研修 D-4（6个月）", "Estudio de idiomas D-4 (6 meses)", "Études de langue D-4 (6 mois)"],
        about: ["Korean language course at a university institute; 6 months at a time, up to 2 years.", "대학 부설 한국어과정. 6개월 단위로 최대 2년.", "大学附属の韓国語課程。6か月単位で最大2年。", "大学附设韩语课程，每6个月，最长2年。", "Curso de coreano en una universidad, 6 meses hasta 2 años.", "Cours de coréen universitaire, 6 mois jusqu'à 2 ans."],
        docs: [
          ["Admission letter from the language institute", "어학원 입학허가서", "語学堂の入学許可書", "语学院入学许可", "Carta de admisión", "Lettre d'admission"],
          ["Tuition payment receipt", "등록금 납부 영수증", "授業料納付領収書", "学费缴纳凭证", "Recibo de matrícula", "Reçu des frais de scolarité"],
          ["Bank balance covering tuition and living", "학비·생활비 잔고 증명", "学費・生活費の残高証明", "覆盖学费与生活的存款证明", "Saldo que cubra estudios y vida", "Solde couvrant frais et vie"],
          ["Health insurance for students", "유학생 건강보험", "留学生健康保険", "留学生健康保险", "Seguro médico de estudiante", "Assurance santé étudiante"]
        ],
        extend: ["Extend every 6 months while enrolled; after 2 years switch to D-2 or a work visa.", "재학 중 6개월마다 연장. 2년 뒤에는 D-2나 취업 비자로 변경해요.", "在学中は6か月ごとに更新。2年後はD-2や就労ビザへ変更。", "在学期间每6个月延期，2年后可转为 D-2 或工作签证。", "Prórroga cada 6 meses; tras 2 años, cambia a D-2 o trabajo.", "Prolongation tous les 6 mois ; après 2 ans, passez en D-2 ou travail."],
        arc: true
      },
      {
        id: "e7", short: ["E-7 · work", "E-7 · 취업", "E-7・就労", "E-7·就业", "E-7 · trabajo", "E-7 · travail"], code: "E-7", days: 1095, ketaOk: false,
        name: ["Work / business E-7 (3 years)", "취업·비즈니스 E-7 (3년)", "就労・ビジネス E-7（3年）", "就业·商务 E-7（3年）", "Trabajo E-7 (3 años)", "Travail E-7 (3 ans)"],
        about: ["Employer-sponsored professional visa for designated occupations; up to 3 years per issue.", "지정 직종에 대한 고용주 초청 전문직 비자. 1회 최대 3년.", "指定職種の雇用主招聘による専門職ビザ。1回最大3年。", "指定职业的雇主担保专业签证，每次最长3年。", "Visado profesional con patrocinio del empleador, hasta 3 años.", "Visa professionnel parrainé, jusqu'à 3 ans."],
        docs: [
          ["Employment contract with a Korean employer", "한국 고용주와의 근로계약서", "韓国の雇用主との労働契約書", "与韩国雇主的劳动合同", "Contrato con el empleador coreano", "Contrat avec l'employeur coréen"],
          ["Employer's sponsorship documents (E-7)", "고용주 초청 서류 (E-7)", "雇用主の招聘書類（E-7）", "雇主担保材料（E-7）", "Documentos de patrocinio", "Documents de parrainage"],
          ["Degree or career certificate in the field", "관련 학위·경력 증명", "関連学位・経歴証明", "相关学历或经历证明", "Título o experiencia", "Diplôme ou expérience"],
          ["Criminal record check (apostilled)", "범죄경력증명 (아포스티유)", "犯罪経歴証明（アポスティーユ）", "无犯罪记录证明（海牙认证）", "Antecedentes penales (apostilla)", "Casier judiciaire (apostille)"]
        ],
        extend: ["Renew with the same employer for up to 3 years at a time; long-term holders may move to F-2.", "같은 고용주로 3년씩 갱신. 장기 체류자는 F-2로 변경 가능.", "同じ雇用主で3年ごと更新。長期滞在者はF-2へ変更可。", "可与同一雇主每3年续签，长期居留者可转为 F-2。", "Se renueva cada 3 años; a largo plazo se puede pasar a F-2.", "Renouvelable par 3 ans ; évolution possible vers F-2."],
        arc: true
      },
      {
        id: "f4", short: ["F-4 · heritage", "F-4 · 재외동포", "F-4・在外同胞", "F-4·在外同胞", "F-4 · origen", "F-4 · origine"], code: "F-4", days: 730, ketaOk: false,
        name: ["Overseas Korean F-4 (2 years)", "재외동포 F-4 (2년)", "在外同胞 F-4（2年）", "在外同胞 F-4（2年）", "Coreano en el exterior F-4", "Coréen d'outre-mer F-4"],
        about: ["For people of Korean heritage: 2 years per issue, simple employment allowed.", "한국 혈통이면 2년씩, 단순 노무까지 가능해요.", "韓国系なら2年単位、単純労務も可能。", "韩裔可办，每次2年，可从事简单劳务。", "Para personas de origen coreano: 2 años, empleo simple permitido.", "Pour les personnes d'origine coréenne : 2 ans, emploi simple autorisé."],
        docs: [
          ["Proof of Korean heritage (family register)", "한국 혈통 증명 (제적등본 등)", "韓国系であることの証明（除籍謄本など）", "韩裔证明（除籍藤本等）", "Prueba de origen coreano", "Preuve d'origine coréenne"],
          ["Overseas criminal record check", "해외 범죄경력증명", "海外の犯罪経歴証明", "海外无犯罪记录证明", "Antecedentes penales del país", "Casier judiciaire étranger"],
          ["Passport and old Korean documents if any", "여권, 과거 한국 서류(있으면)", "パスポート、旧韓国書類（あれば）", "护照及旧韩国证件（如有）", "Pasaporte y documentos antiguos", "Passeport et anciens documents"]
        ],
        extend: ["Renew every 2 years at HiKorea; F-4 holders can register a business and stay long term.", "2년마다 하이코리아에서 갱신. F-4는 사업자등록도 가능해 장기 체류에 유리해요.", "2年ごとにHiKoreaで更新。F-4は事業登録もでき長期滞在に有利。", "每2年在 HiKorea 续签；F-4 可注册公司，便于长期居留。", "Se renueva cada 2 años; permite registrar empresa.", "Renouvellement tous les 2 ans ; permet de créer une entreprise."],
        arc: true
      }
    ],
    entrySteps: [
      { id: "earr", t: ["e-Arrival Card (online)", "전자입국신고서 (온라인)", "電子入国カード（オンライン）", "电子入境卡（在线）", "Tarjeta de llegada electrónica", "Carte d'arrivée électronique"], b: ["Fill it at earrivalcard.go.kr within 3 days before landing. The paper card on the plane is no longer needed.", "착륙 3일 전부터 earrivalcard.go.kr에서 작성. 기내 종이 신고서는 이제 필요 없어요.", "着陸3日前からearrivalcard.go.krで記入。機内の紙のカードは不要になりました。", "起飞前3天内在 earrivalcard.go.kr 填写，机上纸质卡已取消。", "Rellénala en earrivalcard.go.kr 3 días antes; la tarjeta de papel ya no se usa.", "À remplir sur earrivalcard.go.kr 3 jours avant ; la carte papier n'est plus utilisée."] },
      { id: "keta", t: ["K-ETA check at the gate", "탑승 전 K-ETA 확인", "搭乗前のK-ETA確認", "登机前 K-ETA 查验", "Control de K-ETA", "Contrôle du K-ETA"], b: ["Airlines check your K-ETA approval at check-in. Keep the PDF on your phone and printed.", "체크인 때 K-ETA 승인을 확인해요. PDF를 휴대폰과 출력본 모두 챙기세요.", "チェックインでK-ETA承認を確認。PDFをスマホと印刷の両方で。", "值机时会核对 K-ETA 批准，请手机与打印件都带上。", "La aerolínea revisa tu K-ETA al facturar; llévalo en el móvil e impreso.", "La compagnie vérifie le K-ETA à l'enregistrement ; gardez-le en PDF et papier."] },
      { id: "qcode", t: ["Q-CODE (health questionnaire)", "Q-CODE (검역 정보)", "Q-CODE（検疫情報）", "Q-CODE（检疫申报）", "Q-CODE (sanitario)", "Q-CODE (sanitaire)"], b: ["Only needed when a quarantine notice is active. Register at cov19ent.kdca.go.kr and save the QR.", "검역 안내가 있을 때만 필요해요. cov19ent.kdca.go.kr에서 등록하고 QR을 저장하세요.", "検疫のお知らせがある時のみ。cov19ent.kdca.go.krで登録しQRを保存。", "仅在检疫公告期间需要，在 cov19ent.kdca.go.kr 登记并保存二维码。", "Solo si hay aviso sanitario; regístrate en cov19ent.kdca.go.kr.", "Seulement en cas d'avis sanitaire ; enregistrez-vous sur cov19ent.kdca.go.kr."] },
      { id: "customs", t: ["Customs declaration", "세관 신고", "税関申告", "海关申报", "Declaración de aduana", "Déclaration douanière"], b: ["Goods over $800, cash over $10,000 and food items must be declared. Use the red lane.", "800달러 초과 물품, 1만 달러 초과 현금, 식품은 신고해야 해요. 빨간 레인을 이용하세요.", "800ドル超の品、1万ドル超の現金、食品は申告が必要。赤レーンへ。", "超过800美元物品、1万美元现金与食品需申报，走红色通道。", "Declara bienes de más de $800, efectivo de más de $10,000 y alimentos.", "Déclarez les biens > 800 $, espèces > 10 000 $ et aliments."] },
      { id: "ses", t: ["Automatic entry (SES)", "자동출입국심사(SES) 등록", "自動出入国審査（SES）登録", "自动通关（SES）登记", "Control automático (SES)", "Passage automatique (SES)"], b: ["Register at the SES desk in the arrivals hall (age 17+, K-ETA or ARC holder). Then use the automatic gates on every trip.", "입국장 SES 등록대에서 등록(만 17세 이상, K-ETA·외국인등록 보유자). 이후엔 자동 게이트로 통과해요.", "到着ロビーのSES登録台で登録（17歳以上、K-ETAまたはARC保持者）。以後は自動ゲートへ。", "在到达大厅 SES 登记台办理（17岁以上、持 K-ETA 或 ARC），之后可走自助通道。", "Regístrate en el mostrador SES (17+, con K-ETA o ARC) y usa las puertas automáticas.", "Inscription au comptoir SES (17 ans+, K-ETA ou ARC), puis portiques automatiques."] },
      { id: "baggage", t: ["Baggage, eSIM & transfer", "수하물·eSIM·교통", "荷物・eSIM・移動", "行李、eSIM 与交通", "Equipaje, eSIM y traslado", "Bagages, eSIM et transfert"], b: ["Claim your bag, pick up the eSIM at T1/T2 arrivals, then AREX to Seoul (43 min) or a booked VIP pickup.", "짐을 찾고 T1/T2 도착층에서 eSIM을 받은 뒤 AREX(43분)나 예약한 VIP 픽업을 이용하세요.", "荷物を受け取り、T1/T2到着階でeSIMを受領。AREX（43分）か予約したVIP送迎へ。", "取行李，在 T1/T2 到达层领取 eSIM，然后乘 AREX（43分钟）或预约的 VIP 接机。", "Recoge la maleta, el eSIM en llegadas T1/T2 y toma AREX (43 min) o el VIP reservado.", "Récupérez le bagage, l'eSIM aux arrivées T1/T2, puis AREX (43 min) ou accueil VIP."] }
    ],
    exitSteps: [
      { id: "refund", t: ["Tax refund counter & kiosk", "부가세 환급 카운터·키오스크", "免税還付カウンター・キオスク", "退税柜台与自助机", "Mostrador y kiosco de detaxe", "Comptoir et borne de détaxe"], b: ["Refund kiosks are in the check-in hall before security. Show the QR from Wallet plus your passport and receipts.", "환급 키오스크는 보안검색 전 체크인 홀에 있어요. 지갑 QR·여권·영수증을 보여주세요.", "還付キオスクは保安検査前のチェックインホール。ウォレットQR・パスポート・レシートを提示。", "退税自助机在安检前的值机大厅，出示钱包二维码、护照与小票。", "Los kioscos están en la zona de facturación antes del control; muestra el QR, pasaporte y recibos.", "Les bornes sont avant le contrôle, en zone d'enregistrement ; montrez le QR, le passeport et les reçus."] },
      { id: "smartpass", t: ["Smart Pass (face) departure", "스마트패스(안면인식) 출국", "スマートパス（顔認証）出国", "Smart Pass 面部识别出境", "Salida con Smart Pass (rostro)", "Départ Smart Pass (visage)"], b: ["Register once at the Smart Pass kiosk with your passport, then walk through the facial-recognition lane in 5 seconds.", "여권으로 스마트패스 키오스크에서 한 번 등록하면, 이후 5초 만에 안면인식대로 통과해요.", "パスポートでスマートパスキオスクに一度登録すれば、以後5秒で顔認証レーンを通過。", "用护照在 Smart Pass 自助机登记一次，之后5秒通过人脸通道。", "Regístrate una vez en el kiosco con el pasaporte y pasa por el carril facial en 5 segundos.", "Inscrivez-vous une fois à la borne avec le passeport, puis 5 secondes au portique facial."] },
      { id: "dutyfree", t: ["Duty-free pickup", "면세품 인도장", "免税品受け取りカウンター", "免税品提货处", "Recogida duty-free", "Retrait duty-free"], b: ["Pick up after security at the gate-side counters (T1 3F, T2 3F). Have the order number and passport ready.", "보안검색 후 게이트 옆 인도장(T1 3층, T2 3층)에서 받아요. 주문번호와 여권을 준비하세요.", "保安検査後のゲート横カウンター（T1 3階、T2 3階）で受け取り。注文番号とパスポートを。", "安检后在登机口旁提货处（T1 3层、T2 3层）领取，备好订单号与护照。", "Recoge tras el control en los mostradores junto a la puerta (T1 3F, T2 3F).", "Retrait après le contrôle aux comptoirs près des portes (T1 3F, T2 3F)."] },
      { id: "arc", t: ["Returning an ARC (90+ days)", "외국인등록증(ARC) 반납", "外国人登録証（ARC）の返却", "外国人登录证（ARC）交回", "Devolución del ARC", "Remise de l'ARC"], b: ["If you stayed more than 90 days and leave for good, hand the ARC back at the immigration desk before departure — a fine applies otherwise.", "90일 넘게 체류하고 완전히 출국하면 출국 전 출입국 사무소에 ARC를 반납해야 해요. 안 하면 과태료가 나옵니다.", "90日超滞在して完全出国する場合は、出国前に出入国事務所へARCを返却。しないと過料。", "停留超过90天且彻底离境，须在出境前将 ARC 交回出入境事务所，否则会被罚款。", "Si permaneciste más de 90 días y te vas definitivamente, entrega el ARC; si no, hay multa.", "Après plus de 90 jours et un départ définitif, remettez l'ARC ; sinon amende."] }
    ],
    arcSteps: [
      { id: "arc", t: ["ARC within 90 days", "90일 이내 외국인등록증 신청", "90日以内に外国人登録証を申請", "90天内申请外国人登录证", "ARC en 90 días", "ARC sous 90 jours"], b: ["Anyone staying 91 days or more must apply for the Alien Registration Card within 90 days of arrival. Book on HiKorea (₩30,000 fee).", "91일 이상 체류하면 입국 후 90일 안에 외국인등록증을 신청해야 해요. 하이코리아에서 예약 (수수료 ₩30,000).", "91日以上滞在なら入国後90日以内に外国人登録証を申請。HiKoreaで予約（手数料₩30,000）。", "停留91天以上须在入境后90天内申请外国人登录证，在 HiKorea 预约（₩30,000）。", "Más de 91 días: solicita el ARC en los 90 días siguientes. Cita en HiKorea (₩30,000).", "Plus de 91 jours : demandez l'ARC dans les 90 jours. Rendez-vous sur HiKorea (₩30,000)."] },
      { id: "hikorea", t: ["HiKorea visit booking", "하이코리아 방문예약", "HiKoreaの訪問予約", "HiKorea 预约到访", "Cita en HiKorea", "Rendez-vous HiKorea"], b: ["hikorea.go.kr → Reserve visit → pick your local immigration office → bring passport, photo, application form and accommodation proof.", "hikorea.go.kr → 방문예약 → 관할 출입국 선택 → 여권·사진·신청서·숙소 증빙 지참.", "hikorea.go.kr → 訪問予約 → 管轄の出入国を選択 → パスポート・写真・申請書・住居証明を持参。", "hikorea.go.kr → 访问预约 → 选择辖区出入境 → 携带护照、照片、申请表与住宿证明。", "hikorea.go.kr → reservar visita → elige tu oficina → lleva pasaporte, foto, formulario y prueba de domicilio.", "hikorea.go.kr → réserver → choisissez votre bureau → passeport, photo, formulaire, justificatif de domicile."] },
      { id: "address", t: ["Address change in 14 days", "체류지 변경 신고 (14일 이내)", "住所変更届（14日以内）", "住址变更申报（14天内）", "Cambio de domicilio en 14 días", "Changement d'adresse sous 14 jours"], b: ["Moved to a new flat? Report the new address at HiKorea or the community centre within 14 days, or you risk a fine.", "이사하면 14일 안에 하이코리아나 주민센터에 새 주소를 신고해야 해요. 늦으면 과태료.", "引っ越したら14日以内にHiKoreaか住民センターへ新住所を届出。遅れると過料。", "搬家后14天内须在 HiKorea 或居民中心申报新地址，逾期会被罚款。", "Si te mudas, declara la nueva dirección en HiKorea o el centro vecinal en 14 días.", "En cas de déménagement, déclarez l'adresse à HiKorea ou à la mairie sous 14 jours."] }
    ]
  };
  window.DATA = Object.assign(window.DATA || {}, extra);
})();
