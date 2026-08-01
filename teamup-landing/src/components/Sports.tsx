import { motion } from "framer-motion";
import {
  Bike,
  Compass,
  Dribbble,
  Dumbbell,
  Footprints,
  Goal,
  Mountain,
  Plus,
  Snowflake,
  Target,
  Volleyball,
  Waves,
  Zap,
} from "lucide-react";
import { Container, SectionHeading } from "./ui";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";

const SPORTS = [
  { icon: Mountain, name: "Climbing", count: "340 this week", tone: "var(--clay)" },
  { icon: Goal, name: "Football", count: "520 this week", tone: "var(--spruce)" },
  { icon: Footprints, name: "Running", count: "610 this week", tone: "var(--fjord)" },
  { icon: Bike, name: "Cycling", count: "280 this week", tone: "var(--sun)" },
  { icon: Zap, name: "Padel", count: "450 this week", tone: "var(--spruce)" },
  { icon: Target, name: "Tennis", count: "190 this week", tone: "var(--clay)" },
  { icon: Volleyball, name: "Volleyball", count: "160 this week", tone: "var(--sun)" },
  { icon: Compass, name: "Hiking", count: "230 this week", tone: "var(--fjord)" },
  { icon: Snowflake, name: "Skiing", count: "in season", tone: "var(--fjord)" },
  { icon: Dumbbell, name: "CrossFit", count: "140 this week", tone: "var(--clay)" },
  { icon: Dribbble, name: "Basketball", count: "120 this week", tone: "var(--sun)" },
  { icon: Waves, name: "Kayaking", count: "90 this week", tone: "var(--spruce)" },
];

export default function Sports() {
  return (
    <section id="sports" className="py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="One app, every game"
          title="Every sport welcome"
          lede="Whether you're chasing a sunrise summit or a Tuesday-night kickabout, there's a group already going."
        />
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:mt-16 lg:grid-cols-4 lg:gap-4"
        >
          {SPORTS.map((s) => (
            <motion.li key={s.name} variants={fadeUp}>
              <a
                href="#download"
                className="group flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `color-mix(in srgb, ${s.tone} 13%, transparent)`,
                    color: s.tone,
                  }}
                >
                  <s.icon size={20} strokeWidth={2.1} />
                </span>
                <span>
                  <span className="block font-display text-[1.02rem] font-bold text-ink">
                    {s.name}
                  </span>
                  <span className="block font-mono text-[0.68rem] text-muted">
                    {s.count}
                  </span>
                </span>
              </a>
            </motion.li>
          ))}
          <motion.li variants={fadeUp} className="col-span-full">
            <a
              href="#download"
              className="group flex h-full items-center gap-4 rounded-2xl border-2 border-dashed border-line-strong px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-spruce"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-spruce-soft text-spruce transition-transform duration-300 group-hover:rotate-90">
                <Plus size={20} strokeWidth={2.2} />
              </span>
              <span>
                <span className="block font-display text-[1.02rem] font-bold text-ink">
                  And more — badminton, bouldering, yoga, swimming…
                </span>
                <span className="block text-[0.8rem] text-muted">
                  Start any activity and someone nearby is in.
                </span>
              </span>
            </a>
          </motion.li>
        </motion.ul>
      </Container>
    </section>
  );
}
