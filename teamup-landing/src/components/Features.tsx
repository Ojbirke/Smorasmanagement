import { motion } from "framer-motion";
import {
  Bell,
  Globe,
  Heart,
  Lock,
  MapPin,
  Sparkles,
  UserPlus,
  Zap,
} from "lucide-react";
import { Container, SectionHeading } from "./ui";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Smart discovery",
    body: "The feed learns which sports, times and levels fit you — and quietly hides the rest.",
  },
  {
    icon: MapPin,
    title: "Location based",
    body: "Everything is sorted by real walking and cycling distance, not just a city label.",
  },
  {
    icon: Zap,
    title: "Instant joining",
    body: "One tap holds your spot and adds it to your calendar. Done.",
  },
  {
    icon: Bell,
    title: "Notifications",
    body: "A nudge when a spot opens in a full game, and a reminder an hour before you play.",
  },
  {
    icon: Lock,
    title: "Private activities",
    body: "Keep it to your crew — invite-only sessions that never show up in public search.",
  },
  {
    icon: Globe,
    title: "Public activities",
    body: "Open your game to the neighborhood and fill the last two spots in minutes.",
  },
  {
    icon: UserPlus,
    title: "Easy invitations",
    body: "Share one link. Friends join without creating an account first.",
  },
  {
    icon: Heart,
    title: "Free to use",
    body: "Discovering and joining activities costs nothing. It always will.",
  },
];

export default function Features() {
  return (
    <section id="why" className="py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Teamup"
          title="Built for showing up"
          lede="Every feature exists to shorten the distance between 'I should get out more' and actually being out."
        />
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid gap-3.5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-4"
        >
          {FEATURES.map((f) => (
            <motion.li
              key={f.title}
              variants={fadeUp}
              className="group rounded-2xl border border-line bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-spruce-soft text-spruce transition-transform duration-300 group-hover:scale-110">
                <f.icon size={20} strokeWidth={2.1} />
              </span>
              <h3 className="mb-1.5 font-display text-[1.05rem] font-bold text-ink">
                {f.title}
              </h3>
              <p className="text-[0.86rem] leading-relaxed text-muted">{f.body}</p>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
