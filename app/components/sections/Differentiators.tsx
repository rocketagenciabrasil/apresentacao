"use client";

import { motion } from "framer-motion";
import {
  Layers,
  Palette,
  MessageCircle,
  Workflow,
  LineChart,
  Crown,
  type LucideIcon,
} from "lucide-react";
import { Eyebrow } from "../ui/Eyebrow";
import { useSlideActive } from "@/hooks/useSlideActive";

const EASE = [0.22, 1, 0.36, 1] as const;

type Differentiator = {
  icon: LucideIcon;
  title: string;
  description: string;
  span: string;
  stat?: string;
};

const items: Differentiator[] = [
  {
    icon: Layers,
    title: "Estratégia integrada",
    description: "Conteúdo, tráfego e conversão como uma só engrenagem — não como serviços separados.",
    span: "lg:col-span-2",
    stat: "Sistema completo",
  },
  {
    icon: Palette,
    title: "Design premium",
    description: "Padrão visual de marcas referência aplicado em cada entrega.",
    span: "lg:col-span-1",
    stat: "Identidade forte",
  },
  {
    icon: MessageCircle,
    title: "Comunicação clara",
    description: "Sem jargão, sem promessa vazia. Copy honesta e orientada a resultado.",
    span: "lg:col-span-1",
    stat: "Sem enrolação",
  },
  {
    icon: Workflow,
    title: "Processo organizado",
    description: "Fluxo interno definido, entregas previsíveis, cliente no controle.",
    span: "lg:col-span-1",
    stat: "Entrega no prazo",
  },
  {
    icon: LineChart,
    title: "Otimização contínua",
    description: "A operação evolui mês a mês com base em dados reais.",
    span: "lg:col-span-1",
    stat: "Melhora progressiva",
  },
  {
    icon: Crown,
    title: "Posicionamento premium",
    description: "Para marcas que entendem que percepção de valor é um ativo de negócio.",
    span: "lg:col-span-2",
    stat: "Autoridade no mercado",
  },
];

export function Differentiators() {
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
        <Eyebrow centered>Por que a Rocket</Eyebrow>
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
        Não somos execução. Somos{" "}
        <span className="font-serif italic font-normal text-gradient-purple">
          estrutura.
        </span>
      </motion.h2>

      <div className="grid w-full max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {items.map(({ icon: Icon, title, description, span, stat }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{
              opacity: isActive ? 1 : 0,
              scale: isActive ? 1 : 0.95,
              y: isActive ? 0 : 16,
              transition: { duration: 0.6, ease: EASE, delay: 0.25 + i * 0.08 },
            }}
            className={`group rounded-[22px] border border-border-subtle bg-bg-card/60 p-6 text-left backdrop-blur-sm transition-all duration-300 hover:border-accent-primary/30 hover:bg-bg-card hover:shadow-[0_0_30px_-10px_rgba(139,92,246,0.3)] ${span}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border-default bg-white/[0.03] transition-all duration-300 group-hover:border-accent-primary/30 group-hover:bg-accent-primary/[0.08]">
                <Icon className="h-4 w-4 text-accent-bright" aria-hidden />
              </div>
              {stat && (
                <span className="text-[10px] font-semibold uppercase tracking-wider text-accent-bright/60">
                  {stat}
                </span>
              )}
            </div>
            <h3 className="mt-4 font-bold text-text-primary lg:text-lg" style={{ fontFamily: "var(--font-display, var(--font-sans))", fontSize: "1rem" }}>
              {title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              {description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
