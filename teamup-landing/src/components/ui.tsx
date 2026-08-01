import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "../lib/motion";

/* ---------- Logo: four people, one meeting point ---------- */

export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="24" cy="24" r="15" fill="var(--spruce)" opacity="0.95" />
      <circle cx="40" cy="24" r="15" fill="var(--fjord)" opacity="0.88" />
      <circle cx="24" cy="40" r="15" fill="var(--sun)" opacity="0.88" />
      <circle cx="40" cy="40" r="15" fill="var(--clay)" opacity="0.88" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-[1.15rem] font-bold tracking-tight text-ink">
        Teamup
      </span>
    </span>
  );
}

/* ---------- Layout ---------- */

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  align?: "center" | "left";
}) {
  const alignCls =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`flex max-w-2xl flex-col gap-4 ${alignCls}`}
    >
      <span className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.18em] text-spruce">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
      </h2>
      {lede ? (
        <p className="text-base leading-relaxed text-muted sm:text-lg">{lede}</p>
      ) : null}
    </motion.div>
  );
}

/* ---------- Buttons ---------- */

export function PrimaryButton({
  children,
  href = "#download",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-spruce px-7 py-3.5 text-[0.95rem] font-semibold text-brand-contrast shadow-soft transition-all duration-300 hover:bg-spruce-deep hover:shadow-lift active:scale-[0.98] ${className}`}
    >
      {children}
    </a>
  );
}

export function SecondaryButton({
  children,
  href = "#activities",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-7 py-3.5 text-[0.95rem] font-semibold text-ink transition-all duration-300 hover:border-spruce hover:text-spruce active:scale-[0.98] ${className}`}
    >
      {children}
    </a>
  );
}

/* ---------- People: initial avatars in brand tones ---------- */

const AVATAR_TONES = ["var(--spruce)", "var(--fjord)", "var(--sun)", "var(--clay)"];

export function Avatar({
  name,
  index = 0,
  size = 32,
  className = "",
}: {
  name: string;
  index?: number;
  size?: number;
  className?: string;
}) {
  const tone = AVATAR_TONES[index % AVATAR_TONES.length];
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-display font-bold text-white ring-2 ring-surface ${className}`}
      style={{
        width: size,
        height: size,
        background: tone,
        fontSize: size * 0.4,
        color: "color-mix(in srgb, white 96%, transparent)",
      }}
    >
      {name.charAt(0)}
    </span>
  );
}

export function AvatarStack({
  names,
  size = 32,
}: {
  names: string[];
  size?: number;
}) {
  return (
    <span className="flex -space-x-2.5" aria-hidden="true">
      {names.map((n, i) => (
        <Avatar key={n + i} name={n} index={i} size={size} />
      ))}
    </span>
  );
}
