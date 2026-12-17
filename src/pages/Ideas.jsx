import { useRef, useState } from "react";
import { useApp } from "../AppContext.js";
import EditIdentityButton from "../components/IdentityDialog.jsx";
import { CONCEPTS, REGIONS, localizeConcept, pickIdeas, relevance } from "../data/concepts.js";
import { KEYS, read, write } from "../lib/storage.js";
import BrandWaves from "../components/BrandWaves.jsx";
import { Band, BrandBar, Button, Eyebrow, Panel, PanelHead, WaveDivider, cx, fieldInput, fieldLabel } from "../components/ui.jsx";
import PageHero from "../components/PageHero.jsx";

// Card headers take the tints of the logo's four quadrants: palm, dunes, mud house, sea.
const VISUALS = ["bg-[#d9eff1]", "bg-[#fdebd0]", "bg-[#fde3db]", "bg-[#e0f6f9]"];

// [chip label, text added to the refine box], each an { ar, en } pair.
const PROMPTS = [
  [{ ar: "أكثر فخامة", en: "More premium" }, { ar: "خلّها أفخم", en: "Make it more premium" }],
  [{ ar: "للسوشيال ميديا", en: "For social media" }, { ar: "مناسبة للسوشيال ميديا", en: "Suited to social media" }],
  [{ ar: "تجربة تفاعلية", en: "Interactive experience" }, { ar: "تجربة تفاعلية للعملاء", en: "An interactive customer experience" }],
  [{ ar: "طوال العام", en: "Year-round" }, { ar: "مناسبة لحملة طوال العام", en: "Suited to a year-round campaign" }],
];

/** The canonical (stored) concept for an id, falling back to the saved copy. */
const canonical = (concept) => CONCEPTS.find((c) => c.id === concept?.id) || concept;

/** Hero formula: your brand + a cultural region = an original idea. */
function Formula({ brand, region }) {
  const { tr } = useApp();
  const token = "animate-pop-in rounded-brand-xs px-3.5 py-2 text-sm font-bold shadow-card";
  const op = "animate-pop-in text-xl font-black text-gold";
  return (
    <div className="flex flex-wrap items-center gap-2.5" aria-label={`${brand} + ${region} = ${tr("فكرة أصيلة", "an original idea")}`}>
      <span className={cx(token, "bg-white text-navy")} style={{ animationDelay: "350ms" }}>{brand}</span>
      <span className={op} style={{ animationDelay: "500ms" }} aria-hidden="true">+</span>
      <span key={region} className={cx(token, "bg-[#fdebd0] text-[#7a4a12]")} style={{ animationDelay: "650ms" }}>{region}</span>
      <span className={op} style={{ animationDelay: "800ms" }} aria-hidden="true">=</span>
      <span className={cx(token, "bg-green text-white")} style={{ animationDelay: "950ms" }}>{tr("فكرة أصيلة", "An original idea")} ✦</span>
    </div>
  );
}

const scrollTo = (ref) => requestAnimationFrame(() => ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }));

function IdeaCard({ concept, index, brand, isSaved, onOpen, onToggleSave }) {
  const { lang, tr } = useApp();
  return (
    <article className="flex flex-col overflow-hidden rounded-brand-sm border border-line bg-white transition duration-200 hover:-translate-y-[3px] hover:border-green hover:shadow-[0_12px_26px_rgba(23,27,48,.07)]">
      <div className={cx("relative flex h-[113px] items-start justify-between overflow-hidden p-4", VISUALS[index % 4])}>
        <BrandWaves color="rgba(255,255,255,.75)" className="absolute inset-x-0 bottom-0 h-10 w-full" />
        <span className="relative text-4xl" aria-hidden="true">{concept.icon}</span>
        <span className="relative rounded-brand-xs border border-white/75 bg-white/85 px-2.5 py-1 text-[11px] font-bold">
          {concept.type === "seasonal" ? tr("موسمي", "Seasonal") : tr("طوال العام", "Year-round")}
        </span>
      </div>
      <div className="flex-1 p-4">
        <Eyebrow>{concept.tag}</Eyebrow>
        <h3 className="my-1 text-[19px]">{concept.title}</h3>
        <p className="text-[13px] leading-[1.9] text-muted">{concept.summary}</p>
        <div className="my-3 rounded-brand-xs border-s-3 border-green bg-[#ecf7f7] p-3 text-xs leading-[1.8] text-navy">
          <b className="block text-green-dark">{tr("لماذا تناسب علامتك؟", "Why it suits your brand")}</b>
          {relevance(concept, brand, lang)}
        </div>
        <div className="flex flex-wrap gap-1.5 text-[11px]">
          <span className="rounded-brand-xs bg-surface px-2 py-1">{concept.tag}</span>
          <span className="rounded-brand-xs bg-surface px-2 py-1">{tr("مقترح أولي", "Initial proposal")}</span>
        </div>
      </div>
      <div className="flex gap-2 border-t border-line px-4 py-3">
        <Button variant="soft" className="flex-1" onClick={onOpen}>{tr("استكشف الفكرة", "Explore the idea")}</Button>
        <Button variant="ghost" aria-pressed={isSaved} onClick={onToggleSave}>{isSaved ? tr("♥ محفوظة", "♥ Saved") : tr("♡ حفظ", "♡ Save")}</Button>
      </div>
    </article>
  );
}

