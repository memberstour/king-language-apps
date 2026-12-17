/* =========================================================================
   히든로컬타임즈 · Hidden Local Times — prototype app logic
   ========================================================================= */
(function () {
  'use strict';

  var BRAND = {
    ko: { name: '히든로컬타임즈', alt: 'Hidden Local Times' },
    en: { name: 'Hidden Local Times', alt: '히든로컬타임즈' },
    ja: { name: 'ヒドゥンローカルタイムズ', alt: 'Hidden Local Times' },
    zh: { name: '隐藏本地时报', alt: 'Hidden Local Times' }
  };
  var LOCALE = { ko: 'ko-KR', en: 'en-GB', ja: 'ja-JP', zh: 'zh-CN' };

  var CATS = [
    { id: 'all', label: { ko: '전체', en: 'All', ja: 'すべて', zh: '全部' } },
    { id: 'korea', label: { ko: '한국 로컬', en: 'Korea Local', ja: '韓国ローカル', zh: '韩国本地' } },
    { id: 'global', label: { ko: '글로벌 로컬', en: 'Global Local', ja: 'グローバルローカル', zh: '全球本地' } },
    { id: 'food', label: { ko: '축제·미식', en: 'Festivals & Food', ja: '祭り・美食', zh: '庆典·美食' } },
    { id: 'industry', label: { ko: '관광 산업', en: 'Travel Industry', ja: '観光産業', zh: '旅游产业' } },
    { id: 'photo', label: { ko: '현장 포토·영상', en: 'Photo & Video', ja: '現場フォト・映像', zh: '现场图片·影像' } },
    { id: 'desk', label: { ko: '편집국 접수', en: 'From the Desk', ja: '編集局受付', zh: '编辑部来稿' } }
  ];

  var T = {
    skip: { ko: '본문으로 바로 가기', en: 'Skip to content', ja: '本文へ', zh: '跳到正文' },
    edition: { ko: '창간 준비호', en: 'Launch edition', ja: '創刊準備号', zh: '创刊准备号' },
    tagline: {
      ko: '아무도 알려 주지 않은 지역을 찾아다니는 로컬·여행 전문 인터넷신문',
      en: 'A local and travel newspaper that goes looking for the places nobody told you about',
      ja: '誰も教えてくれなかった地域を訪ねるローカル・旅行専門のインターネット新聞',
      zh: '专门寻找没人告诉你的地方的本地·旅行网络报纸'
    },
    searchLabel: { ko: '기사 검색', en: 'Search stories', ja: '記事検索', zh: '搜索报道' },
    searchPh: { ko: '기사 검색', en: 'Search stories', ja: '記事検索', zh: '搜索报道' },
    submitBtn: { ko: '기사 송고', en: 'Submit a story', ja: '記事投稿', zh: '投稿' },
    breaking: { ko: '속보', en: 'BREAKING', ja: '速報', zh: '快讯' },
    latest: { ko: '최신 기사', en: 'Latest stories', ja: '最新記事', zh: '最新报道' },
    leadLabel: { ko: '주요 기사', en: 'Top stories', ja: '主要記事', zh: '头条' },
    railRank: { ko: '많이 읽은 기사', en: 'Most read', ja: 'よく読まれた記事', zh: '最多阅读' },
    railRegion: { ko: '지역 특집', en: 'By place', ja: '地域特集', zh: '地方特辑' },
    railPassTitle: { ko: '이 지역 여행, 한 번에 예약', en: 'Book the places you just read about', ja: 'この地域の旅をまとめて予約', zh: '把刚读到的旅行一次订好' },
    railPassDesc: { ko: '기사 속 골목과 시장을 일정으로 옮겨 드립니다.', en: 'We turn the alleys and markets in these stories into an itinerary.', ja: '記事の路地と市場を日程に組み替えます。', zh: '把文中的小巷与市集排成行程。' },
    railPassGo: { ko: '여행 상품 보기 →', en: 'See trips →', ja: '旅行商品を見る →', zh: '查看行程 →' },
    railDesk: { ko: '편집국 · 제보', en: 'Newsroom · Tips', ja: '編集局・情報提供', zh: '编辑部·爆料' },
    railDeskText: {
      ko: '현장에서 본 것을 보내 주세요. 접수된 기사는 뉴스 목록에 바로 노출됩니다.',
      en: 'Send us what you saw on the ground. Submitted pieces appear in the list right away.',
      ja: '現場で見たことをお送りください。投稿記事は一覧にすぐ表示されます。',
      zh: '把你现场看到的发给我们。投稿会立即出现在列表中。'
    },
    railDeskBtn: { ko: '기사 송고(편집국) 열기', en: 'Open the newsroom desk', ja: '記事投稿（編集局）を開く', zh: '打开编辑部投稿' },
    emptyTitle: { ko: '조건에 맞는 기사가 없습니다.', en: 'No stories match this filter.', ja: '条件に合う記事がありません。', zh: '没有符合条件的报道。' },
    emptyReset: { ko: '전체 기사 보기', en: 'Show all stories', ja: 'すべての記事を見る', zh: '查看全部报道' },
    footLaw: {
      ko: '히든로컬타임즈는 「신문 등의 진흥에 관한 법률」에 따른 인터넷신문 등록을 준비하고 있으며, 자체 생산 기사 30% 이상 편성과 주 1회 이상 발행을 준수합니다. 게재된 기사는 창간 준비호 샘플 콘텐츠를 포함합니다.',
      en: 'Hidden Local Times is preparing registration as an internet newspaper under the Act on the Promotion of Newspapers. It maintains a minimum of 30% self-produced articles and publishes at least weekly. Some stories in this launch edition are sample content.',
      ja: 'ヒドゥンローカルタイムズは新聞等の振興に関する法律に基づくインターネット新聞の登録を準備中で、自社制作記事30%以上と週1回以上の発行を守ります。掲載記事には創刊準備号のサンプルが含まれます。',
      zh: '隐藏本地时报正在按《报纸等振兴法》办理网络报纸登记，并遵守自采报道不低于30%、每周至少发行一次的规定。本刊部分报道为创刊准备号样例内容。'
    },
    footYouth: { ko: '청소년보호정책', en: 'Youth protection policy', ja: '青少年保護方針', zh: '青少年保护政策' },
    footEthics: { ko: '기사 윤리·정정 보도', en: 'Ethics & corrections', ja: '記事倫理・訂正方針', zh: '报道伦理·更正' },
    footPrivacy: { ko: '개인정보 처리방침', en: 'Privacy policy', ja: '個人情報の取扱い', zh: '个人信息处理方针' },
    infoKicker: { ko: '안내', en: 'Policy', ja: 'ご案内', zh: '说明' },
    edDesk: { ko: '편집국', en: 'Newsroom', ja: '編集局', zh: '编辑部' },
    edTitle: { ko: '기사 송고', en: 'Submit a story', ja: '記事を投稿する', zh: '提交报道' },
    edSub: {
      ko: '제목과 본문을 입력하면 편집국 접수함에 등록되고 뉴스 목록에도 즉시 노출됩니다. 데모 데이터는 이 브라우저(localStorage)에만 저장됩니다.',
      en: 'Fill in the headline and body: the piece is filed in the desk and appears in the story list at once. Demo data stays in this browser only (localStorage).',
      ja: '見出しと本文を入れると編集局の受付に登録され、記事一覧にもすぐ表示されます。デモデータはこのブラウザ（localStorage）にのみ保存されます。',
      zh: '填写标题和正文后会登记到编辑部收件箱，并立即出现在报道列表中。演示数据仅保存在本浏览器（localStorage）。'
    },
    edHeadline: { ko: '제목', en: 'Headline', ja: '見出し', zh: '标题' },
    edCat: { ko: '카테고리', en: 'Category', ja: 'カテゴリ', zh: '分类' },
    edAuthor: { ko: '작성자', en: 'Byline', ja: '執筆者', zh: '作者' },
    edDek: { ko: '요약', en: 'Summary', ja: '要約', zh: '摘要' },
    edBody: { ko: '본문', en: 'Body', ja: '本文', zh: '正文' },
    edSubmit: { ko: '기사 송고', en: 'File the story', ja: '投稿する', zh: '提交' },
    edCancel: { ko: '닫기', en: 'Close', ja: '閉じる', zh: '关闭' },
    edListTitle: { ko: '편집국 접수함', en: 'Desk inbox', ja: '編集局の受付', zh: '编辑部收件箱' },
    edListEmpty: { ko: '아직 접수된 기사가 없습니다.', en: 'No stories filed yet.', ja: 'まだ投稿はありません。', zh: '还没有投稿。' },
    edErrTitle: { ko: '제목을 2자 이상 입력해 주세요.', en: 'Enter a headline of at least 2 characters.', ja: '見出しを2文字以上入力してください。', zh: '标题至少输入2个字。' },
    edErrAuthor: { ko: '작성자를 입력해 주세요.', en: 'Enter a byline.', ja: '執筆者を入力してください。', zh: '请填写作者。' },
    edErrDek: { ko: '요약을 5자 이상 입력해 주세요.', en: 'Enter a summary of at least 5 characters.', ja: '要約を5文字以上入力してください。', zh: '摘要至少5个字。' },
    edErrBody: { ko: '본문을 10자 이상 입력해 주세요.', en: 'Enter a body of at least 10 characters.', ja: '本文を10文字以上入力してください。', zh: '正文至少10个字。' },
    readMin: { ko: '{n}분 읽기', en: '{n} min read', ja: '{n}分で読める', zh: '{n}分钟阅读' },
    related: { ko: '관련 기사', en: 'Related stories', ja: '関連記事', zh: '相关报道' },
    share: { ko: '공유', en: 'Share', ja: '共有', zh: '分享' },
    copyLink: { ko: '링크 복사', en: 'Copy link', ja: 'リンクをコピー', zh: '复制链接' },
    nativeShare: { ko: '공유하기', en: 'Share', ja: '共有する', zh: '分享' },
    passBanner: { ko: 'Korea Pass에서 이 지역 여행 보기', en: 'See this region on Korea Pass', ja: 'Korea Passでこの地域の旅を見る', zh: '在Korea Pass查看该地区旅行' },
    passBannerSmall: { ko: '골목·시장·축제를 일정으로 묶어 예약까지 한 번에.', en: 'Alleys, markets and festivals bundled into one bookable itinerary.', ja: '路地・市場・祭りを日程にまとめ、予約まで一括で。', zh: '把小巷、市集与庆典排成可预订的行程。' },
    sampleNote: {
      ko: '※ 이 기사는 창간 준비호 샘플 콘텐츠입니다. 사진은 위키미디어 공용의 자유 라이선스 자료사진입니다.',
      en: 'Note: this story is sample content for the launch edition. Photographs are freely licensed files from Wikimedia Commons.',
      ja: '※ この記事は創刊準備号のサンプルです。写真はウィキメディア・コモンズのフリーライセンス資料です。',
      zh: '※ 本报道为创刊准备号样例内容，图片为维基共享资源的自由许可资料照片。'
    },
    toastCopy: { ko: '기사 링크를 복사했습니다.', en: 'Story link copied.', ja: '記事リンクをコピーしました。', zh: '已复制报道链接。' },
    toastShared: { ko: '공유 창을 열었습니다.', en: 'Share sheet opened.', ja: '共有画面を開きました。', zh: '已打开分享面板。' },
    toastFiled: { ko: '기사가 편집국 접수함에 등록되었습니다.', en: 'Story filed to the desk inbox.', ja: '記事を編集局の受付に登録しました。', zh: '报道已登记到编辑部收件箱。' },
    toastDeleted: { ko: '접수 기사를 삭제했습니다.', en: 'Filed story deleted.', ja: '投稿記事を削除しました。', zh: '已删除投稿。' },
    searchResult: { ko: '‘{q}’ 검색 결과 {n}건', en: '{n} result(s) for “{q}”', ja: '「{q}」の検索結果 {n}件', zh: '“{q}”的搜索结果 {n}条' },
    placeResult: { ko: '{p} 기사 {n}건', en: '{n} stories from {p}', ja: '{p}の記事 {n}件', zh: '{p}的报道 {n}条' },
    catResult: { ko: '{c} 기사 {n}건', en: '{c}: {n} stories', ja: '{c}の記事 {n}件', zh: '{c}：{n}条' },
    deskRead: { ko: '제보', en: 'Tip', ja: '投稿', zh: '来稿' },
    tickerTag: { ko: '현장', en: 'FIELD', ja: '現場', zh: '现场' },
    tickerNew: { ko: '창간', en: 'LAUNCH', ja: '創刊', zh: '创刊' },
    tickerText: {
      ko: '히든로컬타임즈가 창간 준비호를 올렸습니다 — 한국과 세계의 숨은 골목을 찾아다닙니다',
      en: 'Hidden Local Times opens its launch edition — looking for the hidden alleys of Korea and the world',
      ja: 'ヒドゥンローカルタイムズが創刊準備号を公開——韓国と世界の隠れた路地を訪ねます',
      zh: '隐藏本地时报上线创刊准备号——寻访韩国与世界的小巷'
    }
  };

  var INFO = {
    youth: {
      title: { ko: '청소년보호정책', en: 'Youth protection policy', ja: '青少年保護方針', zh: '青少年保护政策' },
      body: {
        ko: ['히든로컬타임즈는 청소년이 유해한 정보에 노출되지 않도록 다음과 같이 운영합니다.', '청소년 유해 매체물은 게재하지 않으며, 제보·송고된 기사도 게재 전 같은 기준으로 확인합니다.', '청소년보호책임자는 이승우이며, 관련 신고는 편집국 메일로 접수합니다.'],
        en: ['Hidden Local Times operates so that young readers are not exposed to harmful material.', 'We publish no material harmful to youth, and stories submitted through the desk are checked against the same standard before publication.', 'The youth protection officer is Lee Seung-woo; reports go to the newsroom mailbox.'],
        ja: ['ヒドゥンローカルタイムズは青少年が有害情報に触れないよう運営します。', '青少年に有害な資料は掲載せず、投稿記事も掲載前に同じ基準で確認します。', '青少年保護責任者はイ・スンウで、通報は編集局のメールで受け付けます。'],
        zh: ['隐藏本地时报确保青少年不接触有害信息。', '不刊载对青少年有害的内容，投稿也会按同一标准在刊发前审核。', '青少年保护负责人为李承佑，举报请发送至编辑部邮箱。']
      }
    },
    ethics: {
      title: { ko: '기사 윤리·정정 보도', en: 'Ethics & corrections', ja: '記事倫理・訂正方針', zh: '报道伦理·更正' },
      body: {
        ko: ['히든로컬타임즈는 취재원 보호와 사실 확인을 우선합니다.', '오보가 확인되면 해당 기사에 정정 사실과 시각을 명시하고, 같은 내용을 다시 게재하지 않습니다.', '정정 요청은 편집국 메일로 보내 주시면 접수 순서대로 확인합니다.'],
        en: ['Hidden Local Times puts source protection and verification first.', 'When an error is confirmed, the correction and its time are marked on the story, and the same error is not repeated.', 'Correction requests go to the newsroom mailbox and are checked in order of receipt.'],
        ja: ['ヒドゥンローカルタイムズは取材源の保護と事実確認を優先します。', '誤報が確認された場合、該当記事に訂正内容と時刻を明記し、同じ内容を再掲しません。', '訂正の要請は編集局のメールで受け付け、順次確認します。'],
        zh: ['隐藏本地时报以保护消息来源和核实事实为先。', '确认误报后，将在该报道中注明更正内容与时间，并不再重复同一错误。', '更正请求请发送至编辑部邮箱，按收到顺序核实。']
      }
    },
    privacy: {
      title: { ko: '개인정보 처리방침', en: 'Privacy policy', ja: '個人情報の取扱い', zh: '个人信息处理方针' },
      body: {
        ko: ['이 사이트의 편집국 데모는 입력한 기사 내용을 이용자의 브라우저(localStorage)에만 저장하며 서버로 전송하지 않습니다.', '검색어와 언어 설정도 화면 표시 목적으로만 사용됩니다.', '문의는 편집국 메일로 받습니다.'],
        en: ['The newsroom demo on this site stores what you type only in your browser (localStorage); nothing is sent to a server.', 'Search terms and language choice are used only to render the screen.', 'Enquiries go to the newsroom mailbox.'],
        ja: ['このサイトの編集局デモは、入力内容を利用者のブラウザ（localStorage）にのみ保存し、サーバーへ送信しません。', '検索語と言語設定も画面表示の目的にのみ使います。', 'お問い合わせは編集局のメールで受け付けます。'],
        zh: ['本站编辑部演示仅将输入内容保存在用户浏览器（localStorage），不发送到服务器。', '搜索词与语言设置仅用于画面显示。', '咨询请发送至编辑部邮箱。']
      }
    }
  };

  var STORE_KEY = 'hlt.savedArticles.v1';
  var LANG_KEY = 'hlt.lang';
  var VIEWS = [14820, 11260, 9840, 8420, 7910, 6450, 5980, 5230, 4810];

  var state = { lang: 'ko', cat: 'all', place: null, query: '', saved: [] };
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function t(key, vars) {
    var v = T[key];
    var s = v ? (v[state.lang] || v.ko) : key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  function pick(obj, lang) {
    if (!obj) return '';
    return obj[lang] || obj.ko || obj.en || '';
  }
  function capText(cap, lang) {
    if (!cap) return '';
    return cap[lang] || cap.en || cap.ko || '';
  }

  /* ---------------------------------------------------------------- data */
  function baseArticles() {
    return (window.HLT_ARTICLES || []).slice();
  }
  function allArticles() {
    var saved = state.saved.slice();
    var list = saved.concat(baseArticles());
    return list.sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
  }
  function findArticle(id) {
    var list = allArticles();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function catLabel(id) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return pick(CATS[i].label, state.lang);
    return id;
  }
  function articleCat(a) { return a.isUser ? 'desk' : a.cat; }

  function fmtDate(iso, withTime) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    var s = d.getFullYear() + '.' + p(d.getMonth() + 1) + '.' + p(d.getDate());
    if (withTime) s += ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    return s;
  }
  function todayLine() {
    var d = new Date();
    try {
      return new Intl.DateTimeFormat(LOCALE[state.lang], { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(d);
    } catch (e) {
      return fmtDate(d.toISOString());
    }
  }

  /* ------------------------------------------------------------- storage */
  function loadSaved() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      state.saved = Array.isArray(arr) ? arr.filter(function (a) { return a && a.id && a.title; }) : [];
    } catch (e) { state.saved = []; }
  }
  function persistSaved() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state.saved)); } catch (e) { /* quota / private mode */ }
  }
  function loadLang() {
    var l = null;
    try { l = localStorage.getItem(LANG_KEY); } catch (e) { /* ignore */ }
    if (!l) {
      var nav = (navigator.language || 'ko').slice(0, 2).toLowerCase();
      l = ['ko', 'en', 'ja', 'zh'].indexOf(nav) >= 0 ? nav : 'ko';
    }
    return ['ko', 'en', 'ja', 'zh'].indexOf(l) >= 0 ? l : 'ko';
  }

  /* ------------------------------------------------------------ rendering */
  function setLang(lang, silent) {
    state.lang = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
    document.title = BRAND[lang].name + ' · ' + BRAND[lang].alt;

    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $('#mastKo').textContent = BRAND[lang].name;
    $('#mastEn').textContent = BRAND[lang].alt;
    $('#issueDate').textContent = todayLine();

    $$('#langSwitch button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    var catSelect = $('#edCat');
    if (catSelect) {
      catSelect.innerHTML = CATS.filter(function (c) { return c.id !== 'all' && c.id !== 'desk'; })
        .map(function (c) { return '<option value="' + c.id + '">' + esc(pick(c.label, lang)) + '</option>'; }).join('');
    }
    renderNav();
    renderTicker();
    renderLead();
    renderCards();
    renderRank();
    renderChips();
    renderDeskList();
    var openId = currentHashId();
    if (openId) openArticle(openId, true);
    if (!silent) {
      var scroll = $('#articleScroll');
      if (scroll) scroll.scrollTop = 0;
    }
  }

  function renderNav() {
    var nav = $('#catNav');
    nav.innerHTML = CATS.map(function (c) {
      return '<button type="button" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id ? 'true' : 'false') + '">' + esc(pick(c.label, state.lang)) + '</button>';
    }).join('');
  }

  function renderTicker() {
    var items = [];
    items.push('<span class="ticker-item"><b>' + esc(t('tickerNew')) + '</b>' + esc(t('tickerText')) + '</span>');
    allArticles().slice(0, 6).forEach(function (a) {
      items.push('<span class="ticker-item"><b>' + esc(catLabel(articleCat(a))) + '</b>' + esc(pick(a.title, state.lang)) + '</span>');
    });
    var html = items.join('');
    var track = $('#tickerTrack');
    track.innerHTML = html + html;
    track.style.animationDuration = Math.max(40, items.length * 9) + 's';
  }

  function thumbHTML(a, cls) {
    var thumb = a.img && a.img.src;
    if (thumb) {
      return '<span class="story-thumb ' + (cls || '') + '"><img src="' + esc(thumb) + '" alt="' + esc(pick(a.title, state.lang)) + '" width="880" height="550" decoding="async"></span>';
    }
    return '<span class="story-thumb story-thumb--text ' + (cls || '') + '"><span>HLT</span></span>';
  }

  function metaHTML(a, withByline) {
    var bits = [];
    if (withByline) {
      bits.push('<span class="story-author">' + esc(a.isUser ? (t('deskRead') + ' · ' + (a.author || '')) : pick(a.byline, state.lang)) + '</span>');
    } else {
      bits.push('<span>' + esc(pick(a.place, state.lang)) + '</span>');
    }
    bits.push('<span>' + esc(fmtDate(a.date, true)) + '</span>');
    bits.push('<span>' + esc(t('readMin', { n: a.read || 4 })) + '</span>');
    return '<div class="story-meta">' + bits.join('<span class="dot" aria-hidden="true"></span>') + '</div>';
  }

  function kickerHTML(a) {
    var cat = articleCat(a);
    return '<span class="kicker" data-cat="' + cat + '">' + esc(catLabel(cat)) + '</span>';
  }

  function heroHTML(a) {
    return '<article class="story story--hero">' +
      '<a href="#/article/' + esc(a.id) + '" data-open="' + esc(a.id) + '">' +
      thumbHTML(a) +
      '<div class="story-body">' + kickerHTML(a) +
      '<h2>' + esc(pick(a.title, state.lang)) + '</h2>' +
      '<p class="story-dek">' + esc(pick(a.dek, state.lang)) + '</p>' +
      metaHTML(a, true) +
      '</div></a></article>';
  }

  function sideHTML(a) {
    return '<article class="story story--side">' +
      '<a href="#/article/' + esc(a.id) + '" data-open="' + esc(a.id) + '">' +
      thumbHTML(a) +
      '<div class="story-body">' + kickerHTML(a) +
      '<h3>' + esc(pick(a.title, state.lang)) + '</h3>' +
      '<p class="story-dek">' + esc(pick(a.dek, state.lang)) + '</p>' +
      metaHTML(a, false) +
      '</div></a></article>';
  }

  function cardHTML(a) {
    return '<article class="card' + (a.isUser ? ' card--desk' : '') + '">' +
      '<a href="#/article/' + esc(a.id) + '" data-open="' + esc(a.id) + '">' +
      thumbHTML(a) + kickerHTML(a) +
      '<h3>' + esc(pick(a.title, state.lang)) + '</h3>' +
      '<p class="card-dek">' + esc(pick(a.dek, state.lang)) + '</p>' +
      metaHTML(a, false) +
      '</a></article>';
  }

  function matches(a) {
    if (state.cat !== 'all' && articleCat(a) !== state.cat) return false;
    if (state.place && pick(a.place, state.lang) !== state.place) return false;
    if (state.query) {
      var hay = [
        pick(a.title, state.lang), pick(a.title, 'ko'), pick(a.dek, state.lang), pick(a.dek, 'ko'),
        pick(a.place, state.lang), pick(a.place, 'ko'), a.author || '', a.byline ? pick(a.byline, state.lang) : '',
        (a.body && (a.body[state.lang] || a.body.ko) || []).join(' ')
      ].join(' ').toLowerCase();
      var q = state.query.toLowerCase();
      if (hay.indexOf(q) < 0) return false;
    }
    return true;
  }

  function renderLead() {
    var lead = $('#lead');
    var list = allArticles();
    var hero = null, tops = [];
    for (var i = 0; i < list.length; i++) if (list[i].featured === 'hero') { hero = list[i]; break; }
    for (var j = 0; j < list.length; j++) if (list[j].featured === 'top' && hero && list[j].id !== hero.id) tops.push(list[j]);
    if (!hero) { for (var k = 0; k < list.length; k++) if (!list[k].isUser) { hero = list[k]; break; } }
    if (!hero) { lead.hidden = true; lead.innerHTML = ''; return; }
    for (var m = 0; m < list.length && tops.length < 2; m++) {
      var c = list[m];
      if (c.id === hero.id || c.isUser) continue;
      var dup = false;
      for (var n = 0; n < tops.length; n++) if (tops[n].id === c.id) dup = true;
      if (!dup) tops.push(c);
    }
    tops = tops.slice(0, 2);
    if (state.cat !== 'all' || state.place || state.query || !hero) {
      lead.hidden = true;
      lead.innerHTML = '';
      return;
    }
    lead.hidden = false;
    lead.innerHTML = heroHTML(hero) + '<div class="lead-side">' + tops.map(sideHTML).join('') + '</div>';
  }

  function renderCards() {
    var list = allArticles().filter(matches);
    var grid = $('#cardGrid');
    var lead = $('#lead');
    var leadIds = [];
    if (!lead.hidden) leadIds = $$('[data-open]', lead).map(function (el) { return el.getAttribute('data-open'); });
    var show = list.filter(function (a) { return leadIds.indexOf(a.id) < 0; });
    grid.innerHTML = show.map(cardHTML).join('');
    $('#emptyState').hidden = show.length > 0;

    var n = list.length;
    var title = t('latest');
    var count = '';
    if (state.query) count = t('searchResult', { q: state.query, n: n });
    else if (state.place) count = t('placeResult', { p: state.place, n: n });
    else if (state.cat !== 'all') count = t('catResult', { c: catLabel(state.cat), n: n });
    else count = t('catResult', { c: catLabel('all'), n: n });
    $('#streamTitle').textContent = title;
    $('#streamCount').textContent = count;
    $('#searchClear').hidden = !state.query;
  }

  function renderRank() {
    var list = allArticles().slice(0, 5);
    $('#rankList').innerHTML = list.map(function (a, i) {
      var v = VIEWS[i] || 4000;
      return '<li><a href="#/article/' + esc(a.id) + '" data-open="' + esc(a.id) + '">' +
        esc(pick(a.title, state.lang)) +
        '<span class="rank-place">' + esc(pick(a.place, state.lang)) + ' · ' + v.toLocaleString(LOCALE[state.lang]) + '</span></a></li>';
    }).join('');
  }

  function renderChips() {
    var places = [];
    allArticles().forEach(function (a) {
      var p = pick(a.place, state.lang);
      if (p && places.indexOf(p) < 0) places.push(p);
    });
    $('#regionChips').innerHTML = places.map(function (p) {
      return '<button type="button" data-place="' + esc(p) + '" aria-pressed="' + (state.place === p ? 'true' : 'false') + '">' + esc(p) + '</button>';
    }).join('');
  }

  /* -------------------------------------------------------------- article */
  function currentHashId() {
    var m = /^#\/article\/(.+)$/.exec(location.hash || '');
    return m ? decodeURIComponent(m[1]) : null;
  }

  function articleHTML(a) {
    var lang = state.lang;
    var paras = (a.body && (a.body[lang] || a.body.ko)) || [];
    var related = allArticles().filter(function (x) { return x.id !== a.id; });
    var same = related.filter(function (x) { return articleCat(x) === articleCat(a); });
    var rel = same.concat(related.filter(function (x) { return articleCat(x) !== articleCat(a); })).slice(0, 3);

    var inline = a.inline ? '<figure class="art-figure"><img src="' + esc(a.inline.src) + '" alt="' + esc(capText(a.inline.cap, lang)) + '" width="880" height="550" decoding="async"><figcaption>' + esc(capText(a.inline.cap, lang)) + '</figcaption></figure>' : '';
    var chunks = [];
    paras.forEach(function (p, i) {
      var isUtil = /^(실용 정보|Practical notes|実用情報|实用信息)/.test(p);
      var cls = isUtil ? 'util' : (i === 0 ? 'lead-p' : '');
      chunks.push('<p' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(p) + '</p>');
      if (inline && i === 1) chunks.push(inline);
    });
    if (inline && paras.length < 2) chunks.push(inline);
    var bodyHTML = chunks.join('');

    var tags = [pick(a.place, lang), catLabel(articleCat(a))].filter(Boolean);

    return '<div class="art-head">' +
      '<h2 class="art-title" id="aTitle">' + esc(pick(a.title, lang)) + '</h2>' +
      '<p class="art-dek">' + esc(pick(a.dek, lang)) + '</p>' +
      '<div class="art-byline">' +
      '<b>' + esc(a.isUser ? (a.author || t('deskRead')) : pick(a.byline, lang)) + '</b>' +
      '<span aria-hidden="true">·</span><span>' + esc(fmtDate(a.date, true)) + '</span>' +
      '<span aria-hidden="true">·</span><span>' + esc(pick(a.place, lang)) + '</span>' +
      '<span aria-hidden="true">·</span><span>' + esc(t('readMin', { n: a.read || 4 })) + '</span>' +
      '</div></div>' +
      (a.img && a.img.src ? '<figure class="art-figure"><img src="' + esc(a.img.src) + '" alt="' + esc(pick(a.title, lang)) + '" width="880" height="550" decoding="async"><figcaption>' + esc(capText(a.img.cap, lang)) + '</figcaption></figure>' : '') +
      '<div class="art-body">' + bodyHTML + '</div>' +
      '<div class="art-tags">' + tags.map(function (x) { return '<span>#' + esc(x) + '</span>'; }).join('') + '</div>' +
      passHTML(a) +
      '<p class="art-sample">' + esc(t('sampleNote')) + '</p>' +
      shareHTML(a) +
      '<div class="related"><h3>' + esc(t('related')) + '</h3><div class="related-grid">' +
      rel.map(function (x) {
        var th = x.img && x.img.src
          ? '<img src="' + esc(x.img.src) + '" alt="' + esc(pick(x.title, lang)) + '" width="300" height="188" decoding="async">'
          : '<span class="story-thumb story-thumb--text"><span>HLT</span></span>';
        return '<a class="related-item" href="#/article/' + esc(x.id) + '" data-open="' + esc(x.id) + '">' + th +
          '<strong>' + esc(pick(x.title, lang)) + '</strong><small>' + esc(fmtDate(x.date)) + '</small></a>';
      }).join('') + '</div></div>';
  }

  function passHTML(a) {
    var pass = a.pass || {};
    var city = pick(pass.city, state.lang) || pick(a.place, state.lang);
    var note = pick(pass.note, state.lang) || t('passBannerSmall');
    return '<a class="pass" href="../korea/" target="_blank" rel="noopener">' +
      '<span class="pass-txt"><span class="pass-kicker">Korea Pass</span>' +
      '<strong>' + esc(t('passBanner')) + '</strong>' +
      '<small>' + esc(city) + ' · ' + esc(note) + '</small></span>' +
      '<span class="pass-go">' + esc(t('railPassGo').replace(' →', '')) +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span></a>';
  }

  function shareHTML(a) {
    var url = location.origin + location.pathname + '#/article/' + encodeURIComponent(a.id);
    var title = pick(a.title, state.lang);
    var x = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(url);
    var fb = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
    return '<div class="share"><span class="share-label">' + esc(t('share')) + '</span>' +
      '<button type="button" data-share="native"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4M8 8l4-4 4 4"/><path d="M5 14v5h14v-5"/></svg>' + esc(t('nativeShare')) + '</button>' +
      '<button type="button" data-share="copy"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 5H6a2 2 0 0 0-2 2v9"/></svg>' + esc(t('copyLink')) + '</button>' +
      '<a href="' + x + '" target="_blank" rel="noopener">X</a>' +
      '<a href="' + fb + '" target="_blank" rel="noopener">Facebook</a>' +
      '</div>';
  }

  function openArticle(id, keepScroll) {
    var a = findArticle(id);
    if (!a) { closeSheet('article'); return; }
    $('#aKicker').textContent = catLabel(articleCat(a)) + ' · ' + pick(a.place, state.lang);
    $('#articleScroll').innerHTML = articleHTML(a);
    if (!keepScroll) $('#articleScroll').scrollTop = 0;
    openSheet('article');
    if (location.hash !== '#/article/' + encodeURIComponent(a.id)) {
      try { history.replaceState(null, '', '#/article/' + encodeURIComponent(a.id)); } catch (e) { /* file:// */ }
    }
  }

  /* ---------------------------------------------------------------- sheets */
  var lastFocus = null;

  function openSheet(name) {
    var sheet = $('#' + name + 'Sheet');
    if (!sheet || !sheet.hidden) { return; }
    if ($$('.sheet:not([hidden])').length === 0) {
      lastFocus = document.activeElement;
      document.body.style.overflow = 'hidden';
    }
    sheet.hidden = false;
    var panel = $('.sheet-panel', sheet);
    if (panel) panel.focus({ preventScroll: true });
  }

  function closeSheet(name) {
    var sheet = $('#' + name + 'Sheet');
    if (!sheet || sheet.hidden) return;
    sheet.hidden = true;
    if ($$('.sheet:not([hidden])').length === 0) {
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
      if (name === 'article') {
        try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
      }
    }
  }

  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    var sheet = $$('.sheet:not([hidden])').pop();
    if (!sheet) return;
    var f = $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', sheet)
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ------------------------------------------------------------------ desk */
  function renderDeskList() {
    var list = $('#edList');
    var empty = $('#edListEmpty');
    var count = $('#edListCount');
    if (!list) return;
    list.innerHTML = state.saved.map(function (a) {
      return '<li data-id="' + esc(a.id) + '"><span class="ed-li-txt"><b>' + esc(pick(a.title, 'ko')) + '</b>' +
        '<small>' + esc(catLabel(a.cat)) + ' · ' + esc(a.author || '') + ' · ' + esc(fmtDate(a.date, true)) + '</small></span>' +
        '<button type="button" class="ed-del" data-del="' + esc(a.id) + '">' + (state.lang === 'ko' ? '삭제' : 'Delete') + '</button></li>';
    }).join('');
    empty.hidden = state.saved.length > 0;
    count.textContent = state.saved.length ? state.saved.length + (state.lang === 'ko' ? '건' : '') : '';
  }

  function fileStory(e) {
    e.preventDefault();
    var headline = $('#edHeadline').value.trim();
    var cat = $('#edCat').value || 'korea';
    var author = $('#edAuthor').value.trim();
    var dek = $('#edDek').value.trim();
    var body = $('#edBody').value.trim();
    var err = $('#edError');
    var msg = '';
    if (headline.length < 2) msg = t('edErrTitle');
    else if (!author) msg = t('edErrAuthor');
    else if (dek.length < 5) msg = t('edErrDek');
    else if (body.length < 10) msg = t('edErrBody');
    if (msg) {
      err.textContent = msg;
      err.hidden = false;
      ($('#edHeadline').value.trim().length < 2 ? $('#edHeadline') : $('#edBody')).focus();
      return;
    }
    err.hidden = true;
    var paras = body.split(/\n{2,}/).map(function (s) { return s.replace(/\s+$/gm, '').trim(); }).filter(Boolean);
    var article = {
      id: 'desk-' + Date.now().toString(36),
      isUser: true,
      cat: cat,
      author: author,
      date: new Date().toISOString(),
      read: Math.max(2, Math.round(body.length / 420)),
      place: { ko: '제보', en: 'Tip', ja: '投稿', zh: '来稿' },
      title: { ko: headline },
      dek: { ko: dek },
      body: { ko: paras }
    };
    state.saved.unshift(article);
    persistSaved();
    renderDeskList();
    renderTicker();
    renderLead();
    renderCards();
    renderRank();
    renderChips();
    $('#submitForm').reset();
    $('#edAuthor').value = author;
    toast(t('toastFiled'));
    var first = $('#edList li');
    if (first) first.scrollIntoView({ block: 'nearest' });
  }

  /* ---------------------------------------------------------------- toast */
  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  /* ----------------------------------------------------------------- share */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  /* ---------------------------------------------------------------- events */
  function bind() {
    document.addEventListener('click', function (e) {
      var open = e.target.closest('[data-open]');
      if (open) {
        e.preventDefault();
        openArticle(open.getAttribute('data-open'));
        return;
      }
      var catBtn = e.target.closest('[data-cat]');
      if (catBtn) {
        state.cat = catBtn.getAttribute('data-cat');
        state.place = null;
        renderNav(); renderLead(); renderCards(); renderChips();
        var stream = $('#stream');
        if (stream.getBoundingClientRect().top < 0) stream.scrollIntoView({ block: 'start' });
        return;
      }
      var placeBtn = e.target.closest('[data-place]');
      if (placeBtn) {
        var p = placeBtn.getAttribute('data-place');
        state.place = state.place === p ? null : p;
        state.cat = 'all';
        renderNav(); renderLead(); renderCards(); renderChips();
        return;
      }
      var langBtn = e.target.closest('#langSwitch button');
      if (langBtn) { setLang(langBtn.getAttribute('data-lang')); return; }

      var closeBtn = e.target.closest('[data-close]');
      if (closeBtn) { closeSheet(closeBtn.getAttribute('data-close')); return; }

      var delBtn = e.target.closest('[data-del]');
      if (delBtn) {
        var id = delBtn.getAttribute('data-del');
        if (delBtn.getAttribute('data-armed') !== '1') {
          delBtn.setAttribute('data-armed', '1');
          delBtn.textContent = state.lang === 'ko' ? '삭제 확인' : 'Confirm';
          return;
        }
        state.saved = state.saved.filter(function (a) { return a.id !== id; });
        persistSaved();
        renderDeskList(); renderCards(); renderLead(); renderTicker(); renderChips();
        toast(t('toastDeleted'));
        return;
      }

      var shareBtn = e.target.closest('[data-share]');
      if (shareBtn) {
        var idFromHash = currentHashId();
        var url = location.origin + location.pathname + (idFromHash ? '#/article/' + encodeURIComponent(idFromHash) : '');
        var title = document.title;
        if (shareBtn.getAttribute('data-share') === 'native' && navigator.share) {
          navigator.share({ title: title, url: url }).then(function () { }).catch(function () { });
          toast(t('toastShared'));
        } else {
          copyText(url).then(function (ok) { toast(ok ? t('toastCopy') : url); });
        }
        return;
      }

      var infoBtn = e.target.closest('[data-info]');
      if (infoBtn) {
        var key = infoBtn.getAttribute('data-info');
        var info = INFO[key];
        if (!info) return;
        $('#infoTitle').textContent = pick(info.title, state.lang);
        $('#infoBody').innerHTML = (info.body[state.lang] || info.body.ko).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
        openSheet('info');
        return;
      }
    });

    $('#searchForm').addEventListener('submit', function (e) { e.preventDefault(); });
    var searchTimer = null;
    $('#searchInput').addEventListener('input', function (e) {
      var v = e.target.value.trim();
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        state.query = v;
        state.place = null;
        renderLead(); renderCards(); renderChips();
      }, 120);
    });
    $('#searchClear').addEventListener('click', function () {
      $('#searchInput').value = '';
      state.query = '';
      renderLead(); renderCards();
      $('#searchInput').focus();
    });
    $('#emptyReset').addEventListener('click', function () {
      state.cat = 'all'; state.place = null; state.query = '';
      $('#searchInput').value = '';
      renderNav(); renderLead(); renderCards(); renderChips();
    });

    $('#openEditor').addEventListener('click', function () { openSheet('editor'); });
    $('#openEditor2').addEventListener('click', function () { openSheet('editor'); });
    $('#submitForm').addEventListener('submit', fileStory);

    $('#tickerPause').addEventListener('click', function (e) {
      var btn = e.currentTarget;
      var paused = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', paused ? 'false' : 'true');
      $('#tickerTrack').classList.toggle('paused', !paused);
    });

    $('#langSwitch').addEventListener('keydown', function (e) {
      var keys = ['ko', 'en', 'ja', 'zh'];
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var cur = keys.indexOf(state.lang);
      var next = keys[(cur + (e.key === 'ArrowRight' ? 1 : keys.length - 1)) % keys.length];
      setLang(next);
      $$('#langSwitch button').forEach(function (b) { if (b.getAttribute('data-lang') === next) b.focus(); });
      e.preventDefault();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var open = $$('.sheet:not([hidden])').pop();
        if (open) { closeSheet(open.id.replace('Sheet', '')); }
      } else {
        trapFocus(e);
      }
    });

    window.addEventListener('hashchange', function () {
      var id = currentHashId();
      if (id) openArticle(id);
      else closeSheet('article');
    });

    var head = $('#siteHead');
    var onScroll = function () {
      head.classList.toggle('is-compact', window.scrollY > 90);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------ init */
  loadSaved();
  state.lang = loadLang();
  bind();
  setLang(state.lang, true);
  var deep = currentHashId();
  if (deep) openArticle(deep);
  window.HLT = { state: state, setLang: setLang, openArticle: openArticle, articles: allArticles };
})();
