import { useEffect, useRef, useState } from "react";
import { useApp } from "../AppContext.js";
import { LANGS } from "../i18n.js";
import { KEYS, read, remove, write } from "../lib/storage.js";
import { Band, Button, Eyebrow, Panel, PanelHead, WaveDivider, cx } from "../components/ui.jsx";
import PageHero from "../components/PageHero.jsx";

const STATUS = {
  pending: { label: { ar: "قيد الانتظار", en: "Pending" }, chip: { ar: "⏳ قيد الانتظار", en: "⏳ Pending" }, tone: "bg-pending text-pending-fg", dot: "bg-terracotta" },
  progress: { label: { ar: "قيد التفعيل", en: "In progress" }, chip: { ar: "🔄 قيد التفعيل", en: "🔄 In progress" }, tone: "bg-progress text-progress-fg", dot: "bg-green" },
  success: { label: { ar: "مكتمل", en: "Completed" }, chip: { ar: "✓ مكتمل", en: "✓ Completed" }, tone: "bg-success text-success-fg", dot: "bg-[#4f9a72]" },
};

const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};
const addDays = (n) => {
  const d = startOfToday();
  d.setDate(d.getDate() + n);
  return d;
};
const sameDay = (a, b) => a.toDateString() === b.toDateString();
const daysLeft = (d) => Math.round((d - startOfToday()) / 864e5);

// Date formatters per language (built once each, on first use).
const FORMATTERS = {};
const formatters = (lang) =>
  (FORMATTERS[lang] ??= {
    month: new Intl.DateTimeFormat(LANGS[lang].locale, { month: "long", year: "numeric" }),
    day: new Intl.DateTimeFormat(LANGS[lang].locale, { weekday: "long", day: "numeric", month: "long" }),
  });
const DOWS = {
  ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};

// Demo events, placed relative to today so the calendar always has something nearby.
const SEED_EVENTS = [
  {
    id: 1,
    title: { ar: "موسم ورد الطائف واستخلاص العطور", en: "Taif rose season and perfume distillation" },
    date: addDays(16),
    status: "pending",
    tag: { ar: "مؤكد رسميًا", en: "Officially confirmed" },
    note: { ar: "فرصة لعلامات التجميل والضيافة لتربط منتجاتها بالموروث المحلي.", en: "A chance for beauty and hospitality brands to tie their products to local heritage." },
  },
  {
    id: 2,
    title: { ar: "موسم الحرف اليدوية والتراث العمراني", en: "Handicrafts and architectural heritage season" },
    date: addDays(28),
    status: "pending",
    tag: { ar: "فرصة تسويقية", en: "Marketing opportunity" },
    note: { ar: "مناسبة نقترحها لقطاعي الديكور والأزياء لاستلهام الأنماط المعمارية الأصيلة.", en: "A suggested occasion for interiors and fashion brands to draw on authentic architectural patterns." },
  },
  { id: 3, title: { ar: "موسم الرياض", en: "Riyadh Season" }, date: addDays(6), status: "progress", tag: { ar: "تفعيل مستمر", en: "Ongoing activation" }, note: "" },
  { id: 4, title: { ar: "موسم التمور", en: "Dates season" }, date: addDays(-9), status: "success", tag: { ar: "تفعيل مكتمل", en: "Activation completed" }, note: "" },
];