export default function Ideas() {
  const { brand, toast, navigate, lang, tr, pick } = useApp();
  const [region, setRegion] = useState("all");
  const [round, setRound] = useState(2);
  const [ideas, setIdeas] = useState(() => pickIdeas("all", 0));
  const [active, setActive] = useState(null);
  const [refine, setRefine] = useState("");
  const [saved, setSavedState] = useState(() => read(KEYS.savedIdeas, []));
  const [projects, setProjectsState] = useState(() => read(KEYS.projects, []));
  const [draftProject, setDraftProject] = useState({ title: "", notes: "" });

  const ideasRef = useRef(null);
  const detailRef = useRef(null);
  const projectsRef = useRef(null);
  const dialogRef = useRef(null);
  const refineRef = useRef(null);

  const setSaved = (next) => {
    setSavedState(next);
    if (!write(KEYS.savedIdeas, next)) toast(tr("تعذّر الحفظ في هذا المتصفح", "Couldn't save in this browser"));
  };
  const setProjects = (next) => {
    setProjectsState(next);
    if (!write(KEYS.projects, next)) toast(tr("تعذّر الحفظ في هذا المتصفح", "Couldn't save in this browser"));
  };

  const generate = () => {
    setIdeas(pickIdeas(region, round));
    setRound((r) => r + 2);
  };

  // `active` holds the canonical concept (as stored); `view` is its text in the current language.
  const open = (concept) => {
    setActive(canonical(concept));
    setRefine(saved.find((s) => s.id === concept.id)?.refine || "");
    scrollTo(detailRef);
  };

  const toggleSave = (concept) => {
    if (saved.some((s) => s.id === concept.id)) {
      setSaved(saved.filter((s) => s.id !== concept.id));
      toast(tr("أزيلت من الأفكار المحفوظة", "Removed from saved ideas"));
    } else {
      setSaved([...saved, { ...concept, brand: brand.name, refine: active?.id === concept.id ? refine : "" }]);
      toast(tr("تم حفظ الفكرة", "Idea saved"));
    }
  };

  const sendToCalendar = (pending) => {
    write(KEYS.calendarPending, { ...pending, brand: brand.name, requestedAt: new Date().toISOString() });
    navigate("calendar");
  };

  const savedIds = new Set(saved.map((s) => s.id));
  const regionLabel = pick(REGIONS.find(([id]) => id === region)[1]);
  const view = localizeConcept(active, lang);
  const campaignTitle = (concept) => tr(`حملة ${concept.title}`, `${concept.title} campaign`);

  return (
    <>
      <PageHero
        piece="palm"
        eyebrow={tr("اكتشاف الإلهام الثقافي", "Discover cultural inspiration")}
        title={tr("اكتشف ما يجمع", "Discover what connects")}
        accent={tr("علامتك بثقافتنا", "your brand with our culture")}
        lead={tr(
          "أفكار تسويقية تنطلق من هوية علامتك، وتستلهم الثقافة السعودية من المنطقة اللي تختارها.",
          "Marketing ideas that start from your brand identity and draw on Saudi culture from the region you choose."
        )}
      >
        <Formula brand={brand.name} region={regionLabel} />
      </PageHero>

      <Band aria-labelledby="intro-title" className="bg-white" inner="pt-6">
        <PanelHead
          id="intro-title"
          eyebrow={tr("الخطوة الأولى", "Step one")}
          title={tr("اختر منطقة الإلهام", "Choose a region for inspiration")}
          lead={tr("قاف تقترح أفكارًا من المنطقة المختارة أولًا، ثم من بقية المملكة.", "Qaf suggests ideas from the chosen region first, then from the rest of the Kingdom.")}
        />
        <BrandBar brand={brand} action={<EditIdentityButton />} />
        <div role="radiogroup" aria-label={tr("المنطقة الثقافية", "Cultural region")} className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {REGIONS.map(([id, label], i) => {
            const on = region === id;
            const count = CONCEPTS.filter((c) => id === "all" || c.region === id).length;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setRegion(id)}
                style={{ animationDelay: `${i * 70}ms` }}
                className={cx(
                  "grid animate-row-in cursor-pointer gap-1 rounded-brand-sm border p-4 text-start transition duration-300 ease-out-soft",
                  on ? "-translate-y-1 border-green bg-mint shadow-card" : "border-line bg-surface hover:border-[#bfe1e4] hover:bg-white"
                )}
              >
                <span className={cx("text-[15px] font-bold", on ? "text-green-dark" : "text-navy")}>{pick(label)}</span>
                <span className="text-xs text-muted">{count} {tr(count > 2 ? "عناصر ثقافية" : "عنصر ثقافي", count === 1 ? "cultural element" : "cultural elements")}</span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="gold"
            size="lg"
            onClick={() => {
              generate();
              scrollTo(ideasRef);
            }}
          >
            ✦ {tr("اكتشف ما يجمع علامتك بثقافتنا", "Discover what connects your brand with our culture")}
          </Button>
          <span className="text-[13px] text-muted">{tr("أفكار تجمع بين هوية علامتك والثقافة السعودية", "Ideas that bring together your brand identity and Saudi culture")}</span>
        </div>
      </Band>
      <WaveDivider from="#ffffff" to="#fbf6ec" flip />

      <Band ref={ideasRef} aria-labelledby="ideas-title" className="scroll-mt-24 bg-[#fbf6ec]">
        <PanelHead
          id="ideas-title"
          eyebrow={tr("مساحة الإلهام", "Inspiration space")}
          title={tr("أفكار مقترحة لك", "Ideas for you")}
          lead={
            region === "all"
              ? tr(`6 أفكار لعلامة ${brand.name} · اختر واحدة لتكمل عليها`, `6 ideas for ${brand.name} · pick one to build on`)
              : tr(
                  `أفكار من ${regionLabel}، مع اقتراحات إضافية من بقية المملكة · اختر واحدة لتكمل عليها`,
                  `Ideas from ${regionLabel}, plus more from the rest of the Kingdom · pick one to build on`
                )
          }
          action={
            <Button
              variant="soft"
              onClick={() => {
                generate();
                toast(tr("تم تحديث الأفكار المقترحة", "Suggested ideas refreshed"));
              }}
            >
              ↻ {tr("أفكار جديدة", "New ideas")}
            </Button>
          }
        />
        {/* Re-keyed on every round so a fresh set is dealt in */}
        <div key={round} className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {ideas.map((concept, i) => (
            <div key={concept.id} className="animate-deal" style={{ animationDelay: `${i * 80}ms` }}>
              <IdeaCard
                concept={localizeConcept(concept, lang)}
                index={i}
                brand={brand}
                isSaved={savedIds.has(concept.id)}
                onOpen={() => open(concept)}
                onToggleSave={() => toggleSave(concept)}
              />
            </div>
          ))}
        </div>
      </Band>
      <WaveDivider from="#fbf6ec" to="#ffffff" />

      <Band className="bg-white" inner="pt-8">

      {active && (
        <Panel ref={detailRef} className="scroll-mt-24" aria-labelledby="detail-title">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <Eyebrow>{view.tag}</Eyebrow>
              <h2 id="detail-title" className="text-[27px]">{view.title}</h2>
              <p className="text-[13px] text-muted">{tr("تصور إبداعي قابل للتطوير", "A creative concept you can develop")} · {brand.name}</p>
            </div>
            <Button variant="ghost" onClick={() => setActive(null)}>{tr("إغلاق التفاصيل ×", "Close details ×")}</Button>
          </div>

          <div className="my-4.5 grid gap-3 sm:grid-cols-2">
            {[
              [tr("الفكرة والقصة", "The idea and story"), view.story, "sm:col-span-2 bg-[#eef7f8]"],
              [tr("لماذا تناسب علامتك؟", "Why it suits your brand"), relevance(active, brand, lang)],
              [tr("التصور البصري", "Visual direction"), view.visual],
              [tr("تطبيقات تسويقية مقترحة", "Suggested marketing formats"), view.formats],
              [tr("رسالة تسويقية مقترحة", "Suggested marketing message"), view.message, "sm:col-span-2 bg-[#fbf7ee]"],
            ].map(([label, value, extra]) => (
              <div key={label} className={cx("rounded-brand-sm border border-line bg-surface p-4", extra)}>
                <h3 className="mb-2 text-sm text-green-dark">{label}</h3>
                <p className="text-[13px] leading-[1.9] whitespace-pre-line">{value}</p>
              </div>
            ))}
          </div>

          <div className="mb-6 rounded-brand-sm border border-line bg-[#f7fafb] p-[clamp(18px,3vw,25px)]">
            <h3 className="text-lg">{tr("طوّر الفكرة مع قاف", "Develop the idea with Qaf")}</h3>
            <p className="text-[13px] text-muted">
              {tr(
                "اكتب كيف تحب تطوير الفكرة بما يناسب شخصية علامتك. تُحفظ توجيهاتك لتطويرها عند ربط الذكاء الاصطناعي.",
                "Describe how you'd like to develop the idea to fit your brand's personality. Your directions are saved for when AI is connected."
              )}
            </p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {PROMPTS.map(([label, prompt]) => (
                <button
                  key={label.ar}
                  type="button"
                  className="cursor-pointer rounded-brand-xs border border-line bg-white px-3.5 py-2 text-xs font-bold text-green-dark transition-colors hover:bg-mint"
                  onClick={() => {
                    const text = pick(prompt);
                    setRefine((r) => (r ? `${r}\n${text}` : text));
                    refineRef.current?.focus();
                  }}
                >
                  {pick(label)}
                </button>
              ))}
            </div>
            <textarea
              ref={refineRef}
              aria-label={tr("توجيه تطوير الفكرة", "Direction for developing the idea")}
              className={cx(fieldInput, "my-2.5 min-h-20 resize-y")}
              placeholder={tr("مثال: أبغى الفكرة موجهة للجيل الجديد مع الحفاظ على الهوية...", "e.g. I want the idea aimed at a younger generation while keeping the identity...")}
              value={refine}
              onChange={(e) => setRefine(e.target.value)}
            />
            <Button
              variant="soft"
              onClick={() => {
                const text = refine.trim();
                if (savedIds.has(active.id)) setSaved(saved.map((s) => (s.id === active.id ? { ...s, refine: text } : s)));
                toast(tr("تم حفظ التوجيه محليًا. تطبيقه بالذكاء الاصطناعي يتطلب ربط الخدمة", "Direction saved locally. Applying it with AI requires connecting the service"));
              }}
            >
              {tr("حفظ توجيه التطوير", "Save direction")}
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="gold"
              onClick={() => {
                setDraftProject({ title: campaignTitle(view), notes: refine });
                dialogRef.current.showModal();
              }}
            >
              {tr("حوّل الفكرة إلى حملة", "Turn the idea into a campaign")}
            </Button>
            <Button
              variant="soft"
              onClick={() => sendToCalendar({ ideaId: active.id, ideaTitle: view.title, title: campaignTitle(view), timing: view.timing })}
            >
              {tr("خطّط لها في التقويم", "Plan it in the calendar")}
            </Button>
            <Button
              variant="ghost"
              onClick={() => (savedIds.has(active.id) ? toast(tr("الفكرة محفوظة بالفعل", "This idea is already saved")) : toggleSave(active))}
            >
              ♡ {tr("حفظ للعودة لاحقًا", "Save for later")}
            </Button>
          </div>
        </Panel>
      )}

      <Panel ref={projectsRef} className="scroll-mt-24" aria-labelledby="projects-title">
        <PanelHead
          id="projects-title"
          title={tr("حملاتي وأفكاري المحفوظة", "My campaigns and saved ideas")}
          lead={tr(
            "الفكرة المحفوظة ليست حملة نشطة. يمكنك تحويلها لاحقًا إلى حملة ثم تخطيطها في التقويم.",
            "A saved idea isn't an active campaign. You can turn it into a campaign later, then plan it in the calendar."
          )}
        />
        <div className="grid gap-2.5">
          {projects.map((p) => {
            const idea = localizeConcept(canonical(p.idea), lang);
            return (
            <div key={p.projectId} className="flex flex-wrap items-center justify-between gap-3 rounded-brand-sm border border-line px-4 py-3">
              <div>
                <strong className="text-sm">📁 {p.title}</strong>
                <p className="text-[13px] text-muted">
                  {tr("حملة قيد الإعداد", "Campaign in preparation")} · {p.brand}
                  {p.calendarAdded && ` · ${tr("أُرسلت للتقويم", "Sent to calendar")}`}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="soft"
                  onClick={() => {
                    setProjects(projects.map((x) => (x.projectId === p.projectId ? { ...x, calendarAdded: true } : x)));
                    sendToCalendar({ projectId: p.projectId, ideaTitle: idea?.title ?? p.ideaTitle, title: p.title, timing: idea?.timing });
                  }}
                >
                  {tr("إرسال للتقويم", "Send to calendar")}
                </Button>
                <Button variant="ghost" onClick={() => open(p.idea)}>{tr("عرض الفكرة", "View idea")}</Button>
              </div>
            </div>
            );
          })}

          {saved.length > 0 && <p className="mt-3 text-[13px] font-bold text-muted">{tr("أفكار محفوظة للعودة لاحقًا", "Ideas saved for later")}</p>}
          {saved.map((s) => (
            <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 rounded-brand-sm border border-line px-4 py-3">
              <div>
                <strong className="text-sm">♡ {localizeConcept(canonical(s), lang).title}</strong>
                <p className="text-[13px] text-muted">{tr("فكرة محفوظة · لم تتحول إلى حملة بعد", "Saved idea · not yet a campaign")}</p>
              </div>
              <Button variant="ghost" onClick={() => open(s)}>{tr("استكمال الفكرة", "Continue the idea")}</Button>
            </div>
          ))}

          {!projects.length && !saved.length && (
            <p className="p-2.5 text-[13px] text-muted">
              {tr("لا توجد حملات أو أفكار محفوظة حتى الآن. اكتشف أفكارًا وابدأ رحلتك.", "No campaigns or saved ideas yet. Discover ideas and start your journey.")}
            </p>
          )}
        </div>
      </Panel>
      </Band>

      <dialog
        ref={dialogRef}
        aria-labelledby="dialog-title"
        className="m-auto w-[calc(100%-32px)] max-w-[520px] rounded-brand-sm border border-line p-6 shadow-[0_20px_80px_rgba(23,27,48,.25)]"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const title = draftProject.title.trim();
            if (!title) return;
            setProjects([
              ...projects,
              {
                projectId: `qaf-${Date.now()}`,
                title,
                notes: draftProject.notes.trim(),
                ideaId: active.id,
                ideaTitle: active.title,
                idea: active,
                brand: brand.name,
                status: "active",
                createdAt: new Date().toISOString(),
                calendarAdded: false,
              },
            ]);
            dialogRef.current.close();
            toast(tr("تم حفظ الحملة. يمكنك الآن تخطيطها في التقويم", "Campaign saved. You can now plan it in the calendar"));
            scrollTo(projectsRef);
          }}
        >
          <Eyebrow>{tr("من فكرة إلى حملة", "From idea to campaign")}</Eyebrow>
          <h2 id="dialog-title" className="mb-1.5 text-xl">{tr("اعتماد الفكرة", "Adopt the idea")}</h2>
          <p className="text-[13px] text-muted">
            {tr("بعد الحفظ يمكنك إرسالها للتقويم لإنشاء خطة مواعيد بموافقتك.", "Once saved, you can send it to the calendar to build a schedule with your approval.")}
          </p>
          <label className={cx(fieldLabel, "my-3")}>
            {tr("اسم الحملة", "Campaign name")}
            <input
              className={fieldInput}
              maxLength={80}
              required
              value={draftProject.title}
              onChange={(e) => setDraftProject({ ...draftProject, title: e.target.value })}
            />
          </label>
          <label className={cx(fieldLabel, "my-3")}>
            {tr("ملاحظات للفريق (اختياري)", "Notes for the team (optional)")}
            <textarea
              className={cx(fieldInput, "min-h-[72px]")}
              maxLength={400}
              value={draftProject.notes}
              onChange={(e) => setDraftProject({ ...draftProject, notes: e.target.value })}
            />
          </label>
          <div className="flex flex-wrap gap-2.5">
            <Button type="submit" variant="gold">{tr("حفظ الحملة", "Save campaign")}</Button>
            <Button variant="ghost" onClick={() => dialogRef.current.close()}>{tr("إلغاء", "Cancel")}</Button>
          </div>
        </form>
      </dialog>
    </>
  );
}
