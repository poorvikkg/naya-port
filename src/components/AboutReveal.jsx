import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const STATEMENT =
  "I enjoy designing reliable systems that solve real problems. I take ownership, bring people together, and help teams turn ideas into results.";

function Word({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span style={{ opacity, y }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

export default function AboutReveal() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const bannerX = useTransform(scrollYProgress, [0, 1], ["-8%", "10%"]);
  const lineScaleX = useTransform(scrollYProgress, [0.05, 0.92], [0, 1]);

  const words = STATEMENT.split(" ");

  return (
    <section
      id="about"
      ref={containerRef}
      data-cursor="scroll"
      className="relative h-[210vh] sm:h-[240vh]"
    >
      {/* Pinned Viewport */}
      <div className="sticky top-0 h-screen flex flex-col justify-between py-20 sm:py-24 overflow-hidden">
        {/* Top Scroll-Driven Horizontal Banner */}
        <div className="border-y border-zinc-300/80 py-4 sm:py-5 overflow-hidden">
          <motion.div
            style={{ x: bannerX }}
            className="flex items-baseline gap-8 whitespace-nowrap px-4"
          >
            <span className="font-display text-4xl sm:text-7xl font-bold uppercase tracking-tight text-[#0a0a0b]">
              I AM
            </span>
            <span className="font-serif italic text-4xl sm:text-7xl text-emerald-700">
              Poorvik.
            </span>
            <span className="font-display text-4xl sm:text-7xl font-bold uppercase tracking-tight text-zinc-300">
              I AM
            </span>
            <span className="font-serif italic text-4xl sm:text-7xl text-zinc-400">
              Poorvik.
            </span>
          </motion.div>
        </div>

        {/* Center Pinned Word-by-Word Reveal */}
        <div className="px-5 sm:px-10 max-w-[1440px] w-full mx-auto my-auto">
          <div className="max-w-5xl space-y-6">
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.75rem] font-medium leading-[1.16] tracking-tight text-[#0a0a0b]">
              {words.map((w, i) => {
                const start = 0.06 + (i / words.length) * 0.84;
                const end = start + (1 / words.length) * 0.84;
                return (
                  <Word
                    key={i}
                    word={w}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
            </h2>
          </div>
        </div>

        {/* Bottom Pinned Reveal Progress Bar */}
        <div className="px-5 sm:px-10 max-w-[1440px] w-full mx-auto space-y-2">
          <div className="h-[2px] w-full bg-zinc-300/70 overflow-hidden">
            <motion.div
              style={{ scaleX: lineScaleX, originX: 0 }}
              className="h-full bg-emerald-700"
            />
          </div>
          <div className="flex items-center justify-end font-mono text-[11px] uppercase tracking-widest text-zinc-500">
            <span>02 / Manifesto</span>
          </div>
        </div>
      </div>
    </section>
  );
}
