import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { Container, SectionHeading } from "./ui";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";

/*
  Each step is drawn with the same material as the logo — circles as people.
  Discover: pins appear around you. Join: one tap ripples. Meet: four circles converge.
*/

function DiscoverArt({ reduce }: { reduce: boolean }) {
  const pins = [
    { cx: 38, cy: 42, r: 9, fill: "var(--fjord)", d: 0.1 },
    { cx: 102, cy: 30, r: 9, fill: "var(--sun)", d: 0.3 },
    { cx: 112, cy: 92, r: 9, fill: "var(--clay)", d: 0.5 },
    { cx: 30, cy: 96, r: 9, fill: "var(--spruce)", d: 0.7 },
  ];
  return (
    <svg viewBox="0 0 140 130" className="h-full w-full" aria-hidden="true">
      <circle cx="70" cy="65" r="52" fill="none" stroke="var(--line-strong)" strokeDasharray="3 6" />
      <circle cx="70" cy="65" r="30" fill="none" stroke="var(--line)" />
      <circle cx="70" cy="65" r="7" fill="var(--spruce)" stroke="var(--surface)" strokeWidth="3" />
      {pins.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.cx}
          cy={p.cy}
          r={p.r}
          fill={p.fill}
          initial={reduce ? false : { scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 0.9 }}
          viewport={viewportOnce}
          transition={{ delay: p.d + 0.3, type: "spring", stiffness: 260, damping: 18 }}
        />
      ))}
    </svg>
  );
}

function JoinArt({ reduce }: { reduce: boolean }) {
  return (
    <svg viewBox="0 0 140 130" className="h-full w-full" aria-hidden="true">
      {!reduce && (
        <>
          <motion.circle
            cx="70"
            cy="60"
            r="24"
            fill="none"
            stroke="var(--spruce)"
            strokeWidth="2"
            initial={{ scale: 0.6, opacity: 0 }}
            whileInView={{ scale: [0.6, 1.8], opacity: [0.7, 0] }}
            viewport={viewportOnce}
            transition={{ delay: 0.7, duration: 1.4, repeat: Infinity, repeatDelay: 1.2 }}
            style={{ transformOrigin: "70px 60px" }}
          />
        </>
      )}
      <rect x="30" y="42" width="80" height="36" rx="18" fill="var(--spruce)" />
      <g fill="var(--brand-contrast)">
        <circle cx="52" cy="60" r="2.5" />
        <rect x="60" y="57.5" width="34" height="5" rx="2.5" />
      </g>
      <motion.g
        initial={reduce ? false : { scale: 1 }}
        whileInView={reduce ? undefined : { scale: [1, 0.88, 1] }}
        viewport={viewportOnce}
        transition={{ delay: 0.6, duration: 0.5 }}
        style={{ transformOrigin: "95px 88px" }}
      >
        {/* fingertip */}
        <circle cx="95" cy="88" r="11" fill="var(--ink)" opacity="0.85" />
        <circle cx="95" cy="88" r="11" fill="none" stroke="var(--surface)" strokeWidth="2.5" />
      </motion.g>
      <motion.g
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={viewportOnce}
        transition={{ delay: 1.1, type: "spring", stiffness: 300, damping: 16 }}
        style={{ transformOrigin: "108px 40px" }}
      >
        <circle cx="108" cy="40" r="12" fill="var(--sun)" />
        <path
          d="M103 40 l 3.5 3.5 l 6.5 -7"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    </svg>
  );
}

function MeetArt({ reduce }: { reduce: boolean }) {
  const start = [
    { x: -34, y: -26, fill: "var(--spruce)" },
    { x: 34, y: -26, fill: "var(--fjord)" },
    { x: -34, y: 26, fill: "var(--sun)" },
    { x: 34, y: 26, fill: "var(--clay)" },
  ];
  return (
    <svg viewBox="0 0 140 130" className="h-full w-full" aria-hidden="true">
      <g transform="translate(70 65)">
        {start.map((c, i) => (
          <motion.circle
            key={i}
            r="16"
            fill={c.fill}
            opacity="0.88"
            initial={reduce ? { cx: c.x * 0.28, cy: c.y * 0.28 } : { cx: c.x, cy: c.y }}
            whileInView={{ cx: c.x * 0.28, cy: c.y * 0.28 }}
            viewport={viewportOnce}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </g>
    </svg>
  );
}

const STEPS = [
  {
    n: "1",
    title: "Discover",
    body: "See every game, session and trip happening around you — filtered by sport, level and time.",
    Art: DiscoverArt,
  },
  {
    n: "2",
    title: "Join",
    body: "One tap reserves your spot. No forms, no back-and-forth messages, no awkward group admin.",
    Art: JoinArt,
  },
  {
    n: "3",
    title: "Meet people",
    body: "Show up and play. Most members say they made a new friend within their first three activities.",
    Art: MeetArt,
  },
];

export default function Steps() {
  const reduce = useReducedMotion() ?? false;

  return (
    <section className="py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="Join with one tap"
          lede="From opening the app to standing on the court takes three steps — and none of them involve a spreadsheet."
        />
        <motion.ol
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative mt-12 grid gap-5 sm:grid-cols-3 lg:mt-16 lg:gap-8"
        >
          {/* connecting line, desktop only */}
          <div
            aria-hidden="true"
            className="absolute left-[16%] right-[16%] top-24 hidden border-t-2 border-dashed border-line-strong sm:block"
          />
          {STEPS.map((s) => (
            <motion.li
              key={s.n}
              variants={fadeUp}
              className="relative flex flex-col items-center gap-4 rounded-3xl border border-line bg-surface px-6 py-8 text-center shadow-soft transition-shadow duration-300 hover:shadow-lift"
            >
              <span className="absolute left-5 top-5 flex h-7 w-7 items-center justify-center rounded-full bg-spruce-soft font-mono text-[0.75rem] font-bold text-spruce">
                {s.n}
              </span>
              <div className="h-32 w-32">
                <s.Art reduce={reduce} />
              </div>
              <h3 className="font-display text-xl font-bold text-ink">{s.title}</h3>
              <p className="text-[0.9rem] leading-relaxed text-muted">{s.body}</p>
            </motion.li>
          ))}
        </motion.ol>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto mt-10 flex w-fit items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-[0.85rem] font-medium text-muted shadow-soft"
        >
          <Check size={15} className="text-spruce" />
          Average time from download to first activity: under 10 minutes
        </motion.p>
      </Container>
    </section>
  );
}
