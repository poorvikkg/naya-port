import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DSA_STATS } from "../data/portfolio";

const STATEMENT =
  "Hi, I'm Poorvik — a backend and AI/ML engineer who believes in building things that actually matter. From distributed APIs and computer vision pipelines to 3000+ algorithmic problems, I care about clarity, speed, and systems that hold up under pressure.";

function Char({ char, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {char}
    </motion.span>
  );
}

function AnimatedCounter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!isInView) return;
    const duration = 1200;
    const startTime = performance.now();
    const step = (now) => {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function DsaAndAbout() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.5"],
  });

  const chars = STATEMENT.split("");

  return (
    <section
      id="about"
      className="py-24 sm:py-32 px-5 sm:px-10 max-w-[1400px] mx-auto space-y-28"
    >
      {/* Pamidor-style Scroll Character Reveal */}
      <div ref={containerRef} className="max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-6">
          (ABOUT)
        </p>
        <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.8rem] font-medium leading-[1.22] tracking-tight text-[#0e0e10]">
          {chars.map((c, i) => {
            const start = i / chars.length;
            const end = start + 1 / chars.length;
            return (
              <Char
                key={i}
                char={c}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
        </h2>
      </div>

      {/* Editorial DSA Metrics Strip */}
      <div id="dsa" className="space-y-8">
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-zinc-400">
          <span>(COMPETITIVE PROGRAMMING &amp; DSA)</span>
          <span>{DSA_STATS.gfgRank}</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-zinc-200">
          {DSA_STATS.metrics.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="p-6 sm:p-8 border-r border-b border-zinc-200 hover:bg-zinc-50 transition-colors"
            >
              <div className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0e0e10]">
                <AnimatedCounter target={item.value} suffix={item.suffix} />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mt-3">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap gap-6 pt-1">
          {DSA_STATS.certificates.map((cert) => (
            <a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 hover:text-[#0e0e10] border-b border-zinc-300 hover:border-[#0e0e10] pb-0.5 transition-colors"
            >
              {cert.title}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
