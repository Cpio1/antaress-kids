"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

/** Короткое появление блока при прокрутке. Без JavaScript содержимое видно сразу (см. noscript). */
export function Reveal({
  children,
  className,
  delay = 0,
  from = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "up" | "left" | "right" | "pop";
}) {
  const offset = {
    up: { y: 20 },
    left: { x: -24 },
    right: { x: 24 },
    pop: { scale: 0.92 },
  }[from];

  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.3, delay, ease: "easeOut" }}
    >
      {children}
    </m.div>
  );
}
