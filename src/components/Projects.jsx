import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/portfolio";

const CASE_ACCENT = "bg-[#0a0a0b] text-[#f4f1ea]";

function StickyCaseCard({ project, idx, total }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0.4, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0.7, 1], [1, 0.75]);

  return (
    <div
      ref={cardRef}
      className="relative md:sticky"
      style={{ top: `${72 + idx * 10}px`, zIndex: idx + 1 }}
    >
      <motion.article
        style={{ scale, opacity }}
        className={`group relative min-h-[420px] overflow-hidden rounded-3xl p-6 sm:min-h-[460px] sm:p-12 grid lg:grid-cols-12 gap-6 sm:gap-8 items-center shadow-2xl border border-emerald-300/15 ${CASE_ACCENT}`}
      >
        <div className="pointer-events-none absolute -right-10 -top-16 size-64 rounded-full bg-emerald-400/10 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-16 right-8 select-none font-display text-[18rem] font-bold leading-none text-white/[0.035]" aria-hidden="true">
          {String(idx + 1).padStart(2, "0")}
        </div>

        <div className="relative z-10 min-w-0 lg:col-span-8 space-y-4 sm:space-y-5">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-emerald-200/70">
            <span>0{idx + 1} / 0{total}</span>
            <span className="text-emerald-400">·</span>
            <span>{project.category}</span>
          </div>

          <h3 className="break-words font-display text-3xl sm:text-6xl font-bold uppercase leading-[0.98] tracking-tight group-hover:translate-x-2 transition-transform duration-300">
            {project.title}
          </h3>

          <p className="text-sm sm:text-base opacity-80 max-w-xl leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full border border-white/20 font-mono text-[11px] opacity-85"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 font-mono text-xs uppercase tracking-wider hover:bg-white hover:text-[#0a0a0b] transition-colors"
            >
              Code <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 text-zinc-950 font-mono text-xs font-semibold uppercase tracking-wider hover:bg-emerald-400 transition-colors"
            >
              View Live <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-16 sm:py-20 px-5 sm:px-10 max-w-[1440px] mx-auto space-y-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-300/80 pb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            (THE PROJECTS)
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#0a0a0b] mt-2">
            Become the{" "}
            <span className="font-serif italic font-medium lowercase text-emerald-700">
              obvious
            </span>{" "}
            choice.
          </h2>
        </div>
        <span className="font-mono text-xs text-zinc-500">01 — 0{PROJECTS.length}</span>
      </div>

      {/* Sticky Stacking Case Deck */}
      <div className="pb-16">
        {PROJECTS.map((project, idx) => (
          <div key={project.title} className="relative pb-6 md:h-[100vh] md:pb-0">
            <StickyCaseCard
              project={project}
              idx={idx}
              total={PROJECTS.length}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
