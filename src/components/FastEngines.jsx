import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolio";
import "./FastEngines.css";

const DSA_CARDS = [
  {
    num: "01",
    stat: "2,000",
    title: "Global Rank",
    sub: "Competitive programming",
    accent: "bg-zinc-900 text-white border-white/15",
    statColor: "text-emerald-400",
  },
  {
    num: "02",
    stat: "GUARDIAN",
    title: "LeetCode Guardian",
    sub: "LeetCode",
    accent: "bg-emerald-950 text-emerald-50 border-emerald-500/30",
    statColor: "text-emerald-300",
    url: PERSONAL_INFO.socials.leetcode,
    hasCurve: true,
  },
  {
    num: "03",
    stat: "4,000+",
    title: "Problems Solved",
    sub: "Across coding platforms",
    accent: "bg-zinc-900 text-white border-white/15",
    statColor: "text-amber-400",
  },
  {
    num: "04",
    stat: "1ST",
    title: "National CP Contest",
    sub: "First place",
    accent: "bg-indigo-950 text-indigo-50 border-indigo-400/30",
    statColor: "text-indigo-300",
  },
  {
    num: "05",
    stat: "#1",
    title: "GFG Institute Rank",
    sub: "GeeksforGeeks",
    accent: "bg-zinc-900 text-white border-white/15",
    statColor: "text-cyan-400",
    url: PERSONAL_INFO.socials.gfg,
  },
];

