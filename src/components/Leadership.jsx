import { useRef, useState } from "react";
import { ArrowUpRight, RotateCw } from "lucide-react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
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
  const [manualOverride, setManualOverride] = useState(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const reduceMotion = useReducedMotion();
  const scrollRotation = useTransform(
    scrollYProgress,
    idx === 0 ? [0.18, 0.42] : [0.48, 0.72],
    [0, 180]
  );
  const selectedRotation = useTransform(
    scrollRotation,
    [0, 180],
    manualOverride === null ? [0, 180] : manualOverride ? [180, 180] : [0, 0]
  );
  useMotionValueEvent(selectedRotation, "change", (rotation) => {
    const nextIsFlipped = rotation >= 90;
    setIsFlipped((current) => current === nextIsFlipped ? current : nextIsFlipped);
  });
  const smoothRotation = useSpring(selectedRotation, {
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
        aria-label={`${isFlipped ? "Show details for" : "Show photos for"} ${item.role}`}
        aria-pressed={isFlipped}
        onClick={() => {
          const currentlyFlipped = selectedRotation.get() >= 90;
          setManualOverride(manualOverride === null ? !currentlyFlipped : !manualOverride);
        }}
      >
        <motion.span
          style={{
            rotateY: reduceMotion ? selectedRotation : smoothRotation,
            transformStyle: "preserve-3d",
          }}
          className="leadership-card__inner"
        >
          <span className="leadership-card__face leadership-card__front rounded-[2rem] p-7 sm:p-10 border border-zinc-900/10 bg-white shadow-xl">
            <span className="flex items-center justify-between font-mono text-xs uppercase tracking-widest opacity-60">
              <span className="text-emerald-800">{item.num} / LEADERSHIP</span>
              <span className="text-zinc-500">(FIELD NOTES)</span>
            </span>

            <span className="leadership-card__copy">
              <span className="block font-display text-3xl sm:text-5xl font-bold uppercase leading-[0.96] tracking-tight text-[#0a0a0b]">
                {item.role}
              </span>
              <span className="block font-serif italic text-xl sm:text-2xl text-emerald-800 mt-3">
                {item.org}
              </span>
              <span className="block text-sm sm:text-base text-zinc-600 leading-relaxed pt-3">
                {item.impact}
              </span>
            </span>
            <span className="flex items-center gap-2 border-t border-zinc-900/10 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              <RotateCw className="h-3.5 w-3.5 text-emerald-700" /> Click to view moments
            </span>
          </span>

          <span className="leadership-card__face leadership-card__back rounded-[2rem] overflow-hidden border border-zinc-900/10 bg-white shadow-xl">
            {item.photos.length > 1 ? (
              <span className="leadership-card__photo-pair">
                {item.photos.map((src) => (
                  <img key={src} src={src} alt={`${item.role} at ${item.org}`} loading="lazy" decoding="async" />
                ))}
              </span>
            ) : (
              <img
                className="leadership-card__single-photo"
                src={item.photos[0]}
                alt={`${item.role} at ${item.org}`}
                loading="lazy"
                decoding="async"
              />
            )}
            <span className="absolute inset-x-2 bottom-2 flex items-center justify-between rounded-2xl bg-black/65 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-sm">
              <span>{item.num} / MOMENTS</span>
              <span className="flex items-center gap-1.5">Back to details <ArrowUpRight className="h-3 w-3" /></span>
            </span>
          </span>
        </motion.span>
      </button>

    </motion.article>
  );
}

export default function Leadership() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  return (
    <section
      id="leadership"
      ref={sectionRef}
      className="bg-[#f4f1ea] text-[#0a0a0b] py-20 sm:py-28 px-5 sm:px-10"
    >
      <div className="max-w-[1440px] mx-auto space-y-12">
        <div className="border-b border-zinc-900/15 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-zinc-500">
              (LEADERSHIP)
            </p>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tight leading-[0.92] mt-2">
              Leading from{" "}
              <span className="font-serif italic font-medium lowercase text-emerald-700">
                the front.
              </span>
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            01 — 02
          </span>
        </div>

        <div className="grid w-full gap-6 lg:grid-cols-2 lg:gap-8">
          {LEADERSHIP_ONLY.map((item, idx) => (
            <LeadershipCard
              key={item.num}
              item={item}
              idx={idx}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
