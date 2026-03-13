export function initHeroSwiper() {
  const el = document.querySelector(".js-hero-swiper");
  if (!el || typeof window.Swiper === "undefined") return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const progressBar = el.querySelector("[data-hero-progress]");
  const AUTOPLAY_DELAY = 7000; // lectura cómoda (más salud, menos agresivo)

  const swiper = new Swiper(el, {
    loop: true,
    speed: 750,
    spaceBetween: 0,

    autoplay: prefersReduced
      ? false
      : { delay: AUTOPLAY_DELAY, disableOnInteraction: false },

    pagination: {
      el: el.querySelector(".swiper-pagination"),
      clickable: true,
    },

    navigation: {
      nextEl: el.querySelector(".swiper-button-next"),
      prevEl: el.querySelector(".swiper-button-prev"),
    },

    grabCursor: true,

    a11y: {
      enabled: true,
      prevSlideMessage: "Slide anterior",
      nextSlideMessage: "Siguiente slide",
      paginationBulletMessage: "Ir al slide {{index}}",
    },
  });

  // Progress bar (solo si autoplay está activo)
  let rafId = null;
  let start = null;

  function resetProgress() {
    if (!progressBar) return;
    progressBar.style.width = "0%";
    start = null;
  }

  function tick(ts) {
    if (!progressBar) return;
    if (!start) start = ts;
    const elapsed = ts - start;
    const pct = Math.min((elapsed / AUTOPLAY_DELAY) * 100, 100);
    progressBar.style.width = `${pct}%`;

    if (pct < 100) rafId = requestAnimationFrame(tick);
  }

  function startProgress() {
    if (!progressBar || prefersReduced) return;
    cancelAnimationFrame(rafId);
    resetProgress();
    rafId = requestAnimationFrame(tick);
  }

  // Re-inicia progreso al cambiar slide
  swiper.on("slideChangeTransitionStart", () => startProgress());

  // Primer arranque
  startProgress();

  // Pausa autoplay cuando la pestaña no está visible
  document.addEventListener("visibilitychange", () => {
    if (!swiper.autoplay) return;

    if (document.hidden) {
      swiper.autoplay.stop();
      cancelAnimationFrame(rafId);
      resetProgress();
    } else {
      swiper.autoplay.start();
      startProgress();
    }
  });

  // Si el usuario interactúa (swipe/click), reiniciamos progreso
  el.addEventListener("pointerdown", () => startProgress());
}
