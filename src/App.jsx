import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Publications from "./components/Publications";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const THEMES = ["light", "dark", "forest", "sunset", "navy"];

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      return THEMES.includes(saved) ? saved : "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.classList.remove(...THEMES);
    document.documentElement.classList.add(theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
  }, [theme]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ smoothWheel: true, lerp: 0.09 });
    let frame;
    const loop = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="aurora" aria-hidden="true" />
      <div className="bg-curves" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMin slice">
          <path d="M-60 120C140 60 320 220 560 150S940 20 1180 100s340 220 340 220" />
          <path d="M-60 300C160 240 340 400 600 320S980 180 1220 260s300 200 300 200" />
          <path d="M-60 480C200 420 360 580 620 500S1000 360 1240 440s280 200 280 200" />
          <path d="M-60 660C220 600 400 760 660 680S1040 540 1260 620s260 200 260 200" />
          <path d="M-60 840C240 780 420 920 680 860S1060 720 1280 800s240 180 240 180" />
        </svg>
      </div>
      <Navbar theme={theme} onThemeChange={setTheme} />
      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Projects />
        <Publications />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
