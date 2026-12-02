(() => {
  const STORAGE_KEY = "koegaki-site-lang";

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "ja" || paramLang === "en") {
      return paramLang;
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ja" || saved === "en") {
        return saved;
      }
    } catch (_) {
      // Ignore storage access errors
    }
    const navLang = (navigator.language || "").toLowerCase();
    return navLang.startsWith("ja") ? "ja" : "en";
  }

  function applyLang(lang, persist = true) {
    document.documentElement.setAttribute("data-active-lang", lang);
    document.documentElement.setAttribute("lang", lang);

    const titleJa = document.body.getAttribute("data-title-ja");
    const titleEn = document.body.getAttribute("data-title-en");
    if (lang === "ja" && titleJa) document.title = titleJa;
    if (lang === "en" && titleEn) document.title = titleEn;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isMatch = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (_) {
        // Ignore storage errors
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const initial = detectInitialLang();
    applyLang(initial, false);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-set-lang");
        if (target === "ja" || target === "en") {
          applyLang(target, true);
        }
      });
    });

    // Interactive use-case demo tabs on the landing page
    document.querySelectorAll("[data-demo-group]").forEach((group) => {
      const buttons = group.querySelectorAll("[data-demo-tab]");
      const panels = group.querySelectorAll("[data-demo-panel]");

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetId = btn.getAttribute("data-demo-tab");
          buttons.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          panels.forEach((panel) => {
            panel.hidden = panel.getAttribute("data-demo-panel") !== targetId;
          });
        });
      });
    });
  });
})();
