// Two languages: Arabic (default, right-to-left) and English (left-to-right).
export const LANGS = {
  ar: { dir: "rtl", label: "العربية", short: "ع", locale: "ar-SA-u-ca-gregory-nu-latn" },
  en: { dir: "ltr", label: "English", short: "EN", locale: "en-GB" },
};

export const DEFAULT_LANG = "ar";

/** Picks the text for the current language from an { ar, en } pair (a plain string passes through). */
export const pickLang = (value, lang) => (value && typeof value === "object" && "ar" in value ? value[lang] ?? value.ar : value);

/** Sets <html lang/dir>, so the whole page and Tailwind's rtl:/ltr: variants follow the language. */
export function applyLang(lang) {
  const root = document.documentElement;
  root.lang = lang;
  root.dir = LANGS[lang].dir;
}