const INSPIRATION = [
  {
    type: "seasonal",
    tag: { ar: "موسمي", en: "Seasonal" },
    title: { ar: "موسم ورد الطائف", en: "Taif rose season" },
    body: { ar: "الأقرب إلى LUMA، لأنه يربط المنتج مباشرة بالنبات والمكان دون الاعتماد على مناسبة وطنية عامة.", en: "The closest fit for LUMA: it ties the product directly to the plant and the place, without relying on a general national occasion." },
    year: { ar: "✓ فُعّل في 2026", en: "✓ Activated in 2026" },
  },
  {
    type: "yearlong",
    tag: { ar: "طوال العام", en: "All year" },
    title: { ar: "جلسة القهوة السعودية", en: "Saudi coffee gathering" },
    body: { ar: "يناسب الحملات الحسية التي تربط الروائح والطقوس بالضيافة، لكنه أبعد عن مجموعة الغطاء من ورد الطائف.", en: "Suits sensory campaigns that link scents and rituals to hospitality, but is a weaker fit for the cover collection than the Taif rose." },
    year: { ar: "✓ فُعّل في 2025", en: "✓ Activated in 2025" },
  },
  {
    type: "seasonal",
    tag: { ar: "موسمي · التراث", en: "Seasonal · Heritage" },
    title: { ar: "موسم التمور", en: "Dates season" },
    body: { ar: "يفتح زاوية اللون والملمس والمنتج المحلي، ويناسب استخدامات محددة أكثر من حملة كاملة.", en: "Opens an angle on colour, texture and local produce; better for specific uses than a full campaign." },
    year: { ar: "✓ فُعّل في 2025", en: "✓ Activated in 2025" },
  },
  {
    type: "yearlong",
    tag: { ar: "طوال العام · نهاية العام", en: "All year · Year end" },
    title: { ar: "موسم الرياض", en: "Riyadh Season" },
    body: { ar: "مناسب لمحتوى معاصر أو متجر مؤقت (pop-up)، بشرط أن تبقى قصة ورد الطائف هي الأساس.", en: "Good for contemporary content or a pop-up, as long as the Taif rose story stays at the centre." },
    year: { ar: "✓ تفعيل مستمر", en: "✓ Ongoing activation" },
  },
];

const SUGGESTIONS = [
  { ar: "متى أبدأ التحضير لموسم الطائف؟", en: "When should I start preparing for the Taif season?" },
  { ar: "اقترح فكرة تمتد طوال العام", en: "Suggest a year-round idea" },
];

// Mock responder – replace with a call to the AI endpoint.
// Understands Arabic and English keywords; returns an { ar, en } pair so the reply follows the language switch.
function mockReply(q) {
  const en = q.toLowerCase();
  if (q.includes("طائف") || q.includes("ورد") || /\b(taif|roses?)\b/.test(en))
    return { ar: "أقترح أن تبدأ قبل الموسم بثلاثة أسابيع: أسبوع للفكرة والهوية، وأسبوع للإنتاج، وأسبوع للتشويق والإطلاق.", en: "I suggest starting three weeks before the season: one week for the idea and identity, one for production and one for the teaser and launch." };
  if (q.includes("طوال") || q.includes("فكرة") || /\b(all[- ]year|year[- ]round|ideas?)\b/.test(en))
    return { ar: "جرّب ربط علامتك بجلسة القهوة السعودية في محتوى أسبوعي ثابت يبني الارتباط الثقافي خارج المواسم.", en: "Try linking your brand to the Saudi coffee gathering in a regular weekly post that builds a cultural connection outside the seasons." };
  return { ar: "سأحلل هوية علامتك وأقترح أنسب موعد. تفضّل حملة موسمية أم محتوى مستمرًا طوال العام؟", en: "I'll analyse your brand identity and suggest the best timing. Do you prefer a seasonal campaign or content that runs all year?" };
}

const chipBase = "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-brand-xs border border-transparent px-3.5 py-1.5 text-xs font-bold transition";
const filterChip = (on) => cx(chipBase, on ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:bg-mint-soft");
const box = "rounded-brand-sm border border-line bg-white";

/** Counts from 0 up to `to` when it mounts (skipped for reduced motion). */
function CountUp({ to, ms = 900 }) {
  const [n, setN] = useState(() => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? to : 0));
  useEffect(() => {
    if (n === to) return;
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - start) / ms);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to]);
  return <span className="tabular-nums">{n}</span>;
}

