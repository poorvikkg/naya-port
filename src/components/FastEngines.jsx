import { useEffect, useRef, useState } from "react";
import { animate as animateValue, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolio";
import "./FastEngines.css";

const DSA_CARDS = [
  {
    num: "01",
    stat: "2,000",
    title: "Global Rank",
    sub: "Competitive programming",
    accent: "bg-white text-[#0a0a0b] border-zinc-900/10",
    statColor: "text-emerald-700",
  },
  {
    num: "02",
    stat: "GUARDIAN",
    title: "LeetCode Guardian",
    sub: "LeetCode",
    accent: "bg-white text-[#0a0a0b] border-zinc-900/10",
    statColor: "text-emerald-700",
    url: PERSONAL_INFO.socials.leetcode,
    hasCurve: true,
  },
  {
    num: "03",
    stat: "3,000+",
    title: "Problems Solved",
    sub: "Across coding platforms",
    accent: "bg-white text-[#0a0a0b] border-zinc-900/10",
    statColor: "text-emerald-700",
  },
  {
    num: "04",
    stat: "1ST",
    title: "National CP Contest",
    sub: "First place",
    accent: "bg-white text-[#0a0a0b] border-zinc-900/10",
    statColor: "text-emerald-700",
  },
  {
    num: "05",
    stat: "#1",
    title: "GFG Institute Rank",
    sub: "GeeksforGeeks",
    accent: "bg-white text-[#0a0a0b] border-zinc-900/10",
    statColor: "text-emerald-700",
    url: PERSONAL_INFO.socials.gfg,
  },
];

const dsaTextGroup = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.06 } },
};

const dsaTextItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

function AnimatedStat({ value, active }) {
  const match = value.match(/^([^0-9]*)([\d,]+)(.*)$/);
  const target = match ? Number(match[2].replaceAll(",", "")) : null;
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active || target === null) {
      if (target !== null) setCount(0);
      return undefined;
    }

    const controls = animateValue(0, target, {
      duration: 0.9,
      ease: "easeOut",
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [active, target]);

  if (target === null) return value;
  return `${match[1]}${count.toLocaleString("en-US")}${match[3]}`;
}

