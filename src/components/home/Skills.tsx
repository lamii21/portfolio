"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/data/profile";
import { Heading } from "@/components/home/Heading";
import { ease } from "@/lib/motion";

/** Same groups and order as the CV. */
export function Skills() {
  const reduced = useReducedMotion();
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-[var(--section-py)]">
      <div className="section-shell">
        <Heading id="skills-title" index="05" overline="Skills" title="The stack," accent="layer by layer." />
        <div className="grid gap-px rounded-[28px] overflow-hidden border md:grid-cols-2 lg:grid-cols-3"
          style={{ borderColor: "var(--brd)", background: "var(--brd)" }}>
          {skills.map((g, i) => (
            <motion.div
              key={g.group}
              className="p-7 flex flex-col gap-4"
              style={{ background: "var(--srf-0)" }}
              initial={reduced ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: ease.out, delay: i * 0.05 }}
            >
              <h3 className="flex items-center gap-3 font-serif text-xl text-foreground">
                <span className="font-serif italic text-accent text-sm">0{i + 1}</span>
                {g.group}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => <li key={s} className="chip">{s}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
