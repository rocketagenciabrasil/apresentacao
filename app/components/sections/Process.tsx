"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "../ui/Eyebrow";
import { useSlideActive } from "@/hooks/useSlideActive";

const EASE = [0.22, 1, 0.36, 1] as const;

const steps = [
  { number: "01", title: "Diagnóstico", description: "Entendimento profundo do negócio." },
  { number: "02", title: "Estratégia", description: "Posicionamento e direção comercial." },
  { number: "03", title: "Planejamento", description: "Cronograma e priorização." },
  { number: "04", title: "Criação", description: "Conteúdo, design e estrutura." },
  { number: "05", title: "Aprovação", description: "Alinhamento antes de publicar." },
  { number: "06", title: "Execução", description: "Implementação e ativação." },
  { number: "07", title: "Otimização", description: "Ajustes baseados em dados." },
  { number: "08", title: "Evolução", description: "Ciclo contínuo de melhoria." },
];

export function Process() {
  const { ref, isActive } = useSlideActive();

  return (
    <div ref={ref} className="flex w-full flex-col items-center gap-10 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{
          opacity: isActive ? 1 : 0,
          y: isActive ? 0 : 16,
          transition: { duration: 0.6, ease: EASE },
        }}
      >
        <Eyebrow centered>Nosso processo</Eyebrow>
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
        Método estruturado.{" "}
        <span className="block font-serif italic font-normal text-gradient-purple">
          Resultado previsível.
        </span>
      </motion.h2>

      <div className="grid w-full max-w-6xl grid-cols-2 gap-4 md:grid-cols-4 lg:gap-5">
        {steps.map((step, i) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: isActive ? 1 : 0,
              y: isActive ? 0 : 20,
              transition: { duration: 0.55, ease: EASE, delay: 0.25 + i * 0.06 },
            }}
            className="group flex h-full flex-col gap-3 rounded-xl border border-border-subtle bg-bg-card/60 p-5 text-left backdrop-blur-sm transition-all duration-300 hover:border-border-default hover:bg-bg-card"
          >
            <span className="font-mono text-xs font-medium text-text-tertiary group-hover:text-accent-bright">
              {step.number}
            </span>
            <h3 className="text-base font-medium text-text-primary lg:text-lg">
              {step.title}
            </h3>
            <p className="text-xs leading-relaxed text-text-secondary lg:text-sm">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
