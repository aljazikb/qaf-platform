import { createContext, useContext } from "react";

export const AppContext = createContext(null);

/**
 * { page, section, navigate(page, section?), toast(msg), brand, setBrand(brand),
 *   lang ("ar" | "en"), setLang(lang), tr(ar, en), pick({ ar, en }) }
 */
export const useApp = () => useContext(AppContext);
