export function initSymptomsReveal() {
  const cards = document.querySelectorAll(".symptoms__card");
  if (!cards.length) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    cards.forEach((c) => c.classList.add("is-inview"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-inview");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.15 },
  );

  cards.forEach((c) => io.observe(c));
}
