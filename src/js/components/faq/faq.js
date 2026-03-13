// main.js

function setItemOpen(item, open) {
  const btn = item.querySelector(".fitem__toggle");
  const panel = item.querySelector(".fitem__panel");
  if (!btn || !panel) return;

  item.dataset.open = open ? "true" : "false";
  btn.setAttribute("aria-expanded", open ? "true" : "false");

  // Para animar necesitamos que no esté hidden
  panel.hidden = false;

  // Si cierra: ocultamos al final de la transición para mejor a11y
  if (!open) {
    const prefersReduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduce) {
      panel.hidden = true;
      return;
    }

    const onEnd = (e) => {
      if (e.propertyName !== "grid-template-rows") return;
      panel.hidden = true;
      panel.removeEventListener("transitionend", onEnd);
    };

    panel.addEventListener("transitionend", onEnd);
  }
}

export function initFaqAccordion() {
  const root = document.querySelector(".faq");
  if (!root) return;

  const items = Array.from(root.querySelectorAll(".fitem"));

  // Estado inicial
  items.forEach((item) => {
    const panel = item.querySelector(".fitem__panel");
    if (panel) panel.hidden = true;
    item.dataset.open = "false";
  });

  // Toggle individual (delegación)
  root.addEventListener("click", (e) => {
    const btn = e.target.closest(".fitem__toggle");
    if (!btn) return;

    const item = btn.closest(".fitem");
    if (!item) return;

    const isOpen = item.dataset.open === "true";
    setItemOpen(item, !isOpen);
  });

  // Expand / collapse
  const btnExpand = root.querySelector("[data-faq-expand]");
  const btnCollapse = root.querySelector("[data-faq-collapse]");

  btnExpand?.addEventListener("click", () => {
    items.forEach((i) => setItemOpen(i, true));
  });

  btnCollapse?.addEventListener("click", () => {
    items.forEach((i) => setItemOpen(i, false));
  });

  // Search
  const searchInput = root.querySelector("[data-faq-search]");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();

      items.forEach((item) => {
        const text = item.textContent?.toLowerCase() || "";
        item.style.display = text.includes(q) ? "" : "none";
      });
    });
  }
}
