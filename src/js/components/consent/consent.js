const COOKIE_KEY = "infire_cookie_consent"; // "accepted" | "rejected" | null

function isHomePage() {
  return document.body?.dataset?.page === "home";
}

function getStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function setStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

function openBanner(banner) {
  banner.hidden = false;
  requestAnimationFrame(() => banner.classList.add("cookie--open"));
}

function closeBanner(banner) {
  banner.classList.remove("cookie--open");
  window.setTimeout(() => {
    banner.hidden = true;
  }, 260);
}

function loadGoogleAnalytics() {
  if (document.querySelector("[data-ga]")) return;

  const GA_ID = "G-3FG50D523X";

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function () {
      window.dataLayer.push(arguments);
    };

  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const s1 = document.createElement("script");
  s1.setAttribute("data-ga", "true");
  s1.async = true;
  s1.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;

  document.head.appendChild(s1);
}

export function initCookieConsent() {
  const consent = getStorage(COOKIE_KEY);

  // Si ya aceptó, cargar GA en cualquier página
  if (consent === "accepted") {
    loadGoogleAnalytics();
  }

  // El banner solo vive en Home
  if (!isHomePage()) return;

  const banner = document.querySelector("[data-cookie-banner]");
  if (!banner) return;

  // Si no hay decisión todavía, mostrar banner
  if (!consent) {
    openBanner(banner);
  }

  banner.addEventListener("click", (e) => {
    const accept = e.target.closest("[data-cookie-accept]");
    const reject = e.target.closest("[data-cookie-reject]");

    if (accept) {
      setStorage(COOKIE_KEY, "accepted");
      loadGoogleAnalytics();
      closeBanner(banner);
    }

    if (reject) {
      setStorage(COOKIE_KEY, "rejected");
      closeBanner(banner);
    }
  });

  document.querySelectorAll("[data-cookie-open]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openBanner(banner);
    });
  });
}
