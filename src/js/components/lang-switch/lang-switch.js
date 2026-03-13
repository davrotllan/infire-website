export function initLangSwitch(i18n) {
  const btns = Array.from(document.querySelectorAll("[data-lang-btn]"));
  if (!btns.length) return;

  // Sincroniza UI con idioma actual (localStorage)
  const current = i18n.getLang();
  btns.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.lang === current)));

  const setSelected = (activeBtn) => {
    btns.forEach((b) => b.setAttribute("aria-selected", String(b === activeBtn)));
  };

  btns.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const next = btn.dataset.lang;
      if (!next) return;

      await i18n.setLang(next);
      setSelected(btn);
    });

    // Teclado: flechas
    btn.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();

      const index = btns.indexOf(btn);
      const nextIndex =
        e.key === "ArrowRight"
          ? Math.min(index + 1, btns.length - 1)
          : Math.max(index - 1, 0);

      btns[nextIndex].focus();
      btns[nextIndex].click();
    });
  });
}