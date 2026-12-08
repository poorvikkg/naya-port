import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { HERO_CONFIG } from "./heroConfig";
import { getParallaxOffset } from "./heroAnimations";
import HeroImage from "./HeroImage";
import "./Hero.css";

export default function Hero({ ready = true }) {
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, HERO_CONFIG.animation.parallaxSpring);
  const pointerOffsetY = useSpring(pointerY, HERO_CONFIG.animation.parallaxSpring);
  const scrollOffsetY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const y = useTransform(() => scrollOffsetY.get() + pointerOffsetY.get());

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const offset = getParallaxOffset(event, HERO_CONFIG.animation.parallaxDistance);
    pointerX.set(offset.x);
    pointerY.set(offset.y);
  };

  const resetParallax = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="cinematic-hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetParallax}
      aria-label={HERO_CONFIG.name}
    >
      <motion.div
        className="cinematic-hero__composite"
        style={{ x: reduceMotion ? 0 : x, y: reduceMotion ? 0 : y }}
        initial={{ opacity: 0, scale: 1 }}
        animate={{
          opacity: ready ? 1 : 0,
          scale: ready && !reduceMotion ? HERO_CONFIG.animation.endScale : 1,
        }}
        transition={{
          opacity: { duration: reduceMotion ? 0.01 : HERO_CONFIG.animation.fadeDuration },
          scale: reduceMotion
            ? { duration: 0.01 }
              : {
                  duration: HERO_CONFIG.animation.zoomDuration,
                  delay: ready ? HERO_CONFIG.animation.fadeDuration : 0,
                  ease: [0.18, 0.65, 0.25, 1],
                },
        }}
        aria-hidden="true"
      >
        <HeroImage
          className="block h-full w-full"
          imageClassName="block h-full w-full"
          fetchPriority="high"
        />
      </motion.div>
    </section>
  );
}
