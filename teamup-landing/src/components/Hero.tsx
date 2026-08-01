import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bike, Compass, Mountain, Star, Zap } from "lucide-react";
import { PhoneFrame, ExploreScreen } from "./Phone";
import {
  AvatarStack,
  Container,
  PrimaryButton,
  SecondaryButton,
} from "./ui";
import { fadeUp, stagger } from "../lib/motion";

/* Floating proof cards around the phone */
function FloatCard({
  className = "",
  float = "float-slow",
  children,
}: {
  className?: string;
  float?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className={`glass absolute z-20 hidden rounded-2xl border border-line p-3 shadow-lift sm:block ${float} ${className}`}
    >
      {children}
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-28 sm:pt-36 lg:pb-28">
      {/* Soft aurora background — four brand tones, heavily diffused */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -top-32 left-1/2 h-[34rem] w-[110%] -translate-x-1/2 opacity-60 blur-3xl dark:opacity-45"
          style={{
            background:
              "radial-gradient(38% 55% at 22% 40%, color-mix(in srgb, var(--spruce) 22%, transparent), transparent 70%)," +
              "radial-gradient(30% 45% at 50% 25%, color-mix(in srgb, var(--fjord) 20%, transparent), transparent 70%)," +
              "radial-gradient(30% 50% at 74% 45%, color-mix(in srgb, var(--sun) 18%, transparent), transparent 70%)," +
              "radial-gradient(26% 40% at 90% 30%, color-mix(in srgb, var(--clay) 16%, transparent), transparent 70%)",
          }}
        />
      </div>

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* Copy */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex max-w-xl flex-col items-start gap-6"
          >
            <motion.a
              variants={fadeUp}
              href="#community"
              className="glass inline-flex items-center gap-2.5 rounded-full border border-line py-1.5 pl-1.5 pr-4 text-[0.8rem] font-medium text-ink-2 transition-colors hover:text-ink"
            >
              <AvatarStack names={["Mari", "Jon", "Eva", "Omar"]} size={22} />
              <span>
                <span className="font-semibold text-ink">2,400 people</span> joined
                this week
              </span>
            </motion.a>

            <motion.h1
              variants={fadeUp}
              className="font-display text-[2.75rem] font-bold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]"
            >
              Find Your Next{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10">Adventure.</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[0.08em] -z-0 h-[0.28em] rounded-full opacity-60"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--spruce), var(--fjord) 40%, var(--sun) 75%, var(--clay))",
                  }}
                />
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg leading-relaxed text-muted sm:text-xl"
            >
              Join climbing sessions, football games, hikes, padel matches and
              hundreds of local activities near you.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            >
              <PrimaryButton href="#download">
                Download the App
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </PrimaryButton>
              <SecondaryButton href="#activities">Explore Activities</SecondaryButton>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex items-center gap-3 pt-1 text-[0.85rem] text-muted"
            >
              <span className="flex items-center gap-1 text-sun" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <span>
                <span className="font-semibold text-ink">4.8</span> on the App Store
                · Free to use
              </span>
            </motion.div>
          </motion.div>

          {/* Phone + floating cards */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40, rotate: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[19rem] sm:max-w-[21rem]"
            style={{ perspective: 1400 }}
          >
            <motion.div
              initial={reduce ? false : { rotateY: -14, rotateX: 4 }}
              animate={{ rotateY: -8, rotateX: 2 }}
              transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? undefined : { rotateY: -3, rotateX: 0, scale: 1.015 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <PhoneFrame alt="Teamup app showing a map of Oslo with nearby padel and hiking activities">
                <ExploreScreen />
              </PhoneFrame>
            </motion.div>

            <FloatCard className="-left-28 top-24 lg:-left-36">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-spruce-soft text-spruce">
                  <Zap size={16} />
                </span>
                <span>
                  <span className="block text-[0.72rem] font-semibold text-ink">
                    Padel · Sagene
                  </span>
                  <span className="block font-mono text-[0.6rem] text-muted">
                    1.2 km · in 45 min · 3/4
                  </span>
                </span>
              </div>
            </FloatCard>

            <FloatCard className="-right-16 top-40 lg:-right-28" float="float-slower">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{
                    background: "color-mix(in srgb, var(--clay) 14%, transparent)",
                    color: "var(--clay)",
                  }}
                >
                  <Mountain size={16} />
                </span>
                <span>
                  <span className="block text-[0.72rem] font-semibold text-ink">
                    Sunrise hike
                  </span>
                  <span className="block font-mono text-[0.6rem] text-muted">
                    Sat 06:30 · 12 going
                  </span>
                </span>
              </div>
            </FloatCard>

            <FloatCard className="-bottom-4 -left-14 lg:-left-24" float="float-slower">
              <div className="flex items-center gap-2.5">
                <AvatarStack names={["Ida", "Leo"]} size={24} />
                <span className="text-[0.72rem] font-medium text-ink">
                  2 friends just joined
                </span>
              </div>
            </FloatCard>

            {/* small ambient icons */}
            <span
              aria-hidden="true"
              className="absolute -right-8 top-8 hidden rounded-full border border-line bg-surface p-2.5 text-fjord shadow-soft sm:block"
            >
              <Bike size={16} />
            </span>
            <span
              aria-hidden="true"
              className="absolute -left-6 bottom-24 hidden rounded-full border border-line bg-surface p-2.5 text-sun shadow-soft lg:block"
            >
              <Compass size={16} />
            </span>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