function UpcomingCard({ event }) {
  const { tr, pick } = useApp();
  const [sent, setSent] = useState(false);
  return (
    <div className={cx(box, "flex animate-row-in flex-wrap items-center gap-4 bg-surface p-5 transition duration-300 ease-out-soft hover:-translate-y-1 hover:border-[#bfe1e4] hover:shadow-hover")}>
      <span className="grid size-[72px] shrink-0 place-items-center rounded-brand-sm bg-navy text-white">
        <b className="text-[28px] leading-none"><CountUp to={daysLeft(event.date)} /></b>
        <small className="text-[11px] text-sky">{tr("يومًا", "days")}</small>
      </span>
      <div className="min-w-0 flex-[1_1_200px]">
        <small className="text-xs font-bold text-terracotta">{pick(event.tag)}</small>
        <h3 className="my-1 text-base">{pick(event.title)}</h3>
        <p className="text-[13px] text-muted">{pick(event.note)}</p>
      </div>
      <Button variant={sent ? "done" : "soft"} className="w-full sm:w-auto" disabled={sent} onClick={() => setSent(true)}>
        {sent ? tr("أُرسل المقترح", "Proposal sent") : tr("أرسل مقترح الحملة", "Send campaign proposal")}
      </Button>
    </div>
  );
}

/** Arabic count of events with the right plural form: 1 فعالية واحدة, 2 فعاليتان, 3–10 فعاليات, 11+ فعالية. */
function arEventCount(n) {
  if (n === 0) return "لا فعاليات";
  if (n === 1) return "فعالية واحدة";
  if (n === 2) return "فعاليتان";
  if (n % 100 >= 3 && n % 100 <= 10) return `${n} فعاليات`;
  return `${n} فعالية`;
}

