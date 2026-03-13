function get(obj, path) {
  return path.split(".").reduce((acc, key) => acc?.[key], obj);
}

async function loadDict(lang) {
  try {
    // ✅ Ruta absoluta basada en este archivo (i18n.js), no en la página
    const url = new URL(`./dict.${lang}.json`, import.meta.url);

    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok)
      throw new Error(`Dictionary not found: ${lang} (${res.status})`);

    return await res.json();
  } catch (err) {
    console.warn("[i18n] Error loading dictionary:", err);
    return null;
  }
}

export function createI18n({
  defaultLang = "es",
  storageKey = "infire_lang",
} = {}) {
  const safeStorage = {
    get() {
      try {
        return localStorage.getItem(storageKey);
      } catch {
        return null;
      }
    },
    set(v) {
      try {
        localStorage.setItem(storageKey, v);
      } catch {}
    },
  };

  let lang = safeStorage.get() || defaultLang;
  let dict = null;

  async function apply(root = document) {
    dict = (await loadDict(lang)) || (await loadDict(defaultLang));
    if (!dict) return;

    root.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = get(dict, key);
      if (typeof val === "string") el.textContent = val;
    });

    document.documentElement.setAttribute("lang", lang);
  }

  async function setLang(next) {
    if (!["es", "en"].includes(next)) return;
    lang = next;
    safeStorage.set(next);
    await apply(document);
  }

  function getLang() {
    return lang;
  }

  return { apply, setLang, getLang };
}
