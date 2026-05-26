"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "../ui/Eyebrow";
import { useSlideActive } from "@/hooks/useSlideActive";

const EASE = [0.22, 1, 0.36, 1] as const;

const rows = [
  { aspect: "Presença digital",   before: "Fraca ou inexistente",      after: "Estruturada e profissional" },
  { aspect: "Comunicação",        before: "Inconsistente e genérica",   after: "Estratégica e com identidade" },
  { aspect: "Visibilidade",       before: "Dependente de indicação",    after: "Orgânica + paga, crescente" },
  { aspect: "Conversão",          before: "Aleatória e imprevisível",   after: "Estruturada em funil" },
  { aspect: "Oportunidades",      before: "Esporádicas",                after: "Recorrentes e qualificadas" },
  { aspect: "Percepção de marca", before: "Igual à concorrência",       after: "Autoridade no segmento" },
];

export function Results() {
  const { ref, isActive } = useSlideActive();

  return (
    <div ref={ref} className="flex w-full flex-col items-center gap-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{
          opacity: isActive ? 1 : 0,
          y: isActive ? 0 : 16,
          transition: { duration: 0.6, ease: EASE },
        }}
      >
        <Eyebrow centered>O que muda</Eyebrow>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={{
          opacity: isActive ? 1 : 0,
          y: isActive ? 0 : 24,
          transition: { duration: 0.7, ease: EASE, delay: 0.1 },
        }}
        className="headline-slide max-w-4xl text-text-primary"
      >
        Antes e depois de operar com a Rocket.
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{
          opacity: isActive ? 1 : 0,
          y: isActive ? 0 : 24,
          transition: { duration: 0.7, ease: EASE, delay: 0.25 },
        }}
        className="w-full max-w-5xl overflow-hidden rounded-[22px] border border-border-subtle bg-bg-card/60 backdrop-blur-sm"
      >
        {/* Header */}
        <div className="grid grid-cols-12 border-b border-border-subtle bg-bg-card/80 px-5 py-3">
          <div className="col-span-4 text-left text-[10px] font-semibold uppercase tracking-[0.16em] text-text-tertiary">
            Dimensão
          </div>
          <div className="col-span-4 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-text-muted">
            Antes
          </div>
          <div className="col-span-4 text-center text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--accent-bright)" }}>
            Com a Rocket
          </div>
        </div>

        {/* Rows */}
        {rows.map((row, i) => (
          <motion.div
            key={row.aspect}
            initial={{ opacity: 0, x: -12 }}
            animate={{
              opacity: isActive ? 1 : 0,
              x: isActive ? 0 : -12,
              transition: { duration: 0.5, ease: EASE, delay: 0.35 + i * 0.07 },
            }}
            className="grid grid-cols-12 items-center border-b border-border-subtle/50 px-5 py-3.5 last:border-b-0 transition-colors hover:bg-white/[0.02]"
          >
            <div className="col-span-4 text-left text-sm font-medium text-text-primary lg:text-[15px]">
              {row.aspect}
            </div>
            <div className="col-span-4 text-center text-xs text-text-muted lg:text-sm">
              {row.before}
            </div>
            <div className="col-span-4 flex items-center justify-center gap-2 text-xs font-medium lg:text-sm" style={{ color: "var(--accent-bright)" }}>
              <span className="hidden h-1.5 w-1.5 flex-shrink-0 rounded-full lg:block" style={{ background: "var(--accent-primary)" }} />
              {row.after}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{
          opacity: isActive ? 1 : 0,
          transition: { duration: 0.6, delay: 0.9 },
        }}
        className="text-lg text-text-secondary lg:text-xl"
      >
        Resultado que se{" "}
        <span className="font-serif italic font-normal text-gradient-purple">acumula</span>{" "}
        com o tempo — não que depende de sorte.
      </motion.p>
    </div>
  );
}
