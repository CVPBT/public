"use client";

import { motion } from "motion/react";
import { EASE_OUT } from "@/components/motion/tokens";

const viewport = { once: true, amount: 0.5 } as const;

const enter = (delay: number) => ({
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport,
  transition: { duration: 0.85, delay, ease: EASE_OUT },
});

const dotEnter = {
  initial: { scale: 0, opacity: 0 },
  whileInView: { scale: 1, opacity: 1 },
  viewport,
  transition: { duration: 0.4, delay: 0.18, ease: EASE_OUT },
};

function HorizontalArrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 24"
      fill="none"
      className="h-6 w-full overflow-visible text-primary drop-shadow-[0_0_8px_rgba(29,111,242,0.35)]"
    >
      <g
        transform={
          direction === "left" ? "translate(120 0) scale(-1 1)" : undefined
        }
      >
        <motion.path
          {...enter(0)}
          d="M4 12 H106"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <motion.circle
          {...dotEnter}
          cx="4"
          cy="12"
          r="2.5"
          fill="currentColor"
        />
        <motion.path
          {...enter(0.3)}
          d="M104 5 L118 12 L104 19"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function VerticalArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 48"
      fill="none"
      className="h-full w-6 overflow-visible text-primary drop-shadow-[0_0_8px_rgba(29,111,242,0.35)]"
    >
      <motion.path
        {...enter(0)}
        d="M12 2 V38"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <motion.circle {...dotEnter} cx="12" cy="2" r="2.5" fill="currentColor" />
      <motion.path
        {...enter(0.3)}
        d="M5 32 L12 44 L19 32"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export { HorizontalArrow, VerticalArrow };
