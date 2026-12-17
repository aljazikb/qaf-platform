import { useState } from "react";
import { useApp } from "../AppContext.js";
import { Band, Button, Eyebrow, Select, cx, fieldInput, fieldLabel } from "../components/ui.jsx";
import { DEFAULT_BRAND, DEMO_ACCOUNT } from "../lib/storage.js";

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
  ideas: { ar: "اكتشف الأفكار", en: "Discover ideas" },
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
 * Sign in. Shown at #/login and #/signup, and in place of any tool page when nobody is
 * signed in (`next` is then the page to continue to). Any details, or none, open the
 * shared LUMA demo account; nothing is checked and nothing is created.
 */
export default function Auth({ next }) {
  const { navigate, account, setAccount, setBrand, signIn, toast, tr, pick } = useApp();
  const [form, setForm] = useState({ email: "", password: "" });
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const enter = (e) => {
    e.preventDefault();
    const current = account || DEMO_ACCOUNT;
    if (!account) {
      setAccount(DEMO_ACCOUNT);
      setBrand(DEFAULT_BRAND);
    }
    signIn();
    toast(tr(`أهلًا ${current.name}`, `Welcome, ${current.name}`));
    if (!next) navigate("ideas");
  };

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
              {tr("سجّل الدخول لفتح ", "Sign in to open ")}
              {pick(NEXT_LABEL[next]) || tr("هذه الصفحة", "this page")}.
            </p>
          )}
          <Eyebrow>{tr("أهلًا بك", "Welcome")}</Eyebrow>
          <h1 className="mt-1 mb-2 text-[clamp(26px,3vw,34px)] text-navy">{tr("تسجيل الدخول", "Sign in")}</h1>
          <p className="mb-6 text-sm text-muted">
            {tr(
              "اكتب أي بريد وكلمة مرور أو اتركهما فارغين، وستدخل إلى حساب لوما التجريبي.",
              "Type any email and password, or leave them blank, and you'll enter the LUMA demo account."
            )}
          </p>

          <form className="grid gap-4" noValidate onSubmit={enter}>
            <Field label={tr("البريد الإلكتروني", "Email")} type="email" dir="ltr" className={cx(fieldInput, "min-h-12 rtl:text-right ltr:text-left")} autoComplete="email" value={form.email} onChange={set("email")} />
            <Field
              label={tr("كلمة المرور", "Password")}
              type="password"
              dir="ltr"
              className={cx(fieldInput, "min-h-12 rtl:text-right ltr:text-left")}
              autoComplete="current-password"
              value={form.password}
              onChange={set("password")}
            />
            <Button type="submit" size="lg" className="mt-1 min-h-[50px] text-[15px]">
              {tr("تسجيل الدخول", "Sign in")}
            </Button>
          </form>
        </div>
      </div>
    </Band>
  );
}
