import { Apple, Facebook, Instagram, Play, Youtube } from "lucide-react";
import { Container, Wordmark } from "./ui";

const COLUMNS = [
  {
    title: "Get the app",
    links: [
      { label: "App Store", href: "#download", icon: Apple },
      { label: "Google Play", href: "#download", icon: Play },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Support", href: "#" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Activities", href: "#activities" },
      { label: "Sports", href: "#sports" },
      { label: "Why Teamup", href: "#why" },
      { label: "FAQ", href: "#faq" },
    ],
  },
];

const SOCIALS = [
  { label: "Instagram", href: "#", icon: Instagram },
  { label: "Facebook", href: "#", icon: Facebook },
  { label: "YouTube", href: "#", icon: Youtube },
];

export default function Footer() {
  return (
    <footer className="border-t border-line py-14 lg:py-16">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col items-start gap-4">
            <a href="#top" className="rounded-lg" aria-label="Teamup home">
              <Wordmark />
            </a>
            <p className="max-w-xs text-[0.88rem] leading-relaxed text-muted">
              Discover and join sports and outdoor activities near you. Less
              scrolling, more doing.
            </p>
            <ul className="flex items-center gap-2 pt-1">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={`Teamup on ${s.label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-2 transition-colors duration-300 hover:border-spruce hover:text-spruce"
                  >
                    <s.icon size={17} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="mb-4 font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="inline-flex items-center gap-2 text-[0.9rem] font-medium text-ink-2 transition-colors duration-200 hover:text-spruce"
                    >
                      {"icon" in l && l.icon ? <l.icon size={14} /> : null}
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-7 sm:flex-row">
          <p className="text-[0.8rem] text-muted">
            © {new Date().getFullYear()} Teamup. Made for people who show up.
          </p>
          <p className="font-mono text-[0.7rem] text-muted">
            Designed in the Nordics 🌲
          </p>
        </div>
      </Container>
    </footer>
  );
}
