/* ==========================================================================
   샘플 템플릿 공통 스크립트 (samples.js)
   - form[data-done="패널ID"] : 필수값 확인 후 완료 패널로 교체 (실제 전송 없음)
   - [data-reset="폼ID"]      : 완료 패널 닫고 폼 다시 보이기
   ========================================================================== */
(function () {
  "use strict";

  const toastEl = document.getElementById("sToast");
  let timer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(timer);
    timer = setTimeout(() => toastEl.classList.remove("is-show"), 2600);
  }

  document.querySelectorAll('form[data-done]').forEach((form) => {
    const done = document.getElementById(form.dataset.done);
    const err = form.querySelector(".s-error");

    function fail(msg, el) {
      if (err) { err.textContent = msg; err.style.display = "block"; }
      if (el && el.focus) el.focus();
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let missing = null;
      form.querySelectorAll("[required]").forEach((f) => {
        if (!missing && (!f.value || !String(f.value).trim())) missing = f;
      });
      if (missing) {
        fail(missing.type === "checkbox" ? "필수 동의 항목을 확인해 주세요." : "필수 항목을 모두 채워 주세요.", missing);
        return;
      }
      if (err) err.style.display = "none";

      if (done) {
        const who = done.querySelector("[data-who]");
        if (who && form.dataset.whoLabel) {
          const field = form.querySelector(form.dataset.whoLabel);
          const val = field ? String(field.value).trim() : "";
          who.textContent = val ? val + "님, " + (form.dataset.whoSuffix || "감사합니다.") : "";
        }
        form.style.display = "none";
        done.classList.add("is-open");
        done.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      toast("샘플 페이지라 실제로 전송되지는 않습니다.");
    });

    document.querySelectorAll('[data-reset="' + form.id + '"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        form.reset();
        form.style.display = "";
        if (done) done.classList.remove("is-open");
        const first = form.querySelector("input, textarea, select");
        if (first) first.focus();
      });
    });
  });
})();
