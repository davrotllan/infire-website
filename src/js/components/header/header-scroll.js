export function initHeaderProgress() {
  const header = document.querySelector("[data-header]");
  if (!header) return;

  const maxScroll = 180; // px para llegar a 100% sólido (ajustable)
  let rafId = null;

  function update() {
    rafId = null;

    const y = Math.max(0, window.scrollY || 0);
    const t = Math.min(1, y / maxScroll);

    // Fondo llega a 1 completo
    const bgAlpha = t.toFixed(3);

    // Blur suave
    const blur = (t * 10).toFixed(2);

    // Border progresivo
    const borderAlpha = t.toFixed(3);

    header.style.setProperty("--header-bg-alpha", bgAlpha);
    header.style.setProperty("--header-blur", `${blur}px`);
    header.style.setProperty("--header-border-alpha", borderAlpha);
  }

  function onScroll() {
    if (rafId) return;
    rafId = requestAnimationFrame(update);
  }

  // Initial
  update();

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
}
