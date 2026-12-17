import { useState } from "react";
import { useApp } from "../AppContext.js";
import { Band, Button, Eyebrow, Select, cx, fieldInput, fieldLabel } from "../components/ui.jsx";

// Sector ids are the Arabic names (stored with the account); only the label is translated.
export const SECTORS = ["عطور وتجميل", "أزياء وإكسسوارات", "أغذية ومشروبات", "ضيافة وسياحة", "تجزئة", "تقنية", "فعاليات وترفيه", "أخرى"];

const SECTORS_EN = {
  "عطور وتجميل": "Fragrance & beauty",
  "أزياء وإكسسوارات": "Fashion & accessories",
  "أغذية ومشروبات": "Food & beverage",
  "ضيافة وسياحة": "Hospitality & tourism",
  "تجزئة": "Retail",
  "تقنية": "Technology",
  "فعاليات وترفيه": "Events & entertainment",
  "أخرى": "Other",
};

/** The label of a stored sector id in the given language (an unknown value passes through). */
export const sectorLabel = (id, lang) => (lang === "en" ? SECTORS_EN[id] || id : id);

/** The stored sector id for a label in either language. */
export const sectorId = (label) => SECTORS.find((id) => id === label || SECTORS_EN[id] === label) || label;

/** True when `text` is a sector's name in either language (e.g. a brand description that only repeats the sector). */
export const isSectorName = (text) => !!text && SECTORS.some((id) => id === text || SECTORS_EN[id] === text);

/** Sector picker that shows labels in the current language and reports the stable id. */
export function SectorSelect({ value, onChange, className }) {
  const { lang, tr } = useApp();
  return (
    <Select
      label={tr("القطاع", "Sector")}
      options={SECTORS.map((id) => sectorLabel(id, lang))}
      value={sectorLabel(value, lang)}
      onChange={(label) => onChange(sectorId(label))}
      className={className}
    />
  );
}

/** Placeholder brand fields set at sign-up, before the company profile is filled in. */
export const UNSET = { personality: { ar: "لم تُحدَّد بعد", en: "Not set yet" }, style: { ar: "لم يُحدَّد بعد", en: "Not set yet" } };
export const isUnset = (text) => !text || text.startsWith("لم ") || text === UNSET.style.en;

const NEXT_LABEL = {
  ideas: { ar: "اكتشاف الأفكار", en: "Discover ideas" },
  checker: { ar: "فحص المحتوى", en: "Content check" },
  calendar: { ar: "التقويم الذكي", en: "Smart calendar" },
  account: { ar: "حسابك", en: "your account" },
};

function Field({ label, ...props }) {
  return (
    <label className={fieldLabel}>
      {label}
      <input className={cx(fieldInput, "min-h-12")} {...props} />
    </label>
  );
}

/**
 * Sign in / create account. Shown at #/login and #/signup, and in place of any tool page
 * when nobody is signed in (`next` is then the page to continue to).
 */
