import type { ReactNode } from "react";
import {
  Bell,
  Check,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Mountain,
  Navigation,
  Search,
  Users,
  Volleyball,
  Zap,
} from "lucide-react";
import { Avatar, AvatarStack, LogoMark } from "./ui";

/* ---------- Frame ---------- */

export function PhoneFrame({
  children,
  className = "",
  alt,
}: {
  children: ReactNode;
  className?: string;
  alt: string;
}) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative aspect-[9/19] w-full select-none overflow-hidden rounded-[2.6rem] border-[6px] border-[#20272a] bg-bg shadow-lift ring-1 ring-black/25 dark:border-[#2c3538] ${className}`}
    >
      {/* Dynamic island */}
      <div className="absolute left-1/2 top-2.5 z-30 h-[4.5%] w-[32%] -translate-x-1/2 rounded-full bg-[#141a1c]" />
      {children}
    </div>
  );
}

/* ---------- Shared bits ---------- */

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pb-1 pt-3.5 text-[0.6rem] font-semibold text-ink">
      <span className="font-mono">09:41</span>
      <span className="flex items-center gap-1" aria-hidden="true">
        <span className="flex items-end gap-[1.5px]">
          <i className="block h-1 w-[2.5px] rounded-sm bg-current" />
          <i className="block h-1.5 w-[2.5px] rounded-sm bg-current" />
          <i className="block h-2 w-[2.5px] rounded-sm bg-current" />
        </span>
        <span className="ml-0.5 inline-block h-2 w-4 rounded-[3px] border border-current p-[1.5px]">
          <i className="block h-full w-3/4 rounded-[1px] bg-current" />
        </span>
      </span>
    </div>
  );
}

function TabBar({ active = 0 }: { active?: number }) {
  const tabs = [
    { icon: Navigation, label: "Explore" },
    { icon: Zap, label: "Joined" },
    { icon: MessageCircle, label: "Chats" },
    { icon: Bell, label: "Alerts" },
  ];
  return (
    <div className="mt-auto flex items-center justify-around border-t border-line bg-surface px-2 pb-4 pt-2">
      {tabs.map((t, i) => (
        <span
          key={t.label}
          className={`flex flex-col items-center gap-0.5 text-[0.5rem] font-medium ${
            i === active ? "text-spruce" : "text-muted"
          }`}
        >
          <t.icon size={15} strokeWidth={i === active ? 2.4 : 2} />
          {t.label}
        </span>
      ))}
    </div>
  );
}

/* ---------- Map artwork ---------- */

function ClusterPin({
  x,
  y,
  tone,
  pulse = false,
}: {
  x: number;
  y: number;
  tone: string;
  pulse?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {pulse && <circle r="11" fill={tone} className="pin-pulse" />}
      <circle r="11" fill="var(--surface)" />
      <circle r="9" fill={tone} />
      {/* four tiny heads: people gathering — the logo, living on the map */}
      <circle cx="-2.6" cy="-2.6" r="2.4" fill="white" opacity="0.95" />
      <circle cx="2.6" cy="-2.6" r="2.4" fill="white" opacity="0.75" />
      <circle cx="-2.6" cy="2.6" r="2.4" fill="white" opacity="0.75" />
      <circle cx="2.6" cy="2.6" r="2.4" fill="white" opacity="0.55" />
    </g>
  );
}

