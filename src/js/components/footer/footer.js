export function initFooterAccordion() {
  const mq = window.matchMedia("(min-width: 900px)");
  const toggles = document.querySelectorAll("[data-fgroup-toggle]");

  if (!toggles.length) return;

  const setPanelHeight = (toggle, open) => {
    const panel = toggle.nextElementSibling;
    if (!panel || !panel.matches("[data-fgroup-panel]")) return;

    if (open) {
      // Primero ponemos max-height a 0 para recalcular bien si venía de resize
      panel.style.maxHeight = "0px";
      // Forzar reflow
      panel.offsetHeight;
      panel.style.maxHeight = panel.scrollHeight + "px";
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
      panel.offsetHeight;
      panel.style.maxHeight = "0px";
    }
  };

  const closeAllExcept = (currentToggle) => {
    toggles.forEach((t) => {
      if (t === currentToggle) return;
      if (t.getAttribute("aria-expanded") === "true") {
        t.setAttribute("aria-expanded", "false");
        setPanelHeight(t, false);
      }
    });
  };

  const applyMode = () => {
    // Desktop: todo abierto, sin animación
    if (mq.matches) {
      toggles.forEach((t) => {
        t.setAttribute("aria-expanded", "true");
        const panel = t.nextElementSibling;
        if (panel && panel.matches("[data-fgroup-panel]")) {
          panel.style.maxHeight = "none";
        }
      });
      return;
    }

    // Mobile: inicia cerrado y con max-height 0
    toggles.forEach((t) => {
      const isOpen = t.getAttribute("aria-expanded") === "true";
      const panel = t.nextElementSibling;
      if (!panel || !panel.matches("[data-fgroup-panel]")) return;

      if (isOpen) {
        panel.style.maxHeight = panel.scrollHeight + "px";
      } else {
        panel.style.maxHeight = "0px";
      }
    });
  };

  // Click handlers (solo mobile)
  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      if (mq.matches) return; // desktop: no acordeón

      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      const next = !isOpen;

      // opcional: solo 1 abierto a la vez
      closeAllExcept(toggle);

      toggle.setAttribute("aria-expanded", String(next));
      setPanelHeight(toggle, next);
    });
  });

  // Recalcular en resize
  mq.addEventListener?.("change", applyMode);
  window.addEventListener("resize", () => {
    if (mq.matches) return;
    toggles.forEach((t) => {
      if (t.getAttribute("aria-expanded") === "true") {
        const panel = t.nextElementSibling;
        if (panel && panel.matches("[data-fgroup-panel]")) {
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      }
    });
  });

  applyMode();
}
