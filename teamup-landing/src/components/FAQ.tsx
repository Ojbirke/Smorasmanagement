import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Container, SectionHeading } from "./ui";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";

const FAQS = [
  {
    q: "Is Teamup free?",
    a: "Yes. Discovering, joining and hosting activities is completely free. Some venues charge for court or gear rental — that's always shown on the activity before you join.",
  },
  {
    q: "Do I need to be good at the sport?",
    a: "No. Every activity shows its level — from 'first time welcome' to 'competitive'. Most activities on Teamup are beginner-friendly, and hosts mark them clearly.",
  },
  {
    q: "Is it safe to meet people through the app?",
    a: "Activities happen in public venues, profiles are verified with a phone number, and every member has a visible activity history and reviews. You always see who's going before you join.",
  },
  {
    q: "Can I join alone?",
    a: "Most people do — that's the point. Joining alone is normal on Teamup, and hosts are used to welcoming new faces. You'll never be the only newcomer for long.",
  },
  {
    q: "What if I need to cancel?",
    a: "One tap frees your spot and notifies the group instantly, so someone on the waitlist can take your place. Cancelling with good notice keeps your reliability score high.",
  },
  {
    q: "Can I host my own activity?",
    a: "Yes — set a sport, time, place and how many spots, and you're live in under a minute. You choose whether it's public to your area or private to invited friends.",
  },
];

function FaqItem({
  q,
  a,
  isOpen,
  onToggle,
}: {
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  return (
    <motion.li
      variants={fadeUp}
      className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft"
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <span className="font-display text-[1.02rem] font-bold text-ink">{q}</span>
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`shrink-0 text-muted transition-transform duration-300 ${
              isOpen ? "rotate-180 text-spruce" : ""
            }`}
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="px-6 pb-5 text-[0.92rem] leading-relaxed text-muted">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 lg:py-24">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="Good to know"
          title="Questions, answered"
        />
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-10 flex flex-col gap-3.5 lg:mt-14"
        >
          {FAQS.map((f, i) => (
            <FaqItem
              key={f.q}
              q={f.q}
              a={f.a}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? null : i)}
            />
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
