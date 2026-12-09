import { useEffect, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState("default"); // default | pointer | scroll

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e) => {
      setVisible(true);
      document.documentElement.classList.add("has-pixel-cursor");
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

    const onLeave = () => {
      setVisible(false);
      document.documentElement.classList.remove("has-pixel-cursor");
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("has-pixel-cursor");
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <motion.svg
        style={{
          x: mouseX,
          y: mouseY,
          scale: mode === "pointer" ? 1.12 : 1,
        }}
        viewBox="0 0 28 30"
        aria-hidden="true"
        className="pixel-cursor fixed left-0 top-0 h-8 w-7 origin-top-left"
      >
        <path
          d="M2 1h5v4h4v4h4v4h4v4h5v5h-5v4h-5v-5h-4v-4H6v-4H2z"
          fill={mode === "pointer" ? "#34d399" : "#f4f1ea"}
          stroke="#0a0a0b"
          strokeWidth="2"
          shapeRendering="crispEdges"
        />
      </motion.svg>

      {mode === "scroll" && (
        <motion.span
          style={{ x: mouseX, y: mouseY, translateX: 22, translateY: 18 }}
          className="fixed left-0 top-0 border border-[#f4f1ea]/60 bg-[#0a0a0b] px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#f4f1ea]"
        >
          Scroll
        </motion.span>
      )}
    </div>
  );
}
