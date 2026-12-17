// localStorage can be unavailable (private mode, blocked site data); every access is guarded.
export function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function remove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export const KEYS = {
  brand: "qaf_brand_demo_v2",
  savedIdeas: "qaf_ideas_v2",
  projects: "qaf_projects_v2",
  calendarPending: "qaf_calendar_pending_v1",
  calendarEvents: "qaf_calendar_events_v1",
  // Demo accounts live in this browser only; there is no server and passwords are never stored.
  account: "qaf_account_v1",
  session: "qaf_session_v1",
  lang: "qaf_lang_v1",
};

export const DEFAULT_BRAND = {
  name: "LUMA | لوما",
  description: "علامة عطور · هوية راقية بألوان هادئة",
  personality: "راقية، هادئة، معاصرة",
  style: "بسيط وأنيق، بألوان محايدة",
};

/** The sample brand in English, shown while the sample brand is unchanged and the site is in English. */
export const DEFAULT_BRAND_EN = {
  name: "LUMA | لوما",
  description: "Fragrance brand · a refined identity in calm colours",
  personality: "Refined, calm, contemporary",
  style: "Simple and elegant, in neutral colours",
};

export const isDefaultBrand = (brand) =>
  !!brand && Object.keys(DEFAULT_BRAND).every((k) => brand[k] === DEFAULT_BRAND[k] || brand[k] === DEFAULT_BRAND_EN[k]);

/** The one shared demo account: every sign-in, with any details or none, opens it. */
export const DEMO_ACCOUNT = {
  name: "LUMA",
  email: "demo@luma.example",
  company: DEFAULT_BRAND.name,
  sector: "عطور وتجميل",
  description: DEFAULT_BRAND.description,
  personality: DEFAULT_BRAND.personality,
  style: DEFAULT_BRAND.style,
  createdAt: "2026-12-17T00:00:00.000Z",
};
