"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Eyebrow } from "../ui/Eyebrow";
import { useSlideActive } from "@/hooks/useSlideActive";

const EASE = [0.22, 1, 0.36, 1] as const;

const layers = [
  {
    number: "04",
    label: "Crescimento",
    tag: "Recorrência",
    items: ["Gestão de mídias sociais", "Evolução contínua de campanhas"],
    color: "from-accent-primary/20 to-accent-primary/5",
    border: "border-accent-primary/30",
    textColor: "text-accent-bright",
  },
  {
    number: "03",
    label: "Aquisição",
    tag: "Tráfego",
    items: ["Campanhas Meta Ads / Google Ads", "Distribuição de conteúdo pago"],
    color: "from-violet-500/15 to-violet-500/5",
    border: "border-violet-500/25",
    textColor: "text-violet-400",
  },
  {
    number: "02",
    label: "Conversão",
    tag: "Ativo digital",
    items: ["Landing page ou loja virtual", "CTAs e integrações"],
    color: "from-purple-600/15 to-purple-600/5",
    border: "border-purple-600/20",
    textColor: "text-purple-400",
  },
  {
    number: "01",
    label: "Base",
    tag: "Estrutura",
    items: ["Identidade visual essencial", "Google Meu Negócio otimizado"],
    color: "from-indigo-600/10 to-transparent",
    border: "border-indigo-600/15",
    textColor: "text-indigo-400",
  },
];

const prazos = [
  { etapa: "Identidade Visual",   prazo: "3–5 dias",    tipo: "setup" },
  { etapa: "Google Meu Negócio", prazo: "1–3 dias",    tipo: "setup" },
  { etapa: "Landing Page",        prazo: "7–10 dias",   tipo: "setup" },
  { etapa: "Estrutura de Tráfego", prazo: "3–5 dias",   tipo: "setup" },
  { etapa: "Operação contínua",   prazo: "Mensal",      tipo: "mensal" },
];

export function FullFunnelSlide() {
  const { ref, isActive } = useSlideActive();

  return (
    <div
      ref={ref}
      className="flex w-full flex-col items-start gap-8 lg:flex-row lg:items-start lg:gap-12"
    >
      {/* Left column */}
      <div className="flex flex-1 flex-col gap-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{
            opacity: isActive ? 1 : 0,
            y: isActive ? 0 : 16,
            transition: { duration: 0.6, ease: EASE },
          }}
        >
          <Eyebrow>Solução completa</Eyebrow>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={{
            opacity: isActive ? 1 : 0,
            y: isActive ? 0 : 28,
            transition: { duration: 0.75, ease: EASE, delay: 0.1 },
          }}
          className="headline-slide text-text-primary"
        >
          Funil Completo{" "}
          <span className="font-serif italic font-normal text-gradient-purple">
            Rocket
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{
            opacity: isActive ? 1 : 0,
            y: isActive ? 0 : 16,
            transition: { duration: 0.65, ease: EASE, delay: 0.2 },
          }}
          className="max-w-xl text-base leading-relaxed text-text-secondary"
        >
          Uma estrutura completa — base, conversão, tráfego e crescimento em um sistema integrado. Não serviços isolados.
        </motion.p>

        {/* Funnel layers */}
        <div className="flex flex-col gap-2.5">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.number}
              initial={{ opacity: 0, x: -16 }}
              animate={{
                opacity: isActive ? 1 : 0,
                x: isActive ? 0 : -16,
                transition: { duration: 0.55, ease: EASE, delay: 0.3 + i * 0.09 },
              }}
              className={`rounded-[18px] border bg-gradient-to-r p-3.5 ${layer.border} ${layer.color}`}
            >
              <div className="flex items-start gap-3">
                <span className="font-mono text-[10px] font-medium text-text-tertiary mt-0.5 w-5 flex-shrink-0">
                  {layer.number}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-bold text-text-primary" style={{ fontFamily: "var(--font-display, var(--font-sans))" }}>
                      {layer.label}
                    </p>
                    <span className={`text-[10px] font-semibold uppercase tracking-wider ${layer.textColor}`}>
                      · {layer.tag}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
                    {layer.items.map((item) => (
                      <span key={item} className="flex items-center gap-1 text-xs text-text-secondary">
                        <span className="h-1 w-1 rounded-full bg-accent-primary/50 flex-shrink-0" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right column */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{
          opacity: isActive ? 1 : 0,
          x: isActive ? 0 : 24,
          transition: { duration: 0.7, ease: EASE, delay: 0.3 },
        }}
        className="flex w-full flex-col gap-4 lg:w-72 xl:w-80"
      >
        {/* Investment */}
        <div className="gradient-border glow-purple rounded-[22px] bg-gradient-to-b from-bg-card to-[#0f0c18] p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-text-tertiary">
            Setup inicial
          </p>
          <p className="mt-2 stat-highlight text-2xl text-gradient-purple">
            R$ 1.400 – R$ 2.000
          </p>
          <p className="mt-0.5 text-[11px] text-text-muted">Com landing page · único</p>

          <div className="my-4 h-px bg-border-subtle" />

          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-text-tertiary">
            Recorrência mensal
          </p>
          <p className="mt-2 stat-highlight text-2xl text-gradient-purple">
            R$ 800 – R$ 1.500
            <span className="text-sm font-normal text-text-secondary">/mês</span>
          </p>
          <p className="mt-0.5 text-[11px] text-text-muted">Gestão completa de marketing</p>
        </div>

        {/* Timeline table */}
        <div className="rounded-[22px] border border-border-subtle bg-bg-card/50 overflow-hidden">
          <p className="px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-text-tertiary border-b border-border-subtle">
            Cronograma de setup
          </p>
          <table className="rocket-table w-full">
            <tbody>
              {prazos.map(({ etapa, prazo, tipo }) => (
                <tr key={etapa}>
                  <td className="text-xs text-text-secondary">{etapa}</td>
                  <td
                    className="text-right text-xs font-semibold"
                    style={{
                      color: tipo === "mensal" ? "var(--accent-bright)" : "var(--text-primary)",
                    }}
                  >
                    {prazo}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Promise */}
        <div className="rounded-[22px] border border-border-subtle bg-bg-card/50 p-4">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-accent-primary/15">
              <Check className="h-2.5 w-2.5 text-accent-bright" aria-hidden />
            </span>
            <p className="text-sm leading-relaxed text-text-secondary">
              Presença digital estruturada do zero ao crescimento — base, conversão, tráfego e operação em uma só estrutura integrada.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
