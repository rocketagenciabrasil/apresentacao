"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export const SLIDE_NAMES = [
  "Abertura",
  "Diagnóstico",
  "Método",
  "Landing Page",
  "Mídias Sociais",
  "Tráfego Pago",
  "Gestão + Tráfego",
  "Google Meu Negócio",
  "Identidade Visual",
  "Funil Completo",
  "Diferenciais",
  "Resultado",
  "Fechamento",
] as const;

export const TOTAL_SLIDES = SLIDE_NAMES.length;

type PresentationContextValue = {
  currentSlide: number;
  totalSlides: number;
  goToSlide: (index: number) => void;
  next: () => void;
  prev: () => void;
  isOverview: boolean;
  setIsOverview: (value: boolean) => void;
  toggleFullscreen: () => void;
};

const PresentationContext = createContext<PresentationContextValue | null>(null);

function safeToggleFullscreen() {
  if (typeof document === "undefined") return;
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

type ProviderProps = {
  children: ReactNode;
  totalSlides?: number;
};

export function PresentationProvider({
  children,
  totalSlides = TOTAL_SLIDES,
}: ProviderProps) {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [isOverview, setIsOverview] = useState(false);
  const currentSlideRef = useRef(currentSlide);

  useEffect(() => {
    currentSlideRef.current = currentSlide;
  }, [currentSlide]);

  // IntersectionObserver to detect active slide
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
              bestEntry = entry;
            }
          }
        }
        if (bestEntry && bestEntry.intersectionRatio > 0.5) {
          const target = bestEntry.target as HTMLElement;
          const idx = Number(target.dataset.slideIndex);
          if (Number.isFinite(idx) && idx >= 1) {
            setCurrentSlide(idx);
          }
        }
      },
      { threshold: [0.5, 0.75, 0.95] },
    );

    const slides = document.querySelectorAll<HTMLElement>("[data-slide-index]");
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      if (index < 1 || index > totalSlides) return;
      const target = document.querySelector<HTMLElement>(
        `[data-slide-index="${index}"]`,
      );
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [totalSlides],
  );

  const next = useCallback(() => {
    const cur = currentSlideRef.current;
    if (cur < totalSlides) goToSlide(cur + 1);
  }, [goToSlide, totalSlides]);

  const prev = useCallback(() => {
    const cur = currentSlideRef.current;
    if (cur > 1) goToSlide(cur - 1);
  }, [goToSlide]);

  // Global keyboard navigation
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) return;

      switch (event.key) {
        case "ArrowDown":
        case "ArrowRight":
        case "PageDown":
        case " ":
          event.preventDefault();
          next();
          break;
        case "ArrowUp":
        case "ArrowLeft":
        case "PageUp":
          event.preventDefault();
          prev();
          break;
        case "Home":
          event.preventDefault();
          goToSlide(1);
          break;
        case "End":
          event.preventDefault();
          goToSlide(totalSlides);
          break;
        case "f":
        case "F":
          event.preventDefault();
          safeToggleFullscreen();
          break;
        case "o":
        case "O":
          event.preventDefault();
          setIsOverview((value) => !value);
          break;
        case "Escape":
          if (isOverview) {
            event.preventDefault();
            setIsOverview(false);
          }
          break;
        default:
          if (/^[1-9]$/.test(event.key)) {
            const num = Number(event.key);
            if (num <= totalSlides) {
              event.preventDefault();
              goToSlide(num);
            }
          }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev, goToSlide, totalSlides, isOverview]);

  const value: PresentationContextValue = {
    currentSlide,
    totalSlides,
    goToSlide,
    next,
    prev,
    isOverview,
    setIsOverview,
    toggleFullscreen: safeToggleFullscreen,
  };

  return (
    <PresentationContext.Provider value={value}>
      {children}
    </PresentationContext.Provider>
  );
}

export function usePresentation() {
  const ctx = useContext(PresentationContext);
  if (!ctx) {
    throw new Error("usePresentation must be used within PresentationProvider");
  }
  return ctx;
}
