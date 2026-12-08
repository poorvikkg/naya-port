import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState("default"); // default | pointer | scroll

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e) => {
      setVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target;
      if (target?.closest?.("a, button, input, textarea, [data-cursor='pointer']")) {
        setMode("pointer");
      } else if (target?.closest?.("[data-cursor='scroll']")) {
        setMode("scroll");
      } else {
        setMode("default");
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  const size = mode === "scroll" ? 96 : mode === "pointer" ? 50 : 34;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      {/* Center Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{ opacity: mode === "scroll" ? 0 : 1 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-white mix-blend-difference"
      />

      {/* Trailing Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: size,
          height: size,
          backgroundColor:
            mode === "scroll"
              ? "#0a0a0b"
              : mode === "pointer"
              ? "rgba(244, 241, 234, 0.25)"
              : "rgba(244, 241, 234, 0)",
          borderColor:
            mode === "scroll" ? "#f4f1ea" : "rgba(160, 160, 165, 0.55)",
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 rounded-full border flex flex-col items-center justify-center shadow-sm"
      >
        {mode === "scroll" && (
          <div className="flex flex-col items-center gap-1.5">
            <span className="font-display text-[10px] tracking-[0.28em] uppercase text-[#f4f1ea] font-semibold">
              SCROLL
            </span>
            <span className="relative w-[1px] h-4 bg-[#f4f1ea]/30">
              <span className="absolute left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#f4f1ea] animate-cursor-dot" />
            </span>
          </div>
        )}
      </motion.div>
    </div>
  );
}
