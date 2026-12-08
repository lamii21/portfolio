"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { moreProjects } from "@/data/projects";
import { Heading } from "@/components/home/Heading";
import { siteConfig } from "@/data/site";

/** Editorial index of the other projects — compact, scannable, expandable. */
export function MoreWork() {
  const [open, setOpen] = useState<string | null>(null);
  const reduced = useReducedMotion();

  return (
    <section id="more-work" aria-labelledby="more-title" className="py-[var(--section-py)]">
      <div className="section-shell">
        <Heading
          id="more-title"
          index="03"
          overline="Index"
          title="More projects"
          accent="worth opening."
          lede="Client work, school projects and experiments. Click a row for the summary."
        />

        <ul className="border-t" style={{ borderColor: "var(--brd)" }}>
          {moreProjects.map((p) => {
            const isOpen = open === p.id;
            return (
              <li key={p.id} className="border-b" style={{ borderColor: "var(--brd)" }}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`row-${p.id}`}
                  onClick={() => setOpen(isOpen ? null : p.id)}
                  className="group w-full grid grid-cols-[3.5rem_1fr_auto] md:grid-cols-[5rem_1.1fr_1fr_auto] items-center gap-4 py-5 text-left"
                >
                  <span className="text-sm text-[var(--txt-muted)] tabular-nums">{p.year}</span>
                  <span
                    className="font-serif text-foreground transition-transform duration-300 group-hover:translate-x-1.5"
                    style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.75rem)", letterSpacing: "-0.02em" }}
                  >
                    {p.title}
                    {p.status === "in-progress" && <span className="chip ml-3 align-middle">In progress</span>}
                  </span>
                  <span className="hidden md:block text-sm text-[var(--txt-muted)]">{p.category}</span>
                  <span
                    aria-hidden="true"
                    className="h-9 w-9 rounded-full border grid place-items-center text-accent transition-transform duration-300"
                    style={{ borderColor: "var(--brd)", transform: isOpen ? "rotate(45deg)" : "none" }}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`row-${p.id}`}
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7 md:pl-[5rem] grid gap-5 md:grid-cols-[1.4fr_1fr]">
                        <p className="text-[var(--txt-muted)] leading-relaxed">{p.outcome}</p>
                        <div className="flex flex-col gap-4">
                          <div className="flex flex-wrap gap-2">
                            {p.tech.slice(0, 6).map((t) => <span key={t} className="chip">{t}</span>)}
                          </div>
                          <div className="flex gap-4 text-sm font-medium">
                            <Link href={`/work/${p.id}`} className="inline-flex items-center gap-1.5 text-accent hover:underline underline-offset-4">
                              Case study <ArrowUpRight size={14} aria-hidden="true" />
                            </Link>
                            {p.repo && (
                              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-foreground hover:underline underline-offset-4">
                                <Github size={14} aria-hidden="true" /> Code
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        <a
          href={siteConfig.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent"
        >
          <Github size={15} aria-hidden="true" /> Everything else is on github.com/lamii21
        </a>
      </div>
    </section>
  );
}