export default function Auth({ next }) {
  const { page, navigate, account, setAccount, setBrand, signIn, toast, lang, tr, pick } = useApp();
  const [mode, setMode] = useState(page === "signup" ? "signup" : "login");
  const [form, setForm] = useState({ name: "", email: account?.email || "", password: "", company: "", sector: SECTORS[0] });
  const [error, setError] = useState("");
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const switchTo = (m) => {
    setError("");
    if (next) setMode(m);
    else navigate(m);
  };

  const login = (e) => {
    e.preventDefault();
    if (!account || account.email.toLowerCase() !== form.email.trim().toLowerCase()) {
      setError(
        tr(
          "ما لقينا حساب بهذا البريد على هذا الجهاز. تأكد من البريد أو أنشئ حسابًا جديدًا.",
          "We couldn't find an account with this email on this device. Check the email or create a new account."
        )
      );
      return;
    }
    signIn();
    toast(tr(`أهلًا ${account.name}`, `Welcome back, ${account.name}`));
    if (!next) navigate("ideas");
  };

  const signup = (e) => {
    e.preventDefault();
    const created = {
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
      sector: form.sector,
      createdAt: new Date().toISOString(),
    };
    setAccount(created);
    setBrand({ name: created.company, description: sectorLabel(created.sector, lang), personality: pick(UNSET.personality), style: pick(UNSET.style) });
    signIn();
    toast(tr("تم إنشاء حسابك. أكمل معلومات شركتك", "Your account is ready. Now complete your company details"));
    navigate("account");
  };

  const isSignup = mode === "signup";

  return (
    <Band className="-mt-[88px] bg-[#fbf6ec]" inner="grid place-items-center pt-[calc(88px+24px)] pb-[clamp(72px,9vw,112px)] md:min-h-svh md:pt-[calc(88px+32px)]">
      <div className="grid w-full max-w-[1040px] rounded-brand-sm border border-line bg-white shadow-card sm:rounded-brand md:grid-cols-[.9fr_1.1fr]">
        {/* Brand side: logo and tagline centred */}
        <div className="hidden min-h-[560px] flex-col items-center justify-center gap-8 border-s border-line bg-white p-10 text-center text-navy md:flex">
          <img src="assets/images/qaf-logo.svg" alt="" className="w-40" />
          <p className="text-[clamp(28px,3vw,38px)] leading-[1.3] font-bold">
            {tr("هويتان، وبينهما ", "Two identities, bridged by ")}
            <span className="text-terracotta">{tr("قاف", "Qaf")}</span>
          </p>
        </div>

        {/* Form side */}
        <div className="grid content-center p-[clamp(24px,4vw,48px)]">
          {next && (
            <p className="mb-5 rounded-brand-xs bg-mint px-4 py-3 text-[13px] font-bold text-progress-fg">
              {tr("سجّل دخولك للوصول إلى ", "Sign in to open ")}
              {pick(NEXT_LABEL[next]) || tr("هذه الصفحة", "this page")}.
            </p>
          )}
          <Eyebrow>{isSignup ? tr("ابدأ مع قاف", "Get started with Qaf") : tr("مرحبًا بعودتك", "Welcome back")}</Eyebrow>
          <h1 className="mt-1 mb-6 text-[clamp(26px,3vw,34px)] text-navy">{isSignup ? tr("إنشاء حساب", "Create an account") : tr("تسجيل الدخول", "Sign in")}</h1>

          <form className="grid gap-4" onSubmit={isSignup ? signup : login}>
            {isSignup && <Field label={tr("الاسم", "Name")} required maxLength={60} autoComplete="name" value={form.name} onChange={set("name")} />}
            <Field label={tr("البريد الإلكتروني", "Email")} type="email" dir="ltr" className={cx(fieldInput, "min-h-12 rtl:text-right ltr:text-left")} required autoComplete="email" value={form.email} onChange={set("email")} />
            <Field
              label={tr("كلمة المرور", "Password")}
              type="password"
              dir="ltr"
              className={cx(fieldInput, "min-h-12 rtl:text-right ltr:text-left")}
              required
              minLength={8}
              autoComplete={isSignup ? "new-password" : "current-password"}
              value={form.password}
              onChange={set("password")}
            />
            {isSignup && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={tr("اسم الشركة أو العلامة", "Company or brand name")} required maxLength={80} autoComplete="organization" value={form.company} onChange={set("company")} />
                <SectorSelect value={form.sector} onChange={(sector) => setForm({ ...form, sector })} className="min-h-12" />
              </div>
            )}
            {error && (
              <p role="alert" className="text-[13px] font-bold text-terracotta">
                {error}
              </p>
            )}
            <Button type="submit" size="lg" className="mt-1 min-h-[50px] text-[15px]">
              {isSignup ? tr("إنشاء الحساب", "Create account") : tr("تسجيل الدخول", "Sign in")}
            </Button>
          </form>

          <p className="mt-5 border-t border-line pt-5 text-center text-sm text-muted">
            {isSignup ? tr("عندك حساب؟ ", "Already have an account? ") : tr("ما عندك حساب؟ ", "Don't have an account? ")}
            <Button variant="ghost" className="min-h-0 border-0 bg-transparent p-0 text-sm text-green-dark underline-offset-4 hover:underline" onClick={() => switchTo(isSignup ? "login" : "signup")}>
              {isSignup ? tr("تسجيل الدخول", "Sign in") : tr("أنشئ حسابًا", "Create one")}
            </Button>
          </p>
        </div>
      </div>
    </Band>
  );
}