export default function Calendar() {
  const { toast, account, lang, tr, pick } = useApp();
  const { month: fmtMonth, day: fmtDay } = formatters(lang);
  const [events, setEvents] = useState(() => [
    ...SEED_EVENTS,
    ...read(KEYS.calendarEvents, []).map((e) => ({ ...e, date: new Date(e.date) })),
  ]);
  const [pending, setPending] = useState(() => read(KEYS.calendarPending, null));
  const [view, setView] = useState(() => {
    const d = startOfToday();
    d.setDate(1);
    return d;
  });
  const [selected, setSelected] = useState(startOfToday);
  const [statuses, setStatuses] = useState(() => new Set(Object.keys(STATUS)));
  const [filter, setFilter] = useState("all");
  const [messages, setMessages] = useState([
    {
      id: 0,
      who: "bot",
      text: {
        ar: `أهلًا ${account?.name || ""}، بناءً على هوية علامتك أقترح أن تبدأ التحضير لموسم الطائف قبله بثلاثة أسابيع لتسبق غيرك.`,
        en: `Hello ${account?.name || ""}. Based on your brand identity, I suggest preparing for the Taif season three weeks ahead so you're first.`,
      },
    },
  ]);
  const [input, setInput] = useState("");
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const formRef = useRef(null);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages]);

  const visible = events.filter((e) => statuses.has(e.status));
  const upcoming = events.filter((e) => e.note && daysLeft(e.date) > 0).sort((a, b) => a.date - b.date);

  const addPendingToCalendar = () => {
    const event = {
      id: `c-${Date.now()}`,
      title: pending.title,
      date: selected,
      status: "pending",
      tag: { ar: "حملة جديدة", en: "New campaign" },
      note: pending.timing || { ar: `حملة ${pending.brand} من اكتشاف الأفكار.`, en: `${pending.brand} campaign from Discover ideas.` },
    };
    const custom = [...read(KEYS.calendarEvents, []), { ...event, date: event.date.toISOString() }];
    write(KEYS.calendarEvents, custom);
    setEvents((list) => [...list, event]);
    remove(KEYS.calendarPending);
    setPending(null);
    toast(tr(`أُضيفت «${pick(event.title)}» إلى ${fmtDay.format(selected)}`, `Added “${pick(event.title)}” to ${fmtDay.format(selected)}`));
  };

  const ask = (raw) => {
    const text = raw.trim();
    if (!text) return;
    const id = Date.now();
    setMessages((m) => [...m, { id, who: "user", text }, { id: id + 1, who: "bot", typing: true }]);
    timers.current.push(
      setTimeout(() => setMessages((m) => m.map((msg) => (msg.id === id + 1 ? { ...msg, typing: false, text: mockReply(text) } : msg))), 900)
    );
  };

  const toggleStatus = (s) =>
    setStatuses((prev) => {
      const next = new Set(prev);
      next.has(s) ? next.delete(s) : next.add(s);
      return next;
    });

  const shiftMonth = (n) => setView((v) => new Date(v.getFullYear(), v.getMonth() + n, 1));

  const y = view.getFullYear();
  const m = view.getMonth();
  const lead = new Date(y, m, 1).getDay();
  const total = new Date(y, m + 1, 0).getDate();
  const dayEvents = visible.filter((e) => sameDay(e.date, selected));

  return (
    <>
      <PageHero
        piece="sea"
        eyebrow={tr("التخطيط والتفعيل الثقافي", "Cultural planning and activation")}
        title={tr("التقويم الذكي", "The smart calendar")}
        accent={tr("لحملات تستمر طوال العام", "for campaigns that run all year")}
        lead={tr(
          "خطّط لحملاتك مسبقًا، وتابع مواعيد المواسم الثقافية، ليبقى إلهامك مستمرًا طوال العام لا في موسم واحد فقط.",
          "Plan your campaigns ahead and follow cultural dates, so your inspiration runs all year, not just for one season."
        )}
      >
        {upcoming[0] && (
          <div className="inline-flex items-center gap-4 rounded-brand-sm bg-white/80 py-3 ps-3 pe-5 shadow-card backdrop-blur-sm">
            <span className="grid size-16 place-items-center rounded-brand-xs bg-navy text-white">
              <b className="text-2xl leading-none"><CountUp to={daysLeft(upcoming[0].date)} /></b>
              <small className="text-[10px] text-sky">{tr("يومًا", "days")}</small>
            </span>
            <span>
              <small className="block text-xs font-bold text-terracotta">{tr("أقرب فرصة", "Next opportunity")}</small>
              <strong className="text-navy">{pick(upcoming[0].title)}</strong>
            </span>
          </div>
        )}
      </PageHero>

      <Band aria-labelledby="upcoming-title" className="bg-white" inner="pt-6">

      {pending && (
        <Panel className="border-gold bg-[#fffaf0]" aria-labelledby="pending-title">
          <Eyebrow>{tr("حملة تنتظر التخطيط", "Campaign waiting to be planned")}</Eyebrow>
          <h2 id="pending-title" className="mt-1 text-xl">{pick(pending.title)}</h2>
          <p className="mt-1 text-sm text-muted">
            {pending.brand} · {pick(pending.ideaTitle)}
            {pending.timing && <> · {tr("التوقيت المقترح:", "Suggested timing:")} {pick(pending.timing)}</>}
          </p>
          <p className="mt-3 text-[13px] text-muted">{tr("اختر اليوم المناسب من التقويم، ثم أضف الحملة إليه.", "Pick a day in the calendar, then add the campaign to it.")}</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <Button onClick={addPendingToCalendar}>{tr("أضفها إلى", "Add it to")} {fmtDay.format(selected)}</Button>
            <Button
              variant="ghost"
              onClick={() => {
                remove(KEYS.calendarPending);
                setPending(null);
              }}
            >
              {tr("تجاهل", "Dismiss")}
            </Button>
          </div>
        </Panel>
      )}

        <PanelHead id="upcoming-title" eyebrow={tr("لا تفوّت", "Don't miss")} title={tr("مواعيد قادمة", "Upcoming dates")} />
        <div className="grid gap-4 sm:grid-cols-2">
          {upcoming.map((e) => (
            <UpcomingCard key={e.id} event={e} />
          ))}
        </div>
      </Band>
      <WaveDivider from="#ffffff" to="#fbf6ec" flip />

      <Band aria-labelledby="cal-title" className="bg-[#fbf6ec]">
        <PanelHead
          id="cal-title"
          title={tr("خريطة الفعاليات والفرص التسويقية", "Map of events and marketing opportunities")}
          action={
            <div className="flex flex-wrap gap-2" role="group" aria-label={tr("التصفية حسب الحالة", "Filter by status")}>
              {Object.entries(STATUS).map(([key, s]) => {
                const on = statuses.has(key);
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleStatus(key)}
                    className={cx(chipBase, on ? s.tone : "border-line bg-white opacity-50")}
                  >
                    {pick(s.chip)}
                  </button>
                );
              })}
            </div>
          }
        />

        <div className="grid grid-cols-[minmax(0,1fr)] items-stretch gap-5 md:grid-cols-[minmax(0,1.9fr)_minmax(300px,1fr)]">
          <div className={cx(box, "p-[clamp(14px,2.5vw,20px)]")}>
            <div className="mb-3.5 flex items-center justify-between gap-2.5">
              <button type="button" className="grid size-10 cursor-pointer place-items-center rounded-brand-xs border border-line bg-white transition-colors hover:border-green hover:bg-mint" aria-label={tr("الشهر السابق", "Previous month")} onClick={() => shiftMonth(-1)}>{tr("›", "‹")}</button>
              <strong className="text-[15px] text-navy" id="month-label" aria-live="polite">{fmtMonth.format(view)}</strong>
              <button type="button" className="grid size-10 cursor-pointer place-items-center rounded-brand-xs border border-line bg-white transition-colors hover:border-green hover:bg-mint" aria-label={tr("الشهر التالي", "Next month")} onClick={() => shiftMonth(1)}>{tr("‹", "›")}</button>
            </div>
            <div className="grid grid-cols-7 gap-0.5 rounded-brand-sm border border-line bg-white p-1.5 sm:gap-1 sm:p-2.5" role="group" aria-labelledby="month-label">
              {DOWS[lang].map((d) => (
                <div key={d} className="py-1.5 text-center text-[11px] font-bold text-muted" aria-hidden="true">{d.slice(0, 3)}</div>
              ))}
              {Array.from({ length: lead }, (_, i) => <span key={`b${i}`} />)}
              {Array.from({ length: total }, (_, i) => {
                const date = new Date(y, m, i + 1);
                const evs = visible.filter((e) => sameDay(e.date, date));
                const isSelected = sameDay(date, selected);
                return (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${fmtDay.format(date)}${evs.length ? tr(`، ${arEventCount(evs.length)}`, `, ${evs.length} ${evs.length === 1 ? "event" : "events"}`) : ""}`}
                    onClick={() => setSelected(date)}
                    className={cx(
                      "flex aspect-[1/.9] min-w-0 cursor-pointer flex-col items-center justify-center gap-[3px] rounded-brand-xs border border-transparent text-[13px] font-semibold transition-colors hover:bg-mint-soft",
                      sameDay(date, new Date()) && "border-gold",
                      isSelected && "bg-navy text-white hover:bg-navy"
                    )}
                  >
                    <span>{i + 1}</span>
                    <span className="flex h-1.5 gap-[3px]">
                      {evs.map((e) => (
                        <i key={e.id} className={cx("size-1.5 rounded-full", STATUS[e.status].dot, isSelected && "outline outline-white")} />
                      ))}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-3.5 rounded-brand-sm border border-line bg-white px-4 py-3.5 text-[13px]" aria-live="polite">
              <h4 className="mb-1.5 text-sm">{fmtDay.format(selected)}</h4>
              {dayEvents.length ? (
                <ul className="grid gap-2">
                  {dayEvents.map((e) => (
                    <li key={e.id} className="flex flex-wrap items-center gap-2">
                      <span className={cx(chipBase, "cursor-default", STATUS[e.status].tone)}>{pick(STATUS[e.status].label)}</span>
                      <span>{pick(e.title)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted">{tr("لا فعاليات في هذا اليوم. اسأل المساعد عن أنسب موعد لحملتك.", "No events on this day. Ask the assistant for the best timing for your campaign.")}</p>
              )}
            </div>
          </div>

          <aside className={cx(box, "flex min-h-[380px] flex-col gap-3 p-[clamp(14px,2.5vw,20px)]")} aria-labelledby="chat-title">
            <div>
              <small className="text-xs font-bold text-terracotta">{tr("مساعد التخطيط الذكي", "Smart planning assistant")}</small>
              <h3 id="chat-title" className="mt-0.5 text-base">{tr("ما أنسب وقت لحملتك؟", "What's the best time for your campaign?")}</h3>
            </div>
            <div
              ref={logRef}
              role="log"
              aria-live="polite"
              aria-label={tr("سجل المحادثة", "Conversation history")}
              className="flex max-h-[340px] min-h-[200px] flex-1 flex-col gap-2.5 overflow-y-auto scroll-smooth rounded-brand-sm border border-line bg-white p-3.5"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cx(
                    "max-w-[88%] animate-msg-in rounded-brand-sm px-3 py-2.5 text-[13px] leading-[1.7]",
                    msg.who === "bot" ? "self-start bg-mint-soft text-[#3c4553]" : "self-end bg-navy text-white"
                  )}
                >
                  {msg.typing ? (
                    <span className="inline-flex items-center gap-1" aria-label={tr("المساعد يكتب", "The assistant is typing")}>
                      {[0, 150, 300].map((delay) => (
                        <i key={delay} className="size-1.5 animate-blink rounded-full bg-green" style={{ animationDelay: `${delay}ms` }} />
                      ))}
                    </span>
                  ) : (
                    pick(msg.text)
                  )}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button key={s.ar} type="button" className={filterChip(false)} onClick={() => ask(pick(s))}>{pick(s)}</button>
              ))}
            </div>
            <form
              ref={formRef}
              className="flex gap-2"
              autoComplete="off"
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
                setInput("");
              }}
            >
              <label className="sr-only" htmlFor="chat-input">{tr("اسأل مساعد التقويم", "Ask the calendar assistant")}</label>
              <input
                ref={inputRef}
                id="chat-input"
                type="text"
                maxLength={300}
                placeholder={tr("اسأل مساعد التقويم...", "Ask the calendar assistant...")}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="min-h-11 min-w-0 flex-1 rounded-brand-xs border border-line bg-white px-3 py-2 text-sm transition focus:border-green focus:ring-3 focus:ring-green/20 focus:outline-none"
              />
              <Button type="submit">{tr("إرسال", "Send")}</Button>
            </form>
          </aside>
        </div>
      </Band>
      <WaveDivider from="#fbf6ec" to="#ffffff" />

      <Band aria-labelledby="insp-title" className="bg-white">
        <PanelHead
          id="insp-title"
          title={tr("مكتبة الإلهام", "Inspiration library")}
          lead={tr("تصفّح قصص نجاح سابقة، وكيف استثمرت العلامات المواسم الثقافية بوعي واحتراف.", "Browse past success stories and see how brands used cultural seasons thoughtfully and professionally.")}
        />
        <div className="mb-4.5 flex flex-wrap gap-2" role="group" aria-label={tr("تصفية المكتبة", "Filter the library")}>
          {[["all", tr("الكل", "All")], ["seasonal", tr("موسمي", "Seasonal")], ["yearlong", tr("طوال العام", "All year")]].map(([key, label]) => (
            <button key={key} type="button" aria-pressed={filter === key} className={filterChip(filter === key)} onClick={() => setFilter(key)}>
              {label}
            </button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INSPIRATION.filter((c) => filter === "all" || c.type === filter).map((card) => (
            <article
              key={card.title.ar}
              className={cx(box, "flex flex-col justify-between gap-4 bg-surface p-5 transition duration-200 ease-out-soft focus-within:-translate-y-[3px] focus-within:border-green hover:-translate-y-[3px] hover:border-green hover:shadow-hover")}
            >
              <div>
                <span className={cx("mb-2.5 inline-block rounded-brand-sm px-2.5 py-1 text-xs font-bold", card.type === "seasonal" ? STATUS.pending.tone : STATUS.progress.tone)}>
                  {pick(card.tag)}
                </span>
                <h3 className="mb-2 text-[15px]">{pick(card.title)}</h3>
                <p className="text-[13px] leading-[1.8] text-muted">{pick(card.body)}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-success-fg">{pick(card.year)}</span>
                <button
                  type="button"
                  className="min-h-11 cursor-pointer px-1 py-2 text-xs font-bold text-green-dark underline underline-offset-4 hover:text-navy"
                  onClick={() => {
                    setInput(tr(`كيف أستلهم من ${card.title.ar}؟`, `How can I draw inspiration from ${card.title.en}?`));
                    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
                    inputRef.current?.focus({ preventScroll: true });
                  }}
                >
                  {tr("اسأل المساعد", "Ask the assistant")}
                </button>
              </div>
            </article>
          ))}
        </div>
      </Band>
    </>
  );
}
