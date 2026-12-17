import { useEffect, useRef, useState } from "react";
import { useApp } from "../AppContext.js";
import { LANGS } from "../i18n.js";
import EditIdentityButton from "../components/IdentityDialog.jsx";
import { Band, BrandBar, Button, Eyebrow, Note, Panel, Spinner, WaveDivider, cx } from "../components/ui.jsx";
import PageHero from "../components/PageHero.jsx";

const TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_BYTES = 10 * 1024 * 1024;

const METRICS = [
  ["88%", { ar: "التوافق مع الهوية السعودية (تجريبي)", en: "Fit with Saudi identity (demo)" }],
  ["76%", { ar: "التوافق مع هوية الشركة (تجريبي)", en: "Fit with brand identity (demo)" }],
  ["82%", { ar: "التوافق الإجمالي (تجريبي)", en: "Overall fit (demo)" }],
];

const CRITERIA = [
  [{ ar: "ملاءمة الرموز والصور للسياق السعودي", en: "Symbols and imagery suit the Saudi context" }, "90%"],
  [{ ar: "ملاءمة اللغة والرسالة للجمهور المحلي", en: "Language and message suit the local audience" }, "86%"],
  [{ ar: "اتساق الألوان والأسلوب البصري مع هوية الشركة", en: "Colours and visual style match the brand identity" }, "79%"],
  [{ ar: "وضوح الشعار واتساق الخطوط مع دليل الشركة", en: "Logo clarity and typography match the brand guidelines" }, "73%"],
];

const RECOMMENDATIONS = [
  [
    "high",
    { ar: "راجع استخدام الشعار والخطوط", en: "Review logo and font usage" },
    { ar: "قارن حجم الشعار ومساحة الحماية والخطوط المستخدمة بإرشادات الهوية المعتمدة قبل نشر المحتوى.", en: "Check the logo size, clear space and fonts against the approved identity guidelines before publishing." },
  ],
  [
    "high",
    { ar: "تحقق من دقة المرجع الثقافي", en: "Check the cultural reference is accurate" },
    { ar: "إذا استخدمت رموزًا أو تعبيرات سعودية، تأكد من مناسبتها للمنطقة والمناسبة والجمهور دون تعميم أو تنميط.", en: "If you use Saudi symbols or expressions, make sure they suit the region, occasion and audience, without generalising or stereotyping." },
  ],
  [
    "medium",
    { ar: "حسّن الاتساق البصري", en: "Improve visual consistency" },
    { ar: "وحّد تدرجات الألوان وتسلسل العناوين والمسافات، مع الحفاظ على شخصية العلامة التجارية.", en: "Align colour shades, heading hierarchy and spacing while keeping the brand's personality." },
  ],
];

const HOW = [
  ["01", { ar: "ارفع المحتوى", en: "Upload your content" }, { ar: "اختر التصميم التسويقي الذي تريد مراجعته.", en: "Choose the marketing design you want reviewed." }],
  ["02", { ar: "قارن مع الهويتين", en: "Compare with both identities" }, { ar: "مراجعة التوافق مع مرجع الهوية السعودية وهوية علامتك التجارية.", en: "We review its fit with the Saudi identity reference and your brand identity." }],
  ["03", { ar: "استعرض النتيجة", en: "See the results" }, { ar: "تقييم توضيحي ونقاط قوة وملاحظات وتوصيات قابلة للتطبيق.", en: "A sample score, strengths, notes and practical recommendations." }],
];

/** Animated ring that fills to the score once the report appears. */
function ScoreRing({ value, filled }) {
  const r = 46;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative size-[120px]">
      <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#e0eeef" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="var(--color-green)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={filled ? c * (1 - value / 100) : c}
          className="transition-[stroke-dashoffset] duration-[1400ms] ease-out-soft print:transition-none"
        />
      </svg>
      <b className="absolute inset-0 grid place-items-center text-[26px] text-[#146770]">{value}%</b>
    </div>
  );
}

