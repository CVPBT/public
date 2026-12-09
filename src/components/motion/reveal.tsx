"use client";

import { type HTMLMotionProps, motion, type Variants } from "motion/react";
import type { ComponentType, ReactNode } from "react";
import { EASE_OUT } from "@/components/motion/tokens";

type Tag = "div" | "article" | "section" | "li" | "p" | "h2" | "span";
type MotionTag = ComponentType<HTMLMotionProps<"div">>;

const motionTags = {
  div: motion.div,
  article: motion.article,
  section: motion.section,
  li: motion.li,
  p: motion.p,
  h2: motion.h2,
  span: motion.span,
} as unknown as Record<Tag, MotionTag>;

type RevealFrom = "up" | "soft" | "left" | "right" | "scale";

const offsets: Record<RevealFrom, { x?: number; y?: number; scale?: number }> =
  {
    up: { y: 26 },
    soft: { y: 12 },
    left: { x: -16, y: 8 },
    right: { x: 16, y: 8 },
    scale: { y: 18, scale: 0.975 },
  };

const viewport = (once: boolean, amount: number) => ({
  once,
  amount,
  margin: "0px 0px -10% 0px",
});

type RevealProps = {
  as?: Tag;
  children?: ReactNode;
  className?: string;
  from?: RevealFrom;
  delay?: number;
  duration?: number;
  amount?: number;
  once?: boolean;
  scale?: number;
};

/**
 * Entra em cena quando o elemento fica visível. O movimento é intencional e
 * curto: opacidade + um deslocamento pequeno, com uma curva que assenta cedo.
 */
function Reveal({
  as = "div",
  children,
  className,
  from = "up",
  delay = 0,
  duration = 0.75,
  amount = 0.2,
  once = true,
  scale,
}: RevealProps) {
  const Tag = motionTags[as];
  const offset = offsets[from];

  return (
    <Tag
      data-reveal="true"
      className={className}
      initial={{
        opacity: 0,
        ...offset,
        ...(scale === undefined ? {} : { scale }),
      }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={viewport(once, amount)}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </Tag>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  amount?: number;
  once?: boolean;
};

/**
 * Orquestra uma cena: os filhos diretos (StaggerItem) entram em sequência
 * assim que o grupo aparece no viewport. A cena corre uma única vez.
 */
function Stagger({
  children,
  className,
  stagger = 0.1,
  delay = 0,
  amount = 0.15,
  once = true,
}: StaggerProps) {
  const variants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport(once, amount)}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}

type StaggerItemProps = {
  as?: Tag;
  children?: ReactNode;
  className?: string;
  from?: RevealFrom;
  delay?: number;
  duration?: number;
  scale?: number;
  lift?: boolean;
};

function StaggerItem({
  as = "div",
  children,
  className,
  from = "up",
  delay = 0,
  duration = 0.7,
  scale,
  lift = false,
}: StaggerItemProps) {
  const Tag = motionTags[as];
  const offset = offsets[from];
  const variants: Variants = {
    hidden: {
      opacity: 0,
      ...offset,
      ...(scale === undefined ? {} : { scale }),
    },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration,
        ...(delay ? { delay } : {}),
        ease: EASE_OUT,
      },
    },
  };

  return (
    <Tag
      data-reveal="true"
      className={className}
      variants={variants}
      whileHover={
        lift
          ? { y: -4, transition: { duration: 0.3, ease: EASE_OUT } }
          : undefined
      }
    >
      {children}
    </Tag>
  );
}

export { Reveal, Stagger, StaggerItem };
