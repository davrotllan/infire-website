export function initHeader() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const panel = document.querySelector("[data-nav-panel]");
  const backdrop = document.querySelector("[data-nav-backdrop]");

  if (!header || !toggle || !panel) return;

  const icon = toggle.querySelector("i");

  function open() {
    panel.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");

    if (backdrop) {
      backdrop.hidden = false;
      backdrop.classList.add("is-open");
    }

    // Fuerza header sólido mientras el menú está abierto
    header.style.setProperty("--header-bg-alpha", "1");
    header.style.setProperty("--header-blur", "10px");
    header.style.setProperty("--header-border-alpha", "1");

    document.documentElement.classList.add("is-nav-open");

    if (icon) {
      icon.classList.remove("ri-menu-line");
      icon.classList.add("ri-close-line");
    }
  }

  function close() {
    panel.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");

    if (backdrop) {
      backdrop.classList.remove("is-open");
      setTimeout(() => {
        if (!panel.classList.contains("is-open")) backdrop.hidden = true;
      }, 200);
    }

    document.documentElement.classList.remove("is-nav-open");

    if (icon) {
      icon.classList.add("ri-menu-line");
      icon.classList.remove("ri-close-line");
    }
  }

  function isOpen() {
    return panel.classList.contains("is-open");
  }

  toggle.addEventListener("click", () => {
    isOpen() ? close() : open();
  });

  panel.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (link) close();
  });

  if (backdrop) backdrop.addEventListener("click", close);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) close();
  });
}
