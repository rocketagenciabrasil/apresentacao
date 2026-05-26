"use client";

import { motion } from "framer-motion";
import { usePresentation } from "@/hooks/usePresentation";

type GlowConfig = {
  x: string;
  y: string;
  scale: number;
  opacity: number;
};

const GLOW_POSITIONS: Record<number, GlowConfig> = {
  1: { x: "50%", y: "35%", scale: 1.4, opacity: 0.5 },
  2: { x: "80%", y: "55%", scale: 1.0, opacity: 0.35 },
  3: { x: "50%", y: "50%", scale: 1.2, opacity: 0.32 },
  4: { x: "20%", y: "70%", scale: 0.95, opacity: 0.3 },
  5: { x: "50%", y: "55%", scale: 1.3, opacity: 0.4 },
  6: { x: "75%", y: "30%", scale: 1.0, opacity: 0.32 },
  7: { x: "25%", y: "50%", scale: 1.1, opacity: 0.35 },
  8: { x: "50%", y: "50%", scale: 1.8, opacity: 0.6 },
};

export function DynamicBackground() {
  const { currentSlide } = usePresentation();
  const pos = GLOW_POSITIONS[currentSlide] ?? GLOW_POSITIONS[1];

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Grid pattern with radial mask */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.7) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at center, black 30%, transparent 90%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at center, black 30%, transparent 90%)",
        }}
      />

      {/* Dynamic glow orb */}
      <motion.div
        className="absolute h-[900px] w-[900px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,1) 0%, rgba(139,92,246,0) 70%)",
          filter: "blur(140px)",
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          left: pos.x,
          top: pos.y,
          scale: pos.scale,
          opacity: pos.opacity,
        }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at center, transparent 50%, rgba(10,10,11,0.5) 100%)",
        }}
      />
    </div>
  );
}