/** Hero demo: a beam sweeps over a sample post, then the verdict stamps in. */
function ScanDemo() {
  const { tr } = useApp();
  return (
    <div aria-hidden="true" className="flex items-center gap-4">
      <div className="relative h-[92px] w-[132px] overflow-hidden rounded-brand-sm border border-white bg-white shadow-card">
        <div className="grid h-[58px] place-items-center bg-[#fde3db]">
          <img src="assets/images/logo-parts/crop/house.svg" alt="" className="h-10 w-auto" />
        </div>
        <div className="space-y-1.5 px-3 pt-2">
          <i className="block h-1.5 w-3/4 rounded-full bg-line" />
          <i className="block h-1.5 w-1/2 rounded-full bg-line" />
        </div>
        <span className="absolute inset-x-0 h-1/3 animate-scan bg-[linear-gradient(180deg,transparent,rgba(147,233,245,.6)_45%,var(--color-sky)_50%,rgba(147,233,245,.6)_55%,transparent)]" />
      </div>
      <span className="animate-pop-in rounded-brand-xs bg-green px-3.5 py-2 text-sm font-bold text-white shadow-card [animation-delay:700ms]">{tr("✓ متوافق 88%", "✓ 88% fit")}</span>
    </div>
  );
}

const softBox = "rounded-brand-sm bg-surface print:break-inside-avoid";

