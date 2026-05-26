"use client";

import { motion } from "framer-motion";
import { FileText, Layout, Target, TrendingUp, type LucideIcon } from "lucide-react";
import { Eyebrow } from "../ui/Eyebrow";
import { useSlideActive } from "@/hooks/useSlideActive";

const EASE = [0.22, 1, 0.36, 1] as const;

type Pillar = {
  icon: LucideIcon;
  title: string;
  description: string;
  impact: string;
  barWidth: number; // 0-100
};

const pillars: Pillar[] = [
  {
    icon: FileText,
    title: "Conteúdo",
    description: "Gera percepção e autoridade.",
    impact: "Autoridade",
    barWidth: 75,
  },
  {
    icon: Target,
    title: "Tráfego",
    description: "Gera distribuição qualificada.",
    impact: "Alcance",
    barWidth: 85,
  },
  {
    icon: Layout,
    title: "Páginas",
    description: "Geram conversão de visitas em leads.",
    impact: "Conversão",
    barWidth: 90,
  },
  {
    icon: TrendingUp,
    title: "Otimização",
    description: "Gera eficiência e crescimento contínuo.",
    impact: "Resultado",
    barWidth: 100,
  },
];

export function Solution() {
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
        <Eyebrow centered>Nosso método</Eyebrow>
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
        Uma estrutura integrada pensada para crescer.
      </motion.h2>

      {/* Cards com barra de impacto */}
      <div className="grid w-full max-w-5xl grid-cols-2 gap-4 md:grid-cols-4 lg:gap-5">
        {pillars.map((pillar, i) => {
          const Icon = pillar.icon;
          return (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{
                opacity: isActive ? 1 : 0,
                y: isActive ? 0 : 24,
                transition: { duration: 0.6, ease: EASE, delay: 0.25 + i * 0.1 },
              }}
              className="flex flex-col gap-4 rounded-[22px] border border-border-subtle bg-bg-card/60 p-5 text-left backdrop-blur-sm transition-all duration-300 hover:border-accent-primary/30 hover:shadow-[0_0_30px_-8px_rgba(139,92,246,0.25)]"
            >
              {/* Icon */}
              <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-border-default bg-bg-primary">
                <div className="absolute inset-0 rounded-full bg-accent-primary/15 blur-md" />
                <Icon className="relative h-5 w-5 text-accent-bright" aria-hidden />
              </div>

              {/* Text */}
              <div>
                <h3 className="text-xl font-bold text-text-primary lg:text-2xl" style={{ fontFamily: "var(--font-display, var(--font-sans))" }}>
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary lg:text-sm">
                  {pillar.description}
                </p>
              </div>

              {/* Impact bar */}
              <div className="mt-auto">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-text-muted">
                    {pillar.impact}
                  </span>
                  <span className="text-[10px] font-semibold text-accent-bright">
                    {pillar.barWidth}%
                  </span>
                </div>
                <div className="h-1 w-full rounded-full bg-white/[0.06]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: isActive ? `${pillar.barWidth}%` : 0,
                      transition: { duration: 1.0, ease: EASE, delay: 0.5 + i * 0.1 },
                    }}
                    className="h-1 rounded-full"
                    style={{
                      background: "linear-gradient(90deg, #6d28d9 0%, #a78bfa 100%)",
                      boxShadow: "0 0 8px rgba(139,92,246,0.6)",
                    }}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{
          opacity: isActive ? 1 : 0,
          transition: { duration: 0.6, delay: 0.85 },
        }}
        className="max-w-2xl text-sm text-text-muted lg:text-base"
      >
        A integração entre os quatro pilares é o que separa{" "}
        <span className="text-text-secondary">marketing operacional</span> de{" "}
        <span className="text-gradient-purple font-medium">crescimento real</span>.
      </motion.p>
    </div>
  );
}
