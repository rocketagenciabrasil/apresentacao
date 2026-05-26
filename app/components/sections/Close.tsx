"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";
import { useSlideActive } from "@/hooks/useSlideActive";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Close() {
  const { ref, isActive } = useSlideActive();

  return (
    <div
      ref={ref}
      className="flex w-full flex-col items-center justify-center gap-8 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{
          opacity: isActive ? 1 : 0,
          y: isActive ? 0 : 16,
          transition: { duration: 0.6, ease: EASE },
        }}
      >
        <Eyebrow centered>O próximo passo</Eyebrow>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 32 }}
        animate={{
          opacity: isActive ? 1 : 0,
          y: isActive ? 0 : 32,
          transition: { duration: 0.85, ease: EASE, delay: 0.15 },
        }}
        className="headline-mega max-w-6xl text-text-primary"
      >
        Sua empresa não pode passar{" "}
        <span className="font-serif italic font-normal text-gradient-purple">
          despercebida.
        </span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: isActive ? 1 : 0,
          y: isActive ? 0 : 20,
          transition: { duration: 0.7, ease: EASE, delay: 0.4 },
        }}
        className="slide-sub max-w-2xl text-text-secondary"
      >
        Vamos estruturar o crescimento digital da sua marca com o mesmo nível
        de planejamento que aplicamos em cada projeto Rocket.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{
          opacity: isActive ? 1 : 0,
          scale: isActive ? 1 : 0.95,
          transition: { duration: 0.6, ease: EASE, delay: 0.6 },
        }}
        className="mt-4 flex flex-col items-center gap-5"
      >
        <Button
          href="https://wa.me/"
          variant="primary"
          size="lg"
          withArrow
          className="px-10 glow-purple-strong"
        >
          Avançar com a proposta
        </Button>
        <a
          href="https://wa.me/"
          className="group inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
        >
          Falar diretamente com a equipe
          <ArrowRight
            aria-hidden
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </a>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{
          opacity: isActive ? 1 : 0,
          transition: { duration: 0.6, delay: 0.85 },
        }}
        className="mt-12 text-xs uppercase tracking-[0.16em] text-text-muted"
      >
        Rocket · Estrutura digital para empresas que querem crescer
      </motion.p>
    </div>
  );
}
