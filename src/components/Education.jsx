import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { EDUCATION } from "../data/portfolio";

export default function Education() {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.75", "end 0.75"],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="education"
      ref={containerRef}
      className="py-20 sm:py-24 px-5 sm:px-10 max-w-[1440px] mx-auto space-y-10"
    >
      {/* Editorial Header */}
      <div className="border-b border-zinc-300/80 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            (ACADEMIC PATH)
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#0a0a0b] mt-2">
            Education{" "}
            <span className="font-serif italic font-medium lowercase text-emerald-700">
              timeline.
            </span>
          </h2>
        </div>
        <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          2021 — 2027
        </span>
      </div>

      {/* Reactive Scroll-Drawn Timeline */}
      <div className="relative pl-8 sm:pl-14 space-y-8">
        {/* Static Track */}
        <div className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-zinc-300/80" />

        {/* Live Scroll-Drawn Emerald Spine */}
        <motion.div
          style={{ scaleY: lineScaleY, originY: 0 }}
          className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-emerald-600"
        />

        {EDUCATION.map((edu, idx) => {
          const isActive = activeIdx === idx;
          return (
            <motion.article
              key={edu.degree}
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActiveIdx(idx);
                }
              }}
              role="button"
              tabIndex={0}
              aria-expanded={isActive}
              aria-label={`${edu.degree} at ${edu.institution}`}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative cursor-pointer rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
            >
              {/* Animated Timeline Node Dot */}
              <motion.span
                animate={{
                  scale: isActive ? 1.45 : 1,
                  backgroundColor: isActive ? "#059669" : "#0a0a0b",
                }}
                transition={{ type: "spring", stiffness: 350, damping: 22 }}
                className="absolute -left-[29px] sm:-left-[45px] top-8 w-3.5 h-3.5 rounded-full border-2 border-[#f4f1ea]"
              />

              <motion.div
                layout
                className={`rounded-3xl p-7 sm:p-10 border transition-colors duration-300 ${
                  isActive
                    ? "bg-[#0a0a0b] text-[#f4f1ea] border-[#0a0a0b] shadow-2xl"
                    : "bg-white/60 text-[#0a0a0b] border-zinc-300/90 hover:border-[#0a0a0b]"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <span
                      className={`font-mono text-xs uppercase tracking-widest ${
                        isActive ? "text-emerald-400" : "text-zinc-500"
                      }`}
                    >
                      {edu.period}
                    </span>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight">
                      {edu.degree}
                    </h3>
                    <p
                      className={`font-serif italic text-lg sm:text-xl ${
                        isActive ? "text-zinc-300" : "text-zinc-600"
                      }`}
                    >
                      {edu.institution}
                    </p>
                  </div>

                  {/* Animated Score Pill */}
                  <motion.div
                    animate={{ scale: isActive ? 1.06 : 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`px-6 py-3 rounded-2xl font-display text-2xl sm:text-3xl font-bold tracking-tight shrink-0 w-fit ${
                      isActive
                        ? "bg-emerald-400 text-zinc-950"
                        : "bg-[#0a0a0b] text-[#f4f1ea]"
                    }`}
                  >
                    {edu.score}
                  </motion.div>
                </div>

                {/* Reactive Detail Expansion on Active */}
                {isActive && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-sm sm:text-base text-zinc-400 mt-5 pt-5 border-t border-white/10 max-w-2xl"
                  >
                    {edu.details}
                  </motion.p>
                )}
              </motion.div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
