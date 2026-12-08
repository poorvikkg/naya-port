import { useEffect, useRef, useState } from "react";
import { HERO_CONFIG } from "./heroConfig";
import HeroImage from "./HeroImage";

export default function IntroLoader({ onComplete }) {
  const loaderRef = useRef(null);
  const slotRef = useRef(null);
  const expandDuration = HERO_CONFIG.animation.loaderExpandDuration;
  const heroFadeDuration = HERO_CONFIG.animation.fadeDuration * 1000;
  const loaderEase = HERO_CONFIG.animation.loaderEase;
  const [nameWritten, setNameWritten] = useState(false);
  const [nameSplit, setNameSplit] = useState(false);
  const [imageReady, setImageReady] = useState(false);
  const [expanding, setExpanding] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [revealFrame, setRevealFrame] = useState(null);
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    const writeTimer = setTimeout(() => setNameWritten(true), 100);
    const splitTimer = setTimeout(() => setNameSplit(true), 1100);
    const imageTimer = setTimeout(() => setImageReady(true), 1250);
    const exitDelay = 2600;
    const expandTimer = setTimeout(() => {
      const rect = slotRef.current?.getBoundingClientRect();
      const viewport = loaderRef.current?.getBoundingClientRect();
      if (rect && viewport) {
        setRevealFrame({
          width: rect.width,
          height: rect.height,
          scale: Math.max(
            viewport.width / rect.width,
            viewport.height / rect.height
          ),
        });
        setExpanding(true);
        window.requestAnimationFrame(() => setExpanded(true));
      }
    }, exitDelay);
    const finishTimer = setTimeout(() => {
      setExiting(true);
      onComplete?.();
    }, exitDelay + expandDuration);
    const unmountTimer = setTimeout(
      () => setUnmounted(true),
      exitDelay + expandDuration + heroFadeDuration + 300
    );

    return () => {
      clearTimeout(writeTimer);
      clearTimeout(splitTimer);
      clearTimeout(imageTimer);
      clearTimeout(expandTimer);
      clearTimeout(finishTimer);
      clearTimeout(unmountTimer);
    };
  }, [expandDuration, heroFadeDuration, onComplete]);

  if (unmounted) return null;

  return (
    <div
      ref={loaderRef}
      aria-hidden="true"
      className={`intro-loader fixed inset-0 z-[70] flex items-center justify-center${exiting ? " is-exiting" : ""}`}
      style={{
        backgroundColor: exiting ? "transparent" : "#f4f1ea",
        transition: `background-color ${expandDuration}ms ${loaderEase}`,
      }}
    >
      <div
        className={`intro-loader__name${nameWritten ? " is-written" : ""}${nameSplit ? " is-split" : ""}`}
      >
        <span className="intro-loader__name-part intro-loader__name-part--left">
          {HERO_CONFIG.loaderName.split(" ")[0]}
        </span>
        <span className="intro-loader__name-part intro-loader__name-part--right">
          {HERO_CONFIG.loaderName.split(" ").slice(1).join(" ")}
        </span>
      </div>

      <div
        ref={slotRef}
        className="intro-loader__thumbnail overflow-hidden rounded-[10px]"
        style={{
          opacity: imageReady ? 1 : 0,
          transform: imageReady
            ? "translateY(0) scale(1)"
            : "translateY(18px) scale(0.76)",
          boxShadow: imageReady ? "0 24px 72px rgb(0 0 0 / 28%)" : "0 0 0 transparent",
          transition:
            "opacity 180ms ease-out, transform 700ms cubic-bezier(0.22,1,0.36,1), box-shadow 500ms ease-out",
        }}
      >
        <HeroImage
          className="block h-full w-full"
          imageClassName="intro-loader__composite block h-full w-full object-cover"
          fetchPriority="high"
        />
      </div>

      {expanding && revealFrame && (
        <div
          className="intro-loader__reveal"
          style={{
            width: revealFrame.width,
            height: revealFrame.height,
            transform: expanded
              ? `translate(-50%, -50%) scale(${revealFrame.scale})`
              : "translate(-50%, -50%) scale(1)",
            borderRadius: expanded ? "0px" : "10px",
            transition: expanded
              ? `transform ${expandDuration}ms ${loaderEase}, border-radius ${expandDuration}ms ${loaderEase}`
              : "none",
          }}
        >
          <HeroImage
            className="block h-full w-full"
            imageClassName="intro-loader__reveal-image"
            fetchPriority="high"
          />
        </div>
      )}
    </div>
  );
}
