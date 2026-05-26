"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Eyebrow } from "../ui/Eyebrow";
import { cn } from "@/lib/utils";
import { useSlideActive } from "@/hooks/useSlideActive";

const EASE = [0.22, 1, 0.36, 1] as const;

type Service = {
  tag: string;
  title: string;
  subtitle: string;
  includes: string[];
  investment: string;
  term: string;
  termLabel: "Prazo" | "Modelo";
  featured?: boolean;
};

const services: Service[] = [
  {
    tag: "Estrutura de conversão",
    title: "Landing Pages",
    subtitle: "Páginas que apresentam, posicionam e convertem.",
    includes: [
      "Copy estratégica orientada à conversão",
      "Design responsivo premium",
      "Integração WhatsApp/formulário",
      "SEO técnico e UX validado",
      "Publicação completa",
    ],
    investment: "R$ 600 — R$ 1.000",
    term: "7 a 10 dias úteis",
    termLabel: "Prazo",
  },
  {
    tag: "Operação recorrente",
    title: "Gestão + Tráfego",
    subtitle: "Presença digital ativa, com tráfego que gera oportunidades.",
    includes: [
      "Planejamento estratégico mensal",
      "3 posts semanais (copy + criativo)",
      "Campanhas Meta Ads e Google Ads",
      "Otimização contínua e relatórios",
      "Acompanhamento estratégico",
    ],
    investment: "R$ 1.000/mês",
    term: "Operação contínua",
    termLabel: "Modelo",
    featured: true,
  },
  {
    tag: "Solução estratégica",
    title: "Funil Completo",
    subtitle: "A operação digital completa, em um só lugar.",
    includes: [
      "Landing page estratégica",
      "Conteúdo orgânico estruturado",
      "Tráfego pago integrado",
      "Otimização contínua de funil",
      "Acompanhamento dedicado",
    ],
    investment: "Sob proposta",
    term: "Operação integrada",
    termLabel: "Modelo",
  },
];

export function Services() {
  const { ref, isActive } = useSlideActive();

  return (
    <div ref={ref} className="flex w-full flex-col items-center gap-8 text-center lg:gap-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{
          opacity: isActive ? 1 : 0,
          y: isActive ? 0 : 16,
          transition: { duration: 0.6, ease: EASE },
        }}
      >
        <Eyebrow centered>Soluções</Eyebrow>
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
        Três frentes. Uma estratégia integrada.
      </motion.h2>

      <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-3 lg:items-stretch">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 28 }}
            animate={{
              opacity: isActive ? 1 : 0,
              y: isActive ? 0 : 28,
              transition: { duration: 0.65, ease: EASE, delay: 0.25 + i * 0.1 },
            }}
            className={cn(
              "flex",
              service.featured && "lg:scale-[1.03] lg:-translate-y-1",
            )}
          >
            <div
              className={cn(
                "relative flex h-full w-full flex-col rounded-2xl border border-border-subtle bg-bg-card/80 p-6 text-left backdrop-blur-md transition-colors duration-300 lg:p-7",
                service.featured && "gradient-border glow-purple bg-gradient-to-b from-bg-card to-[#181020]",
                !service.featured && "hover:border-border-default",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-wide",
                    service.featured
                      ? "border-accent-primary/40 bg-accent-primary/10 text-accent-bright"
                      : "border-border-default bg-white/[0.02] text-text-secondary",
                  )}
                >
                  {service.tag}
                </span>
                {service.featured && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-accent-bright">
                    <Sparkles className="h-3 w-3" aria-hidden />
                    Recomendado
                  </span>
                )}
              </div>

              <h3 className="mt-5 text-xl font-medium text-text-primary lg:text-2xl">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-text-secondary lg:text-[15px]">
                {service.subtitle}
              </p>

              <div className="my-5 h-px bg-border-subtle" />

              <ul className="flex flex-col gap-2.5">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] leading-snug text-text-secondary lg:text-sm">
                    <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-accent-primary/15">
                      <Check className="h-2.5 w-2.5 text-accent-bright" aria-hidden />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="my-5 h-px bg-border-subtle" />

              <div className="mt-auto grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-text-tertiary">
                    Investimento
                  </p>
                  <p
                    className={cn(
                      "mt-1.5 text-lg font-medium leading-tight lg:text-xl",
                      service.featured ? "text-gradient-purple" : "text-text-primary",
                    )}
                  >
                    {service.investment}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-text-tertiary">
                    {service.termLabel}
                  </p>
                  <p className="mt-1.5 text-sm text-text-secondary">
                    {service.term}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
