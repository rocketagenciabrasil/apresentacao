import type { Variants } from "framer-motion";

export const EASE_PREMIUM: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const fadeUp: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export const fadeUpTransition = {
  duration: 0.6,
  ease: EASE_PREMIUM,
};

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
};

export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
};

export const stagger: Variants = {
  animate: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

export const staggerSlow: Variants = {
  animate: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

export const viewportOnce = { once: true, margin: "-100px" } as const;
