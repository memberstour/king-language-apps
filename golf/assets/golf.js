/* Korea Pass GOLF — landing interactions (prototype, no server, localStorage only) */
(function () {
  "use strict";

  var DATA = window.GOLF_DATA || { packages: [], regions: [], filters: [], notice: "" };
  var STORE_KEY = "kpgolf.quotes.v1";
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var PACKAGES = DATA.packages || [];
  var REGIONS = DATA.regions || [];
  var byId = {};
  PACKAGES.forEach(function (p) { byId[p.id] = p; });
  var regionById = {};
  REGIONS.forEach(function (r) { regionById[r.id] = r; });

  var PAX_LABEL = {
    "2": "2명", "3": "3명", "4": "4명", "5~7": "5~7명",
    "8~11": "8~11명 (동호회·단체)", "12+": "12명 이상 (단체)"
  };
  var SOURCE_LABEL = {
    youtube: "유튜브", instagram: "인스타그램 릴스", club: "지인·동호회 소개",
    search: "검색", other: "기타"
  };

  function priceText(p) { return p.priceMin + "만~" + p.priceMax + "만원"; }

  /* ---------------- toast ---------------- */
  var toastTimer = null;
  function toast(msg) {
    var t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ---------------- filters + package cards ---------------- */
  var currentFilter = "all";

  function renderFilters() {
    var box = $("pkgFilters");
    if (!box) return;
    box.innerHTML = (DATA.filters || []).map(function (f) {
      return '<button type="button" class="chip" data-filter="' + esc(f.id) + '" aria-pressed="' +
        (f.id === currentFilter ? "true" : "false") + '">' + esc(f.label) + "</button>";
    }).join("");
  }

  function matchFilter(p, f) {
    if (f === "all") return true;
    if (p.nightsLabel.replace(/\s+/g, "") === f.replace(/\s+/g, "")) return true;
    if (p.holeLabel.indexOf(f) === 0) return true;
    return false;
  }

  function pkgCardHTML(p) {
    var meta = [p.nightsLabel, p.holeLabel, p.tags[1] || p.tags[0]];
    return '' +
      '<article class="pkg-card" data-id="' + esc(p.id) + '" data-days="' + esc(p.nightsLabel) + '" data-holes="' + p.holes + '" data-testid="pkg-card">' +
        '<div class="pkg-media">' +
          '<img src="' + esc(p.img) + '" alt="' + esc(p.imgAlt) + '" loading="lazy" decoding="async" data-pos="' + esc(p.imgPos) + '" onerror="this.remove()">' +
          '<span class="pkg-flag">' + esc(p.country) + "</span>" +
          '<span class="pkg-holes">' + esc(p.holeLabel) + "</span>" +
          '<span class="pkg-price-tag">1인 참고가 <b>' + esc(priceText(p)) + "</b></span>" +
        "</div>" +
        '<div class="pkg-body">' +
          '<h3 class="pkg-title">' + esc(p.title) + "</h3>" +
          '<p class="pkg-sub">' + esc(p.subtitle) + "</p>" +
          '<div class="pkg-meta">' + meta.map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("") + "</div>" +
          '<p class="pkg-courses"><b>대표 코스</b> ' + esc(p.courses.join(" · ")) + "</p>" +
          '<div class="pkg-foot">' +
            '<div class="pkg-price-row"><span class="from">1인 참고가 · 프로토타입 샘플</span><span class="amt">' + esc(priceText(p)) + "</span></div>" +
            '<div class="pkg-actions">' +
              '<button class="btn btn-ghost" type="button" data-act="detail" data-id="' + esc(p.id) + '" data-testid="pkg-detail-btn">일정·포함내역</button>' +
              '<button class="btn btn-primary" type="button" data-act="quote" data-id="' + esc(p.id) + '" data-testid="pkg-quote-btn">견적 신청</button>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</article>";
  }

  function renderPackages() {
    var grid = $("pkgGrid");
    if (!grid) return;
    grid.innerHTML = PACKAGES.map(pkgCardHTML).join("");
    var notice = $("pkgNotice");
    if (notice) notice.textContent = "※ " + (DATA.notice || "");
    applyFilter(currentFilter);
  }

  function applyFilter(f) {
    currentFilter = f;
    var cards = document.querySelectorAll("#pkgGrid .pkg-card");
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var p = byId[cards[i].getAttribute("data-id")];
      var ok = p && matchFilter(p, f);
      cards[i].hidden = !ok;
      if (ok) shown++;
    }
    var chips = document.querySelectorAll("#pkgFilters .chip");
    for (var j = 0; j < chips.length; j++) {
      chips[j].setAttribute("aria-pressed", chips[j].getAttribute("data-filter") === f ? "true" : "false");
    }
    var notice = $("pkgNotice");
    if (notice && f !== "all") {
      notice.textContent = "선택한 조건(" + f + ")에 맞는 패키지 " + shown + "종을 보여드리고 있습니다. ※ " + (DATA.notice || "");
    } else if (notice) {
      notice.textContent = "※ " + (DATA.notice || "");
    }
  }

  /* ---------------- detail sheet ---------------- */
  var lastFocus = null;
  var sheetPkg = null;

  function detailHTML(p) {
    return '' +
      '<div class="sd-hero">' +
        '<img src="' + esc(p.img) + '" alt="' + esc(p.imgAlt) + '" data-pos="' + esc(p.imgPos) + '" onerror="this.remove()">' +
        '<div class="sd-hero-cap"><div class="tags">' + p.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" +
        "<p>" + esc(p.subtitle) + "</p></div>" +
      "</div>" +
      '<p class="sd-summary">' + esc(p.summary) + "</p>" +
      '<div class="sd-facts">' +
        '<div class="sd-fact"><span>일정 · 라운드</span><b>' + esc(p.nightsLabel) + " · " + esc(p.holeLabel) + "</b></div>" +
        '<div class="sd-fact"><span>출발 · 시즌</span><b>인천 출발 · ' + esc(p.season) + "</b></div>" +
        '<div class="sd-fact"><span>숙소</span><b>' + esc(p.stay) + "</b></div>" +
        '<div class="sd-fact"><span>대표 코스</span><b>' + esc(p.courses.join(" · ")) + "</b></div>" +
      "</div>" +
      '<div class="sd-price-box"><span>1인 참고 가격대 · 프로토타입 샘플</span><b>' + esc(priceText(p)) +
        "<small>인천 출발 · 2인 1실 · 유류·TAX 포함 기준 (시즌·항공 변동)</small></b></div>" +
      '<div class="sd-sec"><h4>이 패키지의 포인트</h4><ul class="sd-hl">' +
        p.highlights.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="sd-sec"><h4>일정 요약</h4><div class="sd-itin">' +
        p.itinerary.map(function (d) {
          return '<div class="sd-day"><div class="sd-day-d">' + esc(d.d) + '</div><div class="sd-day-b"><b>' + esc(d.title) + "</b><ul>" +
            d.items.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") + "</ul></div></div>";
        }).join("") + "</div></div>" +
      '<div class="sd-sec"><h4>포함 · 불포함</h4><div class="sd-ie">' +
        '<div class="sd-ie-box inc" data-testid="detail-included"><h5>포함</h5><ul>' + p.included.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="sd-ie-box exc" data-testid="detail-excluded"><h5>불포함</h5><ul>' + p.excluded.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
      "</div></div>" +
      '<div class="sd-sec"><h4>현지 지불 예상 (불포함 주요 항목)</h4><div class="sd-extra">' +
        p.extraCosts.map(function (x) {
          return '<div class="sd-extra-row"><span>' + esc(x.item) + "</span><b>" + esc(x.amount) + "</b></div>";
        }).join("") + "</div></div>" +
      '<p class="sd-note">※ ' + esc(p.note) + " 표시 가격은 참고용 프로토타입 샘플이며, 확정 견적은 상담 후 안내됩니다.</p>";
  }

  function openSheet(id) {
    var p = byId[id];
    if (!p) return;
    sheetPkg = p;
    lastFocus = document.activeElement;
    $("sheetKicker").textContent = p.country + " · " + p.nightsLabel + " · " + p.holeLabel;
    $("sheetTitle").textContent = p.title;
    $("sheetBody").innerHTML = detailHTML(p);
    $("sheetPrice").textContent = "1인 " + priceText(p);
    $("sheetFoot").style.display = "";
    $("sheetLayer").hidden = false;
    document.body.style.overflow = "hidden";
    var sheet = $("pkgSheet");
    sheet.scrollTop = 0;
    $("sheetBody").scrollTop = 0;
    try { $("sheetClose").focus({ preventScroll: true }); } catch (e) { $("sheetClose").focus(); }
  }

  function closeSheet() {
    if ($("sheetLayer").hidden) return;
    $("sheetLayer").hidden = true;
    document.body.style.overflow = "";
    sheetPkg = null;
    if (lastFocus && typeof lastFocus.focus === "function") {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { lastFocus.focus(); }
    }
  }

  function trapFocus(e) {
    if (e.key !== "Tab" || $("sheetLayer").hidden) return;
    var sheet = $("pkgSheet");
    var f = sheet.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------------- quote form ---------------- */
  function buildMonths() {
    var sel = $("qMonth");
    if (!sel) return;
    var now = new Date();
    var opts = ['<option value="">출발 희망월 선택</option>'];
    var y = now.getFullYear(), m = now.getMonth() + 1 + 1; /* next month */
    if (m > 12) { m = 1; y++; }
    for (var i = 0; i < 12; i++) {
      var yy = y + Math.floor((m - 1 + i) / 12);
      var mm = ((m - 1 + i) % 12) + 1;
      var val = yy + "-" + (mm < 10 ? "0" + mm : mm);
      opts.push('<option value="' + val + '">' + yy + "년 " + mm + "월</option>");
    }
    opts.push('<option value="undecided">미정 · 상담 받기</option>');
    sel.innerHTML = opts.join("");
  }

  function monthLabel(v) {
    if (!v) return "";
    if (v === "undecided") return "출발월 미정";
    var parts = v.split("-");
    if (parts.length !== 2) return v;
    return parts[0] + "년 " + parseInt(parts[1], 10) + "월";
  }

  function buildRegionChips() {
    var box = $("regionChips");
    if (!box) return;
    var html = REGIONS.map(function (r) {
      return '<label class="rc"><input type="radio" name="region" value="' + esc(r.id) + '" data-testid="q-region-' + esc(r.id) + '">' +
        '<span class="rc-pill"><span class="fl" aria-hidden="true"></span>' + esc(r.short) + "</span></label>";
    }).join("");
    html += '<label class="rc"><input type="radio" name="region" value="undecided" data-testid="q-region-undecided">' +
      '<span class="rc-pill"><span class="fl" aria-hidden="true">🧭</span>아직 미정 · 추천 받기</span></label>';
    box.innerHTML = html;
  }

  function selectedRegion() {
    var el = document.querySelector('#regionChips input[name="region"]:checked');
    return el ? el.value : "";
  }

  function selectRegion(v) {
    var el = document.querySelector('#regionChips input[name="region"][value="' + v + '"]');
    if (el) { el.checked = true; el.dispatchEvent(new Event("change", { bubbles: true })); }
  }

  function regionLabel(v) {
    if (v === "undecided") return "아직 미정 · 추천 받기";
    var r = regionById[v];
    return r ? r.short : v;
  }

  function loadHistory() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function saveHistory(arr) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(arr)); } catch (e) {}
  }

  function fmtWhen(iso) {
    try {
      var d = new Date(iso);
      var p = function (n) { return n < 10 ? "0" + n : "" + n; };
      return d.getFullYear() + "." + p(d.getMonth() + 1) + "." + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
    } catch (e) { return ""; }
  }

  function renderHistory() {
    var box = $("quoteHistory");
    if (!box) return;
    var arr = loadHistory();
    if (!arr.length) {
      box.innerHTML = '<p class="empty">아직 신청 내역이 없습니다.<br>위에서 1분 견적을 신청해 보세요.</p>';
      return;
    }
    box.innerHTML = arr.map(function (q) {
      return '<div class="h-item" data-ref="' + esc(q.ref) + '" data-testid="history-item">' +
        '<div class="h-item-top"><span class="h-ref">' + esc(q.ref) + '</span><span class="h-status">접수 완료</span></div>' +
        '<p class="h-sum">' + esc(regionLabel(q.region)) + " · " + esc(PAX_LABEL[q.pax] || q.pax) + " · " + esc(monthLabel(q.month)) + "</p>" +
        '<p class="h-meta">' + esc(fmtWhen(q.createdAt)) + (q.name ? " · " + esc(q.name) : "") + (q.code ? " · " + esc(q.code) : "") +
          (q.source ? " · " + esc(SOURCE_LABEL[q.source] || q.source) : "") + "</p>" +
        '<div class="h-actions"><button type="button" class="link-btn" data-act="replay" data-ref="' + esc(q.ref) + '" data-testid="history-replay">알림 보기</button>' +
        '<button type="button" class="link-danger" data-act="del" data-ref="' + esc(q.ref) + '" data-testid="history-del">삭제</button></div>' +
      "</div>";
    }).join("");
  }

  function notifyMessage(q) {
    var who = q.name ? q.name + "님" : "고객님";
    var rg = q.region === "undecided" ? "희망 지역 미정" : (regionById[q.region] ? regionById[q.region].short : q.region);
    return "[Korea Pass 골프] " + who + ", " + rg + " " + (PAX_LABEL[q.pax] || q.pax) + " · " + monthLabel(q.month) +
      " 출발 견적이 접수되었습니다. (접수번호 " + q.ref + ") 담당자가 영업일 기준 24시간 이내에 연락드립니다.";
  }

  var notifyTimers = [];
  function clearNotifyTimers() {
    notifyTimers.forEach(function (t) { clearTimeout(t); });
    notifyTimers = [];
  }

  function paintNotifySteps(step) {
    /* step 1..3 */
    var steps = document.querySelectorAll("#notifySteps span");
    for (var i = 0; i < steps.length; i++) {
      steps[i].classList.remove("on", "done");
      if (i + 1 < step) steps[i].classList.add("done");
      else if (i + 1 === step) steps[i].classList.add("on");
    }
  }

  function playNotify(q) {
    clearNotifyTimers();
    $("notifyMsg").textContent = notifyMessage(q);
    paintNotifySteps(1);
    notifyTimers.push(setTimeout(function () { paintNotifySteps(2); }, 1100));
    notifyTimers.push(setTimeout(function () { paintNotifySteps(3); }, 2300));
  }

  function showSuccess(q, opts) {
    $("quoteForm").hidden = true;
    $("quoteSuccess").hidden = false;
    $("qRef").textContent = q.ref;
    var rg = q.region === "undecided" ? "🧭 아직 미정 · 추천 받기" : (regionById[q.region] ? regionById[q.region].short : q.region);
    $("qSummary").textContent = (q.name ? q.name + "님 · " : "") + rg + " · " + (PAX_LABEL[q.pax] || q.pax) + " · " + monthLabel(q.month) + " 출발";
    playNotify(q);
    if (!opts || !opts.noScroll) {
      var sec = $("quote");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function resetFormToInput() {
    clearNotifyTimers();
    $("quoteSuccess").hidden = true;
    $("quoteForm").hidden = false;
    var f = $("quoteForm");
    f.reset();
    var invalids = f.querySelectorAll('[aria-invalid="true"]');
    for (var i = 0; i < invalids.length; i++) invalids[i].removeAttribute("aria-invalid");
    ["err-region", "err-pax", "err-month", "err-phone", "err-consent"].forEach(function (id) {
      var el = $(id); if (el) el.hidden = true;
    });
    var q = $("quote");
    if (q) q.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function clearError(id, input) {
    var e = $(id);
    if (e) e.hidden = true;
    if (input) input.removeAttribute("aria-invalid");
  }

  function validPhone(v) {
    var digits = String(v || "").replace(/[^0-9]/g, "");
    return digits.length >= 9 && digits.length <= 12;
  }

  function makeRef() {
    var d = new Date();
    var p = function (n) { return n < 10 ? "0" + n : "" + n; };
    var rnd = Math.floor(100 + Math.random() * 900);
    return "GP-" + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + "-" + rnd;
  }

  function handleSubmit(e) {
    e.preventDefault();
    var ok = true;
    var region = selectedRegion();
    if (!region) { $("err-region").hidden = false; ok = false; } else { $("err-region").hidden = true; }

    var paxEl = $("qPax"), monthEl = $("qMonth"), phoneEl = $("qPhone"), consentEl = $("qConsent");
    if (!paxEl.value) { $("err-pax").hidden = false; paxEl.setAttribute("aria-invalid", "true"); ok = false; }
    else { $("err-pax").hidden = true; paxEl.removeAttribute("aria-invalid"); }

    if (!monthEl.value) { $("err-month").hidden = false; monthEl.setAttribute("aria-invalid", "true"); ok = false; }
    else { $("err-month").hidden = true; monthEl.removeAttribute("aria-invalid"); }

    if (!validPhone(phoneEl.value)) { $("err-phone").hidden = false; phoneEl.setAttribute("aria-invalid", "true"); ok = false; }
    else { $("err-phone").hidden = true; phoneEl.removeAttribute("aria-invalid"); }

    if (!consentEl.checked) { $("err-consent").hidden = false; ok = false; }
    else { $("err-consent").hidden = true; }

    if (!ok) {
      var firstErr = document.querySelector('#quoteForm .ferr:not([hidden])');
      if (firstErr) {
        var focusable = firstErr.previousElementSibling;
        if (firstErr.id === "err-region") {
          var rc = document.querySelector('#regionChips input');
          if (rc) rc.focus();
        } else if (firstErr.id === "err-consent") {
          consentEl.focus();
        } else if (focusable && typeof focusable.focus === "function") {
          focusable.focus();
        }
      }
      toast("빠진 항목을 확인해 주세요.");
      return;
    }

    var rec = {
      ref: makeRef(),
      region: region,
      pax: paxEl.value,
      month: monthEl.value,
      name: $("qName").value.trim(),
      phone: phoneEl.value.trim(),
      source: $("qSource").value,
      code: $("qCode").value.trim(),
      createdAt: new Date().toISOString()
    };
    var arr = loadHistory();
    arr.unshift(rec);
    saveHistory(arr);
    renderHistory();
    showSuccess(rec);
  }

  function prefillForPackage(id, scroll) {
    var p = byId[id];
    if (!p) return;
    if (!$("quoteSuccess").hidden) resetFormToInput();
    selectRegion(p.regionId);
    clearError("err-region");
    if (scroll !== false) {
      var sec = $("quote");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    var phone = $("qPhone");
    if (phone) { try { phone.focus({ preventScroll: true }); } catch (e) { phone.focus(); } }
    toast(p.title + " 선택됨 — 인원·출발월·연락처만 남겨 주세요!");
  }

  function prefillForBenefit(kind) {
    if (!$("quoteSuccess").hidden) resetFormToInput();
    var pax = $("qPax"), src = $("qSource"), code = $("qCode");
    document.querySelectorAll('#regionChips input[name="region"]').forEach(function (r) { r.checked = false; });
    if (kind === "club") {
      selectRegion("undecided");
      pax.value = "8~11";
      src.value = "club";
      code.placeholder = "예: OO골프동호회 / 회원 수";
      toast("동호회·단체 상담으로 채워 두었어요. 희망 지역과 연락처를 남겨 주세요!");
    } else if (kind === "creator") {
      selectRegion("undecided");
      pax.value = "";
      src.value = "youtube";
      code.placeholder = "예: @채널명 / 구독자 2만";
      toast("유튜버·인플루언서 제휴 상담으로 채워 두었어요. 채널명을 적어 주세요!");
    } else {
      selectRegion("undecided");
      pax.value = "4";
      src.value = "";
      code.placeholder = "예: @채널명 / 전용 코드";
      toast("2~4인 상담으로 채워 두었어요. 희망 지역과 연락처를 남겨 주세요!");
    }
    clearError("err-pax", pax);
    var sec = $("quote");
    if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    var phone = $("qPhone");
    if (phone) { try { phone.focus({ preventScroll: true }); } catch (e) { phone.focus(); } }
  }

  /* ---------------- history actions ---------------- */
  var clearArmed = false, clearArmTimer = null;
  function handleClear() {
    var btn = $("clearQuotes");
    var arr = loadHistory();
    if (!arr.length) { toast("삭제할 신청 내역이 없습니다."); return; }
    if (!clearArmed) {
      clearArmed = true;
      btn.textContent = "한 번 더 누르면 전체 삭제";
      toast("내 견적 신청 내역을 모두 지우려면 한 번 더 눌러 주세요.");
      clearTimeout(clearArmTimer);
      clearArmTimer = setTimeout(function () { clearArmed = false; btn.textContent = "전체 삭제"; }, 3500);
      return;
    }
    clearArmed = false;
    clearTimeout(clearArmTimer);
    btn.textContent = "전체 삭제";
    saveHistory([]);
    renderHistory();
    toast("내 견적 신청 내역을 모두 지웠습니다.");
  }

  function handleHistoryClick(e) {
    var btn = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!btn) return;
    var act = btn.getAttribute("data-act");
    var ref = btn.getAttribute("data-ref");
    var arr = loadHistory();
    var found = null;
    for (var i = 0; i < arr.length; i++) if (arr[i].ref === ref) found = arr[i];
    if (act === "replay" && found) {
      showSuccess(found, { noScroll: false });
      toast("접수 알림을 다시 보여드렸어요.");
    } else if (act === "del" && found) {
      arr = arr.filter(function (x) { return x.ref !== ref; });
      saveHistory(arr);
      renderHistory();
      toast("신청 내역 한 건을 삭제했습니다.");
    }
  }

  /* ---------------- wiring ---------------- */
  function init() {
    buildRegionChips();
    buildMonths();
    renderFilters();
    renderPackages();
    renderHistory();
    var fy = $("footYear");
    if (fy) fy.textContent = String(new Date().getFullYear());

    document.addEventListener("click", function (e) {
      var t = e.target;
      var chip = t.closest ? t.closest("#pkgFilters .chip") : null;
      if (chip) { applyFilter(chip.getAttribute("data-filter")); return; }

      var actBtn = t.closest ? t.closest("[data-act]") : null;
      if (actBtn && actBtn.closest("#pkgGrid")) {
        var id = actBtn.getAttribute("data-id");
        if (actBtn.getAttribute("data-act") === "detail") openSheet(id);
        else if (actBtn.getAttribute("data-act") === "quote") prefillForPackage(id);
        return;
      }
      var bBtn = t.closest ? t.closest(".benefit-cta") : null;
      if (bBtn) { prefillForBenefit(bBtn.getAttribute("data-benefit")); return; }

      if (t.closest && t.closest("[data-close-sheet]")) { closeSheet(); return; }
    });

    $("sheetClose").addEventListener("click", closeSheet);
    $("sheetLayer").addEventListener("keydown", trapFocus);
    $("sheetQuoteBtn").addEventListener("click", function () {
      if (!sheetPkg) return;
      var id = sheetPkg.id;
      closeSheet();
      prefillForPackage(id);
    });

    $("quoteForm").addEventListener("submit", handleSubmit);
    $("replayNotify").addEventListener("click", function () {
      var ref = $("qRef").textContent;
      var arr = loadHistory(), q = null;
      for (var i = 0; i < arr.length; i++) if (arr[i].ref === ref) q = arr[i];
      if (q) playNotify(q);
    });
    $("newQuoteBtn").addEventListener("click", resetFormToInput);
    $("clearQuotes").addEventListener("click", handleClear);
    $("quoteHistory").addEventListener("click", handleHistoryClick);

    $("qPax").addEventListener("change", function () { clearError("err-pax", this); });
    $("qMonth").addEventListener("change", function () { clearError("err-month", this); });
    $("qPhone").addEventListener("input", function () { clearError("err-phone", this); });
    $("qConsent").addEventListener("change", function () { if (this.checked) $("err-consent").hidden = true; });
    $("regionChips").addEventListener("change", function () { clearError("err-region"); });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !$("sheetLayer").hidden) closeSheet();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
