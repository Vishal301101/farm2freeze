import type { Variants } from "framer-motion";

/**
 * Shared motion presets. Motion should explain interaction and guide
 * attention — never decorate. Durations sit in the 150–250ms range,
 * with a natural easing curve.
 */

export const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, ease: EASE } },
};

export const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

/** Standard viewport config so sections reveal once, as you scroll. */
export const viewportOnce = { once: true, amount: 0.2 } as const;
