
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Projects from "../components/Projects";
import WhyChooseUs from "../components/WhyChooseUs";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import Reveal from "../components/Reveal";
import WhatsAppButton from "../components/WhatsAppButton";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import MapSection from "../components/MapSection";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <Reveal>
          <About />
        </Reveal>

        <Reveal delay={0.1}>
            <Stats />
        </Reveal>

        <Reveal delay={0.1}>
          <Services />
        </Reveal>

        <Reveal delay={0.1}>
          <Projects />
        </Reveal>

        <Reveal delay={0.1}>
          <WhyChooseUs />
        </Reveal>

        <Reveal delay={0.1}>
          <Gallery />
        </Reveal>

        <Reveal>
          <Testimonials />
        </Reveal>

        <Reveal>
          <MapSection />
        </Reveal>

        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
