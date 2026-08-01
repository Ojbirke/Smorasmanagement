import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Avatar, Container, SectionHeading } from "./ui";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";

const TESTIMONIALS = [
  {
    quote:
      "I moved to a new city knowing nobody. Three months later I have a Tuesday padel crew, a Sunday hiking group and actual plans I look forward to.",
    name: "Mari Solberg",
    detail: "Padel & hiking · Oslo",
    tone: 0,
    featured: true,
  },
  {
    quote:
      "Our 7-a-side game used to die every time two people cancelled. Now open spots fill themselves within the hour.",
    name: "Jon Eriksen",
    detail: "Football · Bergen",
    tone: 1,
    featured: false,
  },
  {
    quote:
      "As a beginner climber I was nervous about joining. Everyone at my first session had joined the same way — alone, once. That says everything.",
    name: "Eva Lindqvist",
    detail: "Climbing · Gothenburg",
    tone: 3,
    featured: false,
  },
];

function Stars() {
  return (
    <span className="flex items-center gap-1 text-sun" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={15} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ))}
    </span>
  );
}

export default function Testimonials() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="From the community"
          title="Real people, real plans"
          lede="Teamup isn't a feed to scroll — it's the reason your calendar has things in it."
        />
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3"
        >
          {TESTIMONIALS.map((t) => (
            <motion.li
              key={t.name}
              variants={fadeUp}
              className={`flex flex-col gap-6 rounded-3xl border border-line p-7 shadow-soft transition-shadow duration-300 hover:shadow-lift sm:p-8 ${
                t.featured ? "bg-spruce-soft lg:-translate-y-3" : "bg-surface"
              }`}
            >
              <Stars />
              <blockquote className="flex-1">
                <p className="font-display text-[1.15rem] font-medium leading-snug tracking-tight text-ink sm:text-[1.22rem]">
                  “{t.quote}”
                </p>
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <Avatar name={t.name} index={t.tone} size={42} />
                <span>
                  <span className="block text-[0.92rem] font-semibold text-ink">
                    {t.name}
                  </span>
                  <span className="block font-mono text-[0.7rem] text-muted">
                    {t.detail}
                  </span>
                </span>
              </figcaption>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