export default function Checker() {
  const { brand, lang, tr, pick } = useApp();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | scanning | done
  const [filled, setFilled] = useState(false);
  const [reportDate, setReportDate] = useState(null);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);

  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  useEffect(() => {
    if (status !== "scanning") return;
    const timer = setTimeout(() => {
      setReportDate(new Date());
      setStatus("done");
      requestAnimationFrame(() => {
        setFilled(true);
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }, 1100);
    return () => clearTimeout(timer);
  }, [status]);

  const choose = (f) => {
    if (!f) return;
    if (!TYPES.includes(f.type)) return setError(tr("الرجاء رفع صورة بصيغة PNG أو JPG أو WEBP.", "Please upload a PNG, JPG or WEBP image."));
    if (f.size > MAX_BYTES) return setError(tr("الحد الأقصى لحجم الملف 10MB.", "The maximum file size is 10MB."));
    setError("");
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setStatus("idle");
    setFilled(false);
  };

  const reset = () => {
    if (inputRef.current) inputRef.current.value = "";
    setFile(null);
    setPreview("");
    setStatus("idle");
    setFilled(false);
  };

  return (
    <>
      <PageHero
        piece="house"
        eyebrow={tr("فحص المحتوى", "Content check")}
        title={tr("افحص", "Check")}
        accent={tr("محتواك.", "your content.")}
        lead={tr(
          "ارفع تصميمك وتعرّف على مدى توافقه مع الهوية والثقافة السعودية ومع الهوية البصرية لعلامتك، واطّلع على فرص التحسين قبل النشر.",
          "Upload your design to see how well it fits Saudi identity and culture and your brand's visual identity, and find what to improve before you publish."
        )}
      >
        <ScanDemo />
      </PageHero>

      <Band className="bg-white print:hidden" inner="pt-6">
      <div className="grid items-start gap-[clamp(20px,4vw,48px)] md:grid-cols-[1.3fr_.8fr]">
        <Panel className="mb-0" aria-labelledby="scan-title">
          <h2 id="scan-title" className="mb-5 text-[21px]">{tr("ابدأ فحص المحتوى", "Start a content check")}</h2>
          <BrandBar
            brand={brand}
            action={<EditIdentityButton />}
          />

          <div
            className={cx(
              "flex min-h-[245px] flex-col items-center justify-center gap-2.5 rounded-brand-sm border-2 border-dashed p-6 text-center transition-colors",
              dragging ? "border-green bg-[#e0f2f3]" : "border-[#8fc9cf] bg-[#f5fbfb] hover:border-green",
              !file && "hover:bg-[#eef8f8]"
            )}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              choose(e.dataTransfer.files[0]);
            }}
          >
            {file ? (
              <>
                <div className="relative overflow-hidden rounded-brand-xs">
                  <img src={preview} alt={tr("معاينة التصميم", "Design preview")} className="block max-h-[230px] max-w-full object-contain" />
                  {status === "scanning" && (
                    <span aria-hidden="true" className="absolute inset-x-0 h-1/3 animate-scan bg-[linear-gradient(180deg,transparent,rgba(147,233,245,.55)_45%,var(--color-sky)_50%,rgba(147,233,245,.55)_55%,transparent)]" />
                  )}
                </div>
                <p className="text-sm text-muted">{file.name}</p>
              </>
            ) : (
              <>
                <div className="text-[40px] text-green" aria-hidden="true">⇧</div>
                <strong className="text-[17px] text-navy">{tr("اسحب تصميمك هنا أو اختر ملفًا", "Drag your design here or choose a file")}</strong>
                <p className="text-sm text-muted">{tr("ارفع منشورًا أو إعلانًا أو أي تصميم تسويقي ترغب بفحصه", "Upload a post, an ad or any marketing design you want checked")}</p>
                <small className="text-[#8b978f]">{tr("PNG · JPG · WEBP — بحد أقصى 10MB", "PNG · JPG · WEBP — up to 10MB")}</small>
                <Button variant="soft" className="mt-3" onClick={() => inputRef.current.click()}>{tr("اختيار تصميم", "Choose a design")}</Button>
              </>
            )}
          </div>
          <input
            ref={inputRef}
            type="file"
            accept={TYPES.join(",")}
            hidden
            onChange={(e) => choose(e.target.files[0])}
          />
          {error && <p className="mt-3 text-[13px] font-bold text-terracotta" role="alert">{error}</p>}

          <div className="mt-4.5 flex flex-wrap gap-2.5">
            <Button size="lg" disabled={!file || status === "scanning"} onClick={() => setStatus("scanning")}>{tr("فحص المحتوى ←", "Check content →")}</Button>
            {file && <Button size="lg" variant="soft" onClick={reset}>{tr("استبدال التصميم", "Replace design")}</Button>}
          </div>
          {status === "scanning" && (
            <div className="mt-4.5 flex items-center gap-2.5 text-[13px] text-green" role="status">
              <Spinner />
              {tr("قاف تفحص تصميمك مقابل الهويتين...", "Qaf is checking your design against both identities...")}
            </div>
          )}
          <Note>
            {tr(
              "✦ هذا نموذج تفاعلي: النتائج توضيحية وليست تحليلًا حقيقيًا بالذكاء الاصطناعي. يمكن ربطه لاحقًا بخدمة تحليل الصور ودليل هوية الشركة ومرجع ثقافي سعودي معتمد.",
              "✦ This is an interactive prototype: the results are examples, not a real AI analysis. It can later be connected to an image-analysis service, the company's brand guidelines and an approved Saudi cultural reference."
            )}
          </Note>
        </Panel>

        <aside aria-labelledby="how-title" className="md:pt-4">
          <h2 id="how-title" className="mb-5 text-[21px]">{tr("كيف يعمل الفحص؟", "How does the check work?")}</h2>
          <ol className="relative grid gap-6 before:absolute before:inset-y-5 before:start-[21px] before:w-0.5 before:bg-[#bfe1e4] before:content-['']">
            {HOW.map(([num, title, body], i) => (
              <li key={num} className="relative flex animate-row-in items-start gap-4" style={{ animationDelay: `${i * 120}ms` }}>
                <span className="grid size-11 shrink-0 place-items-center rounded-brand-sm bg-green font-bold text-white shadow-card">{num}</span>
                <div>
                  <strong className="text-sm text-navy">{pick(title)}</strong>
                  <p className="mt-1 text-xs leading-[1.9] text-muted">{pick(body)}</p>
                </div>
              </li>
            ))}
          </ol>
          <hr className="my-7 border-line" />
          <Eyebrow>{tr("ما الذي نفحصه؟", "What do we check?")}</Eyebrow>
          <p className="mt-2 text-[13px] leading-[1.9] text-muted">
            {tr(
              "الرموز والعناصر البصرية، اللغة والسياق الثقافي، الألوان والخطوط، واتساق الشعار والطابع العام للعلامة.",
              "Symbols and visual elements, language and cultural context, colours and fonts, and the consistency of the logo and the brand's overall feel."
            )}
          </p>
        </aside>
      </div>
      </Band>

      {status === "done" && (
        <>
        <WaveDivider from="#ffffff" to="#fbf6ec" flip className="print:hidden" />
        <Band className="bg-[#fbf6ec] print:bg-transparent" inner="print:p-0">
        <Panel ref={resultsRef} className="mt-6 scroll-mt-24 print:border-0 print:p-0 print:shadow-none" aria-labelledby="report-title">
          <div className="flex items-center justify-between gap-4">
            <div>
              <Eyebrow>{tr("تقرير توضيحي · نموذج قاف", "Sample report · Qaf prototype")}</Eyebrow>
              <h2 id="report-title" className="mt-2 text-[21px]">{tr("تقرير فحص المحتوى", "Content check report")}</h2>
              <p className="text-xs text-[#6d8074]">{tr("تاريخ التقرير:", "Report date:")} {reportDate?.toLocaleDateString(lang === "ar" ? "ar-SA" : LANGS[lang].locale, { year: "numeric", month: "long", day: "numeric" })}</p>
            </div>
            <div className="hidden text-[28px] font-bold text-navy print:block">{tr("قاف.", "Qaf.")}</div>
            <img src={preview} alt={tr("التصميم المرفوع", "Uploaded design")} className="max-h-[120px] max-w-[160px] rounded-brand-xs border border-line bg-white object-contain" />
          </div>
          <p className="text-xs text-[#6d8074]">{tr("العلامة التجارية:", "Brand:")} {brand.name} | {tr("الملف:", "File:")} {file.name}</p>

          <div className="my-5 rounded-brand-sm border-s-4 border-green bg-[#e9f5f6] p-5 leading-[2] text-[#344f44] print:break-inside-avoid">
            <strong>{tr("الملخص التنفيذي", "Executive summary")}</strong>
            <div>
              {tr(
                "يوضح هذا النموذج كيفية عرض مدى اتساق المحتوى مع الثقافة السعودية وهوية العلامة التجارية. النتائج أدناه أمثلة افتراضية لا تعتمد على تحليل الصورة المرفوعة؛ وتحتاج النسخة الفعلية إلى ربط بمحرك تحليل ومرجع معتمد لكل هوية.",
                "This prototype shows how a report on content consistency with Saudi culture and the brand identity could look. The results below are sample values and are not based on the uploaded image; the real version needs an analysis engine and an approved reference for each identity."
              )}
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-3 print:grid-cols-3">
            {METRICS.map(([value, label]) => (
              <div key={label.ar} className={cx(softBox, "grid justify-items-center gap-2 p-5 text-center")}>
                <ScoreRing value={parseInt(value, 10)} filled={filled} />
                <span className="block text-xs text-[#78877e]">{pick(label)}</span>
              </div>
            ))}
          </div>

          <section className="mt-6 print:break-inside-avoid">
            <h3 className="mb-3.5 text-[17px]">{tr("تفاصيل معايير الفحص (قيم توضيحية)", "Check criteria in detail (sample values)")}</h3>
            <div className="grid gap-2.5">
              {CRITERIA.map(([label, value]) => (
                <div key={label.ar} className={cx(softBox, "grid grid-cols-[1fr_80px] items-center gap-3 px-4 py-3")}>
                  <span className="text-[13px]">{pick(label)}</span>
                  <strong className="text-end text-[15px] text-[#146770]">{value}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 print:break-inside-avoid">
            <h3 className="mb-3.5 text-[17px]">{tr("قراءة النتائج", "Reading the results")}</h3>
            <div className="grid gap-3.5 sm:grid-cols-2 print:grid-cols-2">
              <div className={cx(softBox, "p-4.5")}>
                <h4 className="mb-2.5 text-sm">{tr("✓ نقاط القوة", "✓ Strengths")}</h4>
                <p className="text-xs leading-[1.9] text-muted">{tr("مثال: أسلوب بصري واضح ورسالة مناسبة للجمهور المستهدف، مع إمكانية توظيف عناصر محلية ذات صلة.", "Example: a clear visual style and a message that suits the target audience, with room to use relevant local elements.")}</p>
              </div>
              <div className={cx(softBox, "p-4.5")}>
                <h4 className="mb-2.5 text-sm">{tr("! ملاحظات تحتاج مراجعة", "! Points to review")}</h4>
                <p className="text-xs leading-[1.9] text-muted">{tr("مثال: التأكد من وضوح الشعار، وتطابق الخطوط والألوان مع دليل العلامة التجارية، وتجنّب الرموز الثقافية غير الدقيقة.", "Example: make sure the logo is clear, fonts and colours match the brand guidelines, and inaccurate cultural symbols are avoided.")}</p>
              </div>
            </div>
          </section>

          <section className="mt-6">
            <h3 className="mb-3.5 text-[17px]">{tr("توصيات التحسين حسب الأولوية", "Recommendations by priority")}</h3>
            {RECOMMENDATIONS.map(([priority, title, body]) => (
              <div key={title.ar} className={cx(softBox, "mb-2.5 flex gap-3 border border-line p-4")}>
                <span
                  className={cx(
                    "h-fit rounded-brand-xs px-2.5 py-1 text-[11px] whitespace-nowrap",
                    priority === "high" ? "bg-pending text-[#a15d43]" : "bg-success text-[#35614b]"
                  )}
                >
                  {priority === "high" ? tr("أولوية عالية", "High priority") : tr("أولوية متوسطة", "Medium priority")}
                </span>
                <div>
                  <strong className="text-sm text-navy">{pick(title)}</strong>
                  <p className="mt-1 text-xs leading-[1.9] text-muted">{pick(body)}</p>
                </div>
              </div>
            ))}
          </section>

          <Note>
            {tr(
              "تنبيه: النسب والملاحظات والتوصيات في هذا التقرير أمثلة توضيحية ثابتة؛ لا تمثل فحصًا فعليًا للتصميم المرفوع.",
              "Note: the scores, notes and recommendations in this report are fixed examples; they do not reflect a real check of the uploaded design."
            )}
          </Note>

          <div className="mt-4.5 flex flex-wrap gap-2.5 print:hidden">
            <Button
              size="lg"
              onClick={() => {
                const title = document.title;
                document.title = `${tr("تقرير قاف", "Qaf report")} - ${file.name}`;
                window.addEventListener("afterprint", () => (document.title = title), { once: true });
                window.print();
              }}
            >
              {tr("تصدير التقرير PDF ↓", "Export report as PDF ↓")}
            </Button>
            <Button
              size="lg"
              variant="soft"
              onClick={() => {
                reset();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              {tr("فحص تصميم آخر", "Check another design")}
            </Button>
          </div>
          <p className="mt-2.5 text-xs text-muted print:hidden">
            {tr(
              "سيُفتح مربع الطباعة؛ اختر «حفظ كملف PDF» للحصول على تقرير عربي كامل.",
              "The print dialog will open; choose “Save as PDF” to get the full report."
            )}
          </p>
        </Panel>
        </Band>
        </>
      )}
    </>
  );
}
