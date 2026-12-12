/* =========================================================================
   명지초등학교 파파싱어즈 30주년 아카이브 — 데이터 파일
   -------------------------------------------------------------------------
   이 파일만 고치면 사이트 전체 내용이 바뀝니다. (HTML/JS 수정 불필요)

   · records   : 연혁 타임라인
   · videos    : 영상 자료관 (YouTube 영상 ID)
   · albums    : 연도별 단원 앨범 (사진·이름·기수·파트)
   · staff     : 연도별 지휘자·반주자·운영진
   · greeting  : 2027 30주년 회장단 인사말
   · schedule  : 연간 연습·행사 스케줄
   · files     : 자료실 (참가신청서·일정표·악보 등)

   ※ 확인되지 않은 값은 null 로 두세요. 화면에는 자동으로
     "등록 대기" / "확인 중" 상태로 표시됩니다.
   ========================================================================= */

window.PAPA = {

  meta: {
    group: "명지초등학교 파파싱어즈",
    groupEn: "Myongji Papa Singers",
    subtitle: "아버지들의 합창단, 30년의 노래",
    founded: 1997,
    anniversaryYear: 2027,
    anniversaryLabel: "1997 – 2027",
    countdownTo: "2027-01-01",       // 30주년의 해가 시작되는 날
    countdownLabel: "30주년의 해까지",
    school: "명지초등학교",
    address: "서울특별시 서대문구 명지2길 32-20 (홍은동)",
    tel: "02-372-2872",
    fax: "02-375-6996",
    homepage: "https://www.myongji.net",
    youtube: "https://www.youtube.com/channel/UCAxMGUnbPmXfAq1ZYBPc8Yw",
    updated: "2026-12-13"
  },

  /* ---------------------------------------------------------------
     히어로 핵심 요약 (숫자는 데이터에서 자동 계산됩니다)
     --------------------------------------------------------------- */
  heroPoints: [
    "1997년 창단 · 2022년 모집 공고에 ‘창단 25년의 역사’로 기록",
    "매년 4학년 부자캠프의 특별 무대",
    "격년 음악학습발표회 · 참빛콰이어 협연 무대"
  ],

  /* ---------------------------------------------------------------
     파파싱어즈 이야기
     --------------------------------------------------------------- */
  story: {
    lead: "명지초등학교 아버지들의 합창단 ‘명지파파싱어즈’는 1997년에 창단되었습니다. 학교 공지에 남은 2022년 단원 모집 글은 파파싱어즈를 “1997년에 창단되어 25년의 역사를 갖고 있는 명지초등학교 아버지들의 음악활동 단체”로 소개합니다.",
    paragraphs: [
      "명지초등학교는 경연과 순위로 아이들을 줄 세우던 행사들을 없애고, 전교생이 무대에 서는 ‘음악학습발표회’와 ‘미술작품전시회’를 열어 왔습니다. 학교는 이것을 ‘모두가 주인공이 되는 학교’라는 말로 설명합니다. 2019년 발표회 안내 글은 “20여 년 전, 우리 학교는 학생들이 행복한 학교를 만들고자 모든 교내경연대회를 없애고 경쟁을 하여 순위를 매기는 행사들도 없앴다”고 적고 있습니다.",
      "파파싱어즈는 그 무대의 한 자리를 아버지들이 맡는 방식으로 자리를 잡았습니다. 학년별 연주와 참빛콰이어, 명지오케스트라가 이어지는 발표회에서 파파싱어즈는 ‘아빠의 바람, 그리고 기쁨’(2019) 같은 특별 무대로 이름을 올렸고, 4학년 부자캠프에서는 매년 아이들과 아버지들이 함께 모인 자리에 노래를 얹었습니다.",
      "2012년 창단 15주년 기념 제1회 연주회는 원천교회에서 열렸고, 이 자리에서는 소년소녀가장돕기 성금 전달식도 함께 있었습니다. 2017년 12월 16일에는 제3회 정기연주회가 열렸습니다. 아버지들의 노래는 학교 행사의 순서를 넘어, 아이들에게는 아버지의 다른 얼굴로, 아버지들에게는 학교로 들어가는 또 하나의 문으로 남았습니다."
    ],
    quote: {
      text: "공연 시간은 10분 남짓이지만 음악적 기량 향상과 성취감 외에도 연습하는 과정 중에 경험하고 습득한 조화로운 어울림의 중요성, 자기 절제, 타인과의 소통과 협력, 배려심 등등의 다양한 가치는 매우 소중한 교육적 성과입니다.",
      source: "명지초등학교, 제25회 음악학습발표회 안내 (2024-11-19)"
    }
  },

  /* ---------------------------------------------------------------
     3대 축
     --------------------------------------------------------------- */
  pillars: [
    {
      key: "camp",
      no: "01",
      title: "매년, 4학년 부자캠프",
      line: "아버지와 아이가 하루를 통째로 함께 보내는 명지의 전통 행사. 파파싱어즈는 이 자리의 특별 무대를 맡아 왔습니다.",
      facts: [
        "2018년 5월 26–27일 · 21회째 부자캠프에 ‘파파싱어즈의 특별출연’",
        "2019년 5월 25–26일 · 22회째 부자캠프에 ‘파파싱어즈의 특별출연’",
        "2022년 10월 15일 · 23회째 부자캠프(당일 행사) ‘파파싱어즈의 특별 공연’",
        "2025학년도·2026학년도 4학년 부자캠프 기록이 학교 행사 게시판에 있음"
      ],
      link: { label: "2019 부자캠프 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=212" }
    },
    {
      key: "concert",
      no: "02",
      title: "격년, 정기 음악회",
      line: "학교의 음악학습발표회가 격년으로 열리는 전통 위에서, 파파싱어즈는 따로 정기연주회 무대도 만들어 왔습니다.",
      facts: [
        "2012년 11월 17일 · 창단 15주년 기념 제1회 연주회 (원천교회)",
        "2017년 12월 16일 · 제3회 정기연주회 (영상 기록)",
        "2023년 · 참빛 Choir 정기연주회에 ‘파파싱어즈 아버지중창단’ 특별출연 (영상 기록)",
        "제2회를 비롯한 일부 회차는 확인 중입니다"
      ],
      link: { label: "제1회 연주회 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=10" }
    },
    {
      key: "stage",
      no: "03",
      title: "함께 서는 무대, 참빛콰이어",
      line: "전교생이 주인공이 되는 음악학습발표회에서 파파싱어즈는 학년 무대·참빛콰이어·명지오케스트라와 같은 날 같은 무대에 섰습니다.",
      facts: [
        "2015년 제21회 · 2017년 제22회(개교 50주년) · 2019년 제23회",
        "2022년 제24회 · 2024년 제25회 · 2026년 제26회",
        "2019년 제23회 파파싱어즈 무대 제목 ‘아빠의 바람, 그리고 기쁨’",
        "2023년 참빛 Choir 정기연주회 특별출연 영상이 학교 채널에 있음"
      ],
      link: { label: "2019 발표회 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=221" }
    }
  ],

  /* ---------------------------------------------------------------
     연혁 타임라인
     kind: 창단 | 연주회 | 음악학습발표회 | 부자캠프 | 모집 | 협연 | 예정
     src : 원문 링크 / 영상 링크 (없으면 null)
     --------------------------------------------------------------- */
  records: [
    {
      date: "1997", year: 1997, kind: "창단",
      title: "명지파파싱어즈 창단",
      body: "명지초등학교 아버지들의 음악활동 단체로 창단. 2022년 단원 모집 공고가 ‘1997년에 창단되어 25년의 역사’라고 기록합니다.",
      src: { label: "2022 모집 안내 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info1&wr_id=1165" }
    },
    {
      date: "2012.11.17", year: 2012, kind: "연주회",
      title: "창단 15주년 기념 제1회 연주회",
      body: "오후 7시 원천교회. 명지 가족과 친지, 명지 어린이들이 함께한 ‘풀코스 음악뷔페’ 무대였고, 소년소녀가장돕기 성금 전달식도 함께 열렸습니다.",
      src: { label: "명지초 공지 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=10" }
    },
    {
      date: "2014.11.15", year: 2014, kind: "협연",
      title: "온누리세라핌 공연에 파파싱어즈 찬조 출연 (영상)",
      body: "‘온누리세라핌 20141115 라밤바 - 명지파파싱어즈 찬조’라는 제목으로 외부 채널에 남은 기록입니다.",
      src: { label: "유튜브 영상", url: "https://www.youtube.com/watch?v=GXcufHaU0v0" }
    },
    {
      date: "2015.10.17", year: 2015, kind: "음악학습발표회",
      title: "제21회 음악학습발표회 — 파파싱어즈 ‘재치있는 공연’",
      body: "명지전문대학 체육관. 720명 전교생이 참여한 무대에서 명지오케스트라·참빛선교단과 함께 파파싱어즈가 ‘재치있는 공연’으로 소개되었습니다.",
      src: { label: "명지초 공지 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=94" }
    },
    {
      date: "2015.09.05", year: 2015, kind: "부자캠프",
      title: "2015학년도 5학년 부자캠프",
      body: "세월호 참사와 메르스로 두 차례 미뤄진 끝에 9월 5일 실시. 파파싱어즈 출연 여부는 원문에 적혀 있지 않습니다.",
      src: { label: "명지초 공지 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=80" }
    },
    {
      date: "2016.05.28–29", year: 2016, kind: "부자캠프",
      title: "2016학년도 4학년 부자캠프 (1박 2일)",
      body: "아빠 소개하기, 미니올림픽, 페이스페인팅, 캠프파이어로 이어진 1박 2일. 원문에 파파싱어즈 언급은 없습니다.",
      src: { label: "명지초 공지 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=112" }
    },
    {
      date: "2017.05.27–28", year: 2017, kind: "부자캠프",
      title: "2017학년도 4학년 부자캠프 (1박 2일)",
      body: "구조물 만들기, 미니올림픽, 레크레이션, 캠프파이어. 원문에 파파싱어즈 언급은 없습니다.",
      src: { label: "명지초 공지 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=145" }
    },
    {
      date: "2017.10.21", year: 2017, kind: "음악학습발표회",
      title: "개교 50주년 기념 제22회 음악학습발표회",
      body: "오후 2시–4시, 명지전문대학 체육관. 2000여 명의 학부모·명지 가족 앞에서 학년 무대와 함께 파파싱어즈·참빛선교단·명지오케스트라가 섰습니다.",
      src: { label: "명지초 공지 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=153" }
    },
    {
      date: "2017.12.16", year: 2017, kind: "연주회",
      title: "제3회 정기연주회",
      body: "전체 공연 영상과 ‘주는 나의 목자’, ‘해는뜨고 해는지며’, ‘우리가 꿈꾸는 세상’, ‘웃어요’, ‘주의 기도’, ‘도라지꽃’ 등의 곡별 영상이 남아 있습니다.",
      src: { label: "전체 공연 영상", url: "https://www.youtube.com/watch?v=OARr58g7jvk" }
    },
    {
      date: "2018.05.26–27", year: 2018, kind: "부자캠프",
      title: "제21회 4학년 ‘아이러 父’ 부자캠프",
      body: "미니올림픽·페이스페인팅·구조물 탑만들기에 이어 ‘파파싱어즈의 특별출연’, 밤에는 캠프파이어. 설문에서 거의 모든 항목이 90% 이상 만족도를 보였습니다.",
      src: { label: "명지초 공지 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=175" }
    },
    {
      date: "2019.05.25–26", year: 2019, kind: "부자캠프",
      title: "제22회 4학년 ‘아이러 父’ 부자캠프",
      body: "1박 2일. 5개 코너 미니올림픽, 페이스페인팅에 이어 ‘파파싱어즈의 특별출연’, 운동장 캠프파이어와 텐트에서의 하룻밤.",
      src: { label: "명지초 공지 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=212" }
    },
    {
      date: "2019.10.26", year: 2019, kind: "음악학습발표회",
      title: "제23회 음악학습발표회 — ‘아빠의 바람, 그리고 기쁨’",
      body: "명지전문대학 체육관. 1학년부터 6학년까지 전교생이 주인공이 된 무대에서 파파싱어즈는 ‘아빠의 바람, 그리고 기쁨’을 불렀습니다.",
      src: { label: "명지초 공지 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=221" }
    },
    {
      date: "2021.03.12", year: 2021, kind: "모집",
      title: "『명지 파파싱어즈』 단원 모집 안내",
      body: "이윤정 선생님 작성. 게시글 본문은 회원 전용으로 공개되어 있지 않고, 제목과 작성일만 확인됩니다.",
      src: { label: "게시글", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info1&wr_id=1061" }
    },
    {
      date: "2022.03.25", year: 2022, kind: "모집",
      title: "『명지 파파싱어즈』 단원 모집 안내",
      body: "대상 1·2·3학년 아버지, 모집 기간 4월 8일까지. 모집 공고문(PDF)과 홍보 영상이 첨부된 게시글입니다. 파파싱어즈가 ‘1997년 창단, 25년의 역사’로 소개됩니다.",
      src: { label: "명지초 공지 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info1&wr_id=1165" }
    },
    {
      date: "2022.10.15", year: 2022, kind: "부자캠프",
      title: "2022 4학년 ‘아이러 父 부자캠프’ (23회)",
      body: "오후 2시부터 9시까지 당일 행사. 2019년 22회 이후 3년 만에 열린 캠프로, ‘파파싱어즈의 특별 공연’이 부자캠프를 빛냈습니다.",
      src: { label: "명지초 공지 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=267" }
    },
    {
      date: "2022.10.29", year: 2022, kind: "음악학습발표회",
      title: "제24회 음악학습발표회",
      body: "명지전문대학 특설무대. 각 학년 연주와 참빛 choir, 오케스트라에 이어 파파싱어즈의 특별 연주가 펼쳐졌습니다.",
      src: { label: "명지초 공지 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=268" }
    },
    {
      date: "2023.06.13", year: 2023, kind: "부자캠프",
      title: "2023 4학년 ‘아이러 父 캠프’ — 아빠들의 학교 나들이",
      body: "교정 안에서 아빠와 단둘이 보내는 하루. 파파싱어즈 공연 여부는 원문에 적혀 있지 않습니다.",
      src: { label: "명지초 공지 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=273" }
    },
    {
      date: "2023", year: 2023, kind: "협연",
      title: "참빛 Choir 정기연주회 — 파파싱어즈 아버지중창단 특별출연",
      body: "학교 공식 채널에 ‘2023 참빛 Choir 정기연주회 - 파파싱어즈 아버지중창단(특별출연)’ 영상이 남아 있습니다. 정확한 공연 날짜는 영상 제목에서 확인되지 않습니다.",
      src: { label: "유튜브 영상", url: "https://www.youtube.com/watch?v=xWs5p6i-LWU" }
    },
    {
      date: "2024.03.04", year: 2024, kind: "모집",
      title: "2024년 명지 파파싱어즈 단원 모집",
      body: "관리자 작성 공지. 게시글 본문은 회원 전용으로 공개되어 있지 않습니다.",
      src: { label: "게시글", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info1&wr_id=1346" }
    },
    {
      date: "2024.10.26", year: 2024, kind: "음악학습발표회",
      title: "제25회 음악학습발표회",
      body: "명지전문대학 체육관 특설무대. 1–6학년 학년별 연주, 참빛 choir, 명지오케스트라와 함께 파파싱어즈의 특별 연주가 있었습니다.",
      src: { label: "명지초 공지 원문", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&wr_id=286" }
    },
    {
      date: "2025", year: 2025, kind: "부자캠프",
      title: "2025학년도 부자캠프",
      body: "학교 ‘행사동영상’ 게시판에 기록이 있습니다. 본문은 회원 전용이어서 세부 내용은 확인하지 못했습니다.",
      src: { label: "행사동영상 게시판", url: "https://www.myongji.net/bbs/board.php?bo_table=a_schoolinfo3&wr_id=163" }
    },
    {
      date: "2026", year: 2026, kind: "음악학습발표회",
      title: "제26회 음악학습발표회 — 파파싱어즈 무대 영상",
      body: "학교 공식 채널에 ‘제 26회 음악학습발표회 파파싱어즈’ 영상이 올라 있습니다. 발표회 본문은 회원 전용입니다.",
      src: { label: "유튜브 영상", url: "https://www.youtube.com/watch?v=I2V8ZRrbcJE" }
    },
    {
      date: "2026", year: 2026, kind: "부자캠프",
      title: "2026학년도 4학년 부자캠프",
      body: "학교 ‘행사동영상’ 게시판에 기록이 있습니다. 본문은 회원 전용이어서 세부 내용은 확인하지 못했습니다.",
      src: { label: "행사동영상 게시판", url: "https://www.myongji.net/bbs/board.php?bo_table=a_schoolinfo3&wr_id=170" }
    },
    {
      date: "2027", year: 2027, kind: "예정",
      title: "창단 30주년",
      body: "1997년 창단으로부터 30년. 30주년 기념 연주회와 단원 앨범은 이 아카이브에서 계속 채워집니다.",
      src: null
    }
  ],

  /* ---------------------------------------------------------------
     영상 자료관
     cat: 정기연주회 | 부자캠프 | 음악학습발표회 | 참빛콰이어 | 기타
     --------------------------------------------------------------- */
  videos: [
    {
      id: "I2V8ZRrbcJE", cat: "음악학습발표회", year: 2026,
      title: "제 26회 음악학습발표회 파파싱어즈",
      channel: "명지초등학교", duration: "8:53",
      note: "최근 무대. 발표회 전체가 아니라 파파싱어즈 순서만 담긴 영상입니다."
    },
    {
      id: "XZWfae_kP1g", cat: "음악학습발표회", year: 2024,
      title: "제25회 음악학습발표회 - 명지파파싱어즈",
      channel: "명지초등학교", duration: "9:25",
      note: "2024년 제25회 발표회 파파싱어즈 순서."
    },
    {
      id: "2YKUFX30Pg0", cat: "음악학습발표회", year: 2022,
      title: "제24회 음악학습발표회 파파싱어즈",
      channel: "명지초등학교", duration: "8:38",
      note: "2022년 제24회 발표회 파파싱어즈 순서."
    },
    {
      id: "DTIzBfNQhhI", cat: "음악학습발표회", year: 2024,
      title: "제25회 음악학습발표회 (전체)",
      channel: "명지초등학교", duration: "1:13:22",
      note: "학년별 무대와 참빛콰이어·오케스트라·파파싱어즈가 이어지는 발표회 전체 영상."
    },
    {
      id: "OARr58g7jvk", cat: "정기연주회", year: 2017,
      title: "명지파파싱어즈 제3회 정기연주회(20171216)",
      channel: "Hakyong Kim", duration: "1:09:35",
      note: "제3회 정기연주회 전체 공연. 외부 채널에 남은 기록입니다."
    },
    {
      id: "2C5knlYVazg", cat: "정기연주회", year: 2017,
      title: "웃어요 (명지파파싱어즈 제3회 정기연주회)",
      channel: "Hakyong Kim", duration: "2:26",
      note: "제3회 정기연주회 곡별 영상."
    },
    {
      id: "8qXCmYLF238", cat: "정기연주회", year: null,
      title: "Kyrie_Festival mass (HD, 명지파파싱어즈)",
      channel: "미디어 존", duration: "2:28",
      note: "파파싱어즈 무대를 HD로 담은 외부 채널 영상. 공연 회차는 확인 중입니다."
    },
    {
      id: "VqbhRvh5OkQ", cat: "정기연주회", year: null,
      title: "For the beauty of the earth (HD, 아름다운 세상 주신 주께, 명지파파싱어즈)",
      channel: "미디어 존", duration: "3:23",
      note: "‘아름다운 세상 주신 주께’ 한국어 무대. 공연 회차는 확인 중입니다."
    },
    {
      id: "GXcufHaU0v0", cat: "기타", year: 2014,
      title: "온누리세라핌 20141115 라밤바 - 명지파파싱어즈 찬조",
      channel: "노지윤", duration: "2:23",
      note: "다른 단체 공연에 파파싱어즈가 찬조 출연한 기록."
    },
    {
      id: "a3sQBDhuxsc", cat: "부자캠프", year: 2022,
      title: "2022 아이러父 부자캠프",
      channel: "명지초등학교", duration: "16:49",
      note: "2022년 23회 부자캠프 영상. 파파싱어즈 특별 공연이 있던 행사입니다."
    },
    {
      id: "ksV2tE6BohY", cat: "부자캠프", year: null,
      title: "명지초등학교 아이러父 부자캠프",
      channel: "명지초등학교", duration: "8:06",
      note: "연도 표기가 없는 부자캠프 영상. 촬영 연도는 확인 중입니다."
    },
    {
      id: "xWs5p6i-LWU", cat: "참빛콰이어", year: 2023,
      title: "2023 참빛 Choir 정기연주회 - 파파싱어즈 아버지중창단(특별출연)",
      channel: "명지초등학교", duration: "8:39",
      note: "참빛 Choir 정기연주회에 아버지중창단으로 특별출연한 무대."
    },
    {
      id: "iUT_pMFKOMU", cat: "참빛콰이어", year: 2026,
      title: "제 26회 음악학습발표회 참빛콰이어",
      channel: "명지초등학교", duration: "11:48",
      note: "같은 발표회에서 파파싱어즈와 나란히 선 참빛콰이어 무대."
    },
    {
      id: "nkZxIi8QdEg", cat: "참빛콰이어", year: 2024,
      title: "제25회 음악학습발표회 - 참빛콰이어",
      channel: "명지초등학교", duration: "5:40",
      note: "2024년 제25회 발표회 참빛콰이어 무대."
    },
    {
      id: "fTWTASFe5wA", cat: "참빛콰이어", year: 2022,
      title: "제24회 음악학습발표회 참빛콰이어 The way to the Lord",
      channel: "명지초등학교", duration: "6:41",
      note: "2022년 제24회 발표회 참빛콰이어 무대."
    },
    {
      id: "iSzGkGqUtzg", cat: "참빛콰이어", year: null,
      title: "참빛Choir 25주년 기념 뮤지컬",
      channel: "명지초등학교", duration: "27:39",
      note: "참빛콰이어 창단 25주년 기념 공연 뮤지컬."
    },
    {
      id: "tk9vtoz8HxU", cat: "참빛콰이어", year: null,
      title: "참빛Choir 25주년 기념 음악회",
      channel: "명지초등학교", duration: "37:28",
      note: "참빛콰이어 창단 25주년 기념 음악회."
    },
    {
      id: "lyrZWzNqDvw", cat: "기타", year: null,
      title: "명지파파싱어즈 '빛과 소금되어'",
      channel: "명지초등학교", duration: "5:12",
      note: "곡 단위로 올라온 파파싱어즈 무대. 연도는 확인 중입니다."
    },
    {
      id: "8bldgn1Snx0", cat: "기타", year: null,
      title: "명지파파싱어즈 '젊은 그대'",
      channel: "명지초등학교", duration: "3:31",
      note: "곡 단위로 올라온 파파싱어즈 무대. 연도는 확인 중입니다."
    }
  ],

  /* ---------------------------------------------------------------
     연도별 단원 앨범 (아버지들 증명사진)
     years       : 탭에 표시할 연도 (최신순)
     members     : 실제 단원. 없으면 화면에 자리만 표시됩니다.
                   { year, name, term(기수), part, photo, note }
     placeholder : 연도별 ‘빈 자리’ 카드 수
     --------------------------------------------------------------- */
  albums: {
    years: [2027, 2026, 2025, 2024, 2022, 2019, 2012],
    placeholder: 8,
    members: [
      // 예시 형식 (실제 자료를 받으면 아래처럼 채우면 바로 표시됩니다)
      // { year: 2027, name: "홍길동", term: "30기", part: "테너", photo: "photos/2027/hong.jpg", note: "" },
    ]
  },

  /* ---------------------------------------------------------------
     지휘자 · 반주자 · 운영진
     { year, role, name, since, note }  — 이름은 확정 전 null 로 두세요.
     --------------------------------------------------------------- */
  staff: [
    { year: 2027, role: "지휘자", name: null, since: null, note: "2027학년도 지휘자 확정 후 등록" },
    { year: 2027, role: "반주자", name: null, since: null, note: "2027학년도 반주자 확정 후 등록" },
    { year: 2027, role: "단장", name: null, since: null, note: "학교 담당 교사" },
    { year: 2027, role: "회장", name: null, since: null, note: "2027 30주년 회장단" },
    { year: 2027, role: "부회장", name: null, since: null, note: "2027 30주년 회장단" },
    { year: 2027, role: "총무·회계", name: null, since: null, note: "운영진" },
    { year: 2027, role: "파트장 (테너·베이스)", name: null, since: null, note: "파트별 자리" },
    { year: 2027, role: "악보·자료", name: null, since: null, note: "악보와 자료실 관리" },
    { year: 2026, role: "지휘자", name: null, since: null, note: "지난해 지도진 — 기록 등록 대기" },
    { year: 2026, role: "반주자", name: null, since: null, note: "지난해 지도진 — 기록 등록 대기" }
  ],

  /* ---------------------------------------------------------------
     2027 30주년 회장단 인사말 (실명·연락처는 공개 전까지 비워 둡니다)
     --------------------------------------------------------------- */
  greeting: {
    year: 2027,
    title: "2027 30주년 회장단 인사말",
    status: "등록 예정",
    body: "30주년을 맞는 해의 인사말이 이 자리에 들어갑니다. 회장단 인사말과 30주년 준비위원회 소개는 확정되는 대로 이 아카이브에 등록됩니다.",
    recruit: {
      title: "2027 신입 단원 모집 안내",
      status: "등록 예정",
      body: "모집 대상과 기간, 오디션 일정이 확정되면 학교 공지와 같은 내용으로 이곳에 안내합니다. 그 전까지는 학교 공지사항의 최신 모집 글을 확인해 주세요.",
      link: { label: "명지초 공지사항", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info1" }
    }
  },

  /* ---------------------------------------------------------------
     연간 연습 · 행사 스케줄
     status: confirmed | pending  (pending 은 ‘확인 중/등록 예정’으로 표시)
     --------------------------------------------------------------- */
  schedule: [
    { when: "3월", title: "연간 연습 시작 · 신입 단원 환영", cat: "연습", status: "pending", note: "연습 요일·장소는 확정 후 등록" },
    { when: "4월", title: "신입 단원 모집 마감", cat: "모집", status: "pending", note: "2022년에는 4월 8일 마감이었습니다" },
    { when: "5–6월", title: "4학년 ‘아이러 父’ 부자캠프 — 특별 무대", cat: "행사", status: "confirmed", note: "매년 열리는 명지의 전통 행사" },
    { when: "7–8월", title: "여름 방학 · 하반기 곡 준비", cat: "연습", status: "pending", note: "여름 연습 일정은 해마다 다릅니다" },
    { when: "10월", title: "음악학습발표회 (격년) — 학년·참빛콰이어·오케스트라와 함께", cat: "공연", status: "confirmed", note: "2019·2022·2024·2026년 10월에 열렸습니다" },
    { when: "12월", title: "정기연주회 (격년)", cat: "공연", status: "pending", note: "제1회는 11월, 제3회는 12월 16일이었습니다" },
    { when: "2027", title: "창단 30주년 기념 연주회", cat: "30주년", status: "pending", note: "일시·장소 등록 예정" }
  ],

  /* ---------------------------------------------------------------
     자료실
     status: pending(등록 예정) | link(원문 링크) | ready(파일 있음 → url)
     --------------------------------------------------------------- */
  files: [
    { year: 2027, cat: "참가신청서", title: "2027 파파싱어즈 참가신청서", type: "HWP", status: "pending", url: null, note: "양식 확정 후 등록" },
    { year: 2027, cat: "참가신청서", title: "2027 파파싱어즈 참가신청서 (PDF)", type: "PDF", status: "pending", url: null, note: "출력·제출용" },
    { year: 2027, cat: "일정표", title: "2027 연간 연습·행사 일정표", type: "PDF", status: "pending", url: null, note: "연습 요일 확정 후 등록" },
    { year: 2027, cat: "악보", title: "30주년 기념 연주회 악보 묶음", type: "ZIP", status: "pending", url: null, note: "선곡 확정 후 등록" },
    { year: 2026, cat: "공지", title: "제26회 음악학습발표회 안내 (학교 행사 게시판)", type: "LINK", status: "link", url: "https://www.myongji.net/bbs/board.php?bo_table=a_schoolinfo3&wr_id=172", note: "본문은 학교 회원 전용" },
    { year: 2024, cat: "모집", title: "2024년 명지 파파싱어즈 단원 모집 (학교 공지)", type: "LINK", status: "link", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info1&wr_id=1346", note: "본문은 학교 회원 전용" },
    { year: 2022, cat: "모집", title: "2022 명지파파싱어즈 모집공고문", type: "PDF", status: "link", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info1&wr_id=1165", note: "학교 게시글에 PDF·홍보영상 첨부" },
    { year: 2021, cat: "모집", title: "『명지 파파싱어즈』 단원 모집 안내", type: "LINK", status: "link", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info1&wr_id=1061", note: "본문은 학교 회원 전용" }
  ],

  /* ---------------------------------------------------------------
     기록 출처
     --------------------------------------------------------------- */
  sources: [
    { label: "명지초등학교 학교홍보 게시판 (파파싱어즈 검색)", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info2&sfl=wr_subject%7C%7Cwr_content&stx=%ED%8C%8C%ED%8C%8C%EC%8B%B1%EC%96%B4%EC%A6%88", note: "공지 9건 — 본문 공개" },
    { label: "명지초등학교 공지사항 (파파싱어즈 검색)", url: "https://www.myongji.net/bbs/board.php?bo_table=a_info1&sfl=wr_subject%7C%7Cwr_content&stx=%ED%8C%8C%ED%8C%8C%EC%8B%B1%EC%96%B4%EC%A6%88", note: "단원 모집 3건 — 2건은 회원 전용" },
    { label: "명지초등학교 YouTube 채널", url: "https://www.youtube.com/channel/UCAxMGUnbPmXfAq1ZYBPc8Yw", note: "공식 채널 영상" },
    { label: "명지초등학교 홈페이지", url: "https://www.myongji.net", note: "주소·연락처·학교 안내" }
  ]
};