function DsaSlide({ card, index, activeIndex, scrollYProgress }) {
  const isActive = activeIndex === index;
  const phase = useTransform(scrollYProgress, (progress) => progress * 5 - index);
  const rotateY = useTransform(phase, (value) =>
    value < 0 ? -Math.min(-value, 1) * 8 : Math.min(value, 1) * 12
  );
  const opacity = useTransform(phase, (value) => 1 - Math.min(Math.abs(value), 1) * 0.24);
  const contentX = useTransform(phase, (value) =>
    value < 0 ? Math.min(-value, 1) * 28 : -Math.min(value, 1) * 36
  );

  return (
    <motion.div
      className="relative flex h-screen w-[16.666667%] shrink-0 items-center px-5 sm:px-10"
      style={{ rotateY, opacity, transformStyle: "preserve-3d" }}
      aria-hidden={!isActive}
    >
      <motion.div
        className="relative z-10 mx-auto w-full max-w-[1440px]"
        style={{ x: contentX }}
        variants={dsaTextGroup}
        initial="hidden"
        animate={isActive ? "visible" : "hidden"}
      >
        {card ? (
          <article className={`relative mx-auto flex min-h-[50vh] w-full max-w-5xl flex-col overflow-hidden rounded-[2.5rem] border p-6 shadow-2xl sm:min-h-[54vh] sm:p-10 lg:p-12 ${card.accent}`}>
            <div className="pointer-events-none absolute -right-12 -top-12 size-64 rounded-full bg-zinc-200/60 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-16 -right-4 select-none font-display text-[16rem] font-bold leading-none text-zinc-900/[0.035] sm:text-[22rem]" aria-hidden="true">
              {card.num}
            </div>
            <div className="relative z-10 flex items-center justify-between font-mono text-xs uppercase tracking-widest opacity-70">
              <motion.span variants={dsaTextItem}>DSA · {card.num} / 05</motion.span>
              {card.url && (
                <motion.a
                  variants={dsaTextItem}
                  href={card.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-zinc-900/15 p-2 transition-colors hover:bg-[#0a0a0b] hover:text-white"
                  aria-label={card.title}
                  tabIndex={isActive ? 0 : -1}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </motion.a>
              )}
            </div>

            {card.hasCurve && (
              <svg viewBox="0 0 260 64" className="pointer-events-none absolute bottom-[38%] left-8 z-0 h-14 w-44 overflow-visible opacity-35 sm:left-12 sm:w-64" aria-hidden="true">
                <path d="M 4 56 C 48 52, 72 38, 112 40 C 150 42, 178 18, 254 8" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
                <circle cx="254" cy="8" r="4.5" fill="#34d399" />
              </svg>
            )}

            <div className="relative z-10 flex flex-1 flex-col justify-center gap-8 py-10 sm:grid sm:grid-cols-[1.15fr_0.85fr] sm:items-center sm:gap-10 sm:py-12">
              <motion.p variants={dsaTextItem} className={`whitespace-nowrap font-display font-bold leading-[0.88] tracking-tight ${card.statColor} ${card.stat === "GUARDIAN" ? "text-[clamp(3.5rem,8vw,7.5rem)]" : "text-[clamp(4.5rem,12vw,10rem)]"}`}>
                <AnimatedStat value={card.stat} active={isActive} />
              </motion.p>
              <div className="space-y-3 border-t border-zinc-900/10 pt-6 sm:space-y-4 sm:border-l sm:border-t-0 sm:py-2 sm:pl-10">
                <motion.h2 variants={dsaTextItem} className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
                  {card.title}
                </motion.h2>
                <motion.p variants={dsaTextItem} className="font-mono text-xs opacity-75 sm:text-sm">
                  {card.sub}
                </motion.p>
              </div>
            </div>
          </article>
        ) : (
          <div className="relative flex min-h-[62vh] flex-col justify-center py-12 sm:min-h-[66vh]">
            <div className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 font-display text-[28rem] font-bold leading-none text-emerald-900/[0.04] lg:block" aria-hidden="true">DSA</div>
            <motion.p variants={dsaTextItem} className="mb-7 font-mono text-xs uppercase tracking-[0.24em] text-emerald-800">
              (01 · DSA)
            </motion.p>
            <motion.h1 variants={dsaTextItem} className="relative z-10 max-w-6xl font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight text-[#0a0a0b] sm:text-7xl lg:text-8xl">
              THE ART OF PROBLEM{" "}
              <span className="font-serif font-medium lowercase italic text-emerald-700">solving.</span>
            </motion.h1>
            <motion.p variants={dsaTextItem} className="mt-7 font-mono text-sm font-medium tracking-normal text-emerald-800 sm:text-base">
              (C++)
            </motion.p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function DsaHorizontalTrack() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const trackX = useTransform(scrollYProgress, [0, 1], ["0%", "-83.333333%"]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setActiveIndex(Math.min(5, Math.round(progress * 5)));
  });

  return (
    <div ref={targetRef} className="relative h-[520vh] sm:h-[600vh]" data-cursor="scroll">
      <div className="sticky top-0 h-screen overflow-hidden [perspective:1400px]">
        <motion.div className="flex h-full w-[600%]" style={{ x: trackX }}>
          <DsaSlide index={0} activeIndex={activeIndex} scrollYProgress={scrollYProgress} />
          {DSA_CARDS.map((card, idx) => (
            <DsaSlide
              key={card.num}
              card={card}
              index={idx + 1}
              activeIndex={activeIndex}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </motion.div>
        <div className="absolute bottom-6 right-5 z-20 flex items-center gap-2 rounded-full border border-black/10 bg-[#d1fae5]/85 px-4 py-2 font-mono text-xs tracking-[0.18em] text-[#0a0a0b] backdrop-blur sm:bottom-8 sm:right-10">
          <span>{String(activeIndex + 1).padStart(2, "0")}</span>
          <span className="text-emerald-800/50">/</span>
          <span className="text-emerald-800/70">06</span>
        </div>
      </div>
    </div>
  );
}

function SlideSection({ label, title, italicWord, cards }) {
  return (
    <div className="fast-section-with-midline relative py-14 px-5 sm:px-10 max-w-[1440px] mx-auto space-y-10 overflow-hidden">
      <div className="fast-section-midline" aria-hidden="true" />
      <div className="relative z-10 border-b border-zinc-900/15 pb-6">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-800">
          {label}
        </p>
        <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#0a0a0b] mt-2">
          {title}{" "}
          <span className="font-serif italic font-medium lowercase text-emerald-700">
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
    <div ref={flipRef} className="relative -mt-[20vh] h-[220vh] sm:h-[260vh]" data-cursor="scroll">
      <div className="sticky top-0 relative h-screen flex flex-col justify-center px-5 sm:px-10 max-w-[1440px] mx-auto">
        <div className="relative z-10 border-b border-zinc-900/15 pb-6 mb-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-800">
              (02 · SYSTEM DESIGN)
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#0a0a0b] mt-2">
              LLD{" "}
              <span className="font-serif italic font-medium lowercase text-emerald-700">
                to
              </span>{" "}
              HLD.
            </h2>
          </div>
        </div>

        {/* Single Centered Scroll-Flipping Card (Front: LLD, Back: HLD) */}
        <div
          style={{ perspective: "1400px" }}
          className="relative z-10 w-full max-w-5xl mx-auto h-[48vh] min-h-[340px] max-h-[480px]"
        >
          <motion.div
            style={{ rotateY, scale, transformStyle: "preserve-3d" }}
            className="relative w-full h-full"
          >
            {/* FRONT FACE: LOW-LEVEL DESIGN */}
            <div
              style={{ backfaceVisibility: "hidden" }}
              className="absolute inset-0 rounded-[2.5rem] bg-white border border-zinc-900/10 p-6 sm:p-10 lg:p-12 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-emerald-800">
                <span>FRONT · 01</span>
                <span className="font-display text-right text-sm font-bold tracking-wide text-[#0a0a0b] sm:text-xl">
                  LOW-LEVEL DESIGN
                </span>
              </div>

              <div className="grid flex-1 content-center gap-6 border-t border-zinc-900/10 pt-6 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-10 md:pt-8">
                <h3 className="font-display text-5xl font-bold uppercase leading-[0.9] tracking-tight text-emerald-700 sm:text-7xl lg:text-8xl">
                  Certified LLD
                </h3>
                <p className="font-serif text-lg italic text-zinc-600 md:border-l md:border-zinc-900/10 md:py-2 md:pl-8 sm:text-xl lg:text-2xl">
                  Design Patterns · SOLID · Clean Modular Code
                </p>
              </div>

            </div>

            {/* BACK FACE: HIGH-LEVEL DESIGN */}
            <div
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              className="absolute inset-0 rounded-[2.5rem] bg-white border border-zinc-900/10 p-6 sm:p-10 lg:p-12 flex flex-col shadow-2xl text-[#0a0a0b]"
            >
              <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-emerald-800">
                <span>BACK · 02</span>
                <span className="font-display text-right text-sm font-bold tracking-wide text-[#0a0a0b] sm:text-xl">
                  HIGH-LEVEL DESIGN
                </span>
              </div>

              <div className="grid flex-1 content-center gap-6 border-t border-zinc-900/10 pt-6 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-10 md:pt-8">
                <h3 className="font-display text-4xl font-bold uppercase leading-[0.92] tracking-tight text-emerald-700 sm:text-6xl lg:text-7xl">
                  3 Real-World Systems
                </h3>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-600 md:border-l md:border-zinc-900/10 md:py-2 md:pl-8">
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
      className="bg-[#d1fae5] text-[#0a0a0b] rounded-[2.5rem] sm:rounded-[3.5rem] my-6 py-12 sm:py-16"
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
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tight leading-[0.92] text-[#0a0a0b]">
            TECH{" "}
            <span className="font-serif italic font-medium lowercase text-emerald-700">
              samachar.
            </span>
          </h2>
          <motion.div
            className="mt-8 h-px w-full max-w-[34rem] origin-left bg-gradient-to-r from-emerald-700/70 via-zinc-900/20 to-transparent"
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
            color: "bg-[#12382b] hover:bg-[#18543d]",
          },
          {
            title: "Java",
            color: "bg-[#202b29] hover:bg-[#30433d]",
          },
        ]}
      />
    </section>
  );
}
