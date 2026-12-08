"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ease } from "@/lib/motion";

/** Section opener: small numbered overline + large serif title + optional lede. */
export function Heading({
  id,
  index,
  overline,
  title,
  accent,
  lede,
}: {
  id?: string;
  index: string;
  overline: string;
  title: string;
  accent?: string;
  lede?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.header
      className="mb-12 lg:mb-16 grid gap-5 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-end"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: ease.out }}
    >
      <div>
        <p className="mb-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] font-medium text-accent">
          <span className="font-serif italic normal-case tracking-normal text-sm">{index}</span>
          <span aria-hidden="true" className="h-px w-8 bg-[var(--acc-light)]" />
          {overline}
        </p>
        <h2
          id={id}
          className="font-serif text-foreground"
          style={{ fontSize: "var(--text-h1)", lineHeight: 1.02, letterSpacing: "-0.03em" }}
        >
          {title}{" "}
          {accent && <em className="text-accent">{accent}</em>}
        </h2>
      </div>
      {lede && (
        <p className="text-[var(--txt-muted)] leading-relaxed text-[1.02rem] lg:pb-2">{lede}</p>
      )}
    </motion.header>
  );
}
