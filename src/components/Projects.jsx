import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/portfolio";

const CASE_ACCENTS = [
  "bg-[#0a0a0b] text-[#f4f1ea]",
  "bg-emerald-950 text-emerald-50",
  "bg-zinc-900 text-white",
  "bg-indigo-950 text-indigo-50",
  "bg-[#141416] text-[#f4f1ea]",
  "bg-stone-900 text-stone-50",
];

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
      className="sticky"
      style={{ top: `${92 + idx * 14}px`, zIndex: idx + 1 }}
    >
      <motion.article
        style={{ scale, opacity }}
        className={`group rounded-3xl p-7 sm:p-12 grid lg:grid-cols-12 gap-8 items-center shadow-2xl border border-white/10 ${
          CASE_ACCENTS[idx % CASE_ACCENTS.length]
        }`}
      >
        <div className="lg:col-span-8 space-y-5">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest opacity-60">
            <span>0{idx + 1} / 0{total}</span>
            <span>·</span>
            <span>{project.category}</span>
          </div>

          <h3 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight group-hover:translate-x-2 transition-transform duration-300">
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

        <div className="lg:col-span-4 flex lg:justify-end items-center gap-4">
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
          <div key={project.title} className="relative h-[130vh] sm:h-[115vh]">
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
