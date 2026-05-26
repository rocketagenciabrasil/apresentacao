"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Eyebrow } from "../ui/Eyebrow";
import { cn } from "@/lib/utils";
import { useSlideActive } from "@/hooks/useSlideActive";

const EASE = [0.22, 1, 0.36, 1] as const;

export type ProductSlideProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  includes: string[];
  notIncludes?: string[];
  investment: string;
  investmentSub?: string;
  timeline: string;
  timelineLabel?: string;
  promise: string;
  featured?: boolean;
  accentColor?: "purple" | "blue" | "green";
  /** Card extra opcional que aparece abaixo do bloco de promessa */
  extraCard?: ReactNode;
};

export function ProductSlide({
  eyebrow,
  title,
  subtitle,
  includes,
  notIncludes,
  investment,
  investmentSub,
  timeline,
  timelineLabel = "Prazo",
  promise,
  featured = false,
  accentColor = "purple",
  extraCard,
}: ProductSlideProps) {
  const { ref, isActive } = useSlideActive();

  const fade = (delay: number) => ({
    opacity: isActive ? 1 : 0,
    y: isActive ? 0 : 20,
    transition: { duration: 0.65, ease: EASE, delay },
  });

  return (
    <div
      ref={ref}
      className="flex w-full flex-col items-start gap-8 lg:flex-row lg:items-start lg:gap-14"
    >
      {/* Left column */}
      <div className="flex flex-1 flex-col gap-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={fade(0)}>
          <Eyebrow>{eyebrow}</Eyebrow>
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
          {title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={fade(0.2)}
          className="max-w-xl text-base leading-relaxed text-text-secondary lg:text-lg"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={fade(0.3)}
          className="mt-2"
        >
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-text-tertiary">
            O que está incluso
          </p>
          <ul className="flex flex-col gap-2">
            {includes.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -12 }}
                animate={{
                  opacity: isActive ? 1 : 0,
                  x: isActive ? 0 : -12,
                  transition: { duration: 0.45, ease: EASE, delay: 0.35 + i * 0.06 },
                }}
                className="flex items-start gap-2.5 text-sm text-text-secondary lg:text-[15px]"
              >
                <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-accent-primary/15">
                  <Check className="h-2.5 w-2.5 text-accent-bright" aria-hidden />
                </span>
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {notIncludes && notIncludes.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isActive ? 1 : 0, transition: { duration: 0.5, delay: 0.75 } }}
          >
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-text-muted">
              Não incluso
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
              {notIncludes.map((item) => (
                <li key={item} className="flex items-center gap-1.5 text-xs text-text-muted">
                  <X className="h-3 w-3 flex-shrink-0 text-text-muted/50" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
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
        {/* Investment card */}
        <div
          className={cn(
            "rounded-[22px] border p-6",
            featured
              ? "gradient-border glow-purple bg-gradient-to-b from-bg-card to-[#0f0c18]"
              : "border-border-subtle bg-bg-card/80 backdrop-blur-md",
          )}
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-text-tertiary">
            Investimento
          </p>
          <p
            className={cn(
              "mt-2 text-3xl font-medium leading-tight lg:text-4xl",
              featured ? "text-gradient-purple" : "text-text-primary",
            )}
          >
            {investment}
          </p>
          {investmentSub && (
            <p className="mt-1 text-xs text-text-muted">{investmentSub}</p>
          )}

          <div className="my-5 h-px bg-border-subtle" />

          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-text-tertiary">
            {timelineLabel}
          </p>
          <p className="mt-1.5 text-sm text-text-secondary">{timeline}</p>
        </div>

        {/* Promise card */}
        <div className="rounded-[22px] border border-border-subtle bg-bg-card/50 p-5 backdrop-blur-sm">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-text-tertiary">
            Promessa
          </p>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary lg:text-[15px]">
            {promise}
          </p>
        </div>

        {extraCard && (
          <div>{extraCard}</div>
        )}
      </motion.div>
    </div>
  );
}
