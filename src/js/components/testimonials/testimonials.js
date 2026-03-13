export function initTestimonialsSwiper() {
  const el = document.querySelector("[data-testimonials-swiper]");
  if (!el || typeof Swiper === "undefined") return;

  const swiper = new Swiper(el, {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 16,
    centeredSlides: true,

    speed: 1200, // velocidad de transición
    allowTouchMove: true,

    autoplay: {
      delay: 3500, // pausa visible
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },

    pagination: {
      el: el.querySelector(".swiper-pagination"),
      clickable: true,
    },

    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 20,
        centeredSlides: false,
      },
      1100: {
        slidesPerView: 3,
        spaceBetween: 24,
        centeredSlides: false,
      },
    },

    a11y: {
      enabled: true,
    },
  });

  // Pausa automática cuando el usuario interactúa con teclado
  el.addEventListener("focusin", () => swiper.autoplay?.stop());
  el.addEventListener("focusout", () => swiper.autoplay?.start());
}
