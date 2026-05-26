"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { SLIDE_NAMES, usePresentation } from "@/hooks/usePresentation";
import { cn } from "@/lib/utils";

export function OverviewMode() {
  const { isOverview, setIsOverview, goToSlide, currentSlide } = usePresentation();

  const handleSelect = (i: number) => {
    goToSlide(i);
    setIsOverview(false);
  };

  return (
    <AnimatePresence>
      {isOverview && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-bg-primary/95 p-8 backdrop-blur-2xl lg:p-16"
        >
          <button
            type="button"
            onClick={() => setIsOverview(false)}
            className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-border-default bg-white/[0.03] text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
            aria-label="Fechar visão geral"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex w-full max-w-6xl flex-col gap-8">
            <div className="text-center">
              <p className="text-eyebrow uppercase tracking-[0.16em] text-text-tertiary">
                Visão geral · Pressione O ou Esc para fechar
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
              {SLIDE_NAMES.map((name, i) => {
                const slideNum = i + 1;
                const isCurrent = currentSlide === slideNum;
                return (
                  <motion.button
                    key={name}
                    type="button"
                    onClick={() => handleSelect(slideNum)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.04 }}
                    className={cn(
                      "group flex aspect-video flex-col justify-between rounded-xl border p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.04]",
                      isCurrent
                        ? "border-accent-primary/60 bg-accent-primary/[0.06] glow-purple"
                        : "border-border-default bg-white/[0.02] hover:border-border-strong",
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-xs",
                        isCurrent ? "text-accent-bright" : "text-text-tertiary",
                      )}
                    >
                      {String(slideNum).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "text-base font-medium lg:text-lg",
                        isCurrent ? "text-text-primary" : "text-text-secondary",
                      )}
                    >
                      {name}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
