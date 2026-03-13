import { createI18n } from "./i18n/i18n.js";
import { initHeader } from "./components/header/header.js";
import { initLangSwitch } from "./components/lang-switch/lang-switch.js";
import { initHeroSwiper } from "./components/hero/hero.js";
import { initSymptomsReveal } from "./components/symptoms/symptoms.js";
import { initServicesParallax } from "./components/parallax/services-parallax.js";
import { initTestimonialsSwiper } from "./components/testimonials/testimonials.js";
import { initFooterAccordion } from "./components/footer/footer.js";
import { initHeaderProgress } from "./components/header/header-scroll.js";
import { initFaqAccordion } from "./components/faq/faq.js";
import { initCookieConsent } from "./components/consent/consent.js";

document.addEventListener("DOMContentLoaded", async () => {
  const i18n = createI18n({ defaultLang: "es" });

  // IMPORTANTE: esperar a que carguen los JSON y se aplique el idioma
  await i18n.apply(document);

  initHeader();
  initHeaderProgress();

  // Esto debe encargarse de los clicks en [data-lang-btn]
  // (No agregues listeners duplicados aquí)
  initLangSwitch(i18n);

  initHeroSwiper();
  initSymptomsReveal();
  initServicesParallax();
  initTestimonialsSwiper();
  initFooterAccordion();
  initFaqAccordion();
  initCookieConsent();
});
