"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "../ui/Eyebrow";
import { useSlideActive } from "@/hooks/useSlideActive";

const EASE = [0.22, 1, 0.36, 1] as const;

const problems = [
  {
    number: "01",
    title: "Comunicação desorganizada",
    description: "Mensagens dispersas, sem linha estratégica entre canais.",
    stat: "74%",
    statLabel: "das PMEs não têm consistência visual e textual online",
  },
  {
    number: "02",
    title: "Posicionamento fraco",
    description: "A marca compete por preço porque não justifica valor.",
    stat: "5×",
    statLabel: "mais difícil vender sem posicionamento claro no mercado",
  },
  {
    number: "03",
    title: "Baixa percepção de valor",
    description: "A oferta é boa, mas a apresentação digital não comunica isso.",
    stat: "81%",
    statLabel: "dos consumidores pesquisam online antes de tomar decisão de compra",
  },
  {
    number: "04",
    title: "Ausência de estrutura digital",
    description: "Sem landing page, sem funil, sem previsibilidade de resultados.",
    stat: "3×",
    statLabel: "mais conversão em negócios com estrutura digital ativa vs. sem",
  },
];

export function Problem() {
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
        <Eyebrow centered>O diagnóstico</Eyebrow>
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
        O problema raramente é falta de posts.
      </motion.h2>

      <div className="grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
        {problems.map((problem, i) => (
          <motion.div
            key={problem.number}
            initial={{ opacity: 0, y: 24 }}
            animate={{
              opacity: isActive ? 1 : 0,
              y: isActive ? 0 : 24,
              transition: { duration: 0.6, ease: EASE, delay: 0.25 + i * 0.08 },
            }}
            className="group rounded-[22px] border border-border-subtle bg-bg-card/60 p-6 text-left backdrop-blur-sm transition-all duration-300 hover:border-accent-primary/30 hover:bg-bg-card hover:shadow-[0_0_30px_-8px_rgba(139,92,246,0.2)]"
          >
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm font-medium text-text-tertiary">
                {problem.number}
              </span>
              <span className="h-px flex-1 bg-border-subtle" />
            </div>
            <h3 className="mt-4 text-xl font-bold leading-tight text-text-primary lg:text-2xl" style={{ fontFamily: "var(--font-display, var(--font-sans))" }}>
              {problem.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary lg:text-base">
              {problem.description}
            </p>

            {/* Stat badge */}
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-accent-primary/20 bg-accent-primary/[0.06] px-4 py-2.5">
              <span className="stat-highlight text-2xl text-gradient-purple lg:text-3xl">
                {problem.stat}
              </span>
              <span className="text-xs leading-snug text-text-muted lg:text-sm">
                {problem.statLabel}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{
          opacity: isActive ? 1 : 0,
          y: isActive ? 0 : 16,
          transition: { duration: 0.6, ease: EASE, delay: 0.7 },
        }}
        className="mt-1 text-xl text-text-primary lg:text-2xl"
      >
        Resolver isso exige{" "}
        <span className="font-serif italic font-normal text-gradient-purple">
          estrutura
        </span>{" "}
        — não apenas execução.
      </motion.p>
    </div>
  );
}
