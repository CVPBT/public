"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT } from "@/components/motion/tokens";

type Props = {
  children: ReactNode;
};

/**
 * Preferências globais de movimento. `reducedMotion="user"` mantém os fades
 * (opacidade) mas desliga deslocamentos, escalas e parallax para quem pediu
 * menos movimento no sistema.
 */
function MotionProvider({ children }: Props) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.7, ease: EASE_OUT }}
    >
      {children}
    </MotionConfig>
  );
}

export { MotionProvider };
