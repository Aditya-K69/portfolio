"use client";

import { motion } from "motion/react";

export function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-label">
      <span className="label-num">{number}</span>
      <motion.span
        className="section-rule"
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      />
      <span>{children}</span>
    </div>
  );
}
