import { useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";

export default function Navbar() {
  const [pastHero, setPastHero] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setPastHero(latest >= window.innerHeight);
  });

  return (
    <header
      className={`fixed top-0 right-0 z-40 flex h-20 items-center px-5 sm:px-10 mix-blend-difference text-white transition-opacity duration-300 ${pastHero ? "visible opacity-100" : "invisible opacity-0"}`}
    >
      <a href="#contact" className="text-xs font-medium tracking-wide text-white/90 transition-colors hover:text-white">
        Contact
      </a>
    </header>
  );
}
