/* =========================================================================
   명지초 파파싱어즈 30주년 아카이브 — app.js
   data.js 의 내용을 화면에 그립니다. 이 파일은 보통 고칠 필요가 없습니다.
   ========================================================================= */
(function () {
  "use strict";

  var D = window.PAPA || {};

  /* ---------- 작은 도구들 ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function pad(n) { return n < 10 ? "0" + n : String(n); }

  /* ---------- 헤더 ---------- */
  function initNav() {
    var toggle = $("#navToggle"), nav = $("#siteNav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- 히어로 ---------- */
  function renderHero() {
    var meta = D.meta;
    var points = $("#heroPoints");
    if (points && D.heroPoints) {
      points.innerHTML = D.heroPoints.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    }

    var records = D.records || [];
    var videos = D.videos || [];
    var stats = [
      { k: "창단", v: meta.founded, s: "년", plain: true },
      { k: "쌓인 해", v: (meta.anniversaryYear - meta.founded), s: "년" },
      { k: "확인한 연혁", v: records.length, s: "건" },
      { k: "영상 자료", v: videos.length, s: "편" }
    ];
    var box = $("#heroStats");
    if (box) {
      box.innerHTML = stats.map(function (x) {
        return "<div><dt>" + esc(x.k) + "</dt><dd>" + (x.plain ? x.v : num(x.v)) + " <small>" + esc(x.s) + "</small></dd></div>";
      }).join("");
    }

    var updated = $("#updated");
    if (updated) updated.textContent = meta.updated || "";
  }

  function renderCountdown() {
    var numEl = $("#countdownNum"), labelEl = $("#countdownLabel");
    if (!numEl || !D.meta || !D.meta.countdownTo) return;
    var target = new Date(D.meta.countdownTo + "T00:00:00+09:00");
    var now = new Date();
    var days = Math.ceil((target - now) / 86400000);
    if (isNaN(days)) { numEl.textContent = "D–"; return; }
    if (days > 0) {
      numEl.textContent = "D–" + days;
    } else if (days > -366) {
      numEl.textContent = "30주년";
    } else {
      numEl.textContent = (D.meta.anniversaryYear - D.meta.founded) + "주년";
    }
    if (labelEl) labelEl.textContent = D.meta.countdownLabel + " · " + D.meta.anniversaryYear;
  }

  /* ---------- 이야기 ---------- */
  function renderStory() {
    var s = D.story || {};
    if ($("#storyLead")) $("#storyLead").textContent = s.lead || "";
    if ($("#storyBody")) {
      $("#storyBody").innerHTML = (s.paragraphs || []).map(function (p) {
        return "<p>" + esc(p) + "</p>";
      }).join("");
    }
    if ($("#storyQuote") && s.quote) {
      $("#storyQuote").textContent = s.quote.text;
      $("#storyQuoteSource").textContent = s.quote.source;
    }
  }

  /* ---------- 3대 축 ---------- */
  function renderPillars() {
    var grid = $("#pillarGrid");
    if (!grid) return;
    grid.innerHTML = (D.pillars || []).map(function (p) {
      var facts = (p.facts || []).map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("");
      var link = p.link
        ? '<a class="pillar-link" href="' + esc(p.link.url) + '" target="_blank" rel="noopener noreferrer">' + esc(p.link.label) + "</a>"
        : "";
      return '<article class="pillar">' +
        '<p class="pillar-no">' + esc(p.no) + "</p>" +
        "<h3>" + esc(p.title) + "</h3>" +
        '<p class="pillar-line">' + esc(p.line) + "</p>" +
        '<ul class="pillar-facts">' + facts + "</ul>" + link +
        "</article>";
    }).join("");
  }

  /* ---------- 칩 만들기 ---------- */
  function buildChips(container, items, current, onPick, allLabel) {
    if (!container) return;
    var html = "";
    if (allLabel) {
      html += '<button type="button" class="chip" data-val="__all" aria-pressed="' +
        (current === "__all" ? "true" : "false") + '">' + esc(allLabel) + "</button>";
    }
    items.forEach(function (it) {
      var val = it.value != null ? it.value : it;
      var lab = it.label != null ? it.label : it;
      html += '<button type="button" class="chip" data-val="' + esc(val) + '" aria-pressed="' +
        (String(current) === String(val) ? "true" : "false") + '">' + esc(lab) + "</button>";
    });
    container.innerHTML = html;
    container.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b || !container.contains(b)) return;
      $$(".chip", container).forEach(function (c) {
        c.setAttribute("aria-pressed", c === b ? "true" : "false");
      });
      onPick(b.getAttribute("data-val"));
    });
  }

  /* ---------- 타임라인 ---------- */
  function renderTimeline() {
    var list = $("#timelineList");
    if (!list) return;
    var records = D.records || [];
    var years = [];
    records.forEach(function (r) {
      if (years.indexOf(r.year) === -1) years.push(r.year);
    });
    years.sort(function (a, b) { return b - a; });

    var state = { year: "__all", q: "" };

    function draw() {
      var q = state.q.trim().toLowerCase();
      var rows = records.filter(function (r) {
        if (state.year !== "__all" && String(r.year) !== String(state.year)) return false;
        if (!q) return true;
        return (r.title + " " + r.body + " " + r.date + " " + r.kind).toLowerCase().indexOf(q) !== -1;
      });

      list.innerHTML = rows.map(function (r) {
        var src = r.src
          ? '<a class="tl-src" href="' + esc(r.src.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.src.label) + "</a>"
          : "";
        return '<li class="tl-item" data-kind="' + esc(r.kind) + '">' +
          '<div class="tl-head"><span class="tl-date">' + esc(r.date) + "</span>" +
          '<span class="tl-kind">' + esc(r.kind) + "</span></div>" +
          '<h3 class="tl-title">' + esc(r.title) + "</h3>" +
          '<p class="tl-body">' + esc(r.body) + "</p>" + src +
          "</li>";
      }).join("");

      var count = $("#timelineCount");
      if (count) count.textContent = rows.length + "건의 기록" + (state.year === "__all" ? "" : " · " + state.year + "년");
      var empty = $("#timelineEmpty");
      if (empty) empty.hidden = rows.length !== 0;
    }

    buildChips($("#timelineYears"), years.map(function (y) {
      return { value: y, label: y + "년" };
    }), "__all", function (v) { state.year = v; draw(); }, "전체");

    var input = $("#timelineSearch");
    if (input) {
      input.addEventListener("input", function () { state.q = input.value; draw(); });
    }
    draw();
  }

  /* ---------- 영상 ---------- */
  function renderVideos() {
    var grid = $("#videoGrid");
    if (!grid) return;
    var videos = D.videos || [];
    var cats = [];
    videos.forEach(function (v) { if (cats.indexOf(v.cat) === -1) cats.push(v.cat); });

    var current = "__all";

    function draw() {
      var rows = videos.filter(function (v) { return current === "__all" || v.cat === current; });
      grid.innerHTML = rows.map(function (v) {
        var thumb = "https://i.ytimg.com/vi/" + esc(v.id) + "/hqdefault.jpg";
        return '<article class="vcard">' +
          '<button type="button" class="vthumb" data-id="' + esc(v.id) + '" data-title="' + esc(v.title) + '"' +
          ' data-note="' + esc(v.note || "") + '" data-channel="' + esc(v.channel || "") + '"' +
          ' aria-label="' + esc(v.title) + " 영상 재생\">" +
          '<img src="' + thumb + '" alt="' + esc(v.title) + ' 썸네일" loading="lazy" width="480" height="270">' +
          '<span class="play" aria-hidden="true"><span>▶</span></span>' +
          '<span class="vduration">' + esc(v.duration || "") + "</span>" +
          "</button>" +
          '<div class="vbody">' +
          '<div class="vmeta"><span class="vtag">' + esc(v.cat) + "</span>" +
          (v.year ? '<span class="vyear">' + esc(v.year) + "</span>" : '<span class="vyear">연도 확인 중</span>') +
          "</div>" +
          '<h3 class="vtitle">' + esc(v.title) + "</h3>" +
          '<p class="vnote">' + esc(v.note || "") + "</p>" +
          '<p class="vchannel">' + esc(v.channel || "") + "</p>" +
          "</div></article>";
      }).join("");
      var count = $("#videoCount");
      if (count) count.textContent = rows.length + "편" ;
      var empty = $("#videoEmpty");
      if (empty) empty.hidden = rows.length !== 0;
    }

    buildChips($("#videoCats"), cats.map(function (c) {
      var n = videos.filter(function (v) { return v.cat === c; }).length;
      return { value: c, label: c + " " + n };
    }), "__all", function (v) { current = v; draw(); }, "전체");

    grid.addEventListener("click", function (e) {
      var b = e.target.closest(".vthumb");
      if (!b) return;
      openPlayer(b.getAttribute("data-id"), b.getAttribute("data-title"), b.getAttribute("data-note"), b.getAttribute("data-channel"));
    });

    draw();
  }

  /* ---------- 영상 플레이어 ---------- */
  var lastFocus = null;
  function openPlayer(id, title, note, channel) {
    var box = $("#player");
    if (!box) return;
    lastFocus = document.activeElement;
    $("#playerFrame").innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
      '?autoplay=1&rel=0" title="' + esc(title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    $("#playerTitle").textContent = title;
    $("#playerSub").textContent = [channel, note].filter(Boolean).join(" · ");
    var link = $("#playerLink");
    link.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(id);
    box.hidden = false;
    document.body.style.overflow = "hidden";
    $(".player-close").focus();
  }
  function closePlayer() {
    var box = $("#player");
    if (!box || box.hidden) return;
    $("#playerFrame").innerHTML = "";
    box.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function initPlayer() {
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-close='player']")) closePlayer();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closePlayer();
    });
  }

  /* ---------- 단원 앨범 ---------- */
  function silhouette() {
    return '<svg class="silhouette" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
      '<circle cx="32" cy="23" r="11" fill="#cbbf9f"/>' +
      '<path d="M10 60c0-12 10-20 22-20s22 8 22 20" fill="#cbbf9f"/></svg>';
  }

  function renderAlbums() {
    var grid = $("#albumGrid"), noteBox = $("#albumNote");
    if (!grid) return;
    var A = D.albums || { years: [], members: [], placeholder: 8 };
    var members = A.members || [];
    var years = (A.years || []).slice();
    var current = years[0];

    function draw() {
      var mine = members.filter(function (m) { return String(m.year) === String(current); });
      var html = "";

      mine.forEach(function (m) {
        var photo = m.photo
          ? '<img src="' + esc(m.photo) + '" alt="' + esc((m.name || "") + " " + (m.year || "") + " 단원 사진") + '" loading="lazy">'
          : silhouette();
        html += '<article class="mcard">' +
          '<div class="mphoto">' + photo + "</div>" +
          '<div class="mbody"><p class="mname">' + esc(m.name || "이름 등록 대기") + "</p>" +
          '<div class="mtags">' + (m.term ? '<span class="mtag">' + esc(m.term) + "</span>" : "") +
          (m.part ? '<span class="mtag mtag-part">' + esc(m.part) + "</span>" : "") + "</div></div>" +
          "</article>";
      });

      var need = Math.max(0, (A.placeholder || 8) - mine.length);
      for (var i = 0; i < need; i++) {
        html += '<article class="mcard">' +
          '<div class="mphoto">' + silhouette() + '<span class="pending-tag">사진 등록 대기</span></div>' +
          '<div class="mbody"><p class="mname is-empty">이름 · 기수 · 파트</p>' +
          '<div class="mtags"><span class="mtag">기수</span><span class="mtag mtag-part">파트</span></div></div>' +
          "</article>";
      }
      grid.innerHTML = html;

      if (noteBox) {
        noteBox.textContent = mine.length
          ? current + "년 단원 " + mine.length + "명이 등록되어 있습니다. 사진과 정보를 더 주시면 같은 방식으로 추가됩니다."
          : current + "년 앨범은 아직 비어 있습니다. 증명사진과 이름·기수·파트를 주시면 연도·파트별로 바로 추가할 수 있도록 준비되어 있습니다.";
      }
    }

    buildChips($("#albumYears"), years.map(function (y) {
      var n = members.filter(function (m) { return String(m.year) === String(y); }).length;
      return { value: y, label: y + (n ? " · " + n + "명" : "") };
    }), current, function (v) { current = v; draw(); }, null);

    draw();
  }

  /* ---------- 지도진 ---------- */
  function personIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6" stroke="currentColor" stroke-width="1.4"/><path d="M4.5 20c0-4 3.4-6.6 7.5-6.6s7.5 2.6 7.5 6.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  }

  function renderStaff() {
    var grid = $("#staffGrid");
    if (!grid) return;
    var staff = D.staff || [];
    var years = [];
    staff.forEach(function (s) { if (years.indexOf(s.year) === -1) years.push(s.year); });
    years.sort(function (a, b) { return b - a; });
    var current = years[0];

    function draw() {
      var rows = staff.filter(function (s) { return String(s.year) === String(current); });
      grid.innerHTML = rows.map(function (s) {
        var pending = !s.name;
        return '<article class="staff-card">' +
          '<div class="avatar" aria-hidden="true">' + personIcon() + "</div>" +
          '<div class="staff-body"><p class="staff-role">' + esc(s.role) + "</p>" +
          '<p class="staff-name' + (pending ? " is-pending" : "") + '">' + esc(s.name || "등록 대기") + "</p>" +
          (s.note ? '<p class="staff-note">' + esc(s.note) + "</p>" : "") +
          "</div></article>";
      }).join("");
    }

    buildChips($("#staffYears"), years.map(function (y) {
      return { value: y, label: y + "년" };
    }), current, function (v) { current = v; draw(); }, null);

    draw();
  }

  /* ---------- 30주년 회장단 인사말 ---------- */
  function renderGreeting() {
    var g = D.greeting;
    if (!g) return;
    if ($("#greetingBadge")) $("#greetingBadge").textContent = g.year + " · " + g.status;
    if ($("#greetingTitle")) $("#greetingTitle").textContent = g.title;
    if ($("#greetingBody")) $("#greetingBody").textContent = g.body;
    if (g.recruit) {
      if ($("#recruitTitle")) $("#recruitTitle").textContent = g.recruit.title;
      if ($("#recruitBody")) $("#recruitBody").textContent = g.recruit.body;
      var a = $("#recruitLink");
      if (a) {
        a.textContent = g.recruit.link ? g.recruit.link.label + " ↗" : "학교 공지 보기";
        if (g.recruit.link) a.href = g.recruit.link.url;
      }
    }
  }

  /* ---------- 일정 ---------- */
  function renderSchedule() {
    var box = $("#scheduleList");
    if (!box) return;
    box.innerHTML = (D.schedule || []).map(function (s) {
      var label = s.status === "confirmed" ? "확정된 전통" : "확인 중";
      return '<article class="sch" data-status="' + esc(s.status) + '" data-cat="' + esc(s.cat) + '">' +
        '<p class="sch-when">' + esc(s.when) + "</p>" +
        "<div><p class=\"sch-title\">" + esc(s.title) + "</p>" +
        (s.note ? '<p class="sch-note">' + esc(s.note) + "</p>" : "") + "</div>" +
        '<span class="sch-status">' + label + "</span>" +
        "</article>";
    }).join("");
  }

  /* ---------- 자료실 ---------- */
  function renderFiles() {
    var box = $("#fileTable");
    if (!box) return;
    var files = D.files || [];
    var years = [];
    files.forEach(function (f) { if (years.indexOf(f.year) === -1) years.push(f.year); });
    years.sort(function (a, b) { return b - a; });
    var current = "__all";

    function draw() {
      var rows = files.filter(function (f) { return current === "__all" || String(f.year) === String(current); });
      var html = '<div class="frow frow-head" role="row">' +
        '<span role="columnheader">연도</span><span role="columnheader">분류</span>' +
        '<span role="columnheader">자료</span><span role="columnheader" style="text-align:right">내려받기</span></div>';
      rows.forEach(function (f) {
        var action;
        if (f.status === "ready" && f.url) {
          action = '<a class="fbtn" href="' + esc(f.url) + '" download><span class="ftype">' + esc(f.type) + "</span> 내려받기 ↓</a>";
        } else if (f.status === "link" && f.url) {
          action = '<a class="fbtn" href="' + esc(f.url) + '" target="_blank" rel="noopener noreferrer"><span class="ftype">' + esc(f.type) + "</span> 원문 보기 ↗</a>";
        } else {
          action = '<span class="fbtn is-pending"><span class="ftype">' + esc(f.type) + "</span> 등록 예정</span>";
        }
        html += '<div class="frow" role="row">' +
          '<span class="fyear">' + esc(f.year) + "</span>" +
          '<span class="fcat">' + esc(f.cat) + "</span>" +
          '<span class="ftitle">' + esc(f.title) + (f.note ? "<small>" + esc(f.note) + "</small>" : "") + "</span>" +
          '<span class="faction">' + action + "</span></div>";
      });
      box.innerHTML = html;
      var count = $("#fileCount");
      if (count) count.textContent = rows.length + "개 자료" + (current === "__all" ? "" : " · " + current + "년");
    }

    buildChips($("#fileYears"), years.map(function (y) {
      return { value: y, label: y + "년" };
    }), "__all", function (v) { current = v; draw(); }, "전체");

    draw();
  }

  /* ---------- 학교 안내 ---------- */
  function renderSchool() {
    var m = D.meta || {};
    var list = $("#schoolInfo");
    if (list) {
      var rows = [
        { k: "학교", v: esc(m.school) },
        { k: "주소", v: esc(m.address) },
        { k: "전화", v: '<a href="tel:' + esc(String(m.tel).replace(/[^0-9]/g, "")) + '">' + esc(m.tel) + "</a>" },
        { k: "팩스", v: esc(m.fax) },
        { k: "홈페이지", v: '<a href="' + esc(m.homepage) + '" target="_blank" rel="noopener noreferrer">myongji.net ↗</a>' },
        { k: "유튜브", v: '<a href="' + esc(m.youtube) + '" target="_blank" rel="noopener noreferrer">명지초등학교 채널 ↗</a>' }
      ];
      list.innerHTML = rows.map(function (r) {
        return "<li><span class=\"k\">" + r.k + '</span><span class="v">' + r.v + "</span></li>";
      }).join("");
    }
    var sources = $("#sourceList");
    if (sources) {
      sources.innerHTML = (D.sources || []).map(function (s) {
        return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) +
          "<span>" + esc(s.note || "") + "</span></a></li>";
      }).join("");
    }
  }

  /* ---------- 시작 ---------- */
  function init() {
    initNav();
    renderHero();
    renderCountdown();
    renderStory();
    renderPillars();
    renderTimeline();
    renderVideos();
    initPlayer();
    renderAlbums();
    renderStaff();
    renderGreeting();
    renderSchedule();
    renderFiles();
    renderSchool();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
