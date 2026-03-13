document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".doc-card");

  cards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 25}ms`;
  });
});
