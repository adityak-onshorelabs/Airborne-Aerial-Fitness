"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode, ElementType } from "react";
import { reveal, stagger, revealChild, viewportOnce } from "@/lib/motion";

/**
 * Scroll reveal wrapper. Server and client always render the same motion
 * element (marked data-reveal), so hydration matches. Reduced motion is handled
 * in CSS (app/globals.css): under prefers-reduced-motion, [data-reveal] is
 * forced visible with no transform. An earlier version swapped to a plain tag
 * under reduced motion, which left the server-rendered `opacity:0` inline style
 * in place after hydration and hid the page.
 */
export function Reveal({
  children,
  className = "",
  as = "div",
  variants = reveal,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  variants?: Variants;
  delay?: number;
}) {
  const M = motion[as as keyof typeof motion] as typeof motion.div;


  return (
    <M
      data-reveal
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay }}
    >
      {children}
    </M>
  );
}

export function RevealGroup({
  children,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  const M = motion[as as keyof typeof motion] as typeof motion.div;


  return (
    <M
      data-reveal
      className={className}
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {children}
    </M>
  );
}

export function RevealItem({
  children,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  const M = motion[as as keyof typeof motion] as typeof motion.div;


  return (
    <M data-reveal className={className} variants={revealChild}>
      {children}
    </M>
  );
}
