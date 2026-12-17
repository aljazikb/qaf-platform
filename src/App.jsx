import { useCallback, useEffect, useMemo, useState } from "react";
import { AppContext } from "./AppContext.js";
import { DEFAULT_BRAND, DEFAULT_BRAND_EN, KEYS, isDefaultBrand, read, write } from "./lib/storage.js";
import { DEFAULT_LANG, LANGS, applyLang, pickLang } from "./i18n.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import BottomNav from "./components/BottomNav.jsx";
import Intro from "./components/Intro.jsx";
import Toast from "./components/Toast.jsx";
import Home from "./pages/Home.jsx";
import Ideas from "./pages/Ideas.jsx";
import Checker from "./pages/Checker.jsx";
import Calendar from "./pages/Calendar.jsx";
import Auth from "./pages/Auth.jsx";
import Account from "./pages/Account.jsx";

export const PAGES = {
  home: { component: Home, title: { ar: "قاف | هويتان، وبينهما قاف", en: "Qaf | Two identities, bridged by Qaf" } },
  ideas: { component: Ideas, title: { ar: "قاف | اكتشاف الإلهام الثقافي", en: "Qaf | Discover cultural inspiration" }, auth: true },
  checker: { component: Checker, title: { ar: "قاف | فحص المحتوى", en: "Qaf | Content check" }, auth: true },
  calendar: { component: Calendar, title: { ar: "قاف | التقويم الذكي", en: "Qaf | Smart calendar" }, auth: true },
  login: { component: Auth, title: { ar: "قاف | تسجيل الدخول", en: "Qaf | Sign in" } },
  signup: { component: Auth, title: { ar: "قاف | إنشاء حساب", en: "Qaf | Create an account" } },
  account: { component: Account, title: { ar: "قاف | حسابي", en: "Qaf | My account" }, auth: true },
};

// Routes live in the hash (#/ideas, #/home/identity) so the site works on any static host.
function parseHash() {
  const [page = "", section = ""] = window.location.hash.replace(/^#\/?/, "").split("/");
  return { page: PAGES[page] ? page : "home", section };
}

export default function App() {
  const [route, setRoute] = useState(parseHash);
  const [brand, setBrandState] = useState(() => read(KEYS.brand, DEFAULT_BRAND));
  const [toastState, setToastState] = useState({ message: "", id: 0 });
  const [account, setAccountState] = useState(() => read(KEYS.account, null));
  const [signedIn, setSignedIn] = useState(() => read(KEYS.session, false) && !!read(KEYS.account, null));
  const [lang, setLangState] = useState(() => {
    const saved = read(KEYS.lang, DEFAULT_LANG);
    return LANGS[saved] ? saved : DEFAULT_LANG;
  });

  // <html lang/dir> follows the chosen language, so the layout mirrors for English.
  useEffect(() => {
    applyLang(lang);
  }, [lang]);

  const setLang = useCallback((next) => {
    if (!LANGS[next]) return;
    setLangState(next);
    write(KEYS.lang, next);
  }, []);

  const tr = useCallback((ar, en) => (lang === "en" ? en : ar), [lang]);
  const pick = useCallback((value) => pickLang(value, lang), [lang]);

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.title = pickLang(PAGES[route.page].title, lang);
  }, [route.page, lang]);

  const navigate = useCallback((page, section = "") => {
    window.location.hash = `#/${page}${section ? `/${section}` : ""}`;
  }, []);

  const toast = useCallback((message) => setToastState((t) => ({ message, id: t.id + 1 })), []);

  const setBrand = useCallback((next) => {
    setBrandState(next);
    write(KEYS.brand, next);
  }, []);

  const setAccount = useCallback((next) => {
    setAccountState(next);
    write(KEYS.account, next);
  }, []);

  const signIn = useCallback(() => {
    write(KEYS.session, true);
    setSignedIn(true);
  }, []);

  const signOut = useCallback(() => {
    write(KEYS.session, false);
    setSignedIn(false);
    window.location.hash = "#/";
  }, []);

  // The untouched sample brand follows the language; a brand the user entered stays as they wrote it.
  const shownBrand = useMemo(
    () => (isDefaultBrand(brand) ? (lang === "en" ? DEFAULT_BRAND_EN : DEFAULT_BRAND) : brand),
    [brand, lang]
  );

  const ctx = useMemo(
    () => ({ ...route, navigate, toast, brand: shownBrand, setBrand, account, setAccount, signedIn, signIn, signOut, lang, setLang, tr, pick }),
    [route, navigate, toast, shownBrand, setBrand, account, setAccount, signedIn, signIn, signOut, lang, setLang, tr, pick]
  );

  // Tools need an account: show the sign-in screen in place, then continue to the page that was asked for.
  const gated = PAGES[route.page].auth && !signedIn;
  const Page = gated ? Auth : PAGES[route.page].component;

  return (
    <AppContext.Provider value={ctx}>
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
        className="absolute start-3 -top-16 z-[100] rounded-sm bg-navy px-4 py-2.5 text-white transition-[top] focus:top-3"
      >
        {tr("تخطَّ إلى المحتوى", "Skip to content")}
      </a>
      <Header />
      <main
        id="main"
        tabIndex={-1}
        className="outline-none print:p-0" /* every page lays out its own full-width bands */
      >
        <Page key={gated ? `gate-${route.page}` : route.page} next={gated ? route.page : undefined} />
      </main>
      <Footer />
      <BottomNav />
      <Toast message={toastState.message} id={toastState.id} />
      <Intro />
    </AppContext.Provider>
  );
}
