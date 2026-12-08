import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { LEADERSHIP_AWARDS, SKILL_CATEGORIES } from "../data/portfolio";

const MARQUEE_ITEMS = [
  "NODE.JS",
  "EXPRESS",
  "SPRING BOOT",
  "FASTAPI",
  "C++",
  "PYTHON",
  "JAVA",
  "REACT",
  "NEXT.JS",
  "POSTGRESQL",
  "REDIS",
  "FAISS",
  "DOCKER",
  "COMPUTER VISION",
  "RAG",
];

export default function SkillsAndLeadership() {
  return (
    <section id="skills" className="py-24 space-y-28 overflow-hidden">
      {/* Bold Editorial Marquee */}
      <div className="border-y border-zinc-200 py-6 overflow-hidden bg-white">
        <div className="animate-marquee flex items-center gap-12">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-200 hover:text-[#0e0e10] transition-colors whitespace-nowrap"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Skills Grid */}
      <div className="px-5 sm:px-10 max-w-[1400px] mx-auto space-y-10">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
          (ENGINEERING STACK)
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-200">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="p-6 sm:p-8 border-r border-b border-zinc-200 space-y-4 hover:bg-zinc-50 transition-colors"
            >
              <h3 className="font-display text-lg font-semibold text-[#0e0e10]">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-full text-xs font-mono bg-zinc-100 text-zinc-700 hover:bg-[#0e0e10] hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Leadership & Awards */}
      <div id="awards" className="px-5 sm:px-10 max-w-[1400px] mx-auto space-y-8">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
          (RECOGNITION &amp; LEADERSHIP)
        </p>

        <div className="divide-y divide-zinc-200 border-y border-zinc-200">
          {LEADERSHIP_AWARDS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="py-5 flex items-center justify-between gap-4 group hover:px-2 transition-all"
            >
              <div className="flex items-center gap-6">
                <span className="font-mono text-xs text-zinc-400">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-base sm:text-xl font-medium text-[#0e0e10]">
                  {item.title}
                </h3>
              </div>
              {item.verify && (
                <a
                  href={item.verify}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs uppercase text-zinc-500 hover:text-[#0e0e10] shrink-0 transition-colors"
                >
                  Verify <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