export function MapArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 340"
      className={`h-full w-full ${className}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="300" height="340" fill="var(--map-bg)" />
      {/* water */}
      <path
        d="M210 0 C 240 60, 300 80, 300 140 L 300 0 Z"
        fill="var(--map-water)"
      />
      <path
        d="M0 250 C 60 240, 90 290, 70 340 L 0 340 Z"
        fill="var(--map-water)"
      />
      {/* parks */}
      <ellipse cx="80" cy="90" rx="55" ry="40" fill="var(--map-park)" />
      <ellipse cx="225" cy="250" rx="60" ry="45" fill="var(--map-park)" />
      {/* roads */}
      <g stroke="var(--map-road)" fill="none" strokeLinecap="round">
        <path d="M-10 170 C 80 150, 200 190, 310 160" strokeWidth="10" />
        <path d="M150 -10 C 140 100, 170 240, 150 350" strokeWidth="8" />
        <path d="M-10 60 C 70 80, 180 40, 310 70" strokeWidth="5" />
        <path d="M-10 260 C 100 250, 210 300, 310 270" strokeWidth="5" />
        <path d="M60 -10 C 70 90, 40 220, 60 350" strokeWidth="4" />
        <path d="M240 -10 C 230 110, 250 230, 235 350" strokeWidth="4" />
      </g>
      {/* activity pins */}
      <ClusterPin x={95} y={120} tone="var(--spruce)" pulse />
      <ClusterPin x={205} y={95} tone="var(--clay)" />
      <ClusterPin x={160} y={215} tone="var(--fjord)" />
      <ClusterPin x={70} y={280} tone="var(--sun)" />
      {/* you are here */}
      <g transform="translate(150 165)">
        <circle r="13" fill="var(--fjord)" opacity="0.2" />
        <circle r="5" fill="var(--fjord)" stroke="var(--surface)" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

/* ---------- Screen: Explore (hero) ---------- */

function MiniActivityRow({
  icon: Icon,
  tone,
  title,
  meta,
  people,
  spots,
}: {
  icon: typeof Mountain;
  tone: string;
  title: string;
  meta: string;
  people: string[];
  spots: string;
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-2xl border border-line bg-surface p-2.5 shadow-soft">
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
        style={{ background: `color-mix(in srgb, ${tone} 14%, transparent)`, color: tone }}
      >
        <Icon size={17} strokeWidth={2.2} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[0.7rem] font-semibold text-ink">{title}</span>
        <span className="block font-mono text-[0.55rem] text-muted">{meta}</span>
      </span>
      <span className="flex flex-col items-end gap-1">
        <AvatarStack names={people} size={16} />
        <span className="font-mono text-[0.5rem] font-medium text-spruce">{spots}</span>
      </span>
    </div>
  );
}

export function ExploreScreen() {
  return (
    <div className="flex h-full flex-col bg-bg">
      <StatusBar />
      <div className="px-4 pb-2 pt-1.5">
        <div className="flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 shadow-soft">
          <Search size={13} className="text-muted" strokeWidth={2.4} />
          <span className="text-[0.65rem] text-muted">Padel near Nydalen…</span>
        </div>
      </div>
      <div className="relative mx-3 flex-1 overflow-hidden rounded-2xl">
        <MapArt />
        <span className="glass absolute bottom-2.5 left-2.5 flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[0.55rem] font-medium text-ink">
          <MapPin size={9} className="text-spruce" /> Oslo · 24 nearby
        </span>
      </div>
      <div className="flex flex-col gap-2 px-3 pb-2 pt-3">
        <div className="flex items-center justify-between px-1">
          <span className="font-display text-[0.78rem] font-bold text-ink">Happening now</span>
          <ChevronDown size={12} className="text-muted" />
        </div>
        <MiniActivityRow
          icon={Zap}
          tone="var(--spruce)"
          title="Padel · Court 2, Sagene"
          meta="1.2 km · 18:00"
          people={["Mari", "Jon"]}
          spots="1 spot left"
        />
        <MiniActivityRow
          icon={Mountain}
          tone="var(--clay)"
          title="Sunset hike · Vettakollen"
          meta="3.4 km · 19:30"
          people={["Eva", "Omar", "Ida"]}
          spots="Open"
        />
      </div>
      <TabBar active={0} />
    </div>
  );
}

/* ---------- Screen: Activity detail ---------- */

export function DetailScreen() {
  return (
    <div className="flex h-full flex-col bg-bg">
      <StatusBar />
      <div className="relative mx-3 mt-1 h-[30%] overflow-hidden rounded-2xl">
        <MapArt />
        <span className="glass absolute bottom-2 left-2.5 rounded-full px-2.5 py-1 font-mono text-[0.55rem] font-medium text-ink">
          Voldsløkka field · 0.8 km
        </span>
      </div>
      <div className="flex flex-col gap-2.5 px-4 pt-3">
        <span
          className="inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[0.55rem] font-medium"
          style={{ background: "var(--spruce-soft)", color: "var(--spruce)" }}
        >
          <Volleyball size={9} /> Football · 7-a-side
        </span>
        <h3 className="font-display text-[1.05rem] font-bold leading-tight text-ink">
          Thursday evening kickabout
        </h3>
        <div className="flex items-center gap-3 font-mono text-[0.58rem] text-muted">
          <span className="flex items-center gap-1">
            <Clock size={10} /> Thu 18:30
          </span>
          <span className="flex items-center gap-1">
            <Users size={10} /> 9 / 14 joined
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
          <div className="h-full w-[64%] rounded-full bg-spruce" />
        </div>
        <div className="flex items-center gap-2 pt-1">
          <AvatarStack names={["Mari", "Jon", "Eva", "Omar"]} size={22} />
          <span className="text-[0.6rem] text-muted">Mari, Jon + 7 others</span>
        </div>
        <p className="text-[0.62rem] leading-relaxed text-muted">
          Friendly game, all levels welcome. We split fair teams on arrival — bring
          both a dark and a light shirt.
        </p>
      </div>
      <div className="mt-auto px-4 pb-3">
        <span className="flex w-full items-center justify-center gap-1.5 rounded-full bg-spruce py-2.5 text-[0.7rem] font-semibold text-brand-contrast shadow-soft">
          <Check size={12} strokeWidth={3} /> Join — one tap
        </span>
      </div>
      <TabBar active={1} />
    </div>
  );
}

/* ---------- Screen: After you join ---------- */

export function SocialScreen() {
  const messages = [
    { name: "Mari", text: "Court's booked — see you all at 18! 🎾", tone: 0 },
    { name: "Jon", text: "I can bring extra rackets if anyone needs", tone: 1 },
    { name: "You", text: "First time joining — excited!", tone: 2, self: true },
    { name: "Mari", text: "Welcome! We were all new once 👋", tone: 0 },
  ];
  return (
    <div className="flex h-full flex-col bg-bg">
      <StatusBar />
      <div className="flex items-center gap-2.5 border-b border-line px-4 pb-2.5 pt-1">
        <LogoMark size={20} />
        <span className="min-w-0">
          <span className="block truncate font-display text-[0.75rem] font-bold text-ink">
            Padel @ Sagene
          </span>
          <span className="block font-mono text-[0.52rem] text-spruce">
            4 going · today 18:00
          </span>
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2 px-3.5 pb-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex items-end gap-1.5 ${m.self ? "flex-row-reverse" : ""}`}
          >
            <Avatar name={m.name} index={m.tone} size={18} />
            <span
              className={`max-w-[75%] rounded-2xl px-3 py-1.5 text-[0.62rem] leading-snug shadow-soft ${
                m.self
                  ? "rounded-br-sm bg-spruce text-brand-contrast"
                  : "rounded-bl-sm border border-line bg-surface text-ink"
              }`}
            >
              {m.text}
            </span>
          </div>
        ))}
      </div>
      <div className="px-3.5 pb-2">
        <div className="flex items-center justify-between rounded-full border border-line bg-surface px-3.5 py-2">
          <span className="text-[0.6rem] text-muted">Message the group…</span>
          <span className="text-spruce">
            <Navigation size={12} />
          </span>
        </div>
      </div>
      <TabBar active={2} />
    </div>
  );
}
