import { useEffect, useRef, useState } from "react";
import { useApp } from "../AppContext.js";
import { cx } from "./ui.jsx";

// Labels are { ar, en } pairs; show them with pick() from useApp().
export const LINKS = [
  ["home", { ar: "الرئيسية", en: "Home" }],
  ["ideas", { ar: "اكتشف الأفكار", en: "Discover ideas" }],
  ["checker", { ar: "فحص المحتوى", en: "Content check" }],
  ["calendar", { ar: "التقويم الذكي", en: "Smart calendar" }],
];

/** Header links: the logo already goes home, and the tools need an account, so visitors who aren't signed in get none. */
export const visibleLinks = (signedIn) => (signedIn ? LINKS.slice(1) : []);

const linkClass = (active) =>
  cx(
    "block rounded-brand-xs px-3.5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-mint-soft",
    active && "bg-green text-white hover:bg-green"
  );

/** The full-colour logo (transparent PNG). */
export function LogoTile({ className }) {
  return <img src="assets/images/qaf-logo.svg" alt="" className={cx("block h-12 w-auto", className)} />;
}

const Globe = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="shrink-0">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
  </svg>
);

/**
 * Header language switch, always visible: a globe and the other language named in that language.
 * `compact` always shows the short label ("EN" / "ع"); otherwise the full name shows from lg up.
 */
export function LangToggle({ compact = false, className }) {
  const { lang, setLang } = useApp();
  const next = lang === "ar" ? "en" : "ar";
  const short = next === "en" ? "EN" : "ع";
  const full = next === "en" ? "English" : "العربية";
  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={next === "en" ? "English version" : "النسخة العربية"}
      className={cx(
        "relative flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-brand-xs border-[1.5px] border-green bg-mint-soft px-2.5 text-sm font-bold whitespace-nowrap text-green-dark transition-colors hover:bg-mint",
        // Compact: matches the 36px Try Qaf button, with an invisible edge that keeps the tap target at 44px.
        compact ? "h-9 min-w-9 before:absolute before:-inset-1 before:content-['']" : "h-11 min-w-11",
        className
      )}
    >
      <Globe />
      {compact ? (
        <span lang={next}>{short}</span>
      ) : (
        <>
          {/* Short label at tablet widths where the header is tight; the full name from lg up. */}
          <span lang={next} className="lg:hidden">{short}</span>
          <span lang={next} className="hidden lg:inline">{full}</span>
        </>
      )}
    </button>
  );
}

/** A full-width row that switches language, named in the other language ("English" / "العربية"). */
export function LangRow({ className }) {
  const { lang, setLang } = useApp();
  const next = lang === "ar" ? "en" : "ar";
  return (
    <button
      type="button"
      lang={next}
      onClick={() => setLang(next)}
      className={cx("flex min-h-11 w-full cursor-pointer items-center gap-2.5 text-start text-sm font-semibold", className)}
    >
      <Globe size={20} />
      {next === "en" ? "English" : "العربية"}
    </button>
  );
}

