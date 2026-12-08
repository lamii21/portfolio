"use client";

import { motion, useReducedMotion } from "framer-motion";
import { impact } from "@/data/profile";
import { ease } from "@/lib/motion";

/** Four proof numbers — identical to the CV, GitHub README and LinkedIn. */
export function Impact() {
  const reduced = useReducedMotion();
  return (
    <section id="impact" aria-labelledby="impact-title" className="relative py-16 lg:py-20">
      <h2 id="impact-title" className="sr-only">Impact in numbers</h2>
      <div className="section-shell">
        <div
          className="hairline-grid grid grid-cols-1 md:grid-cols-4 rounded-[28px] border overflow-hidden"
          style={{ borderColor: "var(--brd)", background: "color-mix(in srgb, var(--srf-1) 70%, transparent)" }}
        >
          {impact.map((item, i) => (
            <motion.div
              key={item.label}
              className="relative p-7 lg:p-9 flex flex-col gap-3"
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: ease.out, delay: i * 0.08 }}
            >
              <span
                className="font-serif text-foreground whitespace-nowrap"
                style={{ fontSize: "clamp(2.2rem, 3.6vw, 3.2rem)", letterSpacing: "-0.03em", lineHeight: 1 }}
              >
                {item.value}
              </span>
              <span className="text-sm font-medium text-foreground">{item.label}</span>
              <span className="text-[13px] text-[var(--txt-muted)] leading-snug">{item.detail}</span>
              <span aria-hidden="true" className="absolute top-6 right-7 text-accent/60 text-xs">✦</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
