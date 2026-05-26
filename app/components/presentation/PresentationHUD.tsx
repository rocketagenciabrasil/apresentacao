"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SLIDE_NAMES, usePresentation } from "@/hooks/usePresentation";
import { cn } from "@/lib/utils";
import { OverviewMode } from "./OverviewMode";

export function PresentationHUD() {
  const { currentSlide, totalSlides, next, prev, goToSlide } = usePresentation();
  const [isIdle, setIsIdle] = useState(false);

  // Auto-hide arrows after inactivity
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const reset = () => {
      setIsIdle(false);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setIsIdle(true), 3000);
    };
    window.addEventListener("mousemove", reset);
    window.addEventListener("keydown", reset);
    window.addEventListener("touchstart", reset);
    reset();
    return () => {
      window.removeEventListener("mousemove", reset);
      window.removeEventListener("keydown", reset);
      window.removeEventListener("touchstart", reset);
      if (timer) clearTimeout(timer);
    };
  }, []);

  const progress = totalSlides > 1
    ? ((currentSlide - 1) / (totalSlides - 1)) * 100
    : 0;

  return (
    <>
      {/* Top progress bar */}
      <div className="fixed inset-x-0 top-0 z-50 h-px bg-white/[0.06]">
        <motion.div
          className="h-full bg-gradient-to-r from-accent-deep via-accent-primary to-accent-bright"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* Logo - top left */}
      <div className="pointer-events-none fixed left-5 top-5 z-50 lg:left-10 lg:top-8">
        <Image
          src="/logo-icon.png"
          alt="Rocket"
          width={40}
          height={54}
          priority
          className="h-auto w-auto select-none opacity-80"
          style={{ height: "28px", width: "auto" }}
        />
      </div>

      {/* Slide name - bottom left */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: isIdle ? 0.25 : 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed bottom-6 left-5 z-50 lg:bottom-8 lg:left-10"
        >
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-text-secondary">
            <span className="h-px w-6 bg-border-strong" />
            <span>{SLIDE_NAMES[currentSlide - 1]}</span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Counter - bottom right */}
      <div className="pointer-events-none fixed bottom-6 right-5 z-50 lg:bottom-8 lg:right-10">
        <div className="font-mono text-xs tabular-nums text-text-tertiary">
          <span className="text-text-primary">
            {String(currentSlide).padStart(2, "0")}
          </span>
          <span className="mx-1 text-text-muted">/</span>
          <span>{String(totalSlides).padStart(2, "0")}</span>
        </div>
      </div>

      {/* Navigation arrows - bottom center */}
      <motion.div
        animate={{ opacity: isIdle ? 0 : 1 }}
        transition={{ duration: 0.35 }}
        className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 lg:bottom-7"
      >
        <button
          type="button"
          onClick={prev}
          disabled={currentSlide === 1}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border-default bg-white/[0.02] text-text-secondary backdrop-blur-md transition-all hover:border-border-strong hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-25"
          aria-label="Slide anterior"
        >
          <ChevronUp className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={next}
          disabled={currentSlide === totalSlides}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border-default bg-white/[0.02] text-text-secondary backdrop-blur-md transition-all hover:border-border-strong hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-25"
          aria-label="Próximo slide"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </motion.div>

      {/* Dot indicators - right side */}
      <div className="fixed right-5 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-3 lg:right-10 lg:flex">
        {Array.from({ length: totalSlides }).map((_, i) => {
          const slideNum = i + 1;
          const isCurrent = currentSlide === slideNum;
          return (
            <button
              key={i}
              type="button"
              onClick={() => goToSlide(slideNum)}
              className="group flex items-center gap-3"
              aria-label={`Ir para slide ${slideNum} — ${SLIDE_NAMES[i]}`}
            >
              <span
                className={cn(
                  "translate-x-2 font-mono text-[10px] tabular-nums opacity-0 transition-all duration-300",
                  "group-hover:translate-x-0 group-hover:opacity-100",
                  isCurrent ? "text-accent-bright" : "text-text-secondary",
                )}
              >
                {String(slideNum).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-all duration-300",
                  isCurrent
                    ? "w-7 bg-accent-primary shadow-[0_0_12px_rgba(139,92,246,0.6)]"
                    : "w-1.5 bg-white/20 group-hover:bg-white/50",
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Mobile dots */}
      <div className="fixed bottom-16 left-1/2 z-50 flex -translate-x-1/2 gap-2 lg:hidden">
        {Array.from({ length: totalSlides }).map((_, i) => {
          const isCurrent = currentSlide === i + 1;
          return (
            <button
              key={i}
              type="button"
              onClick={() => goToSlide(i + 1)}
              aria-label={`Slide ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                isCurrent ? "w-5 bg-accent-primary" : "w-1.5 bg-white/20",
              )}
            />
          );
        })}
      </div>

      <OverviewMode />
    </>
  );
}
