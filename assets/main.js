/* ==========================================================================
   King Web Studio — 메인 페이지 스크립트
   --------------------------------------------------------------------------
   ▶ 바꿀 곳은 아래 CONFIG 하나입니다.
     email  : 문의를 받을 메일 주소
     mailto 안내 문구와 '메일로 보내기' 버튼이 이 값을 씁니다.
     (예시 주소(.example)로 두면 실제 메일 대신 '복사' 안내가 나옵니다)
   ========================================================================== */

const CONFIG = {
  email: "hello@kingwebstudio.example",  // ← 실제 주소로 바꿔 주세요
  kakaoGuide: "카톡 채널 대화창에 붙여넣어 주세요"
};

(function () {
  "use strict";

  /* ---------- 헤더 그림자 ---------- */
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-stuck", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 모바일 메뉴 ---------- */
  const toggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });
    mobileNav.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        mobileNav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "메뉴 열기");
      }
    });
  }

  /* ---------- 스크롤 등장 ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- 연도 ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- 메일 링크 ---------- */
  document.querySelectorAll("[data-mailto]").forEach((a) => {
    a.href = "mailto:" + CONFIG.email;
  });

  /* ---------- 토스트 ---------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 2800);
  }

  /* ---------- 클립보드 (구형 브라우저 대비) ---------- */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) { /* fall through */ }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  }

  /* ---------- 요금제 버튼 → 문의 폼 ---------- */
  document.querySelectorAll("[data-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const memo = document.getElementById("f-memo");
      if (memo && !memo.value.includes(btn.dataset.plan)) {
        const line = "희망 요금제: " + btn.dataset.plan;
        memo.value = memo.value ? memo.value + "\n" + line : line;
      }
    });
  });

  /* ---------- 문의 폼 ---------- */
  const form = document.getElementById("inquiryForm");
  if (!form) return;

  const resultBox = document.getElementById("resultBox");
  const resultText = document.getElementById("resultText");
  const errorEl = document.getElementById("formError");
  const submitBtn = form.querySelector('button[type="submit"]');

  function buildMessage() {
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const type = String(data.get("type") || "").trim() || "미정";
    const style = String(data.get("style") || "").trim() || "미정";
    const contact = String(data.get("contact") || "").trim();
    const memo = String(data.get("memo") || "").trim();

    const lines = [
      "[킹 웹스튜디오 제작 문의]",
      "· 상호/브랜드: " + name,
      "· 업종: " + type,
      "· 원하는 스타일: " + style,
      "· 연락처: " + contact
    ];
    if (memo) lines.push("· 하고 싶은 말:", memo);
    lines.push("", "(홈페이지에서 작성)");
    return lines.join("\n");
  }

  function showError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg;
    errorEl.style.display = msg ? "block" : "none";
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.querySelector("#f-name").value.trim();
    const contact = form.querySelector("#f-contact").value.trim();

    if (!name) {
      showError("상호나 브랜드명을 적어 주세요.");
      form.querySelector("#f-name").focus();
      return;
    }
    if (!contact) {
      showError("연락받으실 카톡 ID나 전화번호를 적어 주세요.");
      form.querySelector("#f-contact").focus();
      return;
    }
    showError("");

    resultText.textContent = buildMessage();
    resultBox.classList.add("is-open");
    toast("문의 내용을 정리했어요. 복사해서 보내 주세요.");
    submitBtn.textContent = "문의 내용 다시 정리하기";
    resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  document.getElementById("copyBtn").addEventListener("click", async () => {
    const ok = await copyText(resultText.textContent);
    toast(ok ? "복사했어요. 카톡이나 문자에 붙여넣어 주세요." : "복사가 안 됐어요. 내용을 길게 눌러 직접 복사해 주세요.");
  });

  document.getElementById("mailBtn").addEventListener("click", async () => {
    const subject = encodeURIComponent("[킹 웹스튜디오] 제작 문의 - " + (form.querySelector("#f-name").value.trim() || ""));
    const body = encodeURIComponent(resultText.textContent || buildMessage());
    const isPlaceholder = !CONFIG.email || /\.example$/.test(CONFIG.email);
    if (isPlaceholder) {
      const ok = await copyText(resultText.textContent);
      toast(ok ? "메일 주소는 준비 중이라 문의 내용을 복사했어요. 메일에 붙여넣어 주세요." : "문의 내용을 직접 복사해 주세요.");
      return;
    }
    window.location.href = "mailto:" + CONFIG.email + "?subject=" + subject + "&body=" + body;
  });

  document.getElementById("kakaoBtn").addEventListener("click", async () => {
    const ok = await copyText(resultText.textContent);
    toast(ok ? "복사했어요. " + CONFIG.kakaoGuide : "복사가 안 됐어요. 내용을 길게 눌러 직접 복사해 주세요.");
  });
})();
