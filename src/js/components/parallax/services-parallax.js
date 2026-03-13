export function initServicesParallax() {
  const cards = document.querySelectorAll(".services__card");
  if (!cards.length) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const isDesktop = window.matchMedia("(min-width: 900px)").matches;

  if (prefersReduced || !isDesktop) return;

  let rafId = null;

  function update() {
    rafId = null;

    const vh = window.innerHeight;
    const maxShift = 20; // px (sutil)

    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();

      // Solo calcula si está cerca del viewport (ahorra)
      if (rect.bottom < -200 || rect.top > vh + 200) return;

      // 0..1 según posición en viewport
      const progress = (rect.top + rect.height / 2) / vh;
      // -1..1 (centro=0)
      const centered = (progress - 0.5) * 2;

      // invertimos un poco para sensación natural
      const shift = Math.max(
        -maxShift,
        Math.min(maxShift, -centered * maxShift),
      );

      card.style.setProperty("--parallax", `${shift.toFixed(2)}px`);
    });
  }

  function onScroll() {
    if (rafId) return;
    rafId = requestAnimationFrame(update);
  }

  // Primer render
  update();

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
}
