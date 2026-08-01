import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import MapSection from "./components/MapSection";
import Steps from "./components/Steps";
import Sports from "./components/Sports";
import Features from "./components/Features";
import Screenshots from "./components/Screenshots";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-spruce focus:px-5 focus:py-2.5 focus:text-brand-contrast"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Stats />
        <MapSection />
        <Steps />
        <Sports />
        <Features />
        <Screenshots />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
