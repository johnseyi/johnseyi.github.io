import { useEffect } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Engineering from "./components/Engineering";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import MobileApps from "./components/MobileApps";
import MoreWork from "./components/MoreWork";
import Skills from "./components/Skills";
import Work from "./components/Work";

/** Opens the case studies for printing, so a saved PDF is complete, then closes them again. */
function usePrintableCaseStudies() {
  useEffect(() => {
    let opened: HTMLDetailsElement[] = [];
    const before = () => {
      opened = [...document.querySelectorAll<HTMLDetailsElement>("details:not([open])")];
      for (const d of opened) d.open = true;
    };
    const after = () => {
      for (const d of opened) d.open = false;
    };
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);
}

export default function App() {
  usePrintableCaseStudies();
  return (
    <div id="top">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Work />
        <Experience />
        <MobileApps />
        <Engineering />
        <Skills />
        <MoreWork />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
