import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolio";

const TERRITORIES = [
  {
    name: "Backend Engineering",
    detail: "Node.js, Express, Spring Boot, FastAPI & high-throughput APIs.",
  },
  {
    name: "AI & Computer Vision",
    detail: "Deep Learning, RetinaFace, ArcFace, YOLO, RAG & FAISS search.",
  },
  {
    name: "Competitive Programming",
    detail: "3000+ problems solved · LeetCode Guardian 2129 · #1 Campus DSA.",
  },
  {
    name: "System Architecture",
    detail: "HLD / LLD, PostgreSQL, MySQL, MongoDB, Redis & Docker.",
  },
];

export default function LabAndSkillset() {
  return (
    <section
      id="lab"
      className="py-20 px-5 sm:px-10 max-w-[1440px] mx-auto space-y-12"
    >
      <div className="border-b border-zinc-300/80 pb-6 flex items-end justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            (TERRITORIES)
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#0a0a0b] mt-2">
            What I{" "}
            <span className="font-serif italic font-medium lowercase text-emerald-700">
              build
            </span>
          </h2>
        </div>
        <a
          href={PERSONAL_INFO.socials.leetcode}
          target="_blank"
          rel="noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#0a0a0b] hover:text-emerald-700 transition-colors"
        >
          LeetCode 2129 <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Ownitt-style Background-Fill Hover Sweep Rows */}
      <div className="divide-y divide-zinc-300/80 border-b border-zinc-300/80">
        {TERRITORIES.map((item, idx) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="relative overflow-hidden py-8 px-4 -mx-4 grid md:grid-cols-12 gap-4 items-center group cursor-pointer"
          >
            {/* Sweep Background on Hover */}
            <div className="pointer-events-none absolute inset-0 bg-[#0a0a0b] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />

            <div className="relative z-10 md:col-span-6 flex items-center gap-5">
              <span className="font-mono text-xs text-zinc-400 group-hover:text-emerald-400 transition-colors">
                0{idx + 1}
              </span>
              <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#0a0a0b] group-hover:text-[#f4f1ea] group-hover:translate-x-2 transition-all duration-300">
                {item.name}
              </h3>
            </div>

            <div className="relative z-10 md:col-span-6 flex items-center justify-between gap-4">
              <p className="text-sm sm:text-base text-zinc-600 group-hover:text-zinc-300 transition-colors">
                {item.detail}
              </p>
              <span className="hidden sm:inline-block text-emerald-600 group-hover:text-emerald-400 group-hover:rotate-90 transition-transform duration-500 text-xl">
                ✳
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
