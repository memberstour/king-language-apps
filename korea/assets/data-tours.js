/* Korea Pass v3 — Tours & Theme Packages: markets, durations, themes, catalog.
   Every text field is [en, ko, ja, zh, es, fr]. Sample data only. */
window.TOUR_DATA = (function () {
  "use strict";

  const markets = [
    { id: "en", label: "tours_mk_en", langs: "EN" },
    { id: "zh", label: "tours_mk_zh", langs: "ZH" },
    { id: "ja", label: "tours_mk_ja", langs: "JA" },
    { id: "me", label: "tours_mk_me", langs: "AR · EN" },
    { id: "eu", label: "tours_mk_eu", langs: "EN · FR · ES · DE" },
    { id: "ru", label: "tours_mk_ru", langs: "RU · EN" },
    { id: "in", label: "tours_mk_in", langs: "EN · HI" },
    { id: "sea", label: "tours_mk_sea", langs: "EN · VI · TH · ID" }
  ];

  const durs = [
    { id: "day", label: "tours_dur_day" },
    { id: "1n2d", label: "tours_dur_1n2d" },
    { id: "2n3d", label: "tours_dur_2n3d" },
    { id: "jeju", label: "tours_dur_jeju" },
    { id: "nation", label: "tours_dur_nation" }
  ];

  const themes = [
    { id: "culture", label: "tours_th_culture", icon: "gate" },
    { id: "trek", label: "tours_th_trek", icon: "mountain" },
    { id: "medical", label: "tours_th_medical", icon: "plus" },
    { id: "beauty", label: "tours_th_beauty", icon: "sparkle" },
    { id: "golf", label: "tours_th_golf", icon: "pin" },
    { id: "mice", label: "tours_th_mice", icon: "users" },
    { id: "inst", label: "tours_th_inst", icon: "tower" },
    { id: "school", label: "tours_th_school", icon: "book" }
  ];

  /* requests a group can add in the quote sheet; price 0 = arranged free */
  const notes = [
    { id: "halal", price: 25000, per: "pax", label: "tour_n_halal" },
    { id: "prayer", price: 0, label: "tour_n_prayer" },
    { id: "veg", price: 20000, per: "pax", label: "tour_n_veg" },
    { id: "interp", price: 180000, label: "tour_n_interp" },
    { id: "van", price: 220000, label: "tour_n_van" },
    { id: "women", price: 0, label: "tour_n_women" },
    { id: "chaperone", price: 150000, label: "tour_n_chaperone" },
    { id: "invoice", price: 0, label: "tour_n_invoice" }
  ];

  const tours = [
    /* ---------- day tours ---------- */
    {
      id: "royal_dmz", theme: "culture", dur: ["day"], markets: ["en", "eu"], days: 1, nights: 0, price: 139000,
      glangs: ["EN", "ES", "FR", "DE"], notes: ["halal", "van", "invoice"], palette: ["#243B6B", "#5C7BB8", "#E6D9C3"], motif: "gate",
      name: ["Seoul Royal Palace & DMZ Day Tour", "서울 궁궐·DMZ 데이투어", "ソウル王宮＆DMZ日帰りツアー", "首尔王宫与DMZ一日游", "Palacios de Seúl y DMZ en un día", "Palais de Séoul et DMZ en un jour"],
      tag: ["Gyeongbokgung, Bukchon and the DMZ in one day with an English-speaking guide", "경복궁·북촌·DMZ를 영어 가이드와 하루에", "景福宮・北村・DMZを英語ガイドと1日で", "英语导游带您一天走完景福宫、北村与DMZ", "Gyeongbokgung, Bukchon y la DMZ en un día con guía en inglés", "Gyeongbokgung, Bukchon et la DMZ en une journée avec guide anglophone"],
      route: ["Seoul · Gyeongbokgung → Bukchon → DMZ", "서울 · 경복궁 → 북촌 → DMZ", "ソウル・景福宮 → 北村 → DMZ", "首尔 · 景福宫 → 北村 → DMZ", "Seúl · Gyeongbokgung → Bukchon → DMZ", "Séoul · Gyeongbokgung → Bukchon → DMZ"],
      hl: [
        ["Royal guard-changing ceremony at 10:00", "10시 수문장 교대식 관람", "10時の守門将交代式", "10点观看守门将换岗仪式", "Cambio de guardia real a las 10:00", "Relève de la garde royale à 10h00"],
        ["Hanbok rental and Bukchon photo walk", "한복 대여 + 북촌 사진 산책", "韓服レンタルと北村フォト散策", "韩服租赁与北村拍照漫步", "Alquiler de hanbok y paseo por Bukchon", "Location de hanbok et balade photo à Bukchon"],
        ["DMZ tour with a UN-vetted local guide", "DMZ는 UN 인증 현지 가이드 동행", "DMZは国連認証の現地ガイド同行", "DMZ由联合国认证的当地导游陪同", "DMZ con guía local acreditado por la ONU", "DMZ avec un guide local agréé par l'ONU"]
      ]
    },
    {
      id: "kbeauty_seongsu", theme: "beauty", dur: ["day"], markets: ["zh", "ja"], days: 1, nights: 0, price: 189000,
      glangs: ["ZH", "JA", "EN"], notes: ["halal", "women", "van", "invoice"], palette: ["#7A2F55", "#C46A96", "#F7DDE8"], motif: "neon",
      name: ["Seongsu K-Beauty & Duty-Free Day", "성수 K-뷰티·면세 데이", "聖水Kビューティー＆免税デー", "圣水K美妆与免税购物一日", "Día K-Beauty y duty-free en Seongsu", "Journée K-Beauty et détaxe à Seongsu"],
      tag: ["Skin analysis, personal colour and duty-free shopping with a ZH/JA coordinator", "피부 진단·퍼스널컬러·면세 쇼핑을 중문·일문 코디네이터와", "肌診断・パーソナルカラー・免税ショッピングを中国語・日本語コーディネーターと", "皮肤检测、个人色彩与免税购物，配中文或日文协调员", "Análisis de piel, color personal y compras duty-free con coordinadora en chino o japonés", "Analyse de peau, colorimétrie et détaxe avec une coordinatrice sinophone ou japonaise"],
      route: ["Seoul · Seongsu → Cheongdam → Duty-free", "서울 · 성수 → 청담 → 시내면세점", "ソウル・聖水 → 清潭 → 市内免税店", "首尔 · 圣水 → 清潭 → 市内免税店", "Seúl · Seongsu → Cheongdam → duty-free", "Séoul · Seongsu → Cheongdam → détaxe"],
      hl: [
        ["3D skin scan and 1:1 consultation", "3D 피부 진단 + 1:1 상담", "3D肌診断と1:1カウンセリング", "3D皮肤检测与一对一咨询", "Escáner cutáneo 3D y consulta 1:1", "Scan cutané 3D et consultation individuelle"],
        ["Personal colour and hair styling", "퍼스널컬러 + 헤어 스타일링", "パーソナルカラーとヘアスタイリング", "个人色彩诊断与发型造型", "Color personal y estilismo", "Colorimétrie et coiffure"],
        ["Duty-free pick-up at the airport", "공항 면세 인도장 연계", "空港免税品受け取り対応", "机场免税提货联动", "Recogida duty-free en el aeropuerto", "Retrait détaxe à l'aéroport"]
      ]
    },
    {
      id: "halal_day", theme: "culture", dur: ["day"], markets: ["me"], days: 1, nights: 0, price: 245000,
      glangs: ["AR", "EN"], notes: ["halal", "prayer", "women", "van"], palette: ["#1F5E4C", "#4E9C82", "#E4F3EA"], motif: "roof",
      name: ["Halal Seoul & Hanok Private Day", "할랄 서울·한옥 프라이빗 데이", "ハラル・ソウル＆韓屋プライベートデー", "清真首尔与韩屋私享一日", "Seúl halal y hanok privado", "Séoul halal et hanok en privé"],
      tag: ["Private van, halal lunch and a prayer stop — Arabic-speaking coordinator", "전용 밴·할랄 점심·기도 장소까지, 아랍어 코디네이터 동행", "専用バン・ハラル昼食・礼拝所、アラビア語コーディネーター同行", "专车、清真午餐与礼拜场所，阿拉伯语协调员随行", "Van privada, almuerzo halal y parada para el rezo con coordinador árabe", "Van privée, déjeuner halal et arrêt prière avec coordinateur arabophone"],
      route: ["Seoul · Bukchon → Namsan → Han River", "서울 · 북촌 → 남산 → 한강", "ソウル・北村 → 南山 → 漢江", "首尔 · 北村 → 南山 → 汉江", "Seúl · Bukchon → Namsan → Han", "Séoul · Bukchon → Namsan → Han"],
      hl: [
        ["Halal-certified lunch in Itaewon", "이태원 할랄 인증 식당 점심", "梨泰院のハラル認証レストランで昼食", "梨泰院清真认证餐厅午餐", "Almuerzo halal certificado en Itaewon", "Déjeuner halal certifié à Itaewon"],
        ["Prayer room stop and wudu facilities", "기도실·우두 시설 안내", "礼拝室とウドゥ施設をご案内", "安排礼拜室与净礼设施", "Sala de oración e instalaciones para el wudu", "Salle de prière et installations pour les ablutions"],
        ["Hanok tea house with a female guide", "한옥 찻집, 여성 가이드 동행", "韓屋茶房、女性ガイド同行", "韩屋茶室，女导游陪同", "Casa de té hanok con guía femenina", "Maison de thé hanok avec guide féminine"]
      ]
    },
    {
      id: "beauty_clinic", theme: "beauty", dur: ["day"], markets: ["zh", "ja", "en"], days: 1, nights: 0, price: 320000,
      glangs: ["ZH", "JA", "EN"], notes: ["interp", "women", "van", "invoice"], palette: ["#8A3A6E", "#D07FAC", "#FBE4F0"], motif: "pill",
      name: ["Personal Colour · Hair · Skin Clinic Day", "퍼스널컬러·헤어·피부과 원데이", "パーソナルカラー・ヘア・皮膚科ワンデー", "个人色彩、发型与皮肤科一日", "Color personal, peluquería y clínica de piel", "Colorimétrie, coiffure et clinique de peau"],
      tag: ["Dermatology consult, styling and a before/after photo shoot in Cheongdam", "청담 피부과 상담·스타일링·비포애프터 촬영까지", "清潭の皮膚科相談・スタイリング・ビフォーアフター撮影", "清潭皮肤科咨询、造型与前后对比拍摄", "Consulta dermatológica, estilismo y sesión antes/después en Cheongdam", "Consultation dermatologique, styling et photos avant/après à Cheongdam"],
      route: ["Seoul · Cheongdam → Apgujeong → Garosu-gil", "서울 · 청담 → 압구정 → 가로수길", "ソウル・清潭 → 狎鴎亭 → カロスキル", "首尔 · 清潭 → 狎鸥亭 → 林荫道", "Seúl · Cheongdam → Apgujeong → Garosu-gil", "Séoul · Cheongdam → Apgujeong → Garosu-gil"],
      hl: [
        ["Board-certified dermatologist, no upselling", "피부과 전문의 진료, 추가 권유 없음", "皮膚科専門医の診察、追加勧誘なし", "皮肤科专科医师诊疗，不推销", "Dermatólogo certificado, sin ventas adicionales", "Dermatologue certifié, sans vente forcée"],
        ["Hair and make-up before your shoot", "촬영 전 헤어·메이크업", "撮影前のヘア＆メイク", "拍摄前发型与妆容", "Peluquería y maquillaje antes de la sesión", "Coiffure et maquillage avant la séance"],
        ["Same-day English/Chinese/Japanese report", "당일 영·중·일 진료 리포트", "当日に英・中・日の診療レポート", "当日出具英中日文诊疗报告", "Informe el mismo día en inglés, chino o japonés", "Compte rendu le jour même en anglais, chinois ou japonais"]
      ]
    },
    {
      id: "bukhansan_day", theme: "trek", dur: ["day"], markets: ["en", "eu"], days: 1, nights: 0, price: 119000,
      glangs: ["EN", "DE", "FR"], notes: ["halal", "van"], palette: ["#14483F", "#3F8A72", "#DCEFE3"], motif: "mountain",
      name: ["Bukhansan Ridge Trekking Day", "북한산 능선 트레킹 데이", "北漢山稜線トレッキングデー", "北汉山山脊徒步一日", "Trekking por la cresta de Bukhansan", "Trek sur la crête de Bukhansan"],
      tag: ["Seoul's granite peaks with a mountain-guide, 4 hours on the ridge", "서울 안의 화강암 봉우리, 산악 가이드와 4시간 능선 산행", "ソウルの花崗岩の峰を山岳ガイドと4時間", "首尔市内的花岗岩山峰，山岳向导带您走4小时", "Cumbres de granito de Seúl con guía de montaña, 4 horas", "Pics de granit de Séoul avec guide de montagne, 4 heures"],
      route: ["Seoul · Bukhansan National Park", "서울 · 북한산국립공원", "ソウル・北漢山国立公園", "首尔 · 北汉山国立公园", "Seúl · Parque Nacional de Bukhansan", "Séoul · Parc national de Bukhansan"],
      hl: [
        ["Hotel pick-up and gear check", "호텔 픽업 + 장비 점검", "ホテル送迎と装備チェック", "酒店接送与装备检查", "Recogida en el hotel y revisión del equipo", "Prise en charge à l'hôtel et vérification du matériel"],
        ["Baegundae peak option for strong hikers", "체력 좋으면 백운대 정상까지", "体力に自信があれば白雲台山頂へ", "体力好可登白雲台顶峰", "Opción de cumbre Baegundae para senderistas fuertes", "Option sommet Baegundae pour bons marcheurs"],
        ["Korean mountain lunch and hot tea", "한국식 산행 도시락·차", "韓国式山ごはんとお茶", "韩式山间便当与热茶", "Almuerzo de montaña coreano y té caliente", "Déjeuner de montagne coréen et thé chaud"]
      ]
    },
    {
      id: "dmz_ru", theme: "culture", dur: ["day"], markets: ["ru"], days: 1, nights: 0, price: 165000,
      glangs: ["RU", "EN"], notes: ["halal", "van", "invoice"], palette: ["#2B3A55", "#6B7FA3", "#E2E9F3"], motif: "gate",
      name: ["Seoul City & DMZ Day with Russian Guide", "러시아어 가이드 서울·DMZ 데이", "ロシア語ガイドのソウル＆DMZデー", "俄语导游首尔与DMZ一日", "Seúl y DMZ con guía en ruso", "Séoul et DMZ avec guide russophone"],
      tag: ["Russian-speaking guide, hotel pick-up and a 3-hour DMZ programme", "러시아어 가이드·호텔 픽업·3시간 DMZ 프로그램", "ロシア語ガイド・ホテル送迎・3時間のDMZプログラム", "俄语导游、酒店接送与3小时DMZ行程", "Guía en ruso, recogida en el hotel y 3 horas en la DMZ", "Guide russophone, prise en charge à l'hôtel et 3 heures à la DMZ"],
      route: ["Seoul · City Hall → Gwanghwamun → DMZ", "서울 · 시청 → 광화문 → DMZ", "ソウル・市庁 → 光化門 → DMZ", "首尔 · 市厅 → 光化门 → DMZ", "Seúl · City Hall → Gwanghwamun → DMZ", "Séoul · City Hall → Gwanghwamun → DMZ"],
      hl: [
        ["Palace, market and N Seoul Tower", "궁궐·시장·N서울타워", "宮殿・市場・Nソウルタワー", "宫殿、市场与N首尔塔", "Palacio, mercado y N Seoul Tower", "Palais, marché et N Seoul Tower"],
        ["DMZ third tunnel and Dora Observatory", "DMZ 제3땅굴·도라전망대", "DMZ第3トンネルと都羅展望台", "DMZ第三隧道与都罗展望台", "Tercer túnel de la DMZ y mirador de Dora", "Troisième tunnel de la DMZ et observatoire de Dora"],
        ["Russian-language history briefing on board", "차 안에서 러시아어 역사 해설", "車内でロシア語の歴史解説", "车上俄语历史讲解", "Explicación histórica en ruso a bordo", "Explications historiques en russe à bord"]
      ]
    },
    {
      id: "kpop_day", theme: "culture", dur: ["day"], markets: ["sea"], days: 1, nights: 0, price: 99000,
      glangs: ["EN", "TH", "VI", "ID"], notes: ["halal", "veg", "van"], palette: ["#4A2A6B", "#9A6BC8", "#EDE0FA"], motif: "neon",
      name: ["K-Pop & Duty-Free Shopping Day", "K팝·면세 쇼핑 데이", "K-POP＆免税ショッピングデー", "K-Pop与免税购物一日", "Día K-Pop y compras duty-free", "Journée K-Pop et détaxe"],
      tag: ["HYBE·SM neighbourhood walk, photo spots and duty-free — halal option", "HYBE·SM 사옥 투어, 포토스팟, 면세점 — 할랄 식사 선택", "HYBE・SM周辺ツアー、フォトスポット、免税店 — ハラル食選択可", "HYBE、SM周边巡游、拍照点与免税店 — 可选清真餐", "Ruta HYBE y SM, puntos fotográficos y duty-free, opción halal", "Balade HYBE et SM, spots photo et détaxe, option halal"],
      route: ["Seoul · Yongsan → Gangnam → Myeongdong", "서울 · 용산 → 강남 → 명동", "ソウル・龍山 → 江南 → 明洞", "首尔 · 龙山 → 江南 → 明洞", "Seúl · Yongsan → Gangnam → Myeongdong", "Séoul · Yongsan → Gangnam → Myeongdong"],
      hl: [
        ["Agency neighbourhood and pop-up stores", "기획사 사옥 거리·팝업스토어", "事務所街とポップアップストア", "经纪公司街区与快闪店", "Barrio de agencias y tiendas pop-up", "Quartier des agences et boutiques éphémères"],
        ["Dance class or fan-café stop", "댄스 클래스 또는 팬카페", "ダンスクラスまたはファンカフェ", "舞蹈课或粉丝咖啡厅", "Clase de baile o parada en fan café", "Cours de danse ou arrêt fan café"],
        ["Halal or vegetarian lunch on request", "할랄·채식 점심 요청 가능", "ハラル・ベジタリアン昼食に対応", "可安排清真或素食午餐", "Almuerzo halal o vegetariano bajo petición", "Déjeuner halal ou végétarien sur demande"]
      ]
    },

    /* ---------- 1N2D ---------- */
    {
      id: "gyeongju_ktx", theme: "culture", dur: ["1n2d"], markets: ["en", "eu", "ja"], days: 2, nights: 1, price: 529000,
      glangs: ["EN", "FR", "JA"], notes: ["halal", "van", "invoice"], palette: ["#5A3A26", "#A7754E", "#F0DFC8"], motif: "roof",
      name: ["Gyeongju & Busan KTX Culture 1N2D", "경주·부산 KTX 문화 1박2일", "慶州・釜山 KTX文化 1泊2日", "庆州与釜山KTX文化1晚2天", "Gyeongju y Busan en KTX, cultura 1N2D", "Gyeongju et Busan en KTX, culture 1N2D"],
      tag: ["Silla tombs, Bulguksa and Busan's Gamcheon in one overnight by KTX", "신라 고분·불국사·부산 감천을 KTX로 1박에", "新羅古墳・仏国寺・釜山甘川をKTXで1泊", "新罗古坟、佛国寺与釜山甘川，KTX一晚走完", "Tumbas de Silla, Bulguksa y Gamcheon en una noche en KTX", "Tombes de Silla, Bulguksa et Gamcheon en une nuit en KTX"],
      route: ["Seoul → Gyeongju → Busan → Seoul", "서울 → 경주 → 부산 → 서울", "ソウル → 慶州 → 釜山 → ソウル", "首尔 → 庆州 → 釜山 → 首尔", "Seúl → Gyeongju → Busan → Seúl", "Séoul → Gyeongju → Busan → Séoul"],
      hl: [
        ["KTX seats and hotel included", "KTX 좌석·호텔 포함", "KTX座席とホテル込み", "含KTX座位与酒店", "Asientos KTX y hotel incluidos", "Places KTX et hôtel inclus"],
        ["Bulguksa and Seokguram at opening time", "불국사·석굴암 오픈 시간 방문", "仏国寺・石窟庵を開門時間に", "开馆时段游览佛国寺与石窟庵", "Bulguksa y Seokguram a la apertura", "Bulguksa et Seokguram à l'ouverture"],
        ["Gamcheon village and Busan seafood dinner", "감천마을·부산 해산물 저녁", "甘川文化村と釜山海鮮ディナー", "甘川文化村与釜山海鲜晚餐", "Gamcheon y cena de marisco en Busan", "Gamcheon et dîner de la mer à Busan"]
      ]
    },
    {
      id: "seorak_trek", theme: "trek", dur: ["1n2d"], markets: ["en", "eu"], days: 2, nights: 1, price: 389000,
      glangs: ["EN", "DE", "FR"], notes: ["halal", "van"], palette: ["#1B3F4A", "#4C8898", "#DCEEF2"], motif: "mountain",
      name: ["Seoraksan Guided Trekking 1N2D", "설악산 가이드 트레킹 1박2일", "雪嶽山ガイドトレッキング 1泊2日", "雪岳山向导徒步1晚2天", "Trekking guiado por Seoraksan 1N2D", "Trek guidé à Seoraksan 1N2D"],
      tag: ["Ulsanbawi or Biseondae with a licensed mountain guide and a mountain hut night", "울산바위·비선대 코스, 산악 가이드와 산장 1박", "蔚山岩・飛仙台コース、山岳ガイドと山小屋泊", "蔚山岩或飞仙台路线，持证山岳向导与山屋一晚", "Ulsanbawi o Biseondae con guía de montaña y noche en refugio", "Ulsanbawi ou Biseondae avec guide de montagne et nuit en refuge"],
      route: ["Seoul → Sokcho → Seoraksan → Seoul", "서울 → 속초 → 설악산 → 서울", "ソウル → 束草 → 雪嶽山 → ソウル", "首尔 → 束草 → 雪岳山 → 首尔", "Seúl → Sokcho → Seoraksan → Seúl", "Séoul → Sokcho → Seoraksan → Séoul"],
      hl: [
        ["Two route options by fitness level", "체력별 2개 코스 선택", "体力別に2コースから選択", "按体力二选一路线", "Dos rutas según el nivel físico", "Deux itinéraires selon le niveau"],
        ["Crampons and poles provided in winter", "겨울엔 아이젠·스틱 제공", "冬はアイゼン・ストックを提供", "冬季提供冰爪与登山杖", "Crampones y bastones en invierno", "Crampons et bâtons en hiver"],
        ["Seafood dinner in Sokcho market", "속초 시장 해산물 저녁", "束草市場の海鮮ディナー", "束草市场海鲜晚餐", "Cena de marisco en el mercado de Sokcho", "Dîner de la mer au marché de Sokcho"]
      ]
    },
    {
      id: "halal_family", theme: "culture", dur: ["1n2d"], markets: ["me"], days: 2, nights: 1, price: 690000,
      glangs: ["AR", "EN"], notes: ["halal", "prayer", "veg", "women", "van"], palette: ["#2C5A3A", "#6FA772", "#E8F4E4"], motif: "stage",
      name: ["Halal Family Seoul & Everland 1N2D", "할랄 패밀리 서울·에버랜드 1박2일", "ハラルファミリー ソウル＆エバーランド 1泊2日", "清真家庭首尔与爱宝乐园1晚2天", "Familia halal: Seúl y Everland 1N2D", "Famille halal : Séoul et Everland 1N2D"],
      tag: ["Private van, halal meals and a theme-park day for families with children", "전용 밴·할랄 식사·아이와 함께하는 테마파크", "専用バン・ハラル食・子どもと楽しむテーマパーク", "专车、清真餐与亲子主题乐园", "Van privada, comidas halal y parque temático para familias", "Van privée, repas halal et parc à thème en famille"],
      route: ["Seoul → Yongin Everland → Seoul", "서울 → 용인 에버랜드 → 서울", "ソウル → 龍仁エバーランド → ソウル", "首尔 → 龙仁爱宝乐园 → 首尔", "Seúl → Everland (Yongin) → Seúl", "Séoul → Everland (Yongin) → Séoul"],
      hl: [
        ["Halal-certified lunch box for the park", "공원에서 먹을 할랄 인증 도시락", "園内用のハラル認証弁当", "园内清真认证便当", "Fiambrera halal certificada para el parque", "Panier repas halal certifié pour le parc"],
        ["Prayer room and family rest points", "기도실·가족 휴식 동선", "礼拝室とファミリー休憩ポイント", "礼拜室与家庭休息点", "Sala de oración y puntos de descanso familiar", "Salle de prière et points de repos familiaux"],
        ["Child seats, stroller and wheelchair van", "카시트·유모차·휠체어 밴", "チャイルドシート・ベビーカー・車いす対応バン", "儿童座椅、婴儿车与轮椅可上车", "Sillas infantiles, carrito y van para silla de ruedas", "Sièges enfant, poussette et van accessible"]
      ]
    },

    /* ---------- Jeju ---------- */
    {
      id: "jeju_unesco", theme: "culture", dur: ["jeju", "2n3d"], markets: ["en", "zh"], days: 3, nights: 2, price: 780000,
      glangs: ["EN", "ZH", "KO"], notes: ["halal", "van", "invoice"], palette: ["#0E4B72", "#3E93BE", "#CDEAF4"], motif: "wave",
      name: ["Jeju UNESCO & Hallasan 2N3D", "제주 유네스코·한라산 2박3일", "済州ユネスコ＆漢拏山 2泊3日", "济州UNESCO与汉拿山2晚3天", "Jeju UNESCO y Hallasan 2N3D", "Jeju UNESCO et Hallasan 2N3D"],
      tag: ["Seongsan, Manjanggul and a Hallasan trail with a private van", "성산일출봉·만장굴·한라산 코스를 전용 밴으로", "城山・万丈窟・漢拏山コースを専用バンで", "城山、万丈窟与汉拿山路线，专车随行", "Seongsan, Manjanggul y una ruta del Hallasan en van privada", "Seongsan, Manjanggul et un sentier du Hallasan en van privée"],
      route: ["Jeju · Seongsan → Manjanggul → Hallasan", "제주 · 성산 → 만장굴 → 한라산", "済州・城山 → 万丈窟 → 漢拏山", "济州 · 城山 → 万丈窟 → 汉拿山", "Jeju · Seongsan → Manjanggul → Hallasan", "Jeju · Seongsan → Manjanggul → Hallasan"],
      hl: [
        ["Sunrise at Seongsan Ilchulbong", "성산일출봉 일출", "城山日出峰の日の出", "城山日出峰看日出", "Amanecer en Seongsan Ilchulbong", "Lever de soleil à Seongsan Ilchulbong"],
        ["Hallasan trail matched to your level", "체력에 맞춘 한라산 코스", "体力に合わせた漢拏山コース", "按体力选择汉拿山路线", "Ruta del Hallasan según tu nivel", "Sentier du Hallasan selon votre niveau"],
        ["Haenyeo diver show and seafood lunch", "해녀 공연·해산물 점심", "海女ショーと海鮮ランチ", "海女表演与海鲜午餐", "Espectáculo de haenyeo y almuerzo de marisco", "Spectacle de haenyeo et déjeuner de la mer"]
      ]
    },
    {
      id: "jeju_golf", theme: "golf", dur: ["jeju", "2n3d"], markets: ["zh", "ja", "en"], days: 3, nights: 2, price: 1450000,
      glangs: ["ZH", "JA", "EN", "KO"], notes: ["halal", "women", "van", "invoice"], palette: ["#1E5A2E", "#5F9E56", "#E3F2D8"], motif: "leaf",
      name: ["Jeju Luxury Golf & Resort 2N3D", "제주 럭셔리 골프·리조트 2박3일", "済州ラグジュアリーゴルフ＆リゾート 2泊3日", "济州豪华高尔夫与度假村2晚3天", "Golf de lujo y resort en Jeju 2N3D", "Golf de luxe et resort à Jeju 2N3D"],
      tag: ["Two rounds with caddie, 5-star resort and a private van", "캐디 포함 2라운드·5성 리조트·전용 밴", "キャディ付き2ラウンド・5つ星リゾート・専用バン", "含球童两场球、五星度假村与专车", "Dos rondas con caddie, resort 5 estrellas y van privada", "Deux parcours avec caddie, resort 5 étoiles et van privée"],
      route: ["Jeju · Ora → Blackstone → Resort", "제주 · 오라 → 블랙스톤 → 리조트", "済州・オラ → ブラックストーン → リゾート", "济州 · 吾罗 → 黑石 → 度假村", "Jeju · Ora → Blackstone → resort", "Jeju · Ora → Blackstone → resort"],
      hl: [
        ["Two 18-hole rounds, caddie and cart", "18홀 2라운드, 캐디·카트 포함", "18ホール2ラウンド、キャディ・カート込み", "两场18洞，含球童与球车", "Dos rondas de 18 hoyos con caddie y carro", "Deux parcours 18 trous avec caddie et voiturette"],
        ["Ocean-view resort with breakfast", "오션뷰 리조트 조식", "オーシャンビューリゾートの朝食", "海景度假村含早餐", "Resort con vistas al mar y desayuno", "Resort vue mer avec petit-déjeuner"],
        ["Club rental and locker included", "클럽 렌탈·락카 포함", "クラブレンタル・ロッカー込み", "含球杆租赁与储物柜", "Alquiler de palos y taquilla incluidos", "Location de clubs et casier inclus"]
      ]
    },
    {
      id: "jeju_medical", theme: "medical", dur: ["jeju", "2n3d"], markets: ["me", "zh"], days: 3, nights: 2, price: 1980000,
      glangs: ["AR", "ZH", "EN"], notes: ["halal", "prayer", "interp", "women", "van"], palette: ["#0F5A6B", "#3E97A9", "#D6EEF2"], motif: "pill",
      name: ["Jeju Wellness & Medical Retreat 2N3D", "제주 웰니스·메디컬 리트리트 2박3일", "済州ウェルネス＆メディカルリトリート 2泊3日", "济州康养医疗静修2晚3天", "Retiro de bienestar y salud en Jeju 2N3D", "Retraite bien-être et santé à Jeju 2N3D"],
      tag: ["Health screening, spa and clean air — halal meals and an interpreter", "건강검진·스파·맑은 공기, 할랄 식사와 통역 동행", "健康診断・スパ・澄んだ空気、ハラル食と通訳同行", "健康体检、水疗与清新空气，含清真餐与翻译", "Chequeo, spa y aire puro, con comidas halal e intérprete", "Bilan de santé, spa et air pur, repas halal et interprète"],
      route: ["Jeju · Seogwipo → Jungmun → Resort", "제주 · 서귀포 → 중문 → 리조트", "済州・西帰浦 → 中文 → リゾート", "济州 · 西归浦 → 中文 → 度假村", "Jeju · Seogwipo → Jungmun → resort", "Jeju · Seogwipo → Jungmun → resort"],
      hl: [
        ["Full health screening with a report", "종합 건강검진과 결과 리포트", "総合健康診断と結果レポート", "综合健康体检与报告", "Chequeo completo con informe", "Bilan complet avec compte rendu"],
        ["Halal meals and a prayer room", "할랄 식사·기도실", "ハラル食と礼拝室", "清真餐与礼拜室", "Comidas halal y sala de oración", "Repas halal et salle de prière"],
        ["Spa day and a volcanic-spring walk", "스파 데이·용천수 산책", "スパデーと湧き水散策", "水疗日与涌泉水步道", "Día de spa y paseo por manantiales", "Journée spa et balade aux sources"]
      ]
    },
    {
      id: "jeju_snow", theme: "culture", dur: ["jeju", "2n3d"], markets: ["sea"], days: 3, nights: 2, price: 720000,
      glangs: ["EN", "VI", "TH", "ID"], notes: ["halal", "veg", "van"], palette: ["#2C4A6B", "#7FA3C8", "#F2F7FC"], motif: "snow",
      name: ["Winter Snow & K-Drama: Jeju + Nami 2N3D", "겨울 눈·K드라마 제주+남이섬 2박3일", "冬の雪とKドラマ 済州＋南怡島 2泊3日", "冬日雪景与韩剧：济州+南怡岛2晚3天", "Nieve y K-drama: Jeju + Nami 2N3D", "Neige et K-drama : Jeju + Nami 2N3D"],
      tag: ["Drama filming spots, snow play and a Nami Island day — halal option", "드라마 촬영지·눈놀이·남이섬, 할랄 식사 선택", "ドラマロケ地・雪遊び・南怡島、ハラル食選択可", "韩剧取景地、玩雪与南怡岛，可选清真餐", "Localizaciones de drama, nieve y Nami, opción halal", "Lieux de tournage, neige et Nami, option halal"],
      route: ["Jeju → Seoul · Nami Island → Seoul", "제주 → 서울·남이섬 → 서울", "済州 → ソウル・南怡島 → ソウル", "济州 → 首尔·南怡岛 → 首尔", "Jeju → Seúl · Nami → Seúl", "Jeju → Séoul · Nami → Séoul"],
      hl: [
        ["Drama filming locations with photo help", "드라마 촬영지, 사진 촬영 도움", "ドラマロケ地と撮影サポート", "韩剧取景地与拍照协助", "Localizaciones con ayuda para fotos", "Lieux de tournage avec aide photo"],
        ["Snow sledding and a warm café stop", "눈썰매·따뜻한 카페", "雪ぞりと温かいカフェ", "雪橇与暖饮咖啡厅", "Trineo en la nieve y café caliente", "Luge dans la neige et café chaud"],
        ["Halal or vegetarian meals on request", "할랄·채식 식사 요청 가능", "ハラル・ベジタリアン食に対応", "可安排清真或素食餐", "Comidas halal o vegetarianas bajo petición", "Repas halal ou végétariens sur demande"]
      ]
    },

    /* ---------- 2N3D ---------- */
    {
      id: "yongin_golf", theme: "golf", dur: ["2n3d"], markets: ["zh", "ja", "en", "me"], days: 3, nights: 2, price: 1290000,
      glangs: ["ZH", "JA", "EN", "KO"], notes: ["halal", "women", "van", "invoice"], palette: ["#24552E", "#6AA35A", "#E6F3DA"], motif: "leaf",
      name: ["Yongin Prestige CC Golf 2N3D", "용인 프레스티지 CC 골프 2박3일", "龍仁プレステージCCゴルフ 2泊3日", "龙仁Prestige CC高尔夫2晚3天", "Golf en Yongin Prestige CC 2N3D", "Golf à Yongin Prestige CC 2N3D"],
      tag: ["Caddie, van and hotel next to the course — 40 min from Gangnam", "캐디·밴·코스 옆 호텔, 강남에서 40분", "キャディ・バン・コース隣のホテル、江南から40分", "球童、专车与球场旁酒店，距江南40分钟", "Caddie, van y hotel junto al campo, a 40 min de Gangnam", "Caddie, van et hôtel au bord du parcours, à 40 min de Gangnam"],
      route: ["Seoul → Yongin CC → Seoul", "서울 → 용인 CC → 서울", "ソウル → 龍仁CC → ソウル", "首尔 → 龙仁CC → 首尔", "Seúl → Yongin CC → Seúl", "Séoul → Yongin CC → Séoul"],
      hl: [
        ["Two rounds with caddie and cart", "캐디·카트 포함 2라운드", "キャディ・カート付き2ラウンド", "含球童与球车两场", "Dos rondas con caddie y carro", "Deux parcours avec caddie et voiturette"],
        ["Private van from your hotel", "호텔에서 전용 밴", "ホテルから専用バン", "酒店专车接送", "Van privada desde tu hotel", "Van privée depuis votre hôtel"],
        ["Locker, rental clubs and shower", "락카·클럽 렌탈·샤워", "ロッカー・クラブレンタル・シャワー", "储物柜、球杆租赁与淋浴", "Taquilla, palos y ducha", "Casier, clubs et douche"]
      ]
    },
    {
      id: "medical_vip", theme: "medical", dur: ["2n3d"], markets: ["me", "zh", "en"], days: 3, nights: 2, price: 2350000,
      glangs: ["AR", "ZH", "EN", "KO"], notes: ["halal", "prayer", "interp", "women", "van", "invoice"], palette: ["#0E3B5C", "#3F7FA6", "#DCEDF7"], motif: "sign",
      name: ["Gangnam Executive Checkup & Dermatology VIP 2N3D", "강남 종합검진·피부과 VIP 2박3일", "江南総合健診＆皮膚科VIP 2泊3日", "江南综合体检与皮肤科VIP 2晚3天", "Chequeo ejecutivo y dermatología VIP en Gangnam 2N3D", "Bilan exécutif et dermatologie VIP à Gangnam 2N3D"],
      tag: ["Same-day results, medical interpreter and a halal-friendly VIP van", "당일 결과·의료 통역·할랄 친화 VIP 밴", "当日結果・医療通訳・ハラル対応VIPバン", "当日出结果、医疗翻译与清真友好VIP专车", "Resultados el mismo día, intérprete médico y van VIP halal-friendly", "Résultats le jour même, interprète médical et van VIP halal"],
      route: ["Seoul · Gangnam → Cheongdam → Hotel", "서울 · 강남 → 청담 → 호텔", "ソウル・江南 → 清潭 → ホテル", "首尔 · 江南 → 清潭 → 酒店", "Seúl · Gangnam → Cheongdam → hotel", "Séoul · Gangnam → Cheongdam → hôtel"],
      hl: [
        ["MRI, endoscopy and blood panel", "MRI·내시경·혈액검사", "MRI・内視鏡・血液検査", "MRI、内窥镜与血液检查", "RM, endoscopia y analítica", "IRM, endoscopie et bilan sanguin"],
        ["Dermatology and dental add-ons", "피부과·치과 추가 가능", "皮膚科・歯科の追加可", "可选皮肤科与牙科", "Dermatología y odontología opcionales", "Dermatologie et dentisterie en option"],
        ["Interpreter, report and aftercare call", "통역·리포트·사후관리 통화", "通訳・レポート・アフターケア電話", "翻译、报告与术后回访电话", "Intérprete, informe y llamada de seguimiento", "Interprète, rapport et appel de suivi"]
      ]
    },
    {
      id: "ru_medical", theme: "medical", dur: ["2n3d"], markets: ["ru"], days: 3, nights: 2, price: 1890000,
      glangs: ["RU", "EN", "KO"], notes: ["halal", "interp", "van", "invoice"], palette: ["#1B4A6B", "#4C86A8", "#DDEDF6"], motif: "pill",
      name: ["Seoul Medical & Beauty 2N3D for Russia/CIS", "러시아·CIS 서울 메디컬·뷰티 2박3일", "ロシア・CIS向け ソウル医療＆ビューティー 2泊3日", "面向俄罗斯／独联体的首尔医疗美容2晚3天", "Seúl médico y belleza 2N3D para Rusia/CEI", "Séoul médical et beauté 2N3D pour Russie/CEI"],
      tag: ["Checkup, dermatology or plastic consult with a Russian medical interpreter and VIP van", "검진·피부과·성형 상담을 러시아어 의료통역과 VIP 밴으로", "健診・皮膚科・整形カウンセリングをロシア語医療通訳とVIPバンで", "体检、皮肤科或整形咨询，配俄语医疗翻译与VIP专车", "Chequeo, dermatología o consulta de cirugía con intérprete médico ruso y van VIP", "Bilan, dermatologie ou consultation de chirurgie avec interprète médical russe et van VIP"],
      route: ["Seoul · Gangnam → Apgujeong → Hotel", "서울 · 강남 → 압구정 → 호텔", "ソウル・江南 → 狎鴎亭 → ホテル", "首尔 · 江南 → 狎鸥亭 → 酒店", "Seúl · Gangnam → Apgujeong → hotel", "Séoul · Gangnam → Apgujeong → hôtel"],
      hl: [
        ["Russian-speaking medical interpreter all day", "종일 러시아어 의료 통역", "終日ロシア語の医療通訳", "全程俄语医疗翻译", "Intérprete médico ruso todo el día", "Interprète médical russophone toute la journée"],
        ["Clinic shortlist with real prices", "실제 가격이 적힌 병원 후보 정리", "実際の価格付きクリニック候補", "附真实价格的医院候选清单", "Lista de clínicas con precios reales", "Liste de cliniques avec prix réels"],
        ["Airport VIP van and hotel escort", "공항 VIP 밴·호텔 에스코트", "空港VIPバンとホテルエスコート", "机场VIP专车与酒店陪同", "Van VIP en el aeropuerto y acompañamiento", "Van VIP à l'aéroport et accompagnement"]
      ]
    },
    {
      id: "temple_slow", theme: "culture", dur: ["2n3d"], markets: ["eu", "en"], days: 3, nights: 2, price: 640000,
      glangs: ["EN", "FR", "ES", "DE"], notes: ["veg", "van"], palette: ["#3A4A2A", "#7E9159", "#EDF1DC"], motif: "dome",
      name: ["Temple Stay & Slow Food 2N3D", "템플스테이·슬로푸드 2박3일", "テンプルステイ＆スローフード 2泊3日", "寺院寄宿与慢食2晚3天", "Temple stay y slow food 2N3D", "Temple stay et slow food 2N3D"],
      tag: ["Two nights in a mountain temple with a monk, then a slow-food village", "산사에서 스님과 2박, 이어서 슬로푸드 마을", "山中の寺で僧侶と2泊、続いてスローフードの村", "寺院随僧侣住两晚，再访慢食村落", "Dos noches en un templo con un monje y una aldea slow food", "Deux nuits dans un temple avec un moine, puis un village slow food"],
      route: ["Seoul → Wonju → Jecheon → Seoul", "서울 → 원주 → 제천 → 서울", "ソウル → 原州 → 堤川 → ソウル", "首尔 → 原州 → 堤川 → 首尔", "Seúl → Wonju → Jecheon → Seúl", "Séoul → Wonju → Jecheon → Séoul"],
      hl: [
        ["108 bows, tea and evening chanting", "108배·차담·저녁 예불", "108拝・茶談・夕勤", "108拜、茶谈与晚课", "108 postraciones, té y canto vespertino", "108 prosternations, thé et chant du soir"],
        ["Temple vegetarian meals from the garden", "사찰 채식, 텃밭 재료로", "寺の菜食、畑の野菜で", "寺院素斋，取菜园食材", "Comida vegetariana del huerto del templo", "Cuisine végétarienne du potager du temple"],
        ["Slow-food village and a market walk", "슬로푸드 마을·시장 산책", "スローフードの村と市場散策", "慢食村落与市场漫步", "Aldea slow food y paseo por el mercado", "Village slow food et balade au marché"]
      ]
    },
    {
      id: "mice_coex", theme: "mice", dur: ["2n3d"], markets: ["all"], days: 3, nights: 2, price: 890000,
      glangs: ["EN", "ZH", "JA", "AR", "RU", "KO"], notes: ["halal", "prayer", "van", "invoice"], palette: ["#1B2A55", "#4C5F9B", "#E2E7F6"], motif: "stage",
      name: ["COEX · KINTEX Conference & Seminar Ground 2N3D", "COEX·KINTEX 학회·세미나 그라운드 2박3일", "COEX・KINTEX 学会・セミナーグラウンド 2泊3日", "COEX·KINTEX学术会议与研讨会地接2晚3天", "Congresos y seminarios COEX · KINTEX 2N3D", "Congrès et séminaires COEX · KINTEX 2N3D"],
      tag: ["Venue transfers, badge desk, AV crew and a VAT invoice for delegations", "행사장 셔틀·배지 데스크·AV·부가세 계산서까지", "会場送迎・バッジデスク・AV・付加価値税請求書", "会场接送、注册台、视听团队与增值税发票", "Traslados, mostrador de acreditación, AV y factura con IVA", "Transferts, comptoir badge, AV et facture avec TVA"],
      route: ["Seoul · Samseong COEX → KINTEX → Hotel", "서울 · 삼성 COEX → 킨텍스 → 호텔", "ソウル・三成COEX → KINTEX → ホテル", "首尔 · 三成COEX → KINTEX → 酒店", "Seúl · Samseong COEX → KINTEX → hotel", "Séoul · Samseong COEX → KINTEX → hôtel"],
      hl: [
        ["Coach transfers and a dedicated desk", "단체 버스·전담 데스크", "団体バスと専任デスク", "团体巴士与专属服务台", "Autobuses y mostrador dedicado", "Bus et comptoir dédié"],
        ["AV, simultaneous interpretation booths", "AV·동시통역 부스", "AV・同時通訳ブース", "视听设备与同传间", "AV y cabinas de interpretación simultánea", "AV et cabines d'interprétation simultanée"],
        ["Delegation dinners and a halal menu", "단체 만찬·할랄 메뉴", "団体ディナーとハラルメニュー", "团体晚宴与清真菜单", "Cenas de delegación y menú halal", "Dîners de délégation et menu halal"]
      ]
    },
    {
      id: "inst_visit", theme: "inst", dur: ["2n3d"], markets: ["en", "me", "zh", "ru"], days: 3, nights: 2, price: 1150000,
      glangs: ["EN", "AR", "ZH", "RU", "KO"], notes: ["halal", "prayer", "van", "invoice"], palette: ["#22324F", "#5B7396", "#E4EBF5"], motif: "tower",
      name: ["Government · Smart City · Hospital Visit 2N3D", "기관방문: 정부·스마트시티·병원 2박3일", "視察：政府・スマートシティ・病院 2泊3日", "机构参访：政府、智慧城市与医院2晚3天", "Visitas institucionales: gobierno, smart city y hospital 2N3D", "Visites institutionnelles : État, smart city et hôpital 2N3D"],
      tag: ["Programme design, introductions and interpretation for official delegations", "공식 대표단을 위한 일정 설계·섭외·통역", "公式代表団向けの日程設計・アレンジ・通訳", "为官方代表团设计行程、联络与翻译", "Diseño de programa, contactos e interpretación para delegaciones oficiales", "Conception de programme, mises en relation et interprétation"],
      route: ["Seoul · Government Complex → Songdo → Hospital", "서울 · 정부서울청사 → 송도 → 병원", "ソウル・政府ソウル庁舎 → 松島 → 病院", "首尔 · 政府首尔厅舍 → 松岛 → 医院", "Seúl · Gobierno → Songdo → hospital", "Séoul · Gouvernement → Songdo → hôpital"],
      hl: [
        ["Smart-city and hospital briefings", "스마트시티·병원 브리핑", "スマートシティ・病院のブリーフィング", "智慧城市与医院说明会", "Sesiones sobre smart city y hospitales", "Briefings smart city et hôpitaux"],
        ["Interpreter and formal protocol support", "통역·공식 의전 지원", "通訳と公式プロトコル支援", "翻译与正式礼宾支持", "Intérprete y protocolo formal", "Interprète et protocole officiel"],
        ["MOU meeting room and materials", "MOU 회의실·자료 준비", "MOU会議室と資料準備", "MOU会议室与资料准备", "Sala para MOU y materiales", "Salle MOU et documents"]
      ]
    },
    {
      id: "school_camp", theme: "school", dur: ["2n3d", "nation"], markets: ["en", "zh", "ja", "sea"], days: 4, nights: 3, price: 690000,
      glangs: ["EN", "ZH", "JA", "KO"], notes: ["halal", "veg", "chaperone", "invoice"], palette: ["#3A3A7A", "#7373BC", "#E7E7FA"], motif: "stage",
      name: ["Youth & University K-Culture Camp 3N4D", "청소년·대학 K컬처 캠프 3박4일", "青少年・大学 Kカルチャーキャンプ 3泊4日", "青少年与大学K文化营3晚4天", "Campamento K-culture para jóvenes 3N4D", "Camp K-culture pour jeunes 3N4D"],
      tag: ["Per-student pricing, chaperone rooms and a safety plan for school groups", "학생 1인 요금·인솔자 객실·안전 계획까지", "生徒1人料金・引率者部屋・安全計画", "按学生计价，含带队教师房间与安全方案", "Precio por estudiante, habitaciones para acompañantes y plan de seguridad", "Tarif par élève, chambres pour accompagnateurs et plan de sécurité"],
      route: ["Seoul → Gyeongju → Seoul", "서울 → 경주 → 서울", "ソウル → 慶州 → ソウル", "首尔 → 庆州 → 首尔", "Seúl → Gyeongju → Seúl", "Séoul → Gyeongju → Séoul"],
      hl: [
        ["K-pop dance, hanbok and palace class", "K팝 댄스·한복·궁궐 체험 수업", "K-POPダンス・韓服・宮殿の体験授業", "K-Pop舞蹈、韩服与宫殿体验课", "Clases de baile K-pop, hanbok y palacio", "Cours de danse K-pop, hanbok et palais"],
        ["University campus visit and buddy meet-up", "대학 캠퍼스 방문·버디 만남", "大学キャンパス訪問とバディ交流", "大学校园访问与学伴交流", "Visita a la universidad y encuentro con buddies", "Visite d'université et rencontre de buddies"],
        ["Chaperone rooms, insurance and 24h staff", "인솔자실·보험·24시간 담당자", "引率者室・保険・24時間スタッフ", "带队房间、保险与24小时值班", "Habitaciones para acompañantes, seguro y staff 24h", "Chambres accompagnateurs, assurance et staff 24h"]
      ]
    },
    {
      id: "india_incentive", theme: "mice", dur: ["2n3d"], markets: ["in"], days: 3, nights: 2, price: 850000,
      glangs: ["EN", "HI", "KO"], notes: ["veg", "halal", "van", "invoice"], palette: ["#5A3A1E", "#B07A3C", "#F6E7CC"], motif: "dome",
      name: ["India Family & Corporate Incentive 2N3D", "인도 가족·기업 인센티브 2박3일", "インド家族＆企業インセンティブ 2泊3日", "印度家庭与企业奖励旅游2晚3天", "Incentivo familiar y corporativo para India 2N3D", "Incentive famille et entreprise pour l'Inde 2N3D"],
      tag: ["Pure-veg and Jain kitchens, Indian grocery stops and a group photo city tour", "순채식·자이나 식단, 인도 식료품 구매, 단체 사진 투어", "純菜食・ジャイナ食、インド食材店、団体フォトツアー", "纯素与耆那教餐食、印度食材采购与团体拍照游览", "Cocinas pure-veg y jain, compras indias y city tour fotográfico", "Cuisines pure-veg et jaïna, courses indiennes et city tour photo"],
      route: ["Seoul → Nami Island → Seoul · Jeju option", "서울 → 남이섬 → 서울 · 제주 옵션", "ソウル → 南怡島 → ソウル・済州オプション", "首尔 → 南怡岛 → 首尔 · 可选济州", "Seúl → Nami → Seúl, opción Jeju", "Séoul → Nami → Séoul, option Jeju"],
      hl: [
        ["Pure-veg / Jain meals every day", "매일 순채식·자이나 식사", "毎日純菜食・ジャイナ食", "每日纯素或耆那教餐食", "Comidas pure-veg o jain cada día", "Repas pure-veg ou jaïna chaque jour"],
        ["Samsung · Hyundai tech visit option", "삼성·현대 테크 방문 선택", "サムスン・ヒョンテク訪問オプション", "可选三星、现代科技参访", "Opción de visita tecnológica a Samsung y Hyundai", "Option visite tech Samsung et Hyundai"],
        ["Hindi/English coordinator and veg kitchen", "힌디·영어 코디네이터, 채식 주방", "ヒンディー語・英語コーディネーター、菜食キッチン", "印地语／英语协调员与素食厨房", "Coordinador en hindi e inglés y cocina vegetariana", "Coordinateur hindi et anglais, cuisine végétarienne"]
      ]
    },
    {
      id: "india_tech", theme: "inst", dur: ["2n3d"], markets: ["in"], days: 3, nights: 2, price: 980000,
      glangs: ["EN", "HI", "KO"], notes: ["veg", "van", "invoice"], palette: ["#1D3F55", "#4E8298", "#DDEDF3"], motif: "city",
      name: ["Samsung · Hyundai Tech & Smart City Visit 2N3D", "삼성·현대 테크·스마트시티 방문 2박3일", "サムスン・ヒョンデ テック＆スマートシティ視察 2泊3日", "三星、现代科技与智慧城市参访2晚3天", "Visita tech Samsung · Hyundai y smart city 2N3D", "Visite tech Samsung · Hyundai et smart city 2N3D"],
      tag: ["Factory lines, R&D briefing and Songdo smart city for Indian delegations", "공장 라인·R&D 브리핑·송도 스마트시티, 인도 대표단 전용", "工場ライン・R&Dブリーフィング・松島スマートシティ", "面向印度代表团的工厂线、研发说明与松岛智慧城市", "Líneas de fábrica, briefing de I+D y smart city de Songdo", "Lignes d'usine, briefing R&D et smart city de Songdo"],
      route: ["Seoul → Suwon → Songdo → Seoul", "서울 → 수원 → 송도 → 서울", "ソウル → 水原 → 松島 → ソウル", "首尔 → 水原 → 松岛 → 首尔", "Seúl → Suwon → Songdo → Seúl", "Séoul → Suwon → Songdo → Séoul"],
      hl: [
        ["Factory and innovation museum visit", "공장·혁신 박물관 방문", "工場とイノベーション博物館", "参观工厂与创新博物馆", "Visita a fábrica y museo de innovación", "Visite d'usine et musée de l'innovation"],
        ["R&D and procurement briefing", "R&D·구매 브리핑", "R&D・調達ブリーフィング", "研发与采购说明会", "Briefing de I+D y compras", "Briefing R&D et achats"],
        ["Songdo smart city and MOU room", "송도 스마트시티·MOU 회의실", "松島スマートシティとMOU会議室", "松岛智慧城市与MOU会议室", "Smart city de Songdo y sala MOU", "Smart city de Songdo et salle MOU"]
      ]
    },

    /* ---------- nationwide ---------- */
    {
      id: "grand6", theme: "culture", dur: ["nation"], markets: ["all"], days: 6, nights: 5, price: 1890000,
      glangs: ["EN", "ZH", "JA", "ES", "FR", "KO"], notes: ["halal", "veg", "van", "invoice"], palette: ["#1B2C55", "#546A9E", "#E3E9F7"], motif: "city",
      name: ["Korea Grand 6-Day: Seoul–Gyeongju–Busan–Jeju", "한국 그랜드 6일: 서울–경주–부산–제주", "韓国グランド6日：ソウル–慶州–釜山–済州", "韩国全景6日：首尔–庆州–釜山–济州", "Korea Grand 6 días: Seúl–Gyeongju–Busan–Jeju", "Korea Grand 6 jours : Séoul–Gyeongju–Busan–Jeju"],
      tag: ["The whole country in one loop — KTX, one domestic flight and a private van", "KTX·국내선 1회·전용 밴으로 나라 한 바퀴", "KTX・国内線1回・専用バンで国を一周", "KTX、一次国内航班与专车走遍全国", "Todo el país en un circuito: KTX, un vuelo interno y van privada", "Tout le pays en boucle : KTX, un vol intérieur et van privée"],
      route: ["Seoul → Gyeongju → Busan → Jeju → Seoul", "서울 → 경주 → 부산 → 제주 → 서울", "ソウル → 慶州 → 釜山 → 済州 → ソウル", "首尔 → 庆州 → 釜山 → 济州 → 首尔", "Seúl → Gyeongju → Busan → Jeju → Seúl", "Séoul → Gyeongju → Busan → Jeju → Séoul"],
      hl: [
        ["Palaces, hanok village and K-pop night", "궁궐·한옥마을·K팝 야경", "宮殿・韓屋村・K-POP夜景", "宫殿、韩屋村与K-Pop夜景", "Palacios, hanok y noche K-pop", "Palais, hanok et nuit K-pop"],
        ["Gyeongju and Busan with a local guide", "경주·부산 현지 가이드", "慶州・釜山は現地ガイド", "庆州与釜山由当地导游带领", "Gyeongju y Busan con guía local", "Gyeongju et Busan avec guide local"],
        ["Jeju UNESCO day and farewell dinner", "제주 유네스코 하루·환송 만찬", "済州ユネスコの1日と送別ディナー", "济州UNESCO一日与欢送晚宴", "Día UNESCO en Jeju y cena de despedida", "Journée UNESCO à Jeju et dîner d'adieu"]
      ]
    },
    {
      id: "heritage_seorak", theme: "trek", dur: ["nation"], markets: ["eu"], days: 6, nights: 5, price: 2150000,
      glangs: ["EN", "FR", "ES", "DE"], notes: ["veg", "van"], palette: ["#1C3D3A", "#4E8277", "#DDEEE8"], motif: "mountain",
      name: ["Boutique Heritage & Seoraksan Trek 6-Day", "부티크 헤리티지·설악산 트레킹 6일", "ブティック・ヘリテージ＆雪嶽山トレック6日", "精品遗产与雪岳山徒步6日", "Patrimonio boutique y trek de Seoraksan 6 días", "Patrimoine boutique et trek du Seoraksan 6 jours"],
      tag: ["Slow travel for European guests: hanok nights, temple food and mountain days", "유럽 여행자를 위한 슬로우 트래블: 한옥 숙박·사찰음식·산행", "欧州ゲスト向けスロートラベル：韓屋泊・精進料理・山歩き", "为欧洲旅客设计的慢游：韩屋住宿、寺院素斋与登山", "Viaje lento para europeos: noches en hanok, comida de templo y montaña", "Voyage lent pour Européens : nuits en hanok, cuisine de temple et montagne"],
      route: ["Seoul → Andong → Sokcho → Seoul", "서울 → 안동 → 속초 → 서울", "ソウル → 安東 → 束草 → ソウル", "首尔 → 安东 → 束草 → 首尔", "Seúl → Andong → Sokcho → Seúl", "Séoul → Andong → Sokcho → Séoul"],
      hl: [
        ["Two hanok nights and a temple stay", "한옥 2박·템플스테이 1박", "韓屋2泊とテンプルステイ1泊", "韩屋两晚与寺院寄宿一晚", "Dos noches en hanok y una en templo", "Deux nuits en hanok et une au temple"],
        ["Seoraksan Ulsanbawi with a guide", "설악산 울산바위 가이드 동행", "雪嶽山蔚山岩をガイドと", "雪岳山蔚山岩由向导带领", "Ulsanbawi de Seoraksan con guía", "Ulsanbawi du Seoraksan avec guide"],
        ["Andong soju and slow-food tasting", "안동소주·슬로푸드 시식", "安東焼酎とスローフード試食", "安东烧酒与慢食品尝", "Soju de Andong y degustación slow food", "Soju d'Andong et dégustation slow food"]
      ]
    },
    {
      id: "golf_trail", theme: "golf", dur: ["nation"], markets: ["ja", "zh", "en"], days: 4, nights: 3, price: 2600000,
      glangs: ["JA", "ZH", "EN", "KO"], notes: ["halal", "van", "invoice"], palette: ["#1F5533", "#5C9E63", "#E2F3DC"], motif: "leaf",
      name: ["Korea Golf Trail 4 Days: Seoul–Jeju", "한국 골프 트레일 4일: 서울–제주", "韓国ゴルフトレイル4日：ソウル–済州", "韩国高尔夫之旅4日：首尔–济州", "Ruta de golf por Corea 4 días: Seúl–Jeju", "Circuit golf Corée 4 jours : Séoul–Jeju"],
      tag: ["Three rounds, two cities, caddie and van the whole way", "3라운드·2도시, 전 일정 캐디·밴 포함", "3ラウンド・2都市、全行程キャディ・バン付き", "三场球、两座城市，全程含球童与专车", "Tres rondas, dos ciudades, caddie y van todo el viaje", "Trois parcours, deux villes, caddie et van tout le séjour"],
      route: ["Seoul → Yongin → Jeju → Seoul", "서울 → 용인 → 제주 → 서울", "ソウル → 龍仁 → 済州 → ソウル", "首尔 → 龙仁 → 济州 → 首尔", "Seúl → Yongin → Jeju → Seúl", "Séoul → Yongin → Jeju → Séoul"],
      hl: [
        ["Three rounds with caddie and cart", "캐디·카트 포함 3라운드", "キャディ・カート付き3ラウンド", "含球童与球车三场球", "Tres rondas con caddie y carro", "Trois parcours avec caddie et voiturette"],
        ["Domestic flight and 4-star hotels", "국내선·4성 호텔", "国内線と4つ星ホテル", "国内航班与四星酒店", "Vuelo interno y hoteles 4 estrellas", "Vol intérieur et hôtels 4 étoiles"],
        ["Club rental, locker and massage", "클럽 렌탈·락카·마사지", "クラブレンタル・ロッカー・マッサージ", "球杆租赁、储物柜与按摩", "Palos, taquilla y masaje", "Clubs, casier et massage"]
      ]
    },
    {
      id: "mice_incentive", theme: "mice", dur: ["nation"], markets: ["en", "zh", "ja", "me", "ru"], days: 4, nights: 3, price: 1390000,
      glangs: ["EN", "ZH", "JA", "AR", "RU", "KO"], notes: ["halal", "prayer", "van", "invoice"], palette: ["#2A2C60", "#5B5FA0", "#E5E6F7"], motif: "dome",
      name: ["Nationwide Incentive & Seminar 3N4D", "전국 인센티브·세미나 3박4일", "全国インセンティブ＆セミナー 3泊4日", "全国奖励旅游与研讨会3晚4天", "Incentivo y seminario nacional 3N4D", "Incentive et séminaire national 3N4D"],
      tag: ["Seoul seminar, Busan gala and a Jeju reward day for 30–300 guests", "서울 세미나·부산 갈라·제주 리워드, 30~300명 규모", "ソウルセミナー・釜山ガラ・済州リワード、30〜300名", "首尔研讨会、釜山晚宴与济州奖励日，30至300人", "Seminario en Seúl, gala en Busan y día premio en Jeju para 30–300 personas", "Séminaire à Séoul, gala à Busan et journée récompense à Jeju, 30–300 personnes"],
      route: ["Seoul → Busan → Jeju → Seoul", "서울 → 부산 → 제주 → 서울", "ソウル → 釜山 → 済州 → ソウル", "首尔 → 釜山 → 济州 → 首尔", "Seúl → Busan → Jeju → Seúl", "Séoul → Busan → Jeju → Séoul"],
      hl: [
        ["Meeting room, AV and gala dinner", "회의실·AV·갈라 디너", "会議室・AV・ガラディナー", "会议室、视听设备与晚宴", "Sala, AV y cena de gala", "Salle, AV et dîner de gala"],
        ["Team-building in hanbok or K-pop class", "한복·K팝 클래스 팀빌딩", "韓服・K-POPクラスのチームビルディング", "韩服或K-Pop课程团建", "Team building con hanbok o clase K-pop", "Team building hanbok ou cours K-pop"],
        ["One invoice, per-guest manifest", "계산서 1장·인원 명단 관리", "請求書1枚・参加者名簿管理", "一张发票与人数名单管理", "Una factura y lista de participantes", "Une facture et liste des participants"]
      ]
    }
  ];

  return { markets: markets, durs: durs, themes: themes, notes: notes, tours: tours };
})();
