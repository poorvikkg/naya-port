import { useCallback, useState } from "react";
import IntroLoader from "./components/IntroLoader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutReveal from "./components/AboutReveal";
import FastEngines from "./components/FastEngines";
import Projects from "./components/Projects";
import Leadership from "./components/Leadership";
import Education from "./components/Education";
import LinksSection from "./components/LinksSection";
import Footer from "./components/Footer";

export default function App() {
  const [ready, setReady] = useState(false);
  const completeIntro = useCallback(() => setReady(true), []);

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-[#0a0a0b]">
      <IntroLoader onComplete={completeIntro} />
      <Navbar />
      <main>
        <Hero ready={ready} />
        <AboutReveal />
        <FastEngines />
        <Projects />
        <Leadership />
        <Education />
        <LinksSection />
      </main>
      <Footer />
    </div>
  );
}
