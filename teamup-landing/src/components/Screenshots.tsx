import { motion } from "framer-motion";
import { Container, SectionHeading } from "./ui";
import { DetailScreen, ExploreScreen, PhoneFrame, SocialScreen } from "./Phone";
import { stagger, viewportOnce } from "../lib/motion";

const SHOTS = [
  {
    label: "Explore the map",
    alt: "Teamup explore screen with a map of nearby activities",
    Screen: ExploreScreen,
    lift: "lg:translate-y-6",
  },
  {
    label: "Join in one tap",
    alt: "Teamup activity detail screen for a football game with a join button",
    Screen: DetailScreen,
    lift: "lg:-translate-y-4",
  },
  {
    label: "Meet your group",
    alt: "Teamup group chat for a padel session",
    Screen: SocialScreen,
    lift: "lg:translate-y-6",
  },
];

export default function Screenshots() {
  return (
    <section className="overflow-hidden py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Inside the app"
          title="Designed to get you outside"
          lede="Calm, fast and legible in daylight — because you'll mostly use it on the way somewhere."
        />
      </Container>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-12 lg:mt-20"
      >
        <Container>
          <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:gap-10 lg:overflow-visible lg:pb-8">
            {SHOTS.map(({ label, alt, Screen, lift }, i) => (
              <motion.figure
                key={label}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{
                  duration: 0.8,
                  delay: i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`w-[16rem] shrink-0 snap-center sm:w-[17rem] lg:w-auto ${lift}`}
              >
                <div className="transition-transform duration-500 hover:-translate-y-2">
                  <PhoneFrame alt={alt}>
                    <Screen />
                  </PhoneFrame>
                </div>
                <figcaption className="mt-5 text-center font-mono text-[0.72rem] font-medium uppercase tracking-[0.15em] text-muted">
                  {label}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </Container>
      </motion.div>
    </section>
  );
}