export default function Header() {
  const { page, signedIn, account, signOut, tr, pick } = useApp();
  const initial = account?.name?.trim()?.[0] || tr("؟", "?");
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const sheetRef = useRef(null);
  const cardRef = useRef(null);
  // The sheet stays mounted for its closing fade (150ms); `shown` drives the transition.
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      return () => cancelAnimationFrame(id);
    }
    setShown(false);
    const t = setTimeout(() => setMounted(false), 150);
    return () => clearTimeout(t);
  }, [open]);

  // Close both menus on navigation.
  useEffect(() => {
    setOpen(false);
    setMenuOpen(false);
  }, [page]);

  // Account menu closes on an outside click or Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e) => !menuRef.current?.contains(e.target) && setMenuOpen(false);
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Mobile sheet: focus moves in on open and stays inside (Tab wraps), Escape closes and returns focus
  // to the menu button, the page behind doesn't scroll, and it closes when the viewport reaches desktop width.
  useEffect(() => {
    if (!open) return;
    const sheet = sheetRef.current;
    const focusables = () => [buttonRef.current, ...(sheet?.querySelectorAll("a[href], button:not([disabled])") || [])].filter(Boolean);
    requestAnimationFrame(() => focusables()[1]?.focus());
    const close = () => {
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onKey = (e) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = (e) => e.matches && setOpen(false);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  // Visitors get home (the tools need an account); signed-in users get the tools.
  const sheetLinks = signedIn ? visibleLinks(true) : LINKS.slice(0, 1);

  return (
    <header id="site-header" className="relative z-50 mx-auto max-w-[1360px] px-[clamp(12px,3vw,32px)] pt-3 print:hidden">
      <div ref={cardRef} className="relative z-10 rounded-brand-sm border border-line bg-white text-navy shadow-card sm:rounded-brand">
        <div className="flex min-h-14 items-center gap-x-6 gap-y-3 px-[clamp(12px,3vw,28px)] py-1.5 md:min-h-[72px] md:py-2.5">
          <a href="#/" className="shrink-0" aria-label={tr("قاف، الصفحة الرئيسية", "Qaf, home page")}>
            <LogoTile className="h-10 md:h-12" />
          </a>
          <nav className="hidden flex-1 md:block" aria-label={tr("التنقل الرئيسي", "Main navigation")}>
            <ul className="flex justify-center gap-1">
              {visibleLinks(signedIn).map(([id, label]) => (
                <li key={id}>
                  <a href={`#/${id}`} aria-current={page === id ? "page" : undefined} className={linkClass(page === id)}>
                    {pick(label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden shrink-0 items-center gap-2 md:flex">
            <LangToggle />
            {signedIn ? (
              <div ref={menuRef} className="relative">
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((o) => !o)}
                  className={cx(
                    "flex cursor-pointer items-center gap-2.5 rounded-brand-xs border py-1.5 ps-1.5 pe-3 text-sm font-bold transition-colors",
                    page === "account" || menuOpen ? "border-green bg-mint text-green-dark" : "border-line text-navy hover:border-green hover:bg-mint-soft"
                  )}
                >
                  <span className="grid size-8 place-items-center rounded-brand-xs bg-navy text-sm text-white">{initial}</span>
                  <span className="hidden max-w-[10ch] truncate lg:inline">{account?.name}</span>
                  <span className="lg:hidden">{tr("حسابي", "My account")}</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className={cx("transition-transform", menuOpen && "rotate-180")}>
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {menuOpen && (
                  <div role="menu" className="absolute end-0 top-full z-10 mt-2 w-56 animate-row-in overflow-hidden rounded-brand-sm border border-line bg-white p-1.5 shadow-hover">
                    <div className="border-b border-line px-3 pt-2 pb-3">
                      <strong className="block truncate text-sm text-navy">{account?.name}</strong>
                      <span className="block truncate text-start text-xs text-muted" dir="ltr">{account?.email}</span>
                    </div>
                    <a role="menuitem" href="#/account" className="mt-1 block rounded-brand-xs px-3 py-2.5 text-sm font-semibold text-navy hover:bg-mint-soft">
                      {tr("حسابي ومعلومات شركتي", "My account and company details")}
                    </a>
                    <button
                      role="menuitem"
                      type="button"
                      onClick={signOut}
                      className="block w-full cursor-pointer rounded-brand-xs px-3 py-2.5 text-start text-sm font-semibold text-terracotta hover:bg-[#fdf1ec]"
                    >
                      {tr("تسجيل الخروج", "Sign out")}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <a href="#/login" className={linkClass(page === "login")}>{tr("تسجيل الدخول", "Sign in")}</a>
                <a href="#/login" className="rounded-brand-xs bg-green px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-green-dark">
                  {tr("جرّب قاف", "Try Qaf")}
                </a>
              </>
            )}
          </div>
          {/* Mobile (under 768px): logo at the start; Try Qaf, the language switch and the menu button at the end. */}
          <div className="ms-auto flex items-center gap-1.5 md:hidden">
            {!signedIn && !open && (
              <a href="#/login" className="flex h-9 items-center rounded-brand-xs bg-green px-3 text-sm font-bold whitespace-nowrap text-white transition-colors hover:bg-green-dark">
                {tr("جرّب قاف", "Try Qaf")}
              </a>
            )}
            <LangToggle compact />
            <button
              ref={buttonRef}
              type="button"
              className="grid size-11 cursor-pointer place-items-center rounded-brand-xs text-navy transition-colors hover:bg-mint-soft"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? tr("إغلاق القائمة", "Close menu") : tr("فتح القائمة", "Open menu")}
              onClick={() => setOpen((o) => !o)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
        {/* Mobile menu: drops down from this card, as tall as its content. */}
        <div
          hidden={!mounted}
          className={cx(
            "grid transition-[grid-template-rows,opacity] duration-150 ease-out motion-reduce:transition-none md:hidden",
            shown ? "grid-rows-[1fr] opacity-100 duration-200" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <nav id="mobile-nav" ref={sheetRef} aria-label={tr("القائمة", "Menu")} className="border-t border-[#E5E7EB] p-4">
              <ul className="divide-y divide-[#E5E7EB]">
                {[...sheetLinks, ...(signedIn ? [["account", { ar: `حسابي · ${account?.name ?? ""}`, en: `My account · ${account?.name ?? ""}` }]] : [])].map(([id, label]) => (
                  <li key={id}>
                    <a
                      href={`#/${id}`}
                      aria-current={page === id ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cx("flex h-12 items-center text-base text-navy", page === id && "font-semibold text-[#3E7F8B]")}
                    >
                      {pick(label)}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {signedIn ? (
                  <button
                    type="button"
                    onClick={signOut}
                    className="col-span-2 flex h-11 cursor-pointer items-center justify-center rounded-brand-xs border-[1.5px] border-terracotta text-sm font-bold text-terracotta transition-colors hover:bg-[#fdf1ec]"
                  >
                    {tr("تسجيل الخروج", "Sign out")}
                  </button>
                ) : (
                  <>
                    <a href="#/login" onClick={() => setOpen(false)} className="flex h-11 items-center justify-center rounded-brand-xs border-[1.5px] border-green text-sm font-bold text-green-dark transition-colors hover:bg-mint-soft">
                      {tr("تسجيل الدخول", "Sign in")}
                    </a>
                    <a href="#/login" onClick={() => setOpen(false)} className="flex h-11 items-center justify-center rounded-brand-xs bg-green text-sm font-bold text-white transition-colors hover:bg-green-dark">
                      {tr("جرّب قاف", "Try Qaf")}
                    </a>
                  </>
                )}
              </div>
              <LangRow className="mx-auto mt-3 w-auto justify-center gap-1.5 text-sm font-medium text-muted [&_svg]:size-4" />
            </nav>
          </div>
        </div>
      </div>
      {mounted && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className={cx(
            "fixed inset-0 z-0 bg-black/40 backdrop-blur-[4px] transition-opacity duration-150 ease-out motion-reduce:transition-none md:hidden",
            shown ? "opacity-100 duration-200" : "opacity-0"
          )}
        />
      )}
    </header>
  );
}
