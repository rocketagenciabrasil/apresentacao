"use client";

import { motion } from "framer-motion";
import { useSlideActive } from "@/hooks/useSlideActive";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { ref, isActive } = useSlideActive();

  const animate = (delay: number) => ({
    opacity: isActive ? 1 : 0,
    y: isActive ? 0 : 24,
    transition: { duration: 0.7, ease: EASE, delay },
  });

  return (
    <div
      ref={ref}
      className="flex w-full flex-col items-center justify-center text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={animate(0.05)}
        className="mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-text-secondary"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-accent-primary opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-primary" />
        </span>
        Apresentação comercial Rocket
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 32 }}
        animate={{
          opacity: isActive ? 1 : 0,
          y: isActive ? 0 : 32,
          transition: { duration: 0.85, ease: EASE, delay: 0.15 },
        }}
        className="headline-mega max-w-6xl text-text-primary"
      >
        Estruturamos presença digital.
        <span className="block">
          Construímos{" "}
          <span className="font-serif italic font-normal text-gradient-purple">
            crescimento.
          </span>
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={animate(0.45)}
        className="slide-sub mt-10 max-w-3xl text-text-secondary"
      >
        A Rocket integra conteúdo, tráfego e conversão em uma operação digital
        pensada para empresas que querem ser percebidas, valorizadas e
        escolhidas.
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{
          opacity: isActive ? 1 : 0,
          transition: { duration: 0.8, delay: 0.7 },
        }}
        className="mt-20 flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-text-muted"
      >
        <span className="h-px w-8 bg-border-default" />
        Pressione → ou role para começar
        <span className="h-px w-8 bg-border-default" />
      </motion.p>
    </div>
  );
}
