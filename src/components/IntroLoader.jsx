import { useEffect, useRef, useState } from "react";
import { HERO_CONFIG } from "./heroConfig";
import HeroImage from "./HeroImage";

export default function IntroLoader({ onComplete }) {
  const loaderRef = useRef(null);
  const slotRef = useRef(null);
  const expandDuration = HERO_CONFIG.animation.loaderExpandDuration;
  const mobileFlashDuration = HERO_CONFIG.animation.mobileFlashDuration;
  const mobileLoaderDelay = HERO_CONFIG.animation.mobileLoaderDelay;
  const heroFadeDuration = HERO_CONFIG.animation.fadeDuration * 1000;
  const loaderEase = HERO_CONFIG.animation.loaderEase;
  const [isMobile] = useState(() => window.matchMedia("(max-width: 700px)").matches);
  const [nameWritten, setNameWritten] = useState(false);
  const [nameSplit, setNameSplit] = useState(false);
  const [imageReady, setImageReady] = useState(false);
  const [flashing, setFlashing] = useState(false);
  const [expanding, setExpanding] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [revealFrame, setRevealFrame] = useState(null);
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    if (isMobile) {
      const writeTimer = setTimeout(() => setNameWritten(true), 100);
      const flashTimer = setTimeout(() => {
        setFlashing(true);
      }, mobileLoaderDelay);
      const revealTimer = setTimeout(() => {
        setFlashing(false);
        setExiting(true);
        onComplete?.();
      }, mobileLoaderDelay + mobileFlashDuration);
      const unmountTimer = setTimeout(
        () => setUnmounted(true),
        mobileLoaderDelay + mobileFlashDuration + 100
      );

      return () => {
        clearTimeout(writeTimer);
        clearTimeout(flashTimer);
        clearTimeout(revealTimer);
        clearTimeout(unmountTimer);
      };
    }

    const writeTimer = setTimeout(() => setNameWritten(true), 100);
    const splitTimer = setTimeout(() => setNameSplit(true), 1100);
    const imageTimer = setTimeout(() => setImageReady(true), 1250);
    const exitDelay = 2600;
    const expandTimer = setTimeout(() => {
      const rect = slotRef.current?.getBoundingClientRect();
      const viewport = loaderRef.current?.getBoundingClientRect();
      if (rect && viewport) {
        setRevealFrame({
          startWidth: rect.width,
          startHeight: rect.height,
          startLeft: rect.left,
          startTop: rect.top,
          endWidth: viewport.width,
          endHeight: viewport.height,
          endLeft: viewport.left,
          endTop: viewport.top,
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
  }, [expandDuration, heroFadeDuration, isMobile, mobileFlashDuration, mobileLoaderDelay, onComplete]);

  if (unmounted) return null;

  return (
    <div
      ref={loaderRef}
      aria-hidden="true"
      className={`intro-loader fixed inset-0 z-[70] flex items-center justify-center${exiting ? " is-exiting" : ""}${flashing ? " is-flashing" : ""}`}
      style={{
        backgroundColor: exiting ? "transparent" : "#f4f1ea",
        transition: isMobile ? "none" : `background-color ${expandDuration}ms ${loaderEase}`,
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

      {!isMobile && (
        <div
          ref={slotRef}
          className="intro-loader__thumbnail overflow-hidden rounded-[10px]"
          style={{
            opacity: imageReady ? 1 : 0,
            transform: "translateY(0) scale(1)",
            boxShadow: imageReady ? "0 24px 72px rgb(0 0 0 / 28%)" : "0 0 0 transparent",
            transition:
              "opacity 180ms ease-out, box-shadow 500ms ease-out",
          }}
        >
          <HeroImage
            className="block h-full w-full"
            imageClassName="intro-loader__composite block h-full w-full object-cover"
            fetchPriority="high"
          />
        </div>
      )}

      {!isMobile && expanding && revealFrame && (
        <div
          className="intro-loader__reveal"
          style={{
            left: expanded ? revealFrame.endLeft : revealFrame.startLeft,
            top: expanded ? revealFrame.endTop : revealFrame.startTop,
            width: expanded ? revealFrame.endWidth : revealFrame.startWidth,
            height: expanded ? revealFrame.endHeight : revealFrame.startHeight,
            borderRadius: expanded ? "0px" : "10px",
            boxShadow: expanded
              ? "0 0 0 0 rgb(8 8 8 / 0), 0 0 0 0 rgb(244 241 234 / 0)"
              : "0 18px 54px rgb(8 8 8 / 28%), 0 0 0 1px rgb(244 241 234 / 24%)",
            transition: expanded
              ? `left ${expandDuration}ms ${loaderEase}, top ${expandDuration}ms ${loaderEase}, width ${expandDuration}ms ${loaderEase}, height ${expandDuration}ms ${loaderEase}, border-radius ${expandDuration}ms ${loaderEase}, box-shadow ${expandDuration}ms ease-out`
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
