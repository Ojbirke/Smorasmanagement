import { motion } from "framer-motion";
import { Apple, ArrowRight, Play } from "lucide-react";
import { Container } from "./ui";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";

function StoreBadge({
  icon: Icon,
  top,
  bottom,
}: {
  icon: typeof Apple;
  top: string;
  bottom: string;
}) {
  return (
    <a
      href="#download"
      className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
    >
      <Icon size={22} className="text-white" />
      <span className="text-left leading-tight">
        <span className="block text-[0.62rem] uppercase tracking-wide text-white/70">
          {top}
        </span>
        <span className="block font-display text-[0.95rem] font-bold text-white">
          {bottom}
        </span>
      </span>
    </a>
  );
}

export default function FinalCTA() {
  return (
    <section id="download" className="px-5 py-16 sm:px-8 lg:py-24">
      <Container className="!px-0">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-[2.5rem] px-6 py-20 text-center shadow-lift sm:px-12 lg:py-28"
          style={{
            background:
              "linear-gradient(150deg, #1d4a41 0%, #23554c 45%, #2e6b60 100%)",
          }}
        >
          {/* ambient logo circles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <span className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[var(--fjord)] opacity-25 blur-3xl" />
            <span className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[var(--sun)] opacity-20 blur-3xl" />
            <span className="absolute -bottom-16 left-1/4 h-64 w-64 rounded-full bg-[var(--clay)] opacity-15 blur-3xl" />
            <svg
              className="absolute right-10 top-10 hidden opacity-25 sm:block"
              width="90"
              height="90"
              viewBox="0 0 64 64"
            >
              <circle cx="24" cy="24" r="15" fill="white" opacity="0.5" />
              <circle cx="40" cy="24" r="15" fill="white" opacity="0.35" />
              <circle cx="24" cy="40" r="15" fill="white" opacity="0.35" />
              <circle cx="40" cy="40" r="15" fill="white" opacity="0.2" />
            </svg>
          </div>

          <div className="relative flex flex-col items-center gap-7">
            <motion.h2
              variants={fadeUp}
              className="max-w-2xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]"
            >
              Stop Scrolling.
              <br />
              Start Doing.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="max-w-xl text-lg leading-relaxed text-white/75"
            >
              The next game, climb or hike near you starts soon — and there's a
              spot with your name on it.
            </motion.p>
            <motion.div variants={fadeUp}>
              <a
                href="#top"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[1rem] font-semibold text-[#1d4a41] shadow-lift transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
              >
                Download Teamup
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-3">
              <StoreBadge icon={Apple} top="Download on the" bottom="App Store" />
              <StoreBadge icon={Play} top="Get it on" bottom="Google Play" />
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
