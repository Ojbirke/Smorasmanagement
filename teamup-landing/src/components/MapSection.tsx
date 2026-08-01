import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, Mountain, Users, Volleyball, Zap } from "lucide-react";
import { AvatarStack, Container, SectionHeading } from "./ui";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";

type Activity = {
  id: number;
  icon: typeof Zap;
  tone: string;
  title: string;
  place: string;
  distance: string;
  time: string;
  joined: number;
  total: number;
  people: string[];
  pin: { x: number; y: number };
};

const ACTIVITIES: Activity[] = [
  {
    id: 0,
    icon: Zap,
    tone: "var(--spruce)",
    title: "Padel doubles",
    place: "Sagene courts",
    distance: "1.2 km",
    time: "Today 18:00",
    joined: 3,
    total: 4,
    people: ["Mari", "Jon", "Eva"],
    pin: { x: 30, y: 32 },
  },
  {
    id: 1,
    icon: Volleyball,
    tone: "var(--clay)",
    title: "7-a-side football",
    place: "Voldsløkka field",
    distance: "0.8 km",
    time: "Thu 18:30",
    joined: 9,
    total: 14,
    people: ["Omar", "Ida", "Leo", "Nora"],
    pin: { x: 62, y: 24 },
  },
  {
    id: 2,
    icon: Mountain,
    tone: "var(--fjord)",
    title: "Sunset hike",
    place: "Vettakollen trailhead",
    distance: "3.4 km",
    time: "Sat 19:30",
    joined: 12,
    total: 20,
    people: ["Eva", "Leo", "Mari"],
    pin: { x: 46, y: 64 },
  },
];

function BigMap({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (id: number) => void;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <svg
        viewBox="0 0 600 460"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="600" height="460" fill="var(--map-bg)" />
        <path d="M430 0 C 480 90, 600 110, 600 200 L 600 0 Z" fill="var(--map-water)" />
        <path d="M0 340 C 120 320, 170 400, 140 460 L 0 460 Z" fill="var(--map-water)" />
        <ellipse cx="160" cy="120" rx="110" ry="70" fill="var(--map-park)" />
        <ellipse cx="450" cy="340" rx="120" ry="80" fill="var(--map-park)" />
        <g stroke="var(--map-road)" fill="none" strokeLinecap="round">
          <path d="M-20 230 C 160 200, 400 260, 620 215" strokeWidth="16" />
          <path d="M300 -20 C 280 140, 330 320, 300 480" strokeWidth="12" />
          <path d="M-20 90 C 140 110, 360 50, 620 95" strokeWidth="7" />
          <path d="M-20 350 C 200 335, 420 400, 620 360" strokeWidth="7" />
          <path d="M120 -20 C 140 120, 90 300, 120 480" strokeWidth="6" />
          <path d="M480 -20 C 460 150, 500 310, 470 480" strokeWidth="6" />
        </g>
        <g transform="translate(300 235)">
          <circle r="22" fill="var(--fjord)" opacity="0.18" />
          <circle r="8" fill="var(--fjord)" stroke="var(--surface)" strokeWidth="3.5" />
        </g>
      </svg>

      {ACTIVITIES.map((a) => {
        const isActive = active === a.id;
        return (
          <button
            key={a.id}
            type="button"
            onClick={() => onSelect(a.id)}
            aria-label={`Show ${a.title} at ${a.place}`}
            aria-pressed={isActive}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-300 hover:scale-110"
            style={{ left: `${a.pin.x}%`, top: `${a.pin.y}%` }}
          >
            <span className="relative flex h-11 w-11 items-center justify-center">
              {isActive && (
                <span
                  className="pin-pulse absolute inset-0 rounded-full"
                  style={{ background: a.tone }}
                />
              )}
              <span
                className={`relative flex h-11 w-11 items-center justify-center rounded-full text-white shadow-lift ring-[3px] transition-all duration-300 ${
                  isActive ? "ring-[var(--surface)] scale-110" : "ring-transparent scale-100 opacity-85"
                }`}
                style={{ background: a.tone }}
              >
                <a.icon size={18} strokeWidth={2.2} />
              </span>
            </span>
          </button>
        );
      })}

      <span className="glass absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 font-mono text-[0.7rem] font-medium text-ink">
        <MapPin size={11} className="text-spruce" /> Oslo · 24 activities nearby
      </span>
    </div>
  );
}

function ActivityCard({
  activity,
  isActive,
  onSelect,
}: {
  activity: Activity;
  isActive: boolean;
  onSelect: () => void;
}) {
  const a = activity;
  return (
    <motion.button
      variants={fadeUp}
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      className={`group w-full rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
        isActive
          ? "border-transparent bg-surface shadow-lift ring-2 ring-spruce"
          : "border-line bg-surface shadow-soft hover:-translate-y-0.5 hover:shadow-lift"
      }`}
    >
      <div className="flex items-start gap-3.5">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
          style={{
            background: `color-mix(in srgb, ${a.tone} 13%, transparent)`,
            color: a.tone,
          }}
        >
          <a.icon size={20} strokeWidth={2.2} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-[1.02rem] font-bold text-ink">{a.title}</h3>
          <p className="text-[0.82rem] text-muted">{a.place}</p>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.72rem] text-muted">
            <span className="flex items-center gap-1.5">
              <MapPin size={12} className="text-spruce" /> {a.distance}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={12} className="text-spruce" /> {a.time}
            </span>
            <span className="flex items-center gap-1.5">
              <Users size={12} className="text-spruce" /> {a.joined}/{a.total}
            </span>
          </div>
        </div>
        <span className="hidden sm:block">
          <AvatarStack names={a.people} size={26} />
        </span>
      </div>
      <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${(a.joined / a.total) * 100}%`,
            background: a.tone,
          }}
        />
      </div>
    </motion.button>
  );
}

export default function MapSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="activities" className="py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Right around the corner"
          title="Find activities near you"
          lede="Open the map and see what's happening within walking distance — who's going, when it starts and how far away it is."
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[1.2fr_1fr]"
        >
          <motion.div
            variants={fadeUp}
            className="min-h-[22rem] overflow-hidden rounded-3xl border border-line shadow-soft lg:min-h-0"
          >
            <BigMap active={active} onSelect={setActive} />
          </motion.div>
          <div className="flex flex-col gap-4">
            {ACTIVITIES.map((a) => (
              <ActivityCard
                key={a.id}
                activity={a}
                isActive={active === a.id}
                onSelect={() => setActive(a.id)}
              />
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
