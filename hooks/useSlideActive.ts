"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Detecta se o slide que envolve o `ref` está atualmente visível
 * (>= 60% do viewport). Usado para disparar animações de entrada.
 */
export function useSlideActive() {
  const ref = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const slideEl = node.closest("[data-slide-index]");
    if (!slideEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsActive(entry.intersectionRatio >= 0.5);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    observer.observe(slideEl);
    return () => observer.disconnect();
  }, []);

  return { ref, isActive };
}