function DeckCard({ card, idx, total, scrollYProgress }) {
  const step = 1 / (total - 1);
  const start = Math.max(0, (idx - 1) * step);
  const end = idx * step;
  const arriveEnd = Math.min(1, start + step * 0.3);

  const fromX = idx % 2 === 1 ? "125vw" : "-125vw";
  const x = useTransform(
    scrollYProgress,
    idx === 0 ? [0, 1] : [start, arriveEnd],
    idx === 0 ? ["0vw", "0vw"] : [fromX, "0vw"]
  );

  const restingRotate = (idx % 2 === 0 ? -1 : 1) * ((idx % 3) + 1) * 1.2;
  const rotate = useTransform(
    scrollYProgress,
    idx === 0 ? [0, 1] : [start, arriveEnd],
    idx === 0 ? [0, -2] : [idx % 2 === 1 ? 16 : -16, restingRotate]
  );

  const scale = useTransform(
    scrollYProgress,
    [end, Math.min(1, end + step * 0.3)],
    [1, 0.94]
  );

  const opacity = useTransform(
    scrollYProgress,
    idx === 0 ? [0, 1] : [start, arriveEnd],
    idx === 0 ? [1, 1] : [0, 1]
  );

  return (
    <motion.article
      style={{
        x,
        rotate,
        scale: idx === total - 1 ? 1 : scale,
        opacity,
        zIndex: idx + 1,
      }}
      className={`absolute inset-0 rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-2xl border ${card.accent}`}
    >
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest opacity-65">
        <span>{card.num} / 0{total}</span>
        {card.url && (
          <a
            href={card.url}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full border border-white/20 hover:bg-white hover:text-[#0a0a0b] transition-colors"
            aria-label={card.title}
          >
            <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
      </div>

      {card.hasCurve && (
        <svg viewBox="0 0 260 64" className="w-full h-14 overflow-visible my-1">
          <path
            d="M 4 56 C 48 52, 72 38, 112 40 C 150 42, 178 18, 254 8"
            fill="none"
            stroke="#34d399"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="254" cy="8" r="4.5" fill="#34d399" />
        </svg>
      )}

      <div className="space-y-2">
        <div className={`font-display text-5xl sm:text-6xl font-bold tracking-tight ${card.statColor}`}>
          {card.stat}
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight">
          {card.title}
        </h3>
        <p className="font-mono text-xs opacity-75">{card.sub}</p>
      </div>
    </motion.article>
  );
}

function DsaHorizontalTrack() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={targetRef} className="relative h-[560vh]">
      <div className="fast-section-bridge-line" aria-hidden="true" />
      <div className="sticky top-0 z-10 h-screen flex items-center overflow-hidden px-5 sm:px-10">
        <div className="relative z-10 max-w-[1440px] w-full mx-auto grid lg:grid-cols-12 gap-12 items-center -translate-y-24 sm:-translate-y-32">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              (01 · DSA)
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white leading-[0.95]">
              THE ART OF PROBLEM{" "}
              <span className="font-serif italic font-medium lowercase text-emerald-400">
                solving.
              </span>
              <span className="font-mono text-sm sm:text-base font-medium tracking-normal text-emerald-300">
                {" "}(C++)
              </span>
            </h2>
          </div>

          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="relative w-[84vw] max-w-[440px] h-[360px] sm:h-[420px]">
              {DSA_CARDS.map((card, idx) => (
                <DeckCard
                  key={card.num}
                  card={card}
                  idx={idx}
                  total={DSA_CARDS.length}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideSection({ label, title, italicWord, cards }) {
  return (
    <div className="fast-section-with-midline relative py-14 px-5 sm:px-10 max-w-[1440px] mx-auto space-y-10 overflow-hidden">
      <div className="fast-section-midline" aria-hidden="true" />
      <div className="relative z-10 border-b border-white/10 pb-6">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          {label}
        </p>
        <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white mt-2">
          {title}{" "}
          <span className="font-serif italic font-medium lowercase text-emerald-400">
            {italicWord}
          </span>
        </h2>
      </div>

      <div className="relative z-10 grid md:grid-cols-2 gap-6">
        {cards.map((card, idx) => (
          <motion.article
            key={card.title}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -80 : 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5, scale: 1.01 }}
            className={`min-h-[280px] sm:min-h-[340px] rounded-3xl ${card.color} text-white p-8 sm:p-10 flex items-center justify-center border border-white/15 shadow-xl transition-colors`}
          >
            <h3 className="font-display text-7xl sm:text-8xl lg:text-9xl font-bold uppercase tracking-tight">
              {card.title}
            </h3>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

function SystemDesignFlipCards() {
  const flipRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: flipRef,
    offset: ["start start", "end end"],
  });

  const rotateY = useTransform(
    scrollYProgress,
    [0.03, 0.38, 0.62, 0.97],
    [0, 0, 180, 180]
  );
  const scale = useTransform(scrollYProgress, [0.38, 0.5, 0.62], [1, 1.035, 1]);

  return (
    <div ref={flipRef} className="relative -mt-[20vh] h-[340vh]">
      <div className="sticky top-0 relative h-screen flex flex-col justify-center px-5 sm:px-10 max-w-[1440px] mx-auto">
        <div className="relative z-10 border-b border-white/10 pb-6 mb-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              (02 · SYSTEM DESIGN)
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white mt-2">
              LLD{" "}
              <span className="font-serif italic font-medium lowercase text-emerald-400">
                to
              </span>{" "}
              HLD.
            </h2>
          </div>
        </div>

        {/* Single Centered Scroll-Flipping Card (Front: LLD, Back: HLD) */}
        <div
          style={{ perspective: "1400px" }}
          className="relative z-10 w-full max-w-3xl mx-auto h-[340px] sm:h-[380px]"
        >
          <motion.div
            style={{ rotateY, scale, transformStyle: "preserve-3d" }}
            className="relative w-full h-full"
          >
            {/* FRONT FACE: LOW-LEVEL DESIGN */}
            <div
              style={{ backfaceVisibility: "hidden" }}
              className="absolute inset-0 rounded-3xl bg-zinc-900 border border-emerald-400/35 p-8 sm:p-12 flex flex-col justify-between shadow-2xl"
            >
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-emerald-400">
                <span>FRONT · 01</span>
                <span className="font-display text-lg sm:text-xl font-bold tracking-wide text-white">
                  LOW-LEVEL DESIGN
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white">
                  Certified LLD
                </h3>
                <p className="font-serif italic text-xl sm:text-2xl text-zinc-300">
                  Design Patterns · SOLID · Clean Modular Code
                </p>
              </div>

            </div>

            {/* BACK FACE: HIGH-LEVEL DESIGN */}
            <div
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              className="absolute inset-0 rounded-3xl bg-emerald-950 border border-emerald-400/50 p-8 sm:p-12 flex flex-col justify-between shadow-2xl text-emerald-50"
            >
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-emerald-300">
                <span>BACK · 02</span>
                <span className="font-display text-lg sm:text-xl font-bold tracking-wide text-emerald-50">
                  HIGH-LEVEL DESIGN
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight">
                  3 Real-World Systems
                </h3>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-emerald-300/80">
                  (Freelancing)
                </p>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function FastEngines() {
  return (
    <section
      id="engines"
      className="bg-[#0b0d13] text-white rounded-[2.5rem] sm:rounded-[3.5rem] my-6 py-12 sm:py-16"
    >
      {/* TECH SAMACHAR Opener Heading */}
      <div className="px-5 sm:px-10 max-w-[1440px] mx-auto pb-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3"
        >
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tight leading-[0.92]">
            TECH{" "}
            <span className="font-serif italic font-medium lowercase text-emerald-400">
              samachar.
            </span>
          </h2>
          <motion.div
            className="mt-8 h-px w-full max-w-[34rem] origin-left bg-gradient-to-r from-emerald-400/90 via-white/25 to-transparent"
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          />
        </motion.div>
      </div>

      {/* 01: DSA Card Deck */}
      <DsaHorizontalTrack />

      {/* 02: System Design Flipping Cards */}
      <SystemDesignFlipCards />

      {/* 03: Rust & Java Dev */}
      <SlideSection
        label="(03 · RUST & JAVA)"
        title="What I build"
        italicWord="with."
        cards={[
          {
            title: "Rust",
            color: "bg-[#9a3412] hover:bg-[#b45309]",
          },
          {
            title: "Java",
            color: "bg-[#1e3a8a] hover:bg-[#1d4ed8]",
          },
        ]}
      />
    </section>
  );
}
