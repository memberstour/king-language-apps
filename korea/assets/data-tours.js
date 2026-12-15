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

  /* ---------- detailed day-by-day itineraries: timing · activity · restaurant · hotel · transport ---------- */
  const ITIN = {

  /* ---------- 1. Seoul Royal Palace & DMZ Day ---------- */
  royal_dmz: {
    inc: ["van", "guide", "pickup", "adm", "lunch", "water"],
    exc: ["dinner", "tips", "personal"],
    days: [{
      c: ["Seoul · Gyeongbokgung → Bukchon → DMZ", "서울 · 경복궁 → 북촌 → DMZ", "ソウル・景福宮 → 北村 → DMZ", "首尔 · 景福宫 → 北村 → DMZ", "Seúl · Gyeongbokgung → Bukchon → DMZ", "Séoul · Gyeongbokgung → Bukchon → DMZ"],
      tr: "van",
      rows: [
        ["08:30", "pu", "Central Seoul hotel lobby (Myeongdong · City Hall)"],
        ["09:10", "gd", "Gyeongbokgung Palace 경복궁 · Gwanghwamun 광화문", 40],
        ["10:00", "sg", "Royal Guard Changing Ceremony 수문장 교대식", 30],
        ["10:40", "lk", "Bukchon Hanok Village 북촌한옥마을", 60],
        ["11:50", "cf", "Café Onion Anguk 어니언 안국 (hanok café)", 30],
        ["12:30", "lu", "Tosokchon Samgyetang 토속촌 삼계탕 (ginseng chicken · halal table on request)", 50],
        ["13:40", "mv", "Imjingak 임진각 (Jayu-ro)", 70],
        ["14:50", "sg", "Imjingak Peace Park 임진각 평화누리 · Freedom Bridge", 40],
        ["15:40", "gd", "3rd Tunnel 제3땅굴 · Dora Observatory 도라전망대", 90],
        ["17:10", "shop", "DMZ souvenir shop · Tongilchon 통일촌", 20],
        ["17:40", "dr", "Hotel (Myeongdong)", 70]
      ]
    }]
  },

  /* ---------- 2. Seongsu K-Beauty & Duty-Free Day ---------- */
  kbeauty_seongsu: {
    inc: ["van", "guide", "pickup", "booking", "lunch", "water"],
    exc: ["clinic", "tips", "personal"],
    days: [{
      c: ["Seoul · Seongsu → Cheongdam → Duty-free", "서울 · 성수 → 청담 → 시내면세점", "ソウル・聖水 → 清潭 → 市内免税店", "首尔 · 圣水 → 清潭 → 市内免税店", "Seúl · Seongsu → Cheongdam → duty-free", "Séoul · Seongsu → Cheongdam → détaxe"],
      tr: "van",
      rows: [
        ["09:30", "pu", "Hotel lobby (Gangnam · Myeongdong)"],
        ["10:00", "lk", "Seongsu-dong 성수동 (café & concept-store street)", 60],
        ["11:10", "ex", "Personal colour studio 퍼스널컬러 1:1 (Cheongdam 청담)", 60],
        ["12:20", "lu", "Café Onion Seongsu 어니언 성수 (brunch) · halal bakery box", 60],
        ["13:40", "med", "Oracle Dermatology 오라클피부과 청담 (3D skin scan + consult)", 60],
        ["15:00", "ex", "Jenny House 제니하우스 청담 (hair & make-up)", 80],
        ["16:40", "shop", "Lotte Duty Free 롯데면세점 명동", 80],
        ["18:10", "dr", "Hotel · airport duty-free counter 공항 인도장"]
      ]
    }]
  },

  /* ---------- 3. Halal Seoul & Hanok Private Day ---------- */
  halal_day: {
    inc: ["van", "guide", "pickup", "adm", "lunch", "halal", "water"],
    exc: ["dinner", "tips", "personal"],
    days: [{
      c: ["Seoul · Bukchon → Itaewon → Namsan", "서울 · 북촌 → 이태원 → 남산", "ソウル・北村 → 梨泰院 → 南山", "首尔 · 北村 → 梨泰院 → 南山", "Seúl · Bukchon → Itaewon → Namsan", "Séoul · Bukchon → Itaewon → Namsan"],
      tr: "van",
      rows: [
        ["09:00", "pu", "Hotel lobby (Myeongdong · Itaewon) — Arabic-speaking coordinator"],
        ["09:40", "lk", "Bukchon Hanok Village 북촌한옥마을", 60],
        ["10:50", "cf", "Hanok tea house 찻집 (female guide · no alcohol)", 40],
        ["12:00", "lu", "Makan Halal Korean Restaurant 마칸 (Itaewon · halal certified)", 70],
        ["13:20", "sg", "Seoul Central Mosque 이슬람중앙성원 (prayer room · wudu)", 40],
        ["14:20", "sg", "N Seoul Tower 남산서울타워 (observatory)", 60],
        ["15:40", "lk", "Namsan Dullegil 남산 둘레길 walk", 40],
        ["16:40", "cf", "Han River café 한강 (Banpo 반포)", 30],
        ["17:30", "dr", "Hotel (Myeongdong · Itaewon)"]
      ]
    }]
  },

  /* ---------- 4. Personal Colour · Hair · Skin Clinic Day ---------- */
  beauty_clinic: {
    inc: ["van", "guide", "pickup", "booking", "photo", "lunch", "water"],
    exc: ["clinic", "tips", "personal"],
    days: [{
      c: ["Seoul · Cheongdam → Apgujeong → Garosu-gil", "서울 · 청담 → 압구정 → 가로수길", "ソウル・清潭 → 狎鴎亭 → カロスキル", "首尔 · 清潭 → 狎鸥亭 → 林荫道", "Seúl · Cheongdam → Apgujeong → Garosu-gil", "Séoul · Cheongdam → Apgujeong → Garosu-gil"],
      tr: "van",
      rows: [
        ["09:30", "pu", "Hotel lobby (Gangnam · Myeongdong)"],
        ["10:00", "med", "Oracle Dermatology 오라클피부과 청담 (board-certified dermatologist)", 80],
        ["11:40", "ex", "Cheongdam beauty studio 청담 뷰티 스튜디오 (before/after shoot)", 100],
        ["13:20", "lu", "Jungsik 정식당 (Cheongdam · Korean course, reservation)", 70],
        ["14:50", "ex", "Apgujeong hair & styling 압구정 헤어 (Jenny House)", 80],
        ["16:20", "cf", "Garosu-gil 가로수길 café street", 40],
        ["17:20", "shop", "Garosu-gil · Sinsa-dong 신사동 shopping", 60],
        ["18:30", "dr", "Hotel (Gangnam)"]
      ]
    }]
  },

  /* ---------- 5. Bukhansan Ridge Trekking Day ---------- */
  bukhansan_day: {
    inc: ["van", "guide", "pickup", "gear", "lunch", "water"],
    exc: ["dinner", "tips", "personal", "insurance"],
    days: [{
      c: ["Seoul · Bukhansan National Park", "서울 · 북한산국립공원", "ソウル・北漢山国立公園", "首尔 · 北汉山国立公园", "Seúl · Parque Nacional de Bukhansan", "Séoul · Parc national de Bukhansan"],
      tr: "van",
      rows: [
        ["07:30", "pu", "Hotel lobby (Myeongdong) — gear check"],
        ["08:20", "ar", "Bukhansan National Park 북한산국립공원 · Bukhansanseong 북한산성 탐방지원센터"],
        ["08:40", "tk", "Bukhansanseong trail 북한산성 코스 (guide briefing · poles)", 1.5],
        ["10:10", "tk", "Baegundae peak 백운대 (836 m) — optional for strong hikers", 2],
        ["12:30", "lu", "Daeseongmun 대성문 shelter (Korean dosirak 도시락 · hot tea)", 40],
        ["13:30", "tk", "Descent via Daedongmun 대동문", 1.5],
        ["15:30", "cf", "Bukhansan café (sanchae tea · herbal)", 30],
        ["16:20", "dr", "Hotel (Myeongdong)"]
      ]
    }]
  },

  /* ---------- 6. Seoul City & DMZ Day with Russian Guide ---------- */
  dmz_ru: {
    inc: ["van", "guide", "pickup", "adm", "lunch", "water"],
    exc: ["dinner", "tips", "personal"],
    days: [{
      c: ["Seoul · City Hall → Gwanghwamun → DMZ", "서울 · 시청 → 광화문 → DMZ", "ソウル・市庁 → 光化門 → DMZ", "首尔 · 市厅 → 光化门 → DMZ", "Seúl · City Hall → Gwanghwamun → DMZ", "Séoul · City Hall → Gwanghwamun → DMZ"],
      tr: "van",
      rows: [
        ["08:30", "pu", "Hotel lobby (Myeongdong · City Hall)"],
        ["09:00", "gd", "Gwanghwamun Square 광화문광장 · Gyeongbokgung 경복궁", 60],
        ["10:10", "gd", "Gwangjang Market 광장시장 (history of the market)", 40],
        ["11:00", "lu", "Gwangjang Market 광장시장 (bindaetteok 빈대떡 · mayak gimbap)", 50],
        ["12:00", "mv", "Imjingak 임진각 (Jayu-ro)", 70],
        ["13:10", "gd", "3rd Tunnel 제3땅굴 · Dora Observatory 도라전망대", 90],
        ["14:50", "sg", "N Seoul Tower 남산서울타워 (observatory)", 60],
        ["16:10", "cf", "Myeongdong 명동 café", 25],
        ["17:00", "dr", "Hotel (Myeongdong)"]
      ]
    }]
  },

  /* ---------- 7. K-Pop & Duty-Free Shopping Day ---------- */
  kpop_day: {
    inc: ["van", "guide", "pickup", "lunch", "water"],
    exc: ["dinner", "tips", "personal"],
    days: [{
      c: ["Seoul · Yongsan → Gangnam → Myeongdong", "서울 · 용산 → 강남 → 명동", "ソウル・龍山 → 江南 → 明洞", "首尔 · 龙山 → 江南 → 明洞", "Seúl · Yongsan → Gangnam → Myeongdong", "Séoul · Yongsan → Gangnam → Myeongdong"],
      tr: "van",
      rows: [
        ["09:30", "pu", "Hotel lobby (Myeongdong · Hongdae)"],
        ["10:00", "lk", "HYBE HQ 하이브 사옥 (Yongsan 용산)", 40],
        ["10:50", "shop", "HYBE Insight · pop-up stores 팝업스토어", 60],
        ["12:00", "lu", "Saemaeul Sikdang 새마을식당 (Gangnam · halal/veg box on request)", 70],
        ["13:30", "ex", "1MILLION Dance Studio 원밀리언 (Gangnam · K-pop class)", 60],
        ["15:00", "sg", "Starfield Library 별마당도서관 · COEX 코엑스", 50],
        ["16:10", "shop", "Myeongdong 명동 (cosmetics · duty-free)", 80],
        ["17:40", "cf", "Myeongdong Kyoja 명동교자 (kalguksu 칼국수 · snack)", 30],
        ["18:40", "dr", "Hotel (Myeongdong)"]
      ]
    }]
  },


  /* ---------- 8. Gyeongju & Busan KTX Culture 1N2D ---------- */
  gyeongju_ktx: {
    inc: ["van", "guide", "pickup", "adm", "lunch", "dinner", "hotel", "ktx", "water"],
    exc: ["tips", "personal", "insurance"],
    days: [
      {
        c: ["Seoul → Gyeongju → Busan", "서울 → 경주 → 부산", "ソウル → 慶州 → 釜山", "首尔 → 庆州 → 釜山", "Seúl → Gyeongju → Busan", "Séoul → Gyeongju → Busan"],
        tr: "van_ktx", h: "Shilla Stay Haeundae (4★) · Busan", rm: "twin",
        rows: [
          ["07:20", "pu", "Hotel lobby (Myeongdong) → Seoul Station 서울역"],
          ["07:50", "tn", "KTX 101 Seoul Station 서울역 → Singyeongju 신경주 (2 h 10)"],
          ["10:10", "mv", "Bulguksa 불국사", 40],
          ["10:50", "sg", "Bulguksa Temple 불국사 (UNESCO)", 80],
          ["12:20", "sg", "Seokguram Grotto 석굴암", 50],
          ["13:20", "lu", "Todam Ssambap 토담쌈밥 (Gyeongju ssambap table)", 60],
          ["14:30", "sg", "Daereungwon 대릉원 · Cheomseongdae 첨성대", 80],
          ["16:00", "cf", "Hwangnam Bread 황남빵 (since 1939) & café", 30],
          ["16:40", "tn", "KTX 205 Singyeongju 신경주 → Busan 부산 (35 min)"],
          ["18:00", "ck", "Shilla Stay Haeundae 신라스테이 해운대"],
          ["19:10", "dn", "Haeundae Market 해운대시장 (charcoal eel · seafood)", 80],
          ["20:40", "lk", "Gwangalli Beach 광안리 (Gwangan Bridge night view)", 50]
        ]
      },
      {
        c: ["Busan → Seoul", "부산 → 서울", "釜山 → ソウル", "釜山 → 首尔", "Busan → Seúl", "Busan → Séoul"],
        tr: "van_ktx",
        rows: [
          ["08:00", "bf", "Shilla Stay Haeundae — breakfast buffet", 45],
          ["09:00", "sg", "Gamcheon Culture Village 감천문화마을", 80],
          ["10:40", "lk", "Songdo Skywalk 송도구름산책로", 40],
          ["11:40", "lu", "Jagalchi Market 자갈치시장 (raw fish · seafood stew)", 70],
          ["13:00", "shop", "BIFF Square · Gukje Market 국제시장", 40],
          ["14:00", "tn", "KTX 128 Busan 부산역 → Seoul 서울역 (2 h 40)"],
          ["16:50", "dr", "Seoul Station → hotel (Myeongdong)"],
          ["17:10", "end", "Hotel (Myeongdong)"]
        ]
      }
    ]
  },

  /* ---------- 9. Seoraksan Guided Trekking 1N2D ---------- */
  seorak_trek: {
    inc: ["van", "guide", "pickup", "gear", "lunch", "hotel", "water"],
    exc: ["dinner", "tips", "personal", "insurance"],
    days: [
      {
        c: ["Seoul → Sokcho → Seoraksan", "서울 → 속초 → 설악산", "ソウル → 束草 → 雪嶽山", "首尔 → 束草 → 雪岳山", "Seúl → Sokcho → Seoraksan", "Séoul → Sokcho → Seoraksan"],
        tr: "van", h: "Kensington Hotel Seorak (4★) · Sokcho", rm: "twin",
        rows: [
          ["07:00", "pu", "Hotel lobby (Myeongdong) — gear check & poles"],
          ["09:30", "ar", "Seoraksan National Park 설악산국립공원 · Sogongwon 소공원"],
          ["10:00", "tk", "Ulsanbawi 코스 (울산바위 873 m · 808 steps)", 3],
          ["13:00", "lu", "Sogongwon 산채비빔밥 (wild-vegetable bibimbap)", 50],
          ["14:20", "tk", "Biseondae 비선대 valley walk", 1.5],
          ["16:20", "ck", "Kensington Hotel Seorak 켄싱턴호텔 설악"],
          ["17:10", "lk", "Sokcho Beach 속초해변", 40],
          ["18:30", "dn", "Sokcho Tourist Fish Market 속초관광수산시장 (dakgangjeong · hongeo)", 80]
        ]
      },
      {
        c: ["Seoraksan → Seoul", "설악산 → 서울", "雪嶽山 → ソウル", "雪岳山 → 首尔", "Seoraksan → Seúl", "Seoraksan → Séoul"],
        tr: "van",
        rows: [
          ["07:30", "bf", "Kensington Hotel Seorak — buffet", 45],
          ["08:40", "ar", "Gwongeumseong 권금성 (cable car 케이블카)"],
          ["09:10", "sg", "Gwongeumseong Fortress 권금성 (1,000 m ridge view)", 90],
          ["11:10", "lu", "Sokcho Cheongho Sundubu 청호순두부 (soft-tofu stew)", 60],
          ["12:30", "mv", "Seoul 서울", 180],
          ["15:40", "dr", "Hotel (Myeongdong)"],
          ["16:00", "end", "Hotel (Myeongdong)"]
        ]
      }
    ]
  },

  /* ---------- 10. Halal Family Seoul & Everland 1N2D ---------- */
  halal_family: {
    inc: ["van", "guide", "pickup", "adm", "lunch", "dinner", "bf", "hotel", "halal", "water"],
    exc: ["tips", "personal", "insurance"],
    days: [
      {
        c: ["Seoul · Gyeongbokgung → Bukchon → Han River", "서울 · 경복궁 → 북촌 → 한강", "ソウル・景福宮 → 北村 → 漢江", "首尔 · 景福宫 → 北村 → 汉江", "Seúl · Gyeongbokgung → Bukchon → Han", "Séoul · Gyeongbokgung → Bukchon → Han"],
        tr: "van", h: "Lotte Hotel Seoul (5★) · family twin", rm: "family",
        rows: [
          ["09:00", "pu", "Hotel lobby (Myeongdong · Itaewon) — child seats in the van"],
          ["09:50", "gd", "Gyeongbokgung Palace 경복궁 (10:00 guard ceremony)", 90],
          ["11:30", "ex", "Bukchon 북촌 family hanbok 한복 photo walk", 60],
          ["12:50", "lu", "Makan Halal Korean Restaurant 마칸 (Itaewon · halal certified)", 70],
          ["14:10", "sg", "Seoul Central Mosque 이슬람중앙성원 (prayer room)", 30],
          ["15:00", "lk", "Han River Park 한강공원 (family rest point · stroller route)", 60],
          ["16:30", "ck", "Lotte Hotel Seoul 롯데호텔 서울"],
          ["18:00", "dn", "Lotte Hotel Seoul — La Seine 라세느 buffet (halal menu on request)", 90]
        ]
      },
      {
        c: ["Seoul → Yongin Everland → Seoul", "서울 → 용인 에버랜드 → 서울", "ソウル → 龍仁エバーランド → ソウル", "首尔 → 龙仁爱宝乐园 → 首尔", "Seúl → Everland (Yongin) → Seúl", "Séoul → Everland (Yongin) → Séoul"],
        tr: "van",
        rows: [
          ["08:00", "bf", "Lotte Hotel Seoul — La Seine buffet", 50],
          ["09:00", "mv", "Everland 에버랜드 (Yongin)", 60],
          ["10:00", "ex", "Everland 에버랜드 (theme park · 5 h)", 5],
          ["12:30", "lu", "Everland — halal-certified lunch box (기도실 nearby)", 50],
          ["17:10", "mv", "Seoul 서울", 60],
          ["18:20", "dn", "Kampungku 캄풍쿠 (Itaewon · halal Malaysian-Korean)", 70],
          ["19:40", "dr", "Hotel · Incheon airport"],
          ["20:00", "end", "Hotel (Myeongdong · Itaewon)"]
        ]
      }
    ]
  },

  /* ---------- 11. Jeju UNESCO & Hallasan 2N3D ---------- */
  jeju_unesco: {
    inc: ["van", "guide", "flight", "adm", "lunch", "hotel", "water"],
    exc: ["dinner", "tips", "personal", "insurance"],
    days: [
      {
        c: ["Seoul → Jeju · Seongsan", "서울 → 제주 · 성산", "ソウル → 済州・城山", "首尔 → 济州 · 城山", "Seúl → Jeju · Seongsan", "Séoul → Jeju · Seongsan"],
        tr: "van_flight", h: "Maison Glad Jeju (5★) · Jeju City", rm: "twin",
        rows: [
          ["08:00", "pu", "Hotel lobby (Seoul) → Gimpo Airport 김포공항"],
          ["09:20", "fl", "KE1201 GMP 김포 → CJU 제주"],
          ["10:40", "ar", "Jeju International Airport 제주국제공항 (private van meet)"],
          ["11:30", "lu", "Jamae Guksu 자매국수 (gogi-guksu 고기국수 · since 1992)", 50],
          ["12:40", "sg", "Seongsan Ilchulbong 성산일출봉 (UNESCO)", 100],
          ["14:30", "ex", "Haenyeo diver show 해녀 공연 (Seongsan)", 40],
          ["15:20", "lk", "Seopjikoji 섭지코지 (drama spot)", 50],
          ["16:40", "ck", "Maison Glad Jeju 메종글래드 제주"],
          ["18:30", "dn", "Heukdwaeji Street 흑돼지거리 (black pork BBQ)", 90]
        ]
      },
      {
        c: ["Jeju · Manjanggul → Hallasan → Seogwipo", "제주 · 만장굴 → 한라산 → 서귀포", "済州・万丈窟 → 漢拏山 → 西帰浦", "济州 · 万丈窟 → 汉拿山 → 西归浦", "Jeju · Manjanggul → Hallasan → Seogwipo", "Jeju · Manjanggul → Hallasan → Seogwipo"],
        tr: "van", h: "Maison Glad Jeju (5★) · Jeju City", rm: "twin",
        rows: [
          ["07:30", "bf", "Maison Glad Jeju — buffet", 45],
          ["09:00", "sg", "Manjanggul Lava Tube 만장굴 (UNESCO)", 70],
          ["10:40", "sg", "Bijarim Forest 비자림 (800-year nutmeg trees)", 60],
          ["12:00", "lu", "Dongmun Market 동문시장 (seafood · tangerine juice)", 60],
          ["13:30", "tk", "Hallasan 한라산 — Eorimok 어리목 or Yeongsil 영실", 2.5],
          ["16:30", "cf", "Tangerine farm café 감귤 카페", 30],
          ["17:30", "sg", "Cheonjiyeon Waterfall 천지연폭포", 50],
          ["19:00", "dn", "Haenyeo's House 해녀의집 (Seogwipo seafood table)", 80]
        ]
      },
      {
        c: ["Jeju · Seogwipo → Seoul", "제주 · 서귀포 → 서울", "済州・西帰浦 → ソウル", "济州 · 西归浦 → 首尔", "Jeju · Seogwipo → Seúl", "Jeju · Seogwipo → Séoul"],
        tr: "van_flight",
        rows: [
          ["07:30", "bf", "Maison Glad Jeju — buffet", 45],
          ["08:30", "co", "Maison Glad Jeju"],
          ["09:00", "sg", "Yongmeori Coast 용머리해안 (volcanic tuff)", 60],
          ["10:20", "sg", "O'sulloc Tea Museum 오설록 티뮤지엄", 60],
          ["11:40", "lu", "Dongmun Market 동문시장 (street food · tangerine)", 60],
          ["13:00", "fl", "CJU 제주 → GMP 김포"],
          ["14:30", "dr", "Seoul hotel · Incheon airport"],
          ["14:50", "end", "Seoul"]
        ]
      }
    ]
  },

  /* ---------- 12. Jeju Luxury Golf & Resort 2N3D ---------- */
  jeju_golf: {
    inc: ["van", "guide", "flight", "golf", "hotel", "bf", "water"],
    exc: ["lunch", "dinner", "tips", "personal", "single"],
    days: [
      {
        c: ["Seoul → Jeju · Ora CC", "서울 → 제주 · 오라CC", "ソウル → 済州・オラCC", "首尔 → 济州 · 吾罗CC", "Seúl → Jeju · Ora CC", "Séoul → Jeju · Ora CC"],
        tr: "van_flight", h: "Grand Hyatt Jeju (5★) · ocean view", rm: "twin",
        rows: [
          ["07:40", "pu", "Hotel lobby (Seoul) → Gimpo Airport 김포공항 (club shipping)"],
          ["09:00", "fl", "KE1201 GMP 김포 → CJU 제주"],
          ["10:20", "ar", "Ora Country Club 오라CC (Jeju City)"],
          ["10:50", "golf", "Ora Country Club 오라CC (18 holes · caddie & cart)", 4.5],
          ["15:40", "lu", "Ora CC clubhouse 오라CC 클럽하우스", 60],
          ["17:00", "ck", "Grand Hyatt Jeju 그랜드하얏트 제주"],
          ["18:40", "dn", "Heukdwaeji Street 흑돼지거리 (black pork BBQ)", 90]
        ]
      },
      {
        c: ["Jeju · Blackstone GC → Jungmun", "제주 · 블랙스톤GC → 중문", "済州・ブラックストーンGC → 中文", "济州 · 黑石GC → 中文", "Jeju · Blackstone GC → Jungmun", "Jeju · Blackstone GC → Jungmun"],
        tr: "van", h: "Grand Hyatt Jeju (5★) · ocean view", rm: "twin",
        rows: [
          ["06:30", "bf", "Grand Hyatt Jeju — buffet", 45],
          ["08:00", "golf", "Blackstone Golf Club 블랙스톤 제주 (18 holes)", 5],
          ["13:20", "lu", "Blackstone clubhouse 블랙스톤 클럽하우스", 60],
          ["15:00", "spa", "Grand Hyatt Jeju — spa & infinity pool", 100],
          ["17:30", "lk", "Jungmun beach 중문해변", 40],
          ["19:00", "dn", "Jungmun: Haenyeo's House 해녀의집 (seafood table)", 80]
        ]
      },
      {
        c: ["Jeju · Jungmun → Seoul", "제주 · 중문 → 서울", "済州・中文 → ソウル", "济州 · 中文 → 首尔", "Jeju · Jungmun → Seúl", "Jeju · Jungmun → Séoul"],
        tr: "van_flight",
        rows: [
          ["07:30", "bf", "Grand Hyatt Jeju — buffet", 45],
          ["08:40", "sg", "Jusangjeolli Cliff 대포주상절리", 50],
          ["10:00", "shop", "Jeju duty-free 제주공항 면세점", 50],
          ["11:30", "lu", "Jamae Guksu 자매국수 (gogi-guksu)", 50],
          ["13:00", "fl", "CJU 제주 → GMP 김포"],
          ["14:30", "dr", "Seoul hotel · Incheon airport"],
          ["14:50", "end", "Seoul"]
        ]
      }
    ]
  },

  /* ---------- 13. Jeju Wellness & Medical Retreat 2N3D ---------- */
  jeju_medical: {
    inc: ["van", "guide", "flight", "interp", "booking", "hotel", "bf", "halal", "water"],
    exc: ["clinic", "dinner", "tips", "personal"],
    days: [
      {
        c: ["Seoul → Jeju · Halla Hospital", "서울 → 제주 · 한라병원", "ソウル → 済州・ハラ病院", "首尔 → 济州 · 汉拿医院", "Seúl → Jeju · Halla Hospital", "Séoul → Jeju · Halla Hospital"],
        tr: "van_flight", h: "Parnas Jeju (5★) · ocean view", rm: "twin",
        rows: [
          ["08:00", "pu", "Hotel lobby (Seoul) → Gimpo Airport 김포공항"],
          ["09:20", "fl", "KE1201 GMP 김포 → CJU 제주"],
          ["10:40", "ar", "Jeju Halla General Hospital 제주한라병원 (health screening centre)"],
          ["11:20", "med", "Halla Hospital 제주한라병원 — registration & pre-consult", 120],
          ["13:30", "lu", "Jeju Halal Kitchen (halal certified · Seogwipo)", 60],
          ["15:00", "ck", "Parnas Jeju 파르나스 제주"],
          ["16:00", "sg", "Daepo Jusangjeolli Cliff 대포주상절리", 60],
          ["18:00", "dn", "Parnas Jeju — halal set menu", 80]
        ]
      },
      {
        c: ["Jeju · checkup → spa", "제주 · 건강검진 → 스파", "済州・健診 → スパ", "济州 · 体检 → 水疗", "Jeju · chequeo → spa", "Jeju · bilan → spa"],
        tr: "van", h: "Parnas Jeju (5★) · ocean view", rm: "twin",
        rows: [
          ["06:50", "bf", "Fasting for the blood test (water only)", 20],
          ["08:00", "med", "Halla Hospital 제주한라병원 — MRI · endoscopy · blood panel", 240],
          ["12:30", "lu", "Hospital recovery meal — halal box", 60],
          ["14:00", "spa", "Parnas Jeju — thalasso spa", 120],
          ["16:40", "lk", "Oedolgae 외돌개 coastal walk", 50],
          ["19:00", "dn", "Jeju Halal Kitchen (halal certified)", 80]
        ]
      },
      {
        c: ["Jeju · results → Seoul", "제주 · 결과 상담 → 서울", "済州・結果説明 → ソウル", "济州 · 结果说明 → 首尔", "Jeju · resultados → Seúl", "Jeju · résultats → Séoul"],
        tr: "van_flight",
        rows: [
          ["07:30", "bf", "Parnas Jeju — buffet", 45],
          ["09:00", "med", "Halla Hospital 제주한라병원 — result consult with medical interpreter", 90],
          ["10:40", "sg", "Cheonjiyeon Waterfall 천지연폭포", 50],
          ["12:00", "lu", "Dongmun Market 동문시장 (halal counters)", 60],
          ["13:40", "fl", "CJU 제주 → GMP 김포"],
          ["15:10", "dr", "Seoul hotel · Incheon airport"],
          ["15:30", "end", "Seoul"]
        ]
      }
    ]
  },

  /* ---------- 14. Winter Snow & K-Drama: Jeju + Nami 2N3D ---------- */
  jeju_snow: {
    inc: ["van", "guide", "flight", "adm", "lunch", "hotel", "bf", "water"],
    exc: ["dinner", "tips", "personal", "insurance"],
    days: [
      {
        c: ["Seoul → Jeju · snow day", "서울 → 제주 · 눈놀이", "ソウル → 済州・雪遊び", "首尔 → 济州 · 玩雪", "Seúl → Jeju · día de nieve", "Séoul → Jeju · journée neige"],
        tr: "van_flight", h: "Shilla Jeju (5★) · Seogwipo", rm: "twin",
        rows: [
          ["08:20", "pu", "Hotel lobby (Seoul) → Gimpo Airport 김포공항"],
          ["09:40", "fl", "KE1201 GMP 김포 → CJU 제주"],
          ["11:00", "ar", "Jeju International Airport 제주국제공항"],
          ["11:40", "lu", "Jamae Guksu 자매국수 (gogi-guksu)", 50],
          ["12:50", "tk", "Eoseungsaengak 어승생악 snow trail (Hallasan foothill)", 1.5],
          ["14:20", "ex", "Sledding 눈썰매 (1100 Highland 습지원)", 60],
          ["15:40", "lk", "Saryeoni Forest 사려니숲길", 60],
          ["17:10", "ck", "Shilla Jeju 신라호텔 제주"],
          ["19:00", "dn", "Seogwipo Heukdwaeji 흑돼지 BBQ", 90]
        ]
      },
      {
        c: ["Jeju → Seoul · Nami Island", "제주 → 서울 · 남이섬", "済州 → ソウル・南怡島", "济州 → 首尔 · 南怡岛", "Jeju → Seúl · Nami", "Jeju → Séoul · Nami"],
        tr: "van_flight", h: "Nine Tree Premier Hotel Myeongdong II (4★)", rm: "twin",
        rows: [
          ["07:00", "bf", "Shilla Jeju — buffet", 45],
          ["08:30", "fl", "CJU 제주 → GMP 김포"],
          ["10:00", "mv", "Gapyeong 남이섬", 70],
          ["11:10", "sg", "Nami Island 남이섬 (Metasequoia lane 메타세쿼이아길)", 120],
          ["13:10", "lu", "Nami Island — dakgalbi 닭갈비 & buckwheat noodles", 60],
          ["14:30", "sg", "Petite France 쁘띠프랑스 (drama set)", 80],
          ["16:00", "cf", "Gapyeong riverside café 북한강 카페", 40],
          ["17:40", "ck", "Nine Tree Premier Hotel Myeongdong II 나인트리 프리미어 명동Ⅱ"],
          ["19:00", "dn", "Myeongdong Kyoja 명동교자 · street food", 80]
        ]
      },
      {
        c: ["Seoul · palaces → departure", "서울 · 궁궐 → 출국", "ソウル・宮殿 → 出国", "首尔 · 宫殿 → 出境", "Seúl · palacios → salida", "Séoul · palais → départ"],
        tr: "van",
        rows: [
          ["08:00", "bf", "Nine Tree Premier Myeongdong II — buffet", 45],
          ["09:00", "gd", "Gyeongbokgung 경복궁 · Bukchon 북촌", 150],
          ["11:40", "lu", "Tosokchon Samgyetang 토속촌 (halal table on request)", 60],
          ["13:00", "shop", "Myeongdong 명동 shopping · duty-free", 90],
          ["14:40", "dr", "Incheon airport 인천공항"],
          ["15:10", "end", "Incheon airport"]
        ]
      }
    ]
  },


  /* ---------- 15. Yongin Prestige CC Golf 2N3D ---------- */
  yongin_golf: {
    inc: ["van", "guide", "golf", "hotel", "bf", "water"],
    exc: ["lunch", "dinner", "tips", "personal", "single"],
    days: [
      {
        c: ["Incheon → Yongin", "인천 → 용인", "仁川 → 龍仁", "仁川 → 龙仁", "Incheon → Yongin", "Incheon → Yongin"],
        tr: "van", h: "Ramada Yongin Hotel (4★)", rm: "twin",
        rows: [
          ["10:00", "pu", "Incheon Airport 인천공항 arrivals hall (name sign)"],
          ["11:10", "mv", "Yongin 용인", 70],
          ["12:20", "lu", "Bongpiyang 봉피양 (Bundang-style bulgogi · halal table on request)", 60],
          ["13:40", "ex", "88 CC 용인88CC driving range (practice · club fitting)", 90],
          ["15:40", "ck", "Ramada Yongin Hotel 라마다 용인호텔"],
          ["18:00", "dn", "Yongin Hanwoo 마을 (Korean beef BBQ)", 90]
        ]
      },
      {
        c: ["Yongin · 88 CC round", "용인 · 88CC 라운드", "龍仁・88CCラウンド", "龙仁 · 88CC球局", "Yongin · ronda en 88 CC", "Yongin · parcours 88 CC"],
        tr: "van", h: "Ramada Yongin Hotel (4★)", rm: "twin",
        rows: [
          ["06:30", "bf", "Ramada Yongin — buffet", 45],
          ["08:00", "golf", "88 Country Club 용인88CC (18 holes · caddie & cart)", 5],
          ["13:30", "lu", "88 CC clubhouse 클럽하우스", 60],
          ["15:30", "spa", "Ramada Yongin — massage & sauna", 80],
          ["18:30", "dn", "Gwanggyo Lake Park 광교호수공원 dining", 90]
        ]
      },
      {
        c: ["Yongin · Prestige CC → Incheon", "용인 · 프레스티지CC → 인천", "龍仁・プレステージCC → 仁川", "龙仁 · Prestige CC → 仁川", "Yongin · Prestige CC → Incheon", "Yongin · Prestige CC → Incheon"],
        tr: "van",
        rows: [
          ["06:40", "bf", "Ramada Yongin — buffet", 45],
          ["08:00", "golf", "Prestige Country Club 프레스티지CC (18 holes)", 4.5],
          ["13:00", "lu", "Prestige CC clubhouse 클럽하우스", 50],
          ["14:20", "mv", "Incheon Airport 인천공항", 90],
          ["16:00", "fl", "ICN 인천 출국"],
          ["16:20", "end", "Incheon Airport"]
        ]
      }
    ]
  },

  /* ---------- 16. Gangnam Executive Checkup & Dermatology VIP 2N3D ---------- */
  medical_vip: {
    inc: ["van", "guide", "interp", "booking", "hotel", "bf", "halal", "water"],
    exc: ["clinic", "lunch", "dinner", "tips", "personal"],
    days: [
      {
        c: ["Incheon → Gangnam · pre-consult", "인천 → 강남 · 사전 상담", "仁川 → 江南・事前カウンセリング", "仁川 → 江南 · 预诊", "Incheon → Gangnam · preconsulta", "Incheon → Gangnam · pré-consultation"],
        tr: "van", h: "InterContinental Seoul COEX (5★) · club room", rm: "suite",
        rows: [
          ["13:00", "pu", "Incheon Airport 인천공항 (VIP van · fast-track escort)"],
          ["14:20", "ck", "InterContinental Seoul COEX 인터컨티넨탈 서울 코엑스"],
          ["15:30", "med", "Gangnam Severance Hospital 강남세브란스병원 — pre-consult", 90],
          ["17:20", "cf", "Gangnam 강남 café", 30],
          ["19:00", "dn", "Jungsik 정식당 (Korean fine dining · reservation)", 100]
        ]
      },
      {
        c: ["Gangnam · full checkup → Cheongdam", "강남 · 종합검진 → 청담", "江南・総合健診 → 清潭", "江南 · 综合体检 → 清潭", "Gangnam · chequeo → Cheongdam", "Gangnam · bilan → Cheongdam"],
        tr: "van", h: "InterContinental Seoul COEX (5★) · club room", rm: "suite",
        rows: [
          ["06:30", "bf", "Fasting for the checkup (water only)", 20],
          ["08:00", "med", "Samsung Medical Center 삼성서울병원 — MRI · endoscopy · blood panel", 300],
          ["13:10", "lu", "Samsung Medical Center — halal-friendly recovery meal", 60],
          ["14:40", "med", "Oracle Dermatology 오라클피부과 청담 — dermatology consult", 90],
          ["16:40", "spa", "Sulwhasoo Spa 설화수 스파 (Cheongdam)", 90],
          ["19:00", "dn", "Mingles 밍글스 (Korean course · reservation)", 110]
        ]
      },
      {
        c: ["Gangnam · results → Incheon", "강남 · 결과 → 인천", "江南・結果 → 仁川", "江南 · 结果 → 仁川", "Gangnam · resultados → Incheon", "Gangnam · résultats → Incheon"],
        tr: "van",
        rows: [
          ["08:00", "bf", "InterContinental Seoul COEX — buffet", 45],
          ["09:30", "med", "Samsung Medical Center 삼성서울병원 — result briefing with interpreter", 90],
          ["11:30", "shop", "COEX Mall 코엑스몰 · Starfield Library 별마당도서관", 60],
          ["13:00", "lu", "COEX B1 food hall (Korean · halal counters)", 60],
          ["14:30", "mv", "Incheon Airport 인천공항", 70],
          ["16:00", "fl", "ICN 인천 출국"],
          ["16:20", "end", "Incheon Airport"]
        ]
      }
    ]
  },

  /* ---------- 17. Seoul Medical & Beauty 2N3D for Russia/CIS ---------- */
  ru_medical: {
    inc: ["van", "guide", "interp", "booking", "hotel", "bf", "water"],
    exc: ["clinic", "lunch", "dinner", "tips", "personal"],
    days: [
      {
        c: ["Incheon → Gangnam", "인천 → 강남", "仁川 → 江南", "仁川 → 江南", "Incheon → Gangnam", "Incheon → Gangnam"],
        tr: "van", h: "Novotel Ambassador Seoul Gangnam (5★)", rm: "twin",
        rows: [
          ["12:30", "pu", "Incheon Airport 인천공항 (VIP van · Russian medical interpreter)"],
          ["13:50", "ck", "Novotel Ambassador Seoul Gangnam 노보텔 앰배서더 강남"],
          ["15:00", "med", "Gangnam clinic shortlist 상담 (Clinic A · real price list)", 90],
          ["16:50", "cf", "Gangnam 강남 café", 30],
          ["18:30", "dn", "Bongpiyang 봉피양 (Korean table · no pork options)", 80]
        ]
      },
      {
        c: ["Gangnam · checkup → Apgujeong", "강남 · 검진 → 압구정", "江南・健診 → 狎鴎亭", "江南 · 体检 → 狎鸥亭", "Gangnam · chequeo → Apgujeong", "Gangnam · bilan → Apgujeong"],
        tr: "van", h: "Novotel Ambassador Seoul Gangnam (5★)", rm: "twin",
        rows: [
          ["06:40", "bf", "Fasting for the checkup (water only)", 20],
          ["08:00", "med", "Gangnam Severance Hospital 강남세브란스병원 — full checkup", 240],
          ["12:40", "lu", "Hospital recovery meal (halal box)", 60],
          ["14:00", "med", "JK Plastic Surgery JK성형외과 — consultation (Apgujeong)", 100],
          ["16:00", "spa", "Apgujeong 압구정 — hair & skincare", 80],
          ["18:30", "dn", "Saemaeul Sikdang 새마을식당 (Gangnam · Korean grill · no-pork set)", 80]
        ]
      },
      {
        c: ["Gangnam · results → Incheon", "강남 · 결과 → 인천", "江南・結果 → 仁川", "江南 · 结果 → 仁川", "Gangnam · resultados → Incheon", "Gangnam · résultats → Incheon"],
        tr: "van",
        rows: [
          ["08:00", "bf", "Novotel Gangnam — buffet", 45],
          ["09:30", "med", "Gangnam Severance — results with Russian interpreter", 90],
          ["11:20", "shop", "Myeongdong 명동 duty-free · cosmetics", 70],
          ["12:40", "lu", "Myeongdong Kyoja 명동교자 (kalguksu)", 50],
          ["14:00", "mv", "Incheon Airport 인천공항", 70],
          ["15:30", "fl", "ICN 인천 출국"],
          ["15:50", "end", "Incheon Airport"]
        ]
      }
    ]
  },

  /* ---------- 18. Temple Stay & Slow Food 2N3D ---------- */
  temple_slow: {
    inc: ["van", "guide", "temple", "hotel", "lunch", "dinner", "bf", "water"],
    exc: ["tips", "personal", "alcohol", "insurance"],
    days: [
      {
        c: ["Seoul → Odaesan · Woljeongsa", "서울 → 오대산 · 월정사", "ソウル → 五台山・月精寺", "首尔 → 五台山 · 月精寺", "Seúl → Odaesan · Woljeongsa", "Séoul → Odaesan · Woljeongsa"],
        tr: "van", h: "Woljeongsa Templestay 월정사 템플스테이", rm: "temple",
        rows: [
          ["09:00", "pu", "Hotel lobby (Seoul)"],
          ["11:00", "ar", "Odaesan National Park 오대산국립공원 · Woljeongsa 월정사"],
          ["11:30", "gd", "Woljeongsa 월정사 (fir forest path 전나무숲길)", 80],
          ["13:00", "lu", "Woljeongsa temple lunch 사찰 비빔밥 (vegan)", 50],
          ["14:30", "ck", "Woljeongsa Templestay 월정사 템플스테이 (ondol room)"],
          ["16:00", "ex", "108 bows 108배 & tea with a monk 차담", 90],
          ["18:00", "dn", "Temple dinner 발우공양 (vegan · garden vegetables)", 50],
          ["19:30", "ex", "Evening chanting 저녁 예불", 60]
        ]
      },
      {
        c: ["Woljeongsa → Jecheon", "월정사 → 제천", "月精寺 → 堤川", "月精寺 → 堤川", "Woljeongsa → Jecheon", "Woljeongsa → Jecheon"],
        tr: "van", h: "Cheongpung Resort (4★) · Jecheon", rm: "twin",
        rows: [
          ["04:30", "ex", "Dawn chanting 새벽예불 & 108 bows", 60],
          ["06:30", "bf", "Temple breakfast 죽 (porridge)", 40],
          ["08:00", "lk", "Seonjae-gil 선재길 fir-forest walk", 90],
          ["10:00", "mv", "Jecheon 제천", 90],
          ["11:40", "lu", "Jecheon Jungang Market 중앙시장 (yakchae bibimbap 약채비빔밥)", 60],
          ["13:00", "sg", "Cheongpung Lake 청풍호 cruise", 90],
          ["15:00", "ck", "Cheongpung Resort 청풍리조트"],
          ["16:30", "ex", "Slow-food cooking class 슬로푸드 클래스 (local beans & herbs)", 90],
          ["18:30", "dn", "Slow-food dinner 슬로푸드 만찬", 90]
        ]
      },
      {
        c: ["Jecheon → Seoul", "제천 → 서울", "堤川 → ソウル", "堤川 → 首尔", "Jecheon → Seúl", "Jecheon → Séoul"],
        tr: "van",
        rows: [
          ["07:30", "bf", "Cheongpung Resort — buffet", 45],
          ["09:00", "sg", "Uirimji 의림지 (2,000-year reservoir)", 60],
          ["10:30", "mv", "Seoul 서울", 120],
          ["12:40", "lu", "Balwoo Gongyang 발우공양 (temple food · Seoul)", 80],
          ["14:00", "dr", "Hotel (Seoul)"],
          ["14:20", "end", "Hotel (Seoul)"]
        ]
      }
    ]
  },

  /* ---------- 19. COEX · KINTEX Conference & Seminar Ground 2N3D ---------- */
  mice_coex: {
    inc: ["van", "coach", "guide", "meeting", "hotel", "bf", "lunch", "water"],
    exc: ["dinner", "tips", "personal", "visa"],
    days: [
      {
        c: ["Incheon → Samseong COEX", "인천 → 삼성 COEX", "仁川 → 三成COEX", "仁川 → 三成COEX", "Incheon → Samseong COEX", "Incheon → Samseong COEX"],
        tr: "van_coach", h: "InterContinental Seoul COEX (5★)", rm: "twin",
        rows: [
          ["10:00", "pu", "Incheon Airport 인천공항 (delegation coaches 단체 버스)"],
          ["11:20", "ck", "InterContinental Seoul COEX 인터컨티넨탈 서울 코엑스"],
          ["13:00", "semi", "COEX 코엑스 — badge desk & AV setup", 3],
          ["16:00", "cf", "Starfield Library 별마당도서관 (COEX)", 40],
          ["18:30", "dn", "Parnas 연회장 — delegation welcome dinner", 120]
        ]
      },
      {
        c: ["COEX · conference day", "COEX · 학회 1일차", "COEX・学会1日目", "COEX · 会议第一天", "COEX · día de congreso", "COEX · journée de congrès"],
        tr: "coach", h: "InterContinental Seoul COEX (5★)", rm: "twin",
        rows: [
          ["07:00", "bf", "InterContinental COEX — buffet", 45],
          ["08:30", "semi", "COEX 코엑스 — conference day (AV · simultaneous interpretation)", 8],
          ["12:30", "lu", "COEX — halal & vegetarian lunch boxes", 60],
          ["17:30", "mv", "Gwanghwamun 광화문", 40],
          ["18:10", "dn", "Korea House 한국의집 (traditional dinner & performance)", 120]
        ]
      },
      {
        c: ["COEX → KINTEX → Incheon", "COEX → 킨텍스 → 인천", "COEX → KINTEX → 仁川", "COEX → KINTEX → 仁川", "COEX → KINTEX → Incheon", "COEX → KINTEX → Incheon"],
        tr: "coach",
        rows: [
          ["07:00", "bf", "InterContinental COEX — buffet", 45],
          ["08:30", "mv", "KINTEX 킨텍스 (Ilsan 일산)", 50],
          ["09:30", "semi", "KINTEX 킨텍스 — seminar & exhibition hall", 5],
          ["14:00", "lu", "KINTEX banquet hall 연회장", 60],
          ["15:30", "mv", "Incheon Airport 인천공항", 60],
          ["17:00", "fl", "ICN 인천 출국"],
          ["17:20", "end", "Incheon Airport"]
        ]
      }
    ]
  },

  /* ---------- 20. Government · Smart City · Hospital Visit 2N3D ---------- */
  inst_visit: {
    inc: ["van", "guide", "interp", "meeting", "hotel", "bf", "lunch", "water"],
    exc: ["dinner", "tips", "personal", "visa"],
    days: [
      {
        c: ["Incheon → Gwanghwamun", "인천 → 광화문", "仁川 → 光化門", "仁川 → 光化门", "Incheon → Gwanghwamun", "Incheon → Gwanghwamun"],
        tr: "van", h: "Four Seasons Hotel Seoul (5★)", rm: "twin",
        rows: [
          ["11:00", "pu", "Incheon Airport 인천공항 (VIP van · protocol escort)"],
          ["12:20", "lu", "Tosokchon Samgyetang 토속촌 (halal table on request)", 60],
          ["13:40", "ck", "Four Seasons Hotel Seoul 포시즌스 호텔 서울"],
          ["15:00", "semi", "Government Complex Gwanghwamun 정부서울청사 — briefing", 2],
          ["17:20", "sg", "Gwanghwamun Square 광화문광장 · Cheonggyecheon 청계천", 60],
          ["19:00", "dn", "Korea House 한국의집 (traditional dinner)", 110]
        ]
      },
      {
        c: ["Songdo · smart city", "송도 · 스마트시티", "松島・スマートシティ", "松岛 · 智慧城市", "Songdo · smart city", "Songdo · smart city"],
        tr: "van", h: "Four Seasons Hotel Seoul (5★)", rm: "twin",
        rows: [
          ["07:30", "bf", "Four Seasons Seoul — buffet", 45],
          ["09:00", "mv", "Songdo 송도 (Incheon)", 60],
          ["10:00", "semi", "Songdo Convensia 송도컨벤시아 · IFEZ Smart City Center", 3],
          ["13:00", "lu", "Songdo Canal Walk — Korean & halal set", 60],
          ["15:00", "semi", "Incheon Free Economic Zone Authority 인천경제자유구역청 — MOU room", 1.5],
          ["17:00", "lk", "Songdo Central Park 센트럴파크", 40],
          ["18:30", "dn", "Mingles 밍글스 (Korean course)", 110]
        ]
      },
      {
        c: ["Asan Medical Center → Incheon", "서울아산병원 → 인천", "ソウル峨山病院 → 仁川", "首尔峨山医院 → 仁川", "Hospital Asan → Incheon", "Hôpital Asan → Incheon"],
        tr: "van",
        rows: [
          ["08:00", "bf", "Four Seasons Seoul — buffet", 45],
          ["09:30", "semi", "Asan Medical Center 서울아산병원 — hospital briefing & tour", 2],
          ["12:00", "lu", "Asan Medical Center — halal set", 60],
          ["13:30", "mv", "Incheon Airport 인천공항", 60],
          ["15:00", "fl", "ICN 인천 출국"],
          ["15:20", "end", "Incheon Airport"]
        ]
      }
    ]
  },

  /* ---------- 21. Youth & University K-Culture Camp 3N4D ---------- */
  school_camp: {
    inc: ["coach", "guide", "hanbok", "adm", "lunch", "dinner", "bf", "hotel", "staff24", "insurance", "water"],
    exc: ["lunch_free", "tips", "personal"],
    days: [
      {
        c: ["Incheon → Seoul · orientation", "인천 → 서울 · 오리엔테이션", "仁川 → ソウル・オリエンテーション", "仁川 → 首尔 · 开营", "Incheon → Seúl · orientación", "Incheon → Séoul · orientation"],
        tr: "coach", h: "Nine Tree Premier Hotel Myeongdong II (4★) · chaperone rooms", rm: "family",
        rows: [
          ["10:00", "pu", "Incheon Airport 인천공항 (group meeting point · staff 24h)"],
          ["11:30", "lu", "Myeongdong Kyoja 명동교자 (kalguksu · veg option)", 60],
          ["13:00", "ck", "Nine Tree Premier Hotel Myeongdong II 나인트리 프리미어 명동Ⅱ"],
          ["14:30", "ex", "1MILLION Dance Studio 원밀리언 (K-pop dance class)", 90],
          ["16:30", "gd", "Gyeongbokgung 경복궁 · National Folk Museum 국립민속박물관", 90],
          ["18:30", "dn", "Gwangjang Market 광장시장 (bindaetteok · mayak gimbap)", 80]
        ]
      },
      {
        c: ["Seoul → Gyeongju", "서울 → 경주", "ソウル → 慶州", "首尔 → 庆州", "Seúl → Gyeongju", "Séoul → Gyeongju"],
        tr: "coach", h: "Lahan Select Gyeongju (5★)", rm: "twin",
        rows: [
          ["07:30", "bf", "Nine Tree Premier Myeongdong II — buffet", 45],
          ["09:00", "mv", "Gyeongju 경주 (KTX group seats)", 150],
          ["11:40", "lu", "Todam Ssambap 토담쌈밥 (Gyeongju ssambap)", 60],
          ["13:00", "ex", "Gyochon Hanok Village 교촌한옥마을 — hanbok & palace class", 120],
          ["15:30", "sg", "Bulguksa 불국사 (UNESCO)", 90],
          ["17:30", "ck", "Lahan Select Gyeongju 라한셀렉트 경주"],
          ["18:40", "dn", "Gyeongju Hanwoo 경주 한우 BBQ", 90]
        ]
      },
      {
        c: ["Gyeongju → Seoul · campus", "경주 → 서울 · 캠퍼스", "慶州 → ソウル・キャンパス", "庆州 → 首尔 · 校园", "Gyeongju → Seúl · campus", "Gyeongju → Séoul · campus"],
        tr: "coach", h: "Nine Tree Premier Hotel Myeongdong II (4★) · chaperone rooms", rm: "family",
        rows: [
          ["07:30", "bf", "Lahan Select Gyeongju — buffet", 45],
          ["09:00", "sg", "Daereungwon 대릉원 · Cheomseongdae 첨성대", 90],
          ["10:40", "ex", "Hwangnam Bread 황남빵 baking class", 60],
          ["12:00", "lu", "Gyeongju Ssambap Alley 경주 쌈밥거리", 60],
          ["13:30", "mv", "Seoul 서울 (KTX group seats)", 150],
          ["16:30", "sg", "Yonsei University 연세대학교 — campus tour & buddy meet-up", 90],
          ["18:30", "dn", "Sinchon 신촌 Korean BBQ", 90]
        ]
      },
      {
        c: ["Seoul · Lotte World → Incheon", "서울 · 롯데월드 → 인천", "ソウル・ロッテワールド → 仁川", "首尔 · 乐天世界 → 仁川", "Seúl · Lotte World → Incheon", "Séoul · Lotte World → Incheon"],
        tr: "coach",
        rows: [
          ["07:30", "bf", "Nine Tree Premier Myeongdong II — buffet", 45],
          ["09:30", "ex", "Lotte World 롯데월드 (theme park)", 180],
          ["12:30", "lu", "Lotte World food hall (halal & veg counters)", 60],
          ["14:30", "mv", "Incheon Airport 인천공항", 70],
          ["16:00", "fl", "ICN 인천 출국"],
          ["16:20", "end", "Incheon Airport"]
        ]
      }
    ]
  },

  /* ---------- 22. India Family & Corporate Incentive 2N3D ---------- */
  india_incentive: {
    inc: ["van", "guide", "adm", "lunch", "dinner", "bf", "hotel", "water"],
    exc: ["tips", "personal", "visa"],
    days: [
      {
        c: ["Incheon → Seoul · Nami Island", "인천 → 서울 · 남이섬", "仁川 → ソウル・南怡島", "仁川 → 首尔 · 南怡岛", "Incheon → Seúl · Nami", "Incheon → Séoul · Nami"],
        tr: "van", h: "Lotte Hotel Seoul (5★)", rm: "twin",
        rows: [
          ["10:30", "pu", "Incheon Airport 인천공항 (Hindi/English coordinator)"],
          ["12:00", "lu", "Osegyehyang 오세계향 (Insadong vegan Korean · no meat)", 70],
          ["13:40", "mv", "Gapyeong 남이섬", 70],
          ["14:50", "sg", "Nami Island 남이섬 (group photo · Metasequoia lane)", 120],
          ["17:00", "cf", "Gapyeong riverside café 북한강 카페", 40],
          ["18:20", "ck", "Lotte Hotel Seoul 롯데호텔 서울"],
          ["19:30", "dn", "Chakraa 차크라 (Itaewon · pure-veg / Jain thali)", 90]
        ]
      },
      {
        c: ["Seoul · palace → Suwon", "서울 · 궁궐 → 수원", "ソウル・宮殿 → 水原", "首尔 · 宫殿 → 水原", "Seúl · palacio → Suwon", "Séoul · palais → Suwon"],
        tr: "van", h: "Lotte Hotel Seoul (5★)", rm: "twin",
        rows: [
          ["07:30", "bf", "Lotte Hotel Seoul — veg buffet", 50],
          ["09:00", "gd", "Gyeongbokgung 경복궁 · Bukchon 북촌", 120],
          ["11:20", "shop", "Itaewon Little India 이태원 (Indian grocery & spices)", 40],
          ["12:20", "lu", "Chakraa 차크라 (pure-veg thali · Jain on request)", 60],
          ["14:00", "semi", "Samsung Innovation Museum 삼성 이노베이션 뮤지엄 (Suwon)", 2],
          ["16:30", "sg", "Suwon Hwaseong Fortress 수원화성", 80],
          ["18:40", "dn", "Saffron 사프란 (Seoul · pure-veg Indian)", 90]
        ]
      },
      {
        c: ["Seoul · workshop → Incheon", "서울 · 워크숍 → 인천", "ソウル・ワークショップ → 仁川", "首尔 · 研讨会 → 仁川", "Seúl · taller → Incheon", "Séoul · atelier → Incheon"],
        tr: "van",
        rows: [
          ["07:30", "bf", "Lotte Hotel Seoul — veg buffet", 50],
          ["09:00", "semi", "Lotte Hotel Seoul — incentive workshop (meeting room)", 2],
          ["11:20", "lu", "Taj Indian Restaurant 타지 (Jain menu)", 60],
          ["12:50", "shop", "Lotte Duty Free 롯데면세점 명동", 70],
          ["14:20", "mv", "Incheon Airport 인천공항", 70],
          ["15:50", "fl", "ICN 인천 출국"],
          ["16:10", "end", "Incheon Airport"]
        ]
      }
    ]
  },

  /* ---------- 23. Samsung · Hyundai Tech & Smart City Visit 2N3D ---------- */
  india_tech: {
    inc: ["van", "guide", "meeting", "lunch", "dinner", "bf", "hotel", "water"],
    exc: ["tips", "personal", "visa"],
    days: [
      {
        c: ["Incheon → Suwon", "인천 → 수원", "仁川 → 水原", "仁川 → 水原", "Incheon → Suwon", "Incheon → Suwon"],
        tr: "van", h: "Ramada Plaza Suwon (5★)", rm: "twin",
        rows: [
          ["10:00", "pu", "Incheon Airport 인천공항 (Hindi/English coordinator)"],
          ["11:30", "ck", "Ramada Plaza Suwon 라마다프라자 수원"],
          ["13:00", "lu", "Bonsuwon Galbi 본수원갈비 (Suwon wanggalbi · veg set)", 70],
          ["15:00", "semi", "Samsung Digital City 삼성디지털시티 (Suwon) — R&D briefing", 2],
          ["17:10", "sg", "Suwon Hwaseong Fortress 수원화성", 80],
          ["19:00", "dn", "Yeonpo Galbi 연포갈비 (Suwon)", 80]
        ]
      },
      {
        c: ["Suwon → Songdo smart city", "수원 → 송도 스마트시티", "水原 → 松島スマートシティ", "水原 → 松岛智慧城市", "Suwon → Songdo smart city", "Suwon → Songdo smart city"],
        tr: "van", h: "Ramada Plaza Suwon (5★)", rm: "twin",
        rows: [
          ["07:30", "bf", "Ramada Plaza Suwon — buffet", 45],
          ["09:00", "semi", "Samsung Innovation Museum 삼성 이노베이션 뮤지엄", 1.5],
          ["10:40", "mv", "Songdo 송도", 90],
          ["12:10", "lu", "Songdo Indian Kitchen 송도 (veg thali)", 60],
          ["13:40", "semi", "Songdo Convensia 송도컨벤시아 · IFEZ 홍보관 — smart city briefing", 2.5],
          ["16:30", "lk", "Songdo Central Park 센트럴파크", 40],
          ["18:00", "mv", "Seoul 서울", 60],
          ["19:10", "dn", "Chakraa 차크라 (pure-veg)", 90]
        ]
      },
      {
        c: ["Seoul · Hyundai → Incheon", "서울 · 현대 → 인천", "ソウル・ヒョンデ → 仁川", "首尔 · 现代 → 仁川", "Seúl · Hyundai → Incheon", "Séoul · Hyundai → Incheon"],
        tr: "van",
        rows: [
          ["07:30", "bf", "Ramada Plaza Suwon — buffet", 45],
          ["09:00", "semi", "Hyundai Motorstudio 현대모터스튜디오 서울 · MOU room", 2.5],
          ["11:40", "lu", "Osegyehyang 오세계향 (vegan Korean)", 60],
          ["13:10", "mv", "Incheon Airport 인천공항", 70],
          ["14:40", "fl", "ICN 인천 출국"],
          ["15:00", "end", "Incheon Airport"]
        ]
      }
    ]
  },


  /* ---------- 24. Korea Grand 6-Day ---------- */
  grand6: {
    inc: ["van", "guide", "flight", "hotel", "bf", "adm", "ktx", "water"],
    exc: ["lunch", "dinner", "tips", "personal", "insurance"],
    days: [
      {
        c: ["Seoul · arrival & palaces", "서울 · 도착과 궁궐", "ソウル・到着と宮殿", "首尔 · 抵达与宫殿", "Seúl · llegada y palacios", "Séoul · arrivée et palais"],
        tr: "van", h: "Lotte Hotel Seoul (5★)", rm: "twin",
        rows: [
          ["10:20", "ar", "Incheon Airport 인천공항 (AREX · name sign)"],
          ["12:00", "lu", "Myeongdong Kyoja 명동교자 (kalguksu)", 60],
          ["13:20", "ck", "Lotte Hotel Seoul 롯데호텔 서울"],
          ["14:40", "gd", "Gyeongbokgung 경복궁 · Bukchon 북촌", 150],
          ["17:20", "sg", "N Seoul Tower 남산서울타워", 60],
          ["19:00", "dn", "Gwangjang Market 광장시장 (bindaetteok · mayak gimbap)", 90],
          ["20:40", "lk", "Dongdaemun DDP 동대문디자인플라자 night view", 40]
        ]
      },
      {
        c: ["Seoul → Gyeongju", "서울 → 경주", "ソウル → 慶州", "首尔 → 庆州", "Seúl → Gyeongju", "Séoul → Gyeongju"],
        tr: "van_ktx", h: "Lahan Select Gyeongju (5★)", rm: "twin",
        rows: [
          ["07:00", "bf", "Lotte Hotel Seoul — buffet", 45],
          ["08:20", "tn", "KTX 101 Seoul Station 서울역 → Singyeongju 신경주"],
          ["10:30", "sg", "Bulguksa 불국사 · Seokguram 석굴암", 150],
          ["13:00", "lu", "Todam Ssambap 토담쌈밥 (Gyeongju ssambap)", 60],
          ["14:20", "sg", "Daereungwon 대릉원 · Cheomseongdae 첨성대", 80],
          ["15:50", "cf", "Hwangnam Bread 황남빵 & café", 30],
          ["17:00", "ck", "Lahan Select Gyeongju 라한셀렉트 경주"],
          ["18:30", "dn", "Gyeongju Hanwoo 경주 한우 BBQ", 90]
        ]
      },
      {
        c: ["Gyeongju → Busan", "경주 → 부산", "慶州 → 釜山", "庆州 → 釜山", "Gyeongju → Busan", "Gyeongju → Busan"],
        tr: "van", h: "Park Hyatt Busan (5★)", rm: "twin",
        rows: [
          ["07:30", "bf", "Lahan Select Gyeongju — buffet", 45],
          ["09:00", "mv", "Busan 부산", 90],
          ["10:40", "sg", "Gamcheon Culture Village 감천문화마을", 90],
          ["12:20", "lu", "Jagalchi Market 자갈치시장 (raw fish · seafood stew)", 70],
          ["14:00", "lk", "Haeundae Beach 해운대 · Dongbaek Island 동백섬", 90],
          ["16:00", "ck", "Park Hyatt Busan 파크하얏트 부산"],
          ["17:30", "sg", "Gwangalli Beach 광안리 (Gwangan Bridge)", 60],
          ["19:00", "dn", "Haeundae Market 해운대시장 (charcoal eel)", 80]
        ]
      },
      {
        c: ["Busan → Jeju", "부산 → 제주", "釜山 → 済州", "釜山 → 济州", "Busan → Jeju", "Busan → Jeju"],
        tr: "van_flight", h: "Maison Glad Jeju (5★)", rm: "twin",
        rows: [
          ["07:30", "bf", "Park Hyatt Busan — buffet", 45],
          ["09:00", "fl", "KE1902 PUS 김해 → CJU 제주"],
          ["10:40", "ar", "Jeju International Airport 제주국제공항"],
          ["11:40", "lu", "Jamae Guksu 자매국수 (gogi-guksu)", 50],
          ["13:00", "sg", "Seongsan Ilchulbong 성산일출봉 (UNESCO)", 100],
          ["14:50", "lk", "Seopjikoji 섭지코지", 50],
          ["16:20", "ck", "Maison Glad Jeju 메종글래드 제주"],
          ["18:30", "dn", "Heukdwaeji Street 흑돼지거리 (black pork BBQ)", 90]
        ]
      },
      {
        c: ["Jeju · UNESCO day", "제주 · 유네스코 하루", "済州・ユネスコの1日", "济州 · UNESCO一天", "Jeju · día UNESCO", "Jeju · journée UNESCO"],
        tr: "van", h: "Maison Glad Jeju (5★)", rm: "twin",
        rows: [
          ["07:30", "bf", "Maison Glad Jeju — buffet", 45],
          ["09:00", "sg", "Manjanggul 만장굴 (UNESCO lava tube)", 70],
          ["10:40", "tk", "Hallasan 한라산 — Yeongsil 영실 trail", 2.5],
          ["13:40", "lu", "Dongmun Market 동문시장 (seafood · tangerine)", 60],
          ["15:00", "sg", "Cheonjiyeon 천지연폭포 · Jusangjeolli 주상절리", 100],
          ["17:20", "cf", "Tangerine farm café 감귤 카페", 30],
          ["19:00", "dn", "Haenyeo's House 해녀의집 (farewell seafood dinner)", 90]
        ]
      },
      {
        c: ["Jeju → Seoul · departure", "제주 → 서울 · 출국", "済州 → ソウル・出国", "济州 → 首尔 · 出境", "Jeju → Seúl · salida", "Jeju → Séoul · départ"],
        tr: "van_flight",
        rows: [
          ["07:00", "bf", "Maison Glad Jeju — buffet", 45],
          ["08:30", "fl", "KE1202 CJU 제주 → GMP 김포"],
          ["10:00", "shop", "Myeongdong 명동 duty-free & cosmetics", 90],
          ["11:40", "lu", "Tosokchon Samgyetang 토속촌 (halal table on request)", 60],
          ["13:00", "dr", "Incheon Airport 인천공항"],
          ["13:20", "end", "Incheon Airport"]
        ]
      }
    ]
  },

  /* ---------- 25. Boutique Heritage & Seoraksan Trek 6-Day ---------- */
  heritage_seorak: {
    inc: ["van", "guide", "hotel", "bf", "lunch", "gear", "adm", "water"],
    exc: ["dinner", "tips", "personal", "insurance"],
    days: [
      {
        c: ["Seoul · hanok night", "서울 · 한옥 1박", "ソウル・韓屋泊", "首尔 · 韩屋一晚", "Seúl · noche en hanok", "Séoul · nuit en hanok"],
        tr: "van", h: "Rakkojae Seoul (hanok · Bukchon)", rm: "ondol",
        rows: [
          ["11:00", "ar", "Incheon Airport 인천공항"],
          ["12:30", "lu", "Osegyehyang 오세계향 (Insadong vegan)", 60],
          ["13:40", "ck", "Rakkojae Seoul 락고재 (Bukchon hanok)"],
          ["15:00", "gd", "Changdeokgung 창덕궁 · Huwon 후원 (UNESCO)", 120],
          ["17:10", "lk", "Bukchon 북촌 · Samcheong-dong 삼청동", 60],
          ["19:00", "dn", "Sanchon 산촌 (temple cuisine · Insadong)", 90]
        ]
      },
      {
        c: ["Seoul → Andong · Hahoe", "서울 → 안동 · 하회", "ソウル → 安東・河回", "首尔 → 安东 · 河回", "Seúl → Andong · Hahoe", "Séoul → Andong · Hahoe"],
        tr: "van", h: "Hahoe Hanok Stay (하회마을 고택)", rm: "ondol",
        rows: [
          ["07:30", "bf", "Rakkojae Seoul — hanok breakfast", 45],
          ["08:40", "mv", "Andong 안동", 180],
          ["11:50", "lu", "Andong Jjimdak 봉평안동찜닭 (braised chicken · veg option)", 60],
          ["13:20", "sg", "Hahoe Folk Village 하회마을 (UNESCO · mask dance)", 120],
          ["15:40", "ex", "Andong Soju Museum 안동소주박물관 (tasting)", 60],
          ["17:00", "ck", "Hahoe Hanok Stay 하회마을 고택"],
          ["18:30", "dn", "Hahoe slow-food table 하회 슬로푸드 (local fish & herbs)", 90]
        ]
      },
      {
        c: ["Andong → Gangneung → Sokcho", "안동 → 강릉 → 속초", "安東 → 江陵 → 束草", "安东 → 江陵 → 束草", "Andong → Gangneung → Sokcho", "Andong → Gangneung → Sokcho"],
        tr: "van", h: "Kensington Hotel Seorak (4★) · Sokcho", rm: "twin",
        rows: [
          ["07:30", "bf", "Hahoe hanok breakfast", 45],
          ["09:00", "mv", "Gangneung 강릉 (cross-country)", 180],
          ["12:10", "lu", "Gangneung: Chodang Sundubu 초당순두부 (soft-tofu)", 60],
          ["13:30", "sg", "Ojukheon 오죽헌 · Gyeongpo Beach 경포해변", 90],
          ["15:10", "cf", "Gangneung Coffee Street 강릉 커피거리 (Anmok 안목)", 50],
          ["16:30", "mv", "Sokcho 속초", 70],
          ["17:50", "ck", "Kensington Hotel Seorak 켄싱턴호텔 설악"],
          ["19:00", "dn", "Sokcho Tourist Fish Market 속초관광수산시장", 80]
        ]
      },
      {
        c: ["Seoraksan · Ulsanbawi", "설악산 · 울산바위", "雪嶽山・蔚山岩", "雪岳山 · 蔚山岩", "Seoraksan · Ulsanbawi", "Seoraksan · Ulsanbawi"],
        tr: "van", h: "Kensington Hotel Seorak (4★) · Sokcho", rm: "twin",
        rows: [
          ["07:00", "bf", "Kensington Hotel Seorak — buffet", 45],
          ["08:10", "tk", "Ulsanbawi 울산바위 (873 m · 808 steps)", 3],
          ["11:40", "lu", "Sogongwon 산채비빔밥 (wild-vegetable bibimbap)", 50],
          ["13:00", "tk", "Biseondae 비선대 valley walk", 1.5],
          ["15:20", "ex", "Sinheungsa 신흥사 temple & Buddha statue", 60],
          ["17:00", "free", "Sokcho 속초 (hot spring or beach)", 90],
          ["19:00", "dn", "Sokcho Abai Village 아바이마을 (Abai sundae)", 80]
        ]
      },
      {
        c: ["Sokcho → Seoul", "속초 → 서울", "束草 → ソウル", "束草 → 首尔", "Sokcho → Seúl", "Sokcho → Séoul"],
        tr: "van", h: "Four Seasons Hotel Seoul (5★)", rm: "twin",
        rows: [
          ["07:30", "bf", "Kensington Hotel Seorak — buffet", 45],
          ["08:50", "mv", "Seoul 서울", 180],
          ["12:00", "lu", "Balwoo Gongyang 발우공양 (temple food)", 80],
          ["13:40", "ck", "Four Seasons Hotel Seoul 포시즌스 호텔 서울"],
          ["15:00", "gd", "Gyeongbokgung 경복궁 · National Museum 국립중앙박물관", 120],
          ["17:20", "shop", "Insadong 인사동 (craft & tea)", 60],
          ["19:00", "dn", "Mingles 밍글스 (farewell Korean course)", 110]
        ]
      },
      {
        c: ["Seoul · departure", "서울 · 출국", "ソウル・出国", "首尔 · 出境", "Seúl · salida", "Séoul · départ"],
        tr: "van",
        rows: [
          ["08:00", "bf", "Four Seasons Seoul — buffet", 45],
          ["09:30", "lk", "Cheonggyecheon 청계천 · Gwanghwamun 광화문", 60],
          ["10:40", "dr", "Incheon Airport 인천공항"],
          ["12:00", "fl", "ICN 인천 출국"],
          ["12:20", "end", "Incheon Airport"]
        ]
      }
    ]
  },

  /* ---------- 26. Korea Golf Trail 4 Days ---------- */
  golf_trail: {
    inc: ["van", "guide", "flight", "golf", "hotel", "bf", "water"],
    exc: ["lunch", "dinner", "tips", "personal", "single"],
    days: [
      {
        c: ["Incheon → Seoul", "인천 → 서울", "仁川 → ソウル", "仁川 → 首尔", "Incheon → Seúl", "Incheon → Séoul"],
        tr: "van", h: "Lotte Hotel Seoul (5★)", rm: "twin",
        rows: [
          ["11:00", "pu", "Incheon Airport 인천공항 (club shipping to Yongin)"],
          ["12:20", "lu", "Myeongdong Kyoja 명동교자 (kalguksu)", 60],
          ["13:40", "ck", "Lotte Hotel Seoul 롯데호텔 서울"],
          ["15:00", "gd", "Gyeongbokgung 경복궁 · Bukchon 북촌", 120],
          ["18:00", "dn", "Jungsik 정식당 (Korean course)", 100]
        ]
      },
      {
        c: ["Yongin · 88 CC", "용인 · 88CC", "龍仁・88CC", "龙仁 · 88CC", "Yongin · 88 CC", "Yongin · 88 CC"],
        tr: "van", h: "Lotte Hotel Seoul (5★)", rm: "twin",
        rows: [
          ["06:30", "bf", "Lotte Hotel Seoul — buffet", 45],
          ["08:00", "golf", "88 Country Club 용인88CC (18 holes)", 5],
          ["13:30", "lu", "88 CC clubhouse 클럽하우스", 60],
          ["15:30", "spa", "Lotte Hotel Seoul — spa & sauna", 90],
          ["18:30", "dn", "Gwangjang Market 광장시장 (Korean street food)", 90]
        ]
      },
      {
        c: ["Seoul → Jeju · Blackstone", "서울 → 제주 · 블랙스톤", "ソウル → 済州・ブラックストーン", "首尔 → 济州 · 黑石", "Seúl → Jeju · Blackstone", "Séoul → Jeju · Blackstone"],
        tr: "van_flight", h: "Maison Glad Jeju (5★)", rm: "twin",
        rows: [
          ["07:30", "bf", "Lotte Hotel Seoul — buffet", 45],
          ["09:00", "fl", "KE1201 GMP 김포 → CJU 제주"],
          ["10:30", "golf", "Blackstone Golf Club 블랙스톤 제주 (18 holes)", 4.5],
          ["15:40", "lu", "Blackstone clubhouse 클럽하우스", 60],
          ["17:10", "ck", "Maison Glad Jeju 메종글래드 제주"],
          ["18:50", "dn", "Heukdwaeji Street 흑돼지거리 (black pork)", 90]
        ]
      },
      {
        c: ["Jeju · Pinx → Seoul", "제주 · 핑크스 → 서울", "済州・ピンクス → ソウル", "济州 · Pinx → 首尔", "Jeju · Pinx → Seúl", "Jeju · Pinx → Séoul"],
        tr: "van_flight",
        rows: [
          ["07:00", "bf", "Maison Glad Jeju — buffet", 45],
          ["08:20", "golf", "Pinx Golf Club 핑크스 골프클럽 (18 holes)", 4],
          ["13:00", "lu", "Pinx clubhouse 클럽하우스", 50],
          ["14:40", "fl", "CJU 제주 → GMP 김포"],
          ["16:10", "dr", "Seoul hotel · Incheon airport"],
          ["16:30", "end", "Seoul"]
        ]
      }
    ]
  },

  /* ---------- 27. Nationwide Incentive & Seminar 3N4D ---------- */
  mice_incentive: {
    inc: ["coach", "guide", "meeting", "flight", "ktx", "hotel", "bf", "lunch", "water"],
    exc: ["dinner", "tips", "personal", "visa"],
    days: [
      {
        c: ["Incheon → Seoul · seminar", "인천 → 서울 · 세미나", "仁川 → ソウル・セミナー", "仁川 → 首尔 · 研讨会", "Incheon → Seúl · seminario", "Incheon → Séoul · séminaire"],
        tr: "coach", h: "InterContinental Seoul COEX (5★)", rm: "twin",
        rows: [
          ["10:00", "pu", "Incheon Airport 인천공항 (group coaches · per-guest manifest)"],
          ["11:20", "ck", "InterContinental Seoul COEX 인터컨티넨탈 서울 코엑스"],
          ["12:30", "lu", "COEX — halal & veg lunch boxes", 60],
          ["14:00", "semi", "COEX 코엑스 — seminar & exhibition (AV · badge desk)", 4],
          ["18:30", "dn", "Korea House 한국의집 (welcome dinner & performance)", 120]
        ]
      },
      {
        c: ["Seoul → Busan · gala", "서울 → 부산 · 갈라", "ソウル → 釜山・ガラ", "首尔 → 釜山 · 晚宴", "Seúl → Busan · gala", "Séoul → Busan · gala"],
        tr: "coach", h: "Park Hyatt Busan (5★)", rm: "twin",
        rows: [
          ["07:00", "bf", "InterContinental COEX — buffet", 45],
          ["08:20", "tn", "KTX 107 Seoul 서울역 → Busan 부산역 (group car)"],
          ["11:00", "sg", "Gamcheon Culture Village 감천문화마을", 80],
          ["12:40", "lu", "Jagalchi Market 자갈치시장 (seafood table)", 60],
          ["14:20", "ck", "Park Hyatt Busan 파크하얏트 부산"],
          ["15:30", "ex", "Team building: hanbok 한복 or K-pop class ( hotel ballroom)", 90],
          ["18:30", "dn", "Gala dinner 갈라 디너 (Park Hyatt ballroom · halal menu)", 150]
        ]
      },
      {
        c: ["Busan → Jeju · reward day", "부산 → 제주 · 리워드", "釜山 → 済州・リワード", "釜山 → 济州 · 奖励日", "Busan → Jeju · día premio", "Busan → Jeju · journée récompense"],
        tr: "van_flight", h: "Maison Glad Jeju (5★)", rm: "twin",
        rows: [
          ["07:30", "bf", "Park Hyatt Busan — buffet", 45],
          ["09:00", "fl", "KE1902 PUS 김해 → CJU 제주"],
          ["10:40", "ar", "Jeju International Airport 제주국제공항"],
          ["11:40", "lu", "Jamae Guksu 자매국수 (gogi-guksu)", 50],
          ["13:00", "ex", "Jeju reward programme: Seongsan 성산 + haenyeo 해녀 show", 120],
          ["15:30", "ck", "Maison Glad Jeju 메종글래드 제주"],
          ["17:00", "free", "Jungmun 중문 (spa · beach)", 90],
          ["19:00", "dn", "Heukdwaeji Street 흑돼지거리 (farewell BBQ)", 100]
        ]
      },
      {
        c: ["Jeju → Seoul → departure", "제주 → 서울 → 출국", "済州 → ソウル → 出国", "济州 → 首尔 → 出境", "Jeju → Seúl → salida", "Jeju → Séoul → départ"],
        tr: "van_flight",
        rows: [
          ["07:00", "bf", "Maison Glad Jeju — buffet", 45],
          ["08:30", "fl", "KE1202 CJU 제주 → GMP 김포"],
          ["10:00", "mv", "Incheon Airport 인천공항", 70],
          ["11:30", "lu", "Airport lounge — group lunch", 60],
          ["13:00", "fl", "ICN 인천 출국"],
          ["13:20", "end", "Incheon Airport"]
        ]
      }
    ]
  }};
  tours.forEach(function (x) { const it = ITIN[x.id]; if (it) x.itin = it; });

  return { markets: markets, durs: durs, themes: themes, notes: notes, tours: tours };
})();
