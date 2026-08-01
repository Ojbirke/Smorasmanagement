import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { Container } from "./ui";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";

function Counter({
  to,
  suffix = "",
  duration = 1.8,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const value = useMotionValue(0);
  const rounded = useTransform(value, (v) =>
    Math.round(v).toLocaleString("en-US"),
  );

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      value.set(to);
      return;
    }
    const controls = animate(value, to, { duration, ease: [0.22, 1, 0.36, 1] });
    return controls.stop;
  }, [inView, reduce, to, duration, value]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

const STATS = [
  { value: 4800, suffix: "+", label: "Activities this month", tone: "var(--spruce)" },
  { value: 120000, suffix: "+", label: "People in the community", tone: "var(--fjord)" },
  { value: 30, suffix: "+", label: "Sports and counting", tone: "var(--sun)" },
  { value: 250, suffix: "", label: "New events every day", tone: "var(--clay)" },
];

export default function Stats() {
  return (
    <section id="community" aria-label="Teamup community in numbers" className="py-16 lg:py-24">
      <Container>
        <motion.dl
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-x-4 gap-y-12 rounded-3xl border border-line bg-surface px-6 py-12 shadow-soft sm:px-10 lg:grid-cols-4 lg:gap-y-0"
        >
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              className={`flex flex-col items-center gap-2 text-center ${
                i > 0 ? "lg:border-l lg:border-line" : ""
              }`}
            >
              <dd
                className="order-1 font-display text-[1.9rem] font-bold tracking-tight sm:text-5xl"
                style={{ color: s.tone }}
              >
                <Counter to={s.value} suffix={s.suffix} />
              </dd>
              <dt className="order-2 max-w-[10rem] text-[0.85rem] font-medium text-muted">
                {s.label}
              </dt>
            </motion.div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
