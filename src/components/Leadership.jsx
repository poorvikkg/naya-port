import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import "./Leadership.css";

const PUBLIC_PATH = import.meta.env.BASE_URL;

const LEADERSHIP_ONLY = [
  {
    num: "01",
    role: "Founding President",
    org: "Nucleus SJEC — College Technical Club",
    impact: "Organized coding events and built a strong developer community on campus.",
    photos: [`${PUBLIC_PATH}images/s2.jpeg`],
  },
  {
    num: "02",
    role: "Campus Representative",
    org: "GeeksforGeeks",
    impact: "Conducted technical seminars and promoted DSA culture across the student body.",
    photos: [`${PUBLIC_PATH}images/s1.jpeg`],
  },
];

function LeadershipCard({ item, idx, scrollYProgress }) {
  const [manualFlip, setManualFlip] = useState(false);
  const reduceMotion = useReducedMotion();
  const rotateY = useTransform(
    scrollYProgress,
    [0.34, 0.66],
    manualFlip ? [180, 180] : [0, 180]
  );
  const smoothRotateY = useSpring(rotateY, {
    stiffness: 110,
    damping: 28,
    mass: 0.65,
  });

  return (
    <motion.article
      initial={{ opacity: 0, x: idx === 0 ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="leadership-card group"
    >
      <button
        type="button"
        className="leadership-card__flip"
        aria-label={`Flip ${item.role} card`}
        aria-pressed={manualFlip}
        onClick={() => setManualFlip((flipped) => !flipped)}
      >
        <motion.span
          style={{ rotateY: reduceMotion ? 0 : smoothRotateY, transformStyle: "preserve-3d" }}
          className="leadership-card__inner"
        >
          <span className="leadership-card__face leadership-card__front rounded-3xl p-8 sm:p-12 border border-current/15 bg-black/10 backdrop-blur-sm">
            <span className="flex items-center justify-between font-mono text-xs uppercase tracking-widest opacity-60">
              <span>{item.num} / LEADERSHIP</span>
            </span>

            <span className="leadership-card__copy">
              <span className="block font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
                {item.role}
              </span>
              <span className="block font-serif italic text-xl sm:text-2xl opacity-85 mt-3">
                {item.org}
              </span>
              <span className="block text-sm sm:text-base opacity-70 leading-relaxed pt-2">
                {item.impact}
              </span>
            </span>
          </span>

          <span className="leadership-card__face leadership-card__back rounded-3xl overflow-hidden border border-current/15 bg-black">
            {item.photos.length > 1 ? (
              <span className="leadership-card__photo-pair">
                {item.photos.map((src) => (
                  <img key={src} src={src} alt="" loading="lazy" decoding="async" />
                ))}
              </span>
            ) : (
              <img
                className="leadership-card__single-photo"
                src={item.photos[0]}
                alt=""
                loading="lazy"
                decoding="async"
              />
            )}
          </span>
        </motion.span>
      </button>

    </motion.article>
  );
}

export default function Leadership() {
  const sectionRef = useRef(null);
  const flipSectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress: flipProgress } = useScroll({
    target: flipSectionRef,
    offset: ["start start", "end end"],
  });

  const backgroundColor = useTransform(
    scrollYProgress,
    [0.1, 0.4, 0.7, 0.95],
    ["#f4f1ea", "#064e3b", "#0a0a0b", "#f4f1ea"]
  );
  const textColor = useTransform(
    scrollYProgress,
    [0.1, 0.35, 0.75, 0.95],
    ["#0a0a0b", "#f4f1ea", "#f4f1ea", "#0a0a0b"]
  );

  return (
    <motion.section
      id="leadership"
      ref={sectionRef}
      style={{ backgroundColor, color: textColor }}
      className="py-20 sm:py-28 px-5 sm:px-10 transition-colors"
    >
      <div className="max-w-[1440px] mx-auto space-y-12">
        <div className="border-b border-current/15 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] opacity-60">
              (LEADERSHIP)
            </p>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tight leading-[0.92] mt-2">
              Leading from{" "}
              <span className="font-serif italic font-medium lowercase text-emerald-400">
                the front.
              </span>
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest opacity-50">
            01 — 02
          </span>
        </div>

        <div ref={flipSectionRef} className="relative h-[400vh]">
          <div className="sticky top-0 flex h-screen items-center">
            <div className="grid w-full md:grid-cols-2 gap-8">
              {LEADERSHIP_ONLY.map((item, idx) => (
                <LeadershipCard
                  key={item.num}
                  item={item}
                  idx={idx}
                  scrollYProgress={flipProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
