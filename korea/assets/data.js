/* Korea Pass — sample content. Arrays follow [en, ko, ja, zh, es, fr]; shorter arrays fall back to English. */
window.DATA = (function () {
  const spots = [
    {
      id: "seongsu",
      name: ["Seongsu-dong", "성수동", "ソンスドン", "圣水洞", "Seongsu-dong", "Seongsu-dong"],
      tagline: ["Seoul's Brooklyn: cafés in old shoe factories", "서울의 브루클린, 신발 공장이 카페가 된 동네", "ソウルのブルックリン、靴工場がカフェに", "首尔的布鲁克林，鞋厂变咖啡馆", "El Brooklyn de Seúl: cafés en viejas fábricas", "Le Brooklyn de Séoul : cafés dans d'anciennes usines"],
      body: [
        "Low-rise streets of red brick, pop-up stores that change every weekend and roasteries inside 1970s shoe factories. Come on a weekday afternoon — weekends are packed with Seoulites.",
        "붉은 벽돌 낮은 건물, 주말마다 바뀌는 팝업스토어, 1970년대 신발 공장을 고친 로스터리 카페가 있는 동네. 주말엔 서울 사람들로 붐비니 평일 오후를 추천해요."
      ],
      tip: [
        "Most cafés open at 11:00. The alley behind Seongsu Station Exit 3 has the least queue.",
        "카페 대부분 11시 오픈. 성수역 3번 출구 뒤 골목이 줄이 가장 짧아요."
      ],
      meta: ["2–3 hours", "Seongdong-gu", "11:00 – 22:00"],
      tag: ["Cafés", "카페", "カフェ", "咖啡", "Cafés", "Cafés"],
      palette: ["#7A4B3A", "#C98D6B", "#F3D9C6"],
      motif: "brick"
    },
    {
      id: "bukchon",
      name: ["Bukchon Hanok Village", "북촌한옥마을", "北村韓屋村", "北村韩屋村", "Aldea Hanok de Bukchon", "Village hanok de Bukchon"],
      tagline: ["600-year-old alleys between palaces", "궁궐 사이 600년 골목", "宮殿の間の600年の路地", "宫殿之间600年的小巷", "Callejones de 600 años entre palacios", "Ruelles de 600 ans entre les palais"],
      body: [
        "A hillside of tiled hanok roofs between Gyeongbokgung and Changdeokgung. The view from Bukchon-ro 11-gil is the postcard shot; the side alleys are quieter and just as pretty.",
        "경복궁과 창덕궁 사이 언덕의 기와지붕 한옥 마을. 북촌로11길에서 보는 풍경이 엽서 사진이고, 옆 골목은 더 조용하고 예뻐요."
      ],
      tip: [
        "People still live here. Keep voices down 09:00–18:00 and don't photograph inside gates.",
        "실제 주민이 사는 곳이에요. 09:00–18:00에는 조용히, 대문 안쪽은 촬영하지 마세요."
      ],
      meta: ["1–2 hours", "Jongno-gu", "09:00 – 18:00"],
      tag: ["Hanok", "한옥", "韓屋", "韩屋", "Hanok", "Hanok"],
      palette: ["#4A4F73", "#8C90B8", "#E8D6C3"],
      motif: "roof"
    },
    {
      id: "myeongdong",
      name: ["Myeongdong", "명동", "明洞", "明洞", "Myeongdong", "Myeongdong"],
      tagline: ["Street food, skincare and instant tax refunds", "길거리 음식, 화장품, 즉시 환급", "屋台グルメ、コスメ、即時還付", "街头小吃、美妆、即时退税", "Comida callejera, cosmética y devolución", "Street food, cosmétiques et détaxe"],
      body: [
        "The densest 500 metres in Seoul: 200 street stalls from 16:00, flagship skincare stores and refund kiosks that take your passport on the spot.",
        "서울에서 가장 빽빽한 500미터. 16시부터 노점 200곳, 화장품 대형 매장, 여권만 있으면 바로 환급되는 키오스크까지."
      ],
      tip: [
        "Street stalls are cash or T-money. Card works inside every shop.",
        "노점은 현금이나 티머니. 매장 안에서는 카드 다 됩니다."
      ],
      meta: ["2 hours", "Jung-gu", "16:00 – 23:00"],
      tag: ["Street food", "길거리음식", "屋台", "街头小吃", "Comida callejera", "Street food"],
      palette: ["#B02A4B", "#FF6B6B", "#FFD9A0"],
      motif: "neon"
    },
    {
      id: "gyeongbokgung",
      name: ["Gyeongbokgung Palace", "경복궁", "景福宮", "景福宫", "Palacio Gyeongbokgung", "Palais Gyeongbokgung"],
      tagline: ["Free entry if you wear hanbok", "한복 입으면 입장 무료", "韓服なら入場無料", "穿韩服免门票", "Entrada gratis con hanbok", "Entrée gratuite en hanbok"],
      body: [
        "The main palace of the Joseon dynasty, with the guard-changing ceremony at 10:00 and 14:00. Rent hanbok nearby for ₩18,000 and skip the ₩3,000 ticket line.",
        "조선의 법궁. 10시·14시 수문장 교대식이 있어요. 근처에서 한복을 ₩18,000에 빌리면 ₩3,000 입장권 줄을 건너뛸 수 있어요."
      ],
      tip: [
        "Closed on Tuesdays. The east gate (Geonchunmun) is the shortest line.",
        "화요일 휴무. 동쪽 건춘문이 줄이 가장 짧아요."
      ],
      meta: ["2–3 hours", "Jongno-gu", "09:00 – 17:00"],
      tag: ["Palace", "궁궐", "宮殿", "宫殿", "Palacio", "Palais"],
      palette: ["#2F3F73", "#6E7FB3", "#E9C9A0"],
      motif: "gate"
    },
    {
      id: "busan",
      name: ["Busan", "부산", "釜山", "釜山", "Busan", "Busan"],
      tagline: ["Beaches, jagged coast and 2h40 by KTX", "해변과 해안절벽, KTX 2시간40분", "ビーチと断崖、KTXで2時間40分", "海滩与海岸，KTX 2小时40分", "Playas y costa, 2h40 en KTX", "Plages et côte, 2h40 en KTX"],
      body: [
        "Korea's second city: Haeundae beach, the Gamcheon hillside village and raw fish markets. Trains leave Seoul Station every 20 minutes.",
        "한국 제2의 도시. 해운대 해변, 감천문화마을, 활어시장. 서울역에서 20분마다 KTX가 떠나요."
      ],
      tip: [
        "Book KTX the night before; morning trains sell out on weekends.",
        "KTX는 전날 밤에 예매하세요. 주말 아침 열차는 매진돼요."
      ],
      meta: ["Full day", "Busan", "KTX 2h 40m"],
      tag: ["Coast", "해안", "海岸", "海岸", "Costa", "Côte"],
      palette: ["#0E4B72", "#2E8FB8", "#BFE3EE"],
      motif: "wave"
    },
    {
      id: "jeju",
      name: ["Jeju Island", "제주도", "済州島", "济州岛", "Isla de Jeju", "Île de Jeju"],
      tagline: ["Volcano, black-stone walls and 1h05 flights", "화산과 돌담, 비행기 1시간5분", "火山と石垣、飛行機1時間5分", "火山与石墙，飞行1小时5分", "Volcán y muros de piedra, 1h05", "Volcan et murs de pierre, 1h05"],
      body: [
        "A volcanic island with Olle walking trails, haenyeo divers and the highest mountain in the south. Rent a car at the airport — buses are slow.",
        "올레길, 해녀, 한라산이 있는 화산섬. 공항에서 렌터카를 빌리세요. 버스는 느려요."
      ],
      tip: [
        "Flights from Gimpo every 15 minutes; the earliest is cheapest.",
        "김포에서 15분마다 출발. 첫 편이 가장 싸요."
      ],
      meta: ["2–3 days", "Jeju", "1h 05m flight"],
      tag: ["Island", "섬", "島", "岛屿", "Isla", "Île"],
      palette: ["#14524A", "#2F9E8C", "#CFEDE2"],
      motif: "mountain"
    },
    {
      id: "hongdae",
      name: ["Hongdae", "홍대", "弘大", "弘大", "Hongdae", "Hongdae"],
      tagline: ["Buskers, dance studios and late-night chicken", "버스킹, 댄스 스튜디오, 새벽 치킨", "路上ライブ、ダンススタジオ、深夜チキン", "街头演出、舞蹈室、深夜炸鸡", "Músicos callejeros y pollo nocturno", "Musiciens de rue et poulet nocturne"],
      body: [
        "University district where K-pop hopefuls busk on the main street from 19:00. Dance classes take walk-ins and most staff speak some English.",
        "19시부터 메인 거리에서 K팝 지망생들이 버스킹하는 대학가. 댄스 클래스는 당일 참여가 되고 직원 대부분이 영어를 조금 해요."
      ],
      tip: [
        "The playground across from Hongik Univ Station is the busking spot.",
        "홍대입구역 앞 놀이터가 버스킹 명당이에요."
      ],
      meta: ["Evening", "Mapo-gu", "19:00 – late"],
      tag: ["Music", "음악", "音楽", "音乐", "Música", "Musique"],
      palette: ["#3B2A63", "#8A5FCB", "#F2C6E8"],
      motif: "stage"
    }
  ];

  const food = [
    {
      id: "chicken",
      name: ["Seoul Fried Chicken Club", "서울 치킨클럽", "ソウルフライドチキンクラブ", "首尔炸鸡俱乐部", "Seoul Fried Chicken Club", "Seoul Fried Chicken Club"],
      tags: ["chicken"],
      rating: 4.8,
      reviews: "2.1k",
      min: 15000,
      eta: [25, 35],
      distance: "1.2 km",
      note: ["Double-fried, 12 sauces, delivery in 25 min", "두 번 튀긴 치킨, 소스 12종, 25분 배달", "二度揚げ、12ソース、25分配達", "二次炸制，12种酱料，25分钟送达", "Doble fritura, 12 salsas", "Double friture, 12 sauces"],
      palette: ["#8C3B2A", "#FF8A5C", "#FFD9B0"],
      motif: "neon",
      menu: [
        { id: "c1", name: ["Half & half (original + soy garlic)", "반반 (후라이드 + 간장마늘)", "ハーフ＆ハーフ（フライド＋醤油ニンニク）", "半半（原味＋蒜香酱油）", "Mitad y mitad", "Moitié-moitié"], price: 23000, desc: ["8 pieces, one whole chicken", "8조각, 한 마리"] },
        { id: "c2", name: ["Soy garlic wings", "간장마늘 윙", "醤油ニンニク手羽", "蒜香酱油鸡翅", "Alitas soja-ajo", "Ailes soja-ail"], price: 21000, desc: ["10 wings, sticky glaze", "윙 10개, 달콤짭짤"] },
        { id: "c3", name: ["Cheese balls (6)", "치즈볼 6개", "チーズボール6個", "芝士球 6个", "Bolas de queso (6)", "Boules fromage (6)"], price: 6000, desc: ["Molten mozzarella", "쭉 늘어나는 모차렐라"] },
        { id: "c4", name: ["Cola 500ml", "콜라 500ml", "コーラ500ml", "可乐 500ml", "Cola 500 ml", "Cola 500 ml"], price: 2500, desc: ["Chilled", "시원하게"] }
      ]
    },
    {
      id: "bbq",
      name: ["Maple Charcoal BBQ", "메이플 숯불갈비", "メイプル炭火カルビ", "枫炭烤排骨", "Maple Charcoal BBQ", "Maple Charcoal BBQ"],
      tags: ["bbq"],
      rating: 4.7,
      reviews: "1.4k",
      min: 25000,
      eta: [35, 45],
      distance: "2.4 km",
      note: ["Charcoal-grilled, staff cook at your table", "숯불구이, 직원이 직접 구워줘요", "炭火焼き、店員が焼きます", "炭火烧烤，店员帮烤", "A la parrilla, el personal cocina", "Grillé au charbon, le personnel cuisine"],
      palette: ["#5A2E1E", "#A9643B", "#F0C08A"],
      motif: "grill",
      menu: [
        { id: "b1", name: ["Pork belly, 2 servings", "삼겹살 2인분", "サムギョプサル2人前", "五花肉 2人份", "Panceta, 2 raciones", "Poitrine, 2 parts"], price: 32000, desc: ["600 g, lettuce and ssamjang", "600g, 상추·쌈장 포함"] },
        { id: "b2", name: ["Marinated beef galbi", "양념 소갈비", "味付け牛カルビ", "腌牛排骨", "Costilla de ternera marinada", "Travers de bœuf marinés"], price: 38000, desc: ["Sweet soy marinade, 400 g", "간장 양념 400g"] },
        { id: "b3", name: ["Doenjang stew", "된장찌개", "テンジャンチゲ", "大酱汤", "Guiso de doenjang", "Ragoût doenjang"], price: 8000, desc: ["Soybean paste, tofu, zucchini", "된장, 두부, 애호박"] },
        { id: "b4", name: ["Cold buckwheat noodles", "물냉면", "水冷麺", "水冷面", "Fideos fríos de trigo sarraceno", "Nouilles froides de sarrasin"], price: 9000, desc: ["Icy beef broth", "살얼음 육수"] }
      ]
    },
    {
      id: "bingsu",
      name: ["Snow Bingsu Lab", "눈꽃빙수랩", "雪氷スビンスラボ", "雪花刨冰研究所", "Snow Bingsu Lab", "Snow Bingsu Lab"],
      tags: ["bingsu"],
      rating: 4.9,
      reviews: "3.3k",
      min: 12000,
      eta: [20, 30],
      distance: "0.6 km",
      note: ["Milk shaved ice, seasonal fruit", "우유 눈꽃빙수, 제철 과일", "ミルク氷、旬の果物", "牛奶雪花冰，当季水果", "Hielo de leche y fruta de temporada", "Glace au lait et fruits de saison"],
      palette: ["#2E4F8A", "#7FB2E5", "#EAF4FF"],
      motif: "snow",
      menu: [
        { id: "s1", name: ["Injeolmi bingsu", "인절미 빙수", "インジョルミビンス", "豆粉刨冰", "Bingsu de injeolmi", "Bingsu injeolmi"], price: 13000, desc: ["Roasted soybean powder, rice cake", "볶은 콩가루, 찹쌀떡"] },
        { id: "s2", name: ["Mango cheese bingsu", "망고 치즈 빙수", "マンゴーチーズビンス", "芒果芝士刨冰", "Bingsu de mango y queso", "Bingsu mangue-fromage"], price: 16000, desc: ["Fresh mango, cheesecake cubes", "생망고, 치즈케이크"] },
        { id: "s3", name: ["Strawberry snow", "딸기 눈꽃빙수", "いちご雪氷", "草莓雪花冰", "Nieve de fresa", "Neige à la fraise"], price: 15000, desc: ["Winter strawberries", "겨울 딸기"] }
      ]
    },
    {
      id: "halal",
      name: ["Halal Kitchen Itaewon", "할랄키친 이태원", "ハラルキッチン梨泰院", "梨泰院清真厨房", "Cocina Halal Itaewon", "Cuisine halal Itaewon"],
      tags: ["halal"],
      rating: 4.6,
      reviews: "980",
      min: 12000,
      eta: [30, 40],
      distance: "3.1 km",
      note: ["Halal-certified kitchen, no pork, no alcohol", "할랄 인증 주방, 돼지고기·주류 없음", "ハラル認証、豚肉・酒なし", "清真认证，无猪肉与酒", "Cocina certificada halal, sin cerdo", "Cuisine halal certifiée, sans porc"],
      palette: ["#14513F", "#2E9A73", "#DDF1DD"],
      motif: "dome",
      menu: [
        { id: "h1", name: ["Chicken shawarma plate", "치킨 샤와마 플레이트", "チキンシャワルマプレート", "鸡肉沙威玛拼盘", "Plato de shawarma de pollo", "Assiette chawarma poulet"], price: 12000, desc: ["Garlic sauce, rice, salad", "마늘소스, 라이스, 샐러드"] },
        { id: "h2", name: ["Lamb mandi", "양고기 만디", "ラムマンディ", "羊肉曼迪饭", "Mandi de cordero", "Mandi d'agneau"], price: 18000, desc: ["Slow-roasted lamb, spiced rice", "저온 조리 양고기, 향신료 밥"] },
        { id: "h3", name: ["Falafel plate", "팔라펠 플레이트", "ファラフェルプレート", "炸豆丸子拼盘", "Plato de falafel", "Assiette falafel"], price: 14000, desc: ["Chickpea, tahini, pickles", "병아리콩, 타히니, 피클"] },
        { id: "h4", name: ["Hummus & pita", "후무스 & 피타", "フムス＆ピタ", "鹰嘴豆泥配饼", "Hummus y pita", "Houmous & pita"], price: 8000, desc: ["Olive oil, warm pita", "올리브오일, 따뜻한 피타"] }
      ]
    },
    {
      id: "vegan",
      name: ["Green Table Vegan", "그린테이블 비건", "グリーンテーブル・ヴィーガン", "绿色餐桌素食", "Green Table Vegano", "Green Table Vegan"],
      tags: ["vegan"],
      rating: 4.7,
      reviews: "640",
      min: 12000,
      eta: [25, 35],
      distance: "1.8 km",
      note: ["100% plant-based, no fish sauce, no egg", "100% 식물성, 액젓·달걀 없음", "100%植物性、魚醤・卵なし", "100%植物性，无鱼露与鸡蛋", "100% vegetal, sin salsa de pescado", "100% végétal, sans sauce de poisson"],
      palette: ["#2B5B2E", "#66B36B", "#E4F6E0"],
      motif: "leaf",
      menu: [
        { id: "v1", name: ["Mushroom bibimbap", "버섯 비빔밥", "きのこビビンバ", "蘑菇拌饭", "Bibimbap de setas", "Bibimbap aux champignons"], price: 14000, desc: ["Five mushrooms, no egg, soy dressing", "버섯 5종, 달걀 없음, 간장 드레싱"] },
        { id: "v2", name: ["Tofu steak", "두부 스테이크", "豆腐ステーキ", "豆腐排", "Filete de tofu", "Steak de tofu"], price: 16000, desc: ["Grilled tofu, perilla sauce", "구운 두부, 들깨 소스"] },
        { id: "v3", name: ["Vegan tteokbokki", "비건 떡볶이", "ヴィーガントッポッキ", "素食炒年糕", "Tteokbokki vegano", "Tteokbokki vegan"], price: 12000, desc: ["Mushroom broth, no fish cake", "버섯 육수, 어묵 없음"] }
      ]
    }
  ];

  const bookings = [
    {
      id: "hanoktable",
      name: ["Hanok Table · 8-course Korean dining", "한옥테이블 · 8코스 한식", "韓屋テーブル · 8コース韓食", "韩屋餐桌 · 8道韩餐", "Hanok Table · menú coreano de 8 pases", "Hanok Table · menu coréen 8 services"],
      about: ["Chef's table in a 1930s hanok. English menu, vegetarian option on request.", "1930년대 한옥의 셰프 테이블. 영어 메뉴, 채식은 요청 시.", "1930年代の韓屋でシェフズテーブル。英語メニュー、ベジ可。", "1930年代韩屋的主厨餐桌，英文菜单，可要求素食。", "Mesa del chef en un hanok de 1930. Menú en inglés.", "Table du chef dans un hanok de 1930. Menu anglais."],
      price: 95000,
      unit: "person",
      dur: "90 min",
      slots: ["17:30", "19:00", "20:30"],
      badge: ["Michelin listed", "미쉐린 등재", "ミシュラン掲載", "米其林推荐", "Listado Michelin", "Répertorié Michelin"],
      palette: ["#4A2F2A", "#B98A5A", "#F2DFC4"],
      motif: "roof",
      type: "dining"
    },
    {
      id: "kpopclass",
      name: ["K-Pop dance class · Hongdae studio", "K팝 댄스 클래스 · 홍대 스튜디오", "K-POPダンス教室 · 弘大", "K-pop 舞蹈课 · 弘大", "Clase de baile K-pop · Hongdae", "Cours de danse K-pop · Hongdae"],
      about: ["90-minute beginner class, choreography from this month's chart. English-speaking instructor.", "90분 초보 클래스, 이번 달 차트 안무. 영어 가능 강사.", "90分の初心者クラス、今月のチャート振付。英語対応講師。", "90分钟入门课，本月榜单编舞，讲师会说英语。", "Clase para principiantes de 90 min, coreografía del mes.", "Cours débutant de 90 min, chorégraphie du mois."],
      price: 35000,
      unit: "person",
      dur: "90 min",
      slots: ["11:00", "15:00", "19:00"],
      badge: ["English OK", "영어 가능", "英語OK", "可用英语", "Inglés", "Anglais"],
      palette: ["#402A66", "#9A6BD6", "#F4D7F0"],
      motif: "stage",
      type: "activity"
    },
    {
      id: "hanbok",
      name: ["Hanbok rental · Gyeongbokgung", "한복 대여 · 경복궁", "韓服レンタル · 景福宮", "韩服租赁 · 景福宫", "Alquiler de hanbok · Gyeongbokgung", "Location de hanbok · Gyeongbokgung"],
      about: ["Two-hour rental, 60 colours, hair styling included. Free palace entry in hanbok.", "2시간 대여, 60가지 색, 헤어 스타일링 포함. 한복 착용 시 궁궐 입장 무료.", "2時間レンタル、60色、ヘアセット込み。韓服なら宮殿入場無料。", "两小时租赁，60种颜色，含发型。穿韩服免宫门票。", "Dos horas, 60 colores, peinado incluido.", "Deux heures, 60 couleurs, coiffure incluse."],
      price: 18000,
      unit: "person",
      dur: "2 hours",
      slots: ["09:30", "11:00", "13:00", "15:00"],
      badge: ["Best before 10:00", "10시 전 추천", "10時前がおすすめ", "建议10点前", "Mejor antes de 10:00", "Avant 10h"],
      palette: ["#7A2340", "#D4577A", "#FFE3EC"],
      motif: "gate",
      type: "activity"
    },
    {
      id: "dmz",
      name: ["DMZ half-day tour", "DMZ 반일 투어", "DMZ半日ツアー", "DMZ 半日游", "Tour DMZ medio día", "Tour DMZ demi-journée"],
      about: ["Hotel pickup in Myeongdong, English guide, passport required. Leaves 07:30.", "명동 호텔 픽업, 영어 가이드, 여권 필수. 07:30 출발.", "明洞ホテル送迎、英語ガイド、パスポート必須。07:30発。", "明洞酒店接送，英文导游，需护照。07:30出发。", "Recogida en Myeongdong, guía en inglés, pasaporte.", "Prise en charge à Myeongdong, guide anglais, passeport."],
      price: 65000,
      unit: "person",
      dur: "7 hours",
      slots: ["07:30"],
      badge: ["Passport required", "여권 필수", "パスポート必須", "需护照", "Pasaporte", "Passeport"],
      palette: ["#2E3B33", "#6E8A6F", "#DDE6D8"],
      motif: "mountain",
      type: "tour"
    },
    {
      id: "clinic",
      name: ["Skin clinic · Gangnam (English)", "피부과 · 강남 (영어 진료)", "皮膚科 · 江南（英語）", "皮肤科 · 江南（英语）", "Clínica de piel · Gangnam (inglés)", "Clinique peau · Gangnam (anglais)"],
      about: ["Consultation with an English-speaking dermatologist. Treatment quoted after consult.", "영어 진료 피부과 상담. 시술은 상담 후 견적.", "英語対応の皮膚科相談。施術は相談後に見積。", "英文皮肤科咨询，治疗费用面诊后报价。", "Consulta con dermatólogo en inglés.", "Consultation avec dermatologue anglophone."],
      price: 120000,
      unit: "person",
      dur: "60 min",
      slots: ["10:30", "14:00", "16:30"],
      badge: ["English OK", "영어 가능", "英語OK", "可用英语", "Inglés", "Anglais"],
      palette: ["#3B4C6B", "#7C93BC", "#E6EEF8"],
      motif: "tower",
      type: "clinic"
    },
    {
      id: "tower",
      name: ["N Seoul Tower · observatory + cable car", "N서울타워 · 전망대+케이블카", "Nソウルタワー · 展望台＋ケーブルカー", "N首尔塔 · 观景台＋缆车", "N Seoul Tower · mirador + teleférico", "N Seoul Tower · observatoire + téléphérique"],
      about: ["Combo ticket, sunset slot recommended. Cable car from Myeongdong, 5 min walk.", "콤보권, 일몰 시간대 추천. 명동에서 케이블카 도보 5분.", "セット券、夕暮れがおすすめ。明洞から徒歩5分。", "套票，推荐日落时段。明洞步行5分钟到缆车。", "Entrada combo, recomendable al atardecer.", "Billet combiné, conseillé au coucher du soleil."],
      price: 21000,
      unit: "person",
      dur: "Flexible",
      slots: ["16:00", "17:30", "19:00"],
      badge: ["Skip the line", "대기 없이", "並ばず入場", "免排队", "Sin cola", "Sans file"],
      palette: ["#22324F", "#5C7699", "#F0C9A8"],
      motif: "tower",
      type: "activity"
    }
  ];

  const routes = [
    {
      id: "hongdae-t2",
      from: ["Hongdae", "홍대", "弘大", "弘大", "Hongdae", "Hongdae"],
      to: ["Incheon T2", "인천 T2", "仁川T2", "仁川T2", "Incheon T2", "Incheon T2"],
      mode: ["AREX all-stop", "AREX 일반", "AREX各駅", "AREX 普通", "AREX paradas", "AREX omnibus"],
      line: "AREX",
      color: "#0B6FB8",
      time: "58 min",
      fare: 4750,
      transfers: 0,
      steps: [
        ["Walk 6 min to Hongik Univ. Station, use exit 4", "홍대입구역 4번 출구까지 도보 6분", "弘大入口駅4番出口まで徒歩6分", "步行6分钟到弘大入口站4号出口", "Camina 6 min a Hongik Univ., salida 4", "6 min à pied vers Hongik Univ., sortie 4"],
        ["Take AREX all-stop toward Incheon Terminal 2 (11 stops)", "인천터미널2 방면 AREX 일반 열차 (11개 역)", "仁川ターミナル2方面のAREX各駅（11駅）", "乘 AREx 普通车往仁川2号航站楼（11站）", "AREX paradas hacia Terminal 2 (11 paradas)", "AREX omnibus vers Terminal 2 (11 arrêts)"],
        ["Arrive at Incheon Terminal 2, B1 — 3 min to departures", "인천 제2터미널 지하 1층 도착, 출국장까지 3분", "仁川第2ターミナルB1着、出発まで3分", "到达仁川2号航站楼B1，3分钟到出发层", "Llegas a Terminal 2, B1 — 3 min a salidas", "Arrivée Terminal 2, B1 — 3 min vers départs"]
      ]
    },
    {
      id: "myeongdong-gbg",
      from: ["Myeongdong", "명동", "明洞", "明洞", "Myeongdong", "Myeongdong"],
      to: ["Gyeongbokgung", "경복궁", "景福宮", "景福宫", "Gyeongbokgung", "Gyeongbokgung"],
      mode: ["Subway line 3", "지하철 3호선", "地下鉄3号線", "地铁3号线", "Metro línea 3", "Métro ligne 3"],
      line: "3",
      color: "#EF7C1C",
      time: "22 min",
      fare: 1550,
      transfers: 1,
      steps: [
        ["Myeongdong Stn. line 4 → Chungmuro (1 stop)", "명동역 4호선 → 충무로 (1정거장)", "明洞駅4号線 → 忠武路（1駅）", "明洞站4号线 → 忠武路（1站）", "Myeongdong L4 → Chungmuro (1 parada)", "Myeongdong L4 → Chungmuro (1 arrêt)"],
        ["Transfer to line 3 toward Gyeongbokgung (2 stops)", "3호선 경복궁 방면으로 환승 (2정거장)", "3号線 景福宮方面へ乗換（2駅）", "换乘3号线往景福宫（2站）", "Transbordo a L3 hacia Gyeongbokgung (2 paradas)", "Correspondance L3 vers Gyeongbokgung (2 arrêts)"],
        ["Exit 5 → palace gate 200 m", "5번 출구 → 궁궐 입구 200m", "5番出口 → 宮殿入口200m", "5号出口 → 宫门 200米", "Salida 5 → puerta a 200 m", "Sortie 5 → porte à 200 m"]
      ]
    },
    {
      id: "seoul-busan",
      from: ["Seoul Station", "서울역", "ソウル駅", "首尔站", "Estación de Seúl", "Gare de Séoul"],
      to: ["Busan Station", "부산역", "釜山駅", "釜山站", "Estación de Busan", "Gare de Busan"],
      mode: ["KTX", "KTX", "KTX", "KTX", "KTX", "KTX"],
      line: "KTX",
      color: "#1E4C9A",
      time: "2h 40m",
      fare: 59800,
      transfers: 0,
      steps: [
        ["Book a window seat on KORAIL — passport number works as ID", "KORAIL에서 창가 좌석 예매 — 여권번호로 가능", "KORAILで窓側を予約 — パスポート番号で可", "在 KORAIL 订座 — 可用护照号", "Reserva en KORAIL — sirve el pasaporte", "Réservez sur KORAIL — passeport accepté"],
        ["Seoul Station, KTX platform 8–10, 10 min before departure", "서울역 KTX 8~10번 승강장, 출발 10분 전", "ソウル駅KTX 8〜10番線、出発10分前", "首尔站 KTX 8–10 站台，出发前10分钟", "Estación de Seúl, andén 8–10, 10 min antes", "Gare de Séoul, quai 8–10, 10 min avant"],
        ["Busan Station → metro line 1 to Haeundae", "부산역 → 1호선 해운대 방면", "釜山駅 → 1号線 海雲台方面", "釜山站 → 1号线往海云台", "Busan → línea 1 a Haeundae", "Busan → ligne 1 vers Haeundae"]
      ]
    },
    {
      id: "seoul-jeju",
      from: ["Seoul", "서울", "ソウル", "首尔", "Seúl", "Séoul"],
      to: ["Jeju", "제주", "済州", "济州", "Jeju", "Jeju"],
      mode: ["Flight from Gimpo", "김포발 항공", "金浦発の航空便", "金浦出发航班", "Vuelo desde Gimpo", "Vol depuis Gimpo"],
      line: "AIR",
      color: "#0E8C7F",
      time: "1h 05m",
      fare: 45000,
      transfers: 0,
      steps: [
        ["Gimpo Airport domestic terminal, 1 hour before", "김포공항 국내선, 1시간 전 도착", "金浦空港国内線、1時間前", "金浦机场国内航站楼，提前1小时", "Terminal nacional de Gimpo, 1 h antes", "Terminal intérieur de Gimpo, 1 h avant"],
        ["Flights every 15 minutes until 21:00", "21시까지 15분 간격", "21時まで15分間隔", "至21点每15分钟一班", "Vuelos cada 15 min hasta las 21:00", "Vols toutes les 15 min jusqu'à 21h"],
        ["Jeju airport → rent a car or bus 600 to Jungmun", "제주공항 → 렌터카 또는 600번 버스", "済州空港 → レンタカーか600番バス", "济州机场 → 租车或600路公交", "Jeju → coche de alquiler o bus 600", "Jeju → voiture ou bus 600"]
      ]
    },
    {
      id: "gangnam-t1",
      from: ["Gangnam", "강남", "江南", "江南", "Gangnam", "Gangnam"],
      to: ["Incheon T1", "인천 T1", "仁川T1", "仁川T1", "Incheon T1", "Incheon T1"],
      mode: ["Limousine bus 6009", "리무진 버스 6009", "リムジンバス6009", "机场大巴 6009", "Bus lanzadera 6009", "Navette 6009"],
      line: "6009",
      color: "#B4622A",
      time: "72 min",
      fare: 17000,
      transfers: 0,
      steps: [
        ["Gangnam Station exit 6, bus stop in front of KB Bank", "강남역 6번 출구, KB은행 앞 정류장", "江南駅6番出口、KB銀行前", "江南站6号出口，KB银行前", "Gangnam salida 6, parada frente a KB", "Gangnam sortie 6, arrêt devant KB"],
        ["Bus 6009 runs every 20–25 minutes, 05:00–20:30", "6009번 20~25분 간격, 05:00–20:30", "6009番は20〜25分間隔、05:00–20:30", "6009路每20–25分钟，05:00–20:30", "Bus 6009 cada 20–25 min, 05:00–20:30", "Bus 6009 toutes les 20–25 min, 05:00–20:30"],
        ["Pay the driver with T-money or a foreign card", "기사님께 티머니 또는 해외카드로 결제", "運転手にTマネーか海外カードで支払い", "向司机用 T-money 或境外卡支付", "Paga al conductor con T-money o tarjeta", "Payez au chauffeur avec T-money ou carte"]
      ]
    }
  ];

  const a2c = [
    { id: "arex-express", name: ["AREX Express", "AREX 직통열차", "AREX直通列車", "AREX 直达列车", "AREX Express", "AREX Express"], time: "43 min", fare: 11000, stops: ["non-stop"], color: "#0B6FB8", badge: ["Non-stop to Seoul Stn.", "서울역 무정차", "ソウル駅まで無停車", "直达首尔站", "Directo a Seúl", "Direct vers Séoul"] },
    { id: "arex-all", name: ["AREX All-stop", "AREX 일반열차", "AREX各駅停車", "AREX 普通车", "AREX paradas", "AREX omnibus"], time: "66 min", fare: 4650, stops: ["11 stops"], color: "#3E9BD6", badge: ["Cheapest · T-money works", "가장 저렴 · 티머니 가능", "最安 · Tマネー可", "最便宜 · 可用T-money", "Más barato · T-money", "Le moins cher · T-money"] },
    { id: "limousine", name: ["Limousine bus 6001", "리무진 6001", "リムジン6001", "机场大巴 6001", "Bus lanzadera 6001", "Navette 6001"], time: "70 min", fare: 17000, stops: ["Myeongdong"], color: "#B4622A", badge: ["Drops at Myeongdong hotels", "명동 호텔 앞 정차", "明洞ホテル前停車", "停靠明洞酒店", "Para en hoteles de Myeongdong", "Arrêt aux hôtels de Myeongdong"] },
    { id: "taxi", name: ["Taxi (international)", "택시 (외국인)", "タクシー（外国人）", "出租车（外国人）", "Taxi (internacional)", "Taxi (international)"], time: "60 min", fare: 72000, stops: ["door to door"], color: "#6B7590", badge: ["Fixed fare · card OK", "정액 · 카드 가능", "定額 · カードOK", "固定价 · 可刷卡", "Tarifa fija · tarjeta", "Tarif fixe · carte"] }
  ];

  const phrases = [
    { cat: "order", ko: "이거 주세요", roman: "igeo juseyo", en: ["This one, please", "이거 주세요", "これをください", "请给我这个", "Esto, por favor", "Ceci, s'il vous plaît"] },
    { cat: "order", ko: "두 명이에요", roman: "du myeong-ieyo", en: ["Table for two", "두 명이요", "2人です", "两位", "Mesa para dos", "Deux personnes"] },
    { cat: "order", ko: "덜 맵게 해 주세요", roman: "deol maepge hae juseyo", en: ["Less spicy, please", "덜 맵게요", "辛さ控えめで", "少辣一点", "Menos picante", "Moins épicé"] },
    { cat: "order", ko: "포장해 주세요", roman: "pojanghae juseyo", en: ["Takeaway, please", "포장이요", "持ち帰りで", "打包", "Para llevar", "À emporter"] },
    { cat: "allergy", ko: "견과류 알레르기가 있어요", roman: "gyeongwaryu allereugi-ga isseoyo", en: ["I'm allergic to nuts", "견과류 알레르기", "ナッツアレルギー", "我对坚果过敏", "Alergia a frutos secos", "Allergie aux fruits à coque"] },
    { cat: "allergy", ko: "돼지고기 안 들어가나요?", roman: "dwaejigogi an deureogamnayo?", en: ["Does it contain pork?", "돼지고기 들어가요?", "豚肉は入っていますか？", "里面有猪肉吗？", "¿Lleva cerdo?", "Y a-t-il du porc ?"] },
    { cat: "allergy", ko: "할랄 음식인가요?", roman: "hallal eumsik-ingayo?", en: ["Is it halal?", "할랄인가요?", "ハラルですか？", "是清真的吗？", "¿Es halal?", "Est-ce halal ?"] },
    { cat: "allergy", ko: "채식 메뉴 있어요?", roman: "chaesik menyu isseoyo?", en: ["Do you have vegan options?", "채식 메뉴 있어요?", "ヴィーガンメニューは？", "有素食菜单吗？", "¿Tienen opciones veganas?", "Avez-vous des options véganes ?"] },
    { cat: "pay", ko: "카드 돼요?", roman: "kadeu dwaeyo?", en: ["Can I pay by card?", "카드 되나요?", "カード使えますか？", "可以刷卡吗？", "¿Puedo pagar con tarjeta?", "Puis-je payer par carte ?"] },
    { cat: "pay", ko: "영수증 주세요", roman: "yeongsujeung juseyo", en: ["Receipt, please", "영수증 주세요", "レシートをください", "请给我小票", "El recibo, por favor", "Le reçu, s'il vous plaît"] },
    { cat: "pay", ko: "택스리펀드 되나요?", roman: "taekseuripeondeu doenayo?", en: ["Is tax refund available?", "택스리펀드 되나요?", "免税還付はできますか？", "可以退税吗？", "¿Hay devolución de IVA?", "Détaxe possible ?"] },
    { cat: "travel", ko: "여기서 내려 주세요", roman: "yeogiseo naeryeo juseyo", en: ["Please let me off here", "여기서 세워 주세요", "ここで降ろしてください", "请在这里停", "Déjeme aquí, por favor", "Arrêtez-vous ici"] },
    { cat: "travel", ko: "화장실 어디예요?", roman: "hwajangsil eodiyeyo?", en: ["Where is the restroom?", "화장실 어디예요?", "トイレはどこ？", "洗手间在哪里？", "¿Dónde está el baño?", "Où sont les toilettes ?"] },
    { cat: "travel", ko: "도와주세요", roman: "dowajuseyo", en: ["Please help me", "도와주세요", "助けてください", "请帮帮我", "Ayúdeme, por favor", "Aidez-moi, s'il vous plaît"] }
  ];

  const dishes = [
    { ko: "김치찌개", roman: "kimchi-jjigae", name: ["Kimchi stew", "김치찌개", "キムチチゲ", "泡菜汤", "Guiso de kimchi", "Ragoût de kimchi"], price: 9000, spice: 2, tags: ["pork"], desc: ["Sour kimchi, pork belly, tofu — served bubbling", "익은 김치, 삼겹살, 두부 — 뚝배기에"] },
    { ko: "비빔밥", roman: "bibimbap", name: ["Mixed rice with vegetables", "비빔밥", "ビビンバ", "拌饭", "Bibimbap", "Bibimbap"], price: 11000, spice: 1, tags: ["veg-option", "egg"], desc: ["Rice, seasonal vegetables, gochujang; egg on top", "밥, 나물, 고추장, 달걀"] },
    { ko: "삼겹살", roman: "samgyeopsal", name: ["Grilled pork belly", "삼겹살", "サムギョプサル", "五花肉", "Panceta a la parrilla", "Poitrine grillée"], price: 16000, spice: 0, tags: ["pork"], desc: ["Thick pork belly, grilled at the table with lettuce", "두툼한 삼겹살, 상추와 함께"] },
    { ko: "떡볶이", roman: "tteokbokki", name: ["Spicy rice cakes", "떡볶이", "トッポッキ", "炒年糕", "Pastel de arroz picante", "Gâteaux de riz épicés"], price: 5000, spice: 4, tags: ["fish-cake", "veg-option"], desc: ["Chewy rice cakes in sweet chilli sauce", "쫄깃한 떡, 달콤매콤 소스"] },
    { ko: "냉면", roman: "naengmyeon", name: ["Cold buckwheat noodles", "냉면", "冷麺", "冷面", "Fideos fríos", "Nouilles froides"], price: 10000, spice: 1, tags: ["beef", "egg"], desc: ["Icy broth, buckwheat noodles, pear and egg", "살얼음 육수, 메밀면, 배, 달걀"] },
    { ko: "해물파전", roman: "haemul-pajeon", name: ["Seafood scallion pancake", "해물파전", "海鮮チヂミ", "海鲜葱饼", "Tortita de marisco", "Galette aux fruits de mer"], price: 15000, spice: 1, tags: ["shellfish", "egg"], desc: ["Crispy pancake with squid, shrimp and scallion", "오징어·새우·쪽파 부침개"] },
    { ko: "불고기", roman: "bulgogi", name: ["Marinated beef", "불고기", "プルコギ", "烤牛肉", "Bulgogi", "Bulgogi"], price: 17000, spice: 0, tags: ["beef", "soy"], desc: ["Sweet soy marinade, onion, eaten with rice", "간장 양념 소고기, 밥과 함께"] },
    { ko: "호떡", roman: "hotteok", name: ["Sweet pancake", "호떡", "ホットク", "糖饼", "Tortita dulce", "Crêpe sucrée"], price: 2000, spice: 0, tags: ["nuts", "gluten"], desc: ["Street pancake filled with brown sugar and nuts", "흑설탕·견과 소를 넣은 길거리 간식"] }
  ];

  const taxiDests = [
    { id: "t1", ko: "서울 중구 명동길 26 (명동역 6번 출구 앞)", en: ["Myeongdong Stn. Exit 6, Jung-gu, Seoul", "명동역 6번 출구, 서울 중구", "明洞駅6番出口、ソウル中区", "明洞站6号出口，首尔中区", "Myeongdong salida 6, Jung-gu, Seúl", "Myeongdong sortie 6, Jung-gu, Séoul"], fare: 9000, time: "12 min" },
    { id: "t2", ko: "서울 종로구 사직로 161 (경복궁 동문)", en: ["Gyeongbokgung east gate, Jongno-gu", "경복궁 동문, 서울 종로구", "景福宮東門、ソウル鐘路区", "景福宫东门，首尔钟路区", "Puerta este del palacio, Jongno-gu", "Porte est du palais, Jongno-gu"], fare: 11000, time: "18 min" },
    { id: "t3", ko: "인천 중구 공항로 272 (제1터미널 3번 출구)", en: ["Incheon Airport T1, exit 3", "인천공항 1터미널 3번 출구", "仁川空港第1ターミナル3番出口", "仁川机场T1 3号出口", "Aeropuerto Incheon T1, salida 3", "Aéroport Incheon T1, sortie 3"], fare: 72000, time: "60 min" }
  ];

  const climate = [
    { days: 1, price: 5000 },
    { days: 2, price: 8000 },
    { days: 3, price: 10000 },
    { days: 5, price: 15000 }
  ];

  const currencies = [
    { code: "USD", symbol: "$", rate: 1380, dec: 2 },
    { code: "EUR", symbol: "€", rate: 1490, dec: 2 },
    { code: "JPY", symbol: "¥", rate: 9.05, dec: 0 },
    { code: "CNY", symbol: "¥", rate: 190, dec: 2 },
    { code: "AED", symbol: "AED ", rate: 376, dec: 2 },
    { code: "INR", symbol: "₹", rate: 16.4, dec: 2 },
    { code: "GBP", symbol: "£", rate: 1750, dec: 2 },
    { code: "AUD", symbol: "A$", rate: 900, dec: 2 }
  ];

  const lens = [
    {
      id: "bbq-menu",
      title: ["BBQ menu board", "고깃집 메뉴판", "焼肉店のメニュー", "烤肉店菜单", "Carta de barbacoa", "Menu de barbecue"],
      place: ["Maple Charcoal BBQ · wall menu", "메이플 숯불갈비 · 벽면 메뉴", "メイプル炭火カルビ · 壁メニュー", "枫炭烤排骨 · 墙上的菜单", "Maple Charcoal BBQ · carta mural", "Maple Charcoal BBQ · menu mural"],
      detected: "삼겹살 2인분 32,000원\n목살 2인분 30,000원\n된장찌개 8,000원\n냉면 9,000원",
      roman: "samgyeopsal i-inbun / moksal i-inbun / doenjang-jjigae / naengmyeon",
      translation: [
        ["Pork belly, 2 servings — ₩32,000\nPork shoulder, 2 servings — ₩30,000\nSoybean paste stew — ₩8,000\nCold noodles — ₩9,000",
         "삼겹살 2인분 — 32,000원\n목살 2인분 — 30,000원\n된장찌개 — 8,000원\n냉면 — 9,000원",
         "サムギョプサル2人前 — ₩32,000\nモクサル2人前 — ₩30,000\nテンジャンチゲ — ₩8,000\n冷麺 — ₩9,000",
         "五花肉 2人份 — ₩32,000\n猪颈肉 2人份 — ₩30,000\n大酱汤 — ₩8,000\n冷面 — ₩9,000",
         "Panceta 2 raciones — ₩32,000\nAguja 2 raciones — ₩30,000\nGuiso de soja — ₩8,000\nFideos fríos — ₩9,000",
         "Poitrine 2 parts — ₩32,000\nÉpaule 2 parts — ₩30,000\nRagoût soja — ₩8,000\nNouilles froides — ₩9,000"]
      ],
      warn: { kind: "red", text: [["Contains pork — not halal. Soybean paste contains soy and wheat.", "돼지고기 포함 — 할랄 아님. 된장에 콩·밀 성분.", "豚肉入り — ハラルではありません。味噌に大豆・小麦。", "含猪肉 — 非清真。大酱含大豆与小麦。", "Contiene cerdo — no halal. La pasta de soja lleva trigo.", "Contient du porc — non halal. La pâte de soja contient du blé."]] },
      ingredients: [["Pork belly", "삼겹살", "豚バラ", "五花肉", "Panceta", "Poitrine"], ["Soybean paste", "된장", "味噌", "大酱", "Pasta de soja", "Pâte de soja"], ["Garlic", "마늘", "ニンニク", "大蒜", "Ajo", "Ail"], ["Lettuce", "상추", "レタス", "生菜", "Lechuga", "Laitue"]],
      spice: 1,
      price: "₩32,000 / 2 servings",
      staff: { ko: "삼겹살 2인분이랑 된장찌개 하나 주세요", en: ["Two servings of pork belly and one soybean paste stew, please", "삼겹살 2인분이랑 된장찌개 하나 주세요", "サムギョプサル2人前とテンジャンチゲ1つください", "两份五花肉和一个大酱汤，谢谢", "Dos raciones de panceta y un guiso de soja", "Deux parts de poitrine et un ragoût de soja"] },
      palette: ["#5A2E1E", "#A9643B", "#F0C08A"],
      motif: "grill",
      kind: "menu"
    },
    {
      id: "street-sign",
      title: ["Parking sign", "주차 표지판", "駐車禁止の標識", "停车标志", "Señal de aparcamiento", "Panneau de stationnement"],
      place: ["side street, Jongno", "종로 골목길", "鐘路の路地", "钟路小巷", "calle de Jongno", "ruelle de Jongno"],
      detected: "주차금지\n견인지역\n위반 시 과태료 4만원",
      roman: "jucha-geumji / gyeonin-jiyeok / wiban si gwataeryo 4-manwon",
      translation: [
        ["No parking\nTow-away zone\nFine ₩40,000 if you park here",
         "주차 금지\n견인 지역\n위반 시 과태료 4만원",
         "駐車禁止\nレッカー区域\n違反時 過料4万ウォン",
         "禁止停车\n拖车区域\n违规罚款4万韩元",
         "Prohibido aparcar\nZona de grúa\nMulta de ₩40,000",
         "Stationnement interdit\nZone de fourrière\nAmende ₩40,000"]
      ],
      warn: { kind: "amber", text: [["A tow truck can remove the car within 10 minutes. Park in a paid lot with a 'P' sign.", "10분 안에 견인될 수 있어요. 'P' 표시 유료주차장을 이용하세요.", "10分でレッカーされます。'P'の有料駐車場へ。", "10分钟内可能被拖走。请用带 P 标志的收费停车场。", "Pueden llevarse el coche en 10 minutos. Usa un parking con 'P'.", "Enlèvement possible en 10 min. Utilisez un parking avec 'P'."]] },
      ingredients: [],
      spice: 0,
      price: "",
      staff: { ko: "여기 주차하면 안 되는 거죠?", en: ["Is parking not allowed here?", "여기 주차하면 안 되나요?", "ここは駐車禁止ですか？", "这里不能停车吗？", "¿Aquí no se puede aparcar?", "Le stationnement est interdit ici ?"] },
      palette: ["#243B55", "#5C7A99", "#DCE6F2"],
      motif: "sign",
      kind: "sign"
    },
    {
      id: "medicine",
      title: ["Medicine box", "약 상자", "薬の箱", "药盒", "Caja de medicinas", "Boîte de médicaments"],
      place: ["pharmacy near Myeongdong", "명동 약국", "明洞の薬局", "明洞药店", "farmacia de Myeongdong", "pharmacie de Myeongdong"],
      detected: "식후 30분\n1회 1정\n1일 3회",
      roman: "sikhu 30-bun / 1-hoe 1-jeong / 1-il 3-hoe",
      translation: [
        ["30 minutes after meals\n1 tablet per dose\n3 times a day",
         "식후 30분\n1회 1정\n1일 3회",
         "食後30分\n1回1錠\n1日3回",
         "饭后30分钟\n每次1片\n每日3次",
         "30 minutos después de comer\n1 comprimido\n3 veces al día",
         "30 minutes après le repas\n1 comprimé\n3 fois par jour"]
      ],
      warn: { kind: "green", text: [["Check with the pharmacist for allergies. Ask for the English instruction leaflet.", "알레르기는 약사에게 확인하세요. 영어 설명서를 요청하세요.", "アレルギーは薬剤師に確認を。英語の説明書を。", "过敏请咨询药师，可索取英文说明书。", "Consulta al farmacéutico. Pide el prospecto en inglés.", "Demandez conseil au pharmacien et la notice en anglais."]] },
      ingredients: [["Active ingredient", "주성분", "主成分", "主成分", "Principio activo", "Principe actif"]],
      spice: 0,
      price: "",
      staff: { ko: "이 약 어떻게 먹어요?", en: ["How do I take this medicine?", "이 약 어떻게 먹어요?", "この薬はどう飲みますか？", "这药怎么吃？", "¿Cómo tomo este medicamento?", "Comment prendre ce médicament ?"] },
      palette: ["#2E5A8A", "#6FA3D6", "#E4F0FA"],
      motif: "pill",
      kind: "label"
    },
    {
      id: "hanbok-shop",
      title: ["Hanbok shop window", "한복집 유리창", "韓服店の窓", "韩服店橱窗", "Escaparate de hanbok", "Vitrine de hanbok"],
      place: ["Bukchon, Jongno-gu", "북촌, 종로구", "北村、鐘路区", "北村，钟路区", "Bukchon, Jongno-gu", "Bukchon, Jongno-gu"],
      detected: "한복 대여 2시간 18,000원\n헤어 스타일링 포함\n(주민등록증 or 여권 필요)",
      roman: "hanbok daeyeo 2-sigan 18,000-won / heeo seutailing poham / (jumin deungnokjeung or yeogwon piryo)",
      translation: [
        ["Hanbok rental, 2 hours — ₩18,000\nHair styling included\nPassport required (no Korean ID needed)",
         "한복 대여 2시간 — 18,000원\n헤어 스타일링 포함\n여권 필요 (한국 신분증 없어도 됨)",
         "韓服レンタル2時間 — ₩18,000\nヘアセット込み\nパスポートが必要（韓国のID不要）",
         "韩服租赁2小时 — ₩18,000\n含发型\n需护照（无需韩国身份证）",
         "Alquiler de hanbok, 2 h — ₩18,000\nPeinado incluido\nPasaporte necesario",
         "Location hanbok, 2 h — ₩18,000\nCoiffure incluse\nPasseport requis"]
      ],
      warn: { kind: "green", text: [["Passport is accepted instead of a Korean ID. Palace entry is free while wearing hanbok.", "한국 신분증 대신 여권을 내면 됩니다. 한복 착용 중에는 궁궐 입장 무료.", "韓国のIDの代わりにパスポートでOK。韓服着用中は宮殿無料。", "可用护照代替韩国身份证。穿韩服时宫殿免费入场。", "Se acepta el pasaporte. Entrada gratis al palacio con hanbok.", "Le passeport remplace la pièce d'identité. Palais gratuit en hanbok."]] },
      ingredients: [],
      spice: 0,
      price: "₩18,000 / 2 h",
      staff: { ko: "한복 2시간 대여할 수 있을까요? 여권 있어요", en: ["Can I rent a hanbok for 2 hours? I have my passport.", "한복 2시간 대여 가능할까요? 여권 있어요.", "韓服を2時間借りられますか？パスポートあります。", "可以租2小时韩服吗？我带护照。", "¿Puedo alquilar un hanbok 2 horas? Tengo pasaporte.", "Puis-je louer un hanbok 2 h ? J'ai mon passeport."] },
      palette: ["#7A2340", "#D4577A", "#FFE3EC"],
      motif: "fabric",
      kind: "shop"
    },
    {
      id: "subway-machine",
      title: ["Subway ticket machine", "지하철 발매기", "地下鉄券売機", "地铁售票机", "Máquina de billetes", "Distributeur de tickets"],
      place: ["Myeongdong Station, line 4", "명동역 4호선", "明洞駅4号線", "明洞站4号线", "Estación Myeongdong, L4", "Station Myeongdong, L4"],
      detected: "교통카드 충전\n충전 금액 선택\n1,000원 단위",
      roman: "gyotong-kadeu chungjeon / chungjeon geumaek seontaek / 1,000-won danwi",
      translation: [
        ["Transit card top-up\nChoose an amount\n1,000-won units\nEnglish menu: top right",
         "교통카드 충전\n충전 금액 선택\n1,000원 단위\n영어 메뉴는 오른쪽 위",
         "交通カードのチャージ\n金額を選択\n1,000ウォン単位\n英語メニューは右上",
         "交通卡充值\n选择金额\n1,000韩元为单位\n英文菜单在右上角",
         "Recarga de tarjeta de transporte\nElige importe\nUnidades de ₩1,000\nMenú en inglés arriba",
         "Recharge de carte de transport\nChoisissez un montant\nUnités de ₩1,000\nMenu anglais en haut"]
      ],
      warn: { kind: "green", text: [["Cash machines take ₩1,000 notes only; card readers take foreign cards. Your T-money balance is shown first.", "현금은 1,000원권만, 카드 리더는 해외카드도 됩니다. 맨 위에 티머니 잔액이 보여요.", "現金は1,000ウォン札のみ。カードは海外カードも可。", "现金只收1,000韩元纸币，读卡器可用境外卡。", "Solo billetes de ₩1,000; las tarjetas extranjeras funcionan.", "Billets de ₩1,000 uniquement ; cartes étrangères acceptées."]] },
      ingredients: [],
      spice: 0,
      price: "",
      staff: { ko: "교통카드 만 원 충전해 주세요", en: ["Please top up ₩10,000 on my transit card", "교통카드 만 원 충전해 주세요", "交通カードに1万ウォン入金してください", "请给我的交通卡充值一万韩元", "Recargue ₩10,000 en mi tarjeta", "Rechargez ₩10,000 sur ma carte"] },
      palette: ["#1B4E6B", "#3E8FAF", "#D8EEF6"],
      motif: "sign",
      kind: "machine"
    },
    {
      id: "cafe-menu",
      title: ["Café menu", "카페 메뉴", "カフェのメニュー", "咖啡店菜单", "Carta de café", "Menu de café"],
      place: ["Seongsu-dong roastery", "성수동 로스터리", "聖水のロースタリー", "圣水洞烘焙店", "Tostador de Seongsu", "Torréfacteur de Seongsu"],
      detected: "아메리카노 4,500원\n카페라떼 5,000원\n텀블러 300원 할인\n디카페인 가능",
      roman: "amerikano / kape-latte / teombeulleo 300-won harin / dikapein ganeung",
      translation: [
        ["Americano — ₩4,500\nCafé latte — ₩5,000\n₩300 off with a tumbler\nDecaf available",
         "아메리카노 — 4,500원\n카페라떼 — 5,000원\n텀블러 300원 할인\n디카페인 가능",
         "アメリカーノ — ₩4,500\nカフェラテ — ₩5,000\nタンブラー300ウォン引き\nデカフェ可",
         "美式咖啡 — ₩4,500\n拿铁 — ₩5,000\n自带杯减 ₩300\n可做低因",
         "Americano — ₩4,500\nLatte — ₩5,000\n₩300 de descuento con termo\nDescafeinado disponible",
         "Americano — ₩4,500\nLatte — ₩5,000\n₩300 de remise avec un gobelet\nDécaféiné possible"]
      ],
      warn: { kind: "amber", text: [["Contains caffeine. Oat and soy milk cost ₩500 extra — say 'dubeonae' for oat milk.", "카페인 포함. 오트·두유 우유는 500원 추가, 오트밀크는 '두유로 주세요'라고 하면 돼요.", "カフェイン入り。オーツ・豆乳は500ウォン追加。", "含咖啡因。燕麦奶、豆奶加 ₩500。", "Contiene cafeína. Leche de avena o soja +₩500.", "Contient de la caféine. Lait d'avoine ou soja +₩500."]] },
      ingredients: [["Espresso", "에스프레소", "エスプレッソ", "浓缩咖啡", "Espresso", "Espresso"], ["Milk", "우유", "ミルク", "牛奶", "Leche", "Lait"], ["Ice", "얼음", "氷", "冰", "Hielo", "Glace"]],
      spice: 0,
      price: "₩4,500",
      staff: { ko: "아메리카노 아이스로 한 잔 주세요", en: ["One iced americano, please", "아메리카노 아이스로 한 잔 주세요", "アイスアメリカーノを1つください", "请给我一杯冰美式", "Un americano con hielo, por favor", "Un americano glacé, s'il vous plaît"] },
      palette: ["#5A3A26", "#B27B4C", "#F3DDBE"],
      motif: "neon",
      kind: "menu"
    }
  ];

  const defaults = [
    { id: "p1", day: 1, time: "09:30", title: ["AREX to Seoul Station", "AREX 타고 서울역으로", "AREXでソウル駅へ", "乘 AREX 到首尔站", "AREX a la estación de Seúl", "AREX vers la gare de Séoul"], note: ["43 min · ₩11,000", "43분 · ₩11,000", "43分 · ₩11,000", "43分钟 · ₩11,000", "43 min · ₩11,000", "43 min · ₩11,000"] },
    { id: "p2", day: 1, time: "12:00", title: ["Myeongdong street food lunch", "명동 길거리 점심", "明洞の屋台ランチ", "明洞街头午餐", "Almuerzo callejero en Myeongdong", "Déjeuner street food à Myeongdong"], note: ["Budget ₩15,000", "예산 ₩15,000", "予算 ₩15,000", "预算 ₩15,000", "Presupuesto ₩15,000", "Budget ₩15,000"] },
    { id: "p3", day: 1, time: "17:30", title: ["N Seoul Tower at sunset", "노을 질 때 N서울타워", "夕暮れのNソウルタワー", "日落时的N首尔塔", "N Seoul Tower al atardecer", "N Seoul Tower au coucher"], note: ["Cable car from Myeongdong", "명동에서 케이블카", "明洞からケーブルカー", "明洞乘缆车", "Teleférico desde Myeongdong", "Téléphérique depuis Myeongdong"] },
    { id: "p4", day: 2, time: "10:00", title: ["Gyeongbokgung in hanbok", "한복 입고 경복궁", "韓服で景福宮", "穿韩服游景福宫", "Gyeongbokgung en hanbok", "Gyeongbokgung en hanbok"], note: ["Rental ₩18,000 · free entry", "대여 ₩18,000 · 입장 무료", "レンタル₩18,000 · 入場無料", "租赁 ₩18,000 · 免门票", "Alquiler ₩18,000 · entrada gratis", "Location ₩18,000 · entrée libre"] },
    { id: "p5", day: 2, time: "14:00", title: ["Bukchon Hanok Village", "북촌한옥마을", "北村韓屋村", "北村韩屋村", "Aldea Hanok de Bukchon", "Village hanok de Bukchon"], note: ["1.2 km walk from the palace", "궁궐에서 도보 1.2km", "宮殿から徒歩1.2km", "距宫殿步行1.2公里", "1,2 km a pie desde el palacio", "1,2 km à pied du palais"] },
    { id: "p6", day: 2, time: "19:00", title: ["Hanok Table dinner", "한옥테이블 저녁", "韓屋テーブルで夕食", "韩屋餐桌晚餐", "Cena en Hanok Table", "Dîner au Hanok Table"], note: ["8 courses · ₩95,000", "8코스 · ₩95,000", "8コース · ₩95,000", "8道菜 · ₩95,000", "8 pases · ₩95,000", "8 services · ₩95,000"] },
    { id: "p7", day: 3, time: "10:30", title: ["Seongsu cafés & pop-ups", "성수 카페·팝업", "聖水のカフェとポップアップ", "圣水咖啡与快闪店", "Cafés y pop-ups de Seongsu", "Cafés et pop-ups de Seongsu"], note: ["Weekday is quieter", "평일이 한산해요", "平日が空いています", "平日人少", "Entre semana hay menos gente", "En semaine, plus calme"] },
    { id: "p8", day: 3, time: "16:00", title: ["Hongdae busking & dance class", "홍대 버스킹·댄스", "弘大の路上ライブとダンス", "弘大街头演出与舞蹈", "Hongdae: música y clase de baile", "Hongdae : musique et danse"], note: ["Class ₩35,000", "클래스 ₩35,000", "クラス₩35,000", "课程 ₩35,000", "Clase ₩35,000", "Cours ₩35,000"] }
  ];

  const places = [
    {
      id: "pharm1", type: "pharmacy",
      name: ["Myeongdong 24h Pharmacy", "명동 24시 약국", "明洞24時間薬局", "明洞24小时药店", "Farmacia 24h Myeongdong", "Pharmacie 24h Myeongdong"],
      dist: "0.3 km", hours: "24 h", open: true,
      note: ["English-speaking, card OK", "영어 가능, 카드 결제", "英語対応、カードOK", "可用英语，可刷卡", "Inglés, tarjeta", "Anglais, carte"]
    },
    {
      id: "hosp1", type: "hospital",
      name: ["Severance Hospital ER", "세브란스병원 응급실", "セブランス病院救急", "Severance 医院急诊", "Urgencias Severance", "Urgences Severance"],
      dist: "2.1 km", hours: "24 h", open: true,
      note: ["International desk, English doctors", "국제진료소, 영어 진료", "国際診療、英語の医師", "国际诊疗，英文医生", "Oficina internacional", "Service international"]
    },
    {
      id: "clinic1", type: "clinic",
      name: ["Itaewon International Clinic", "이태원 국제진료소", "梨泰院国際クリニック", "梨泰院国际诊所", "Clínica Internacional Itaewon", "Clinique internationale Itaewon"],
      dist: "3.4 km", hours: "09:00 – 18:00", open: false,
      note: ["Walk-in, 12 languages", "예약 없이, 12개 언어", "予約不要、12言語", "无需预约，12种语言", "Sin cita, 12 idiomas", "Sans rendez-vous, 12 langues"]
    },
    {
      id: "cvs1", type: "cvs",
      name: ["CU Myeongdong (24h)", "CU 명동점 (24시간)", "CU明洞店（24時間）", "CU 明洞店（24小时）", "CU Myeongdong (24 h)", "CU Myeongdong (24h)"],
      dist: "0.1 km", hours: "24 h", open: true,
      note: ["Global ATM inside, hot water free", "Global ATM 있음, 온수 무료", "Global ATMあり、お湯無料", "内有 Global ATM，热水免费", "Cajero Global, agua gratis", "Distributeur Global, eau gratuite"]
    }
  ];

  return { spots, food, bookings, routes, a2c, phrases, dishes, taxiDests, climate, currencies, lens, defaults, places };
})();
