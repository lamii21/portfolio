"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { experience, education } from "@/data/profile";
import { Heading } from "@/components/home/Heading";
import { ease } from "@/lib/motion";

export function Experience() {
  const reduced = useReducedMotion();
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-[var(--section-py)]">
      <div className="section-shell">
        <Heading
          id="experience-title"
          index="02"
          overline="Experience"
          title="Built for real users,"
          accent="in real companies."
          lede="Two internships and a year of freelance work, each with a system still in use."
        />

        <ol className="relative">
          <span aria-hidden="true" className="absolute left-[7px] lg:left-[calc(14rem+7px)] top-2 bottom-2 w-px bg-[var(--brd)]" />
          {experience.map((job, i) => (
            <motion.li
              key={job.company}
              className="relative grid grid-cols-1 lg:grid-cols-[14rem_1fr] gap-3 lg:gap-12 pl-8 lg:pl-0 pb-12 last:pb-0"
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: ease.out, delay: i * 0.05 }}
            >
              <span
                aria-hidden="true"
                className="absolute left-0 lg:left-[14rem] top-1.5 h-[15px] w-[15px] rounded-full border-2"
                style={{ borderColor: "var(--acc)", background: "var(--srf-0)" }}
              />
              <div className="lg:text-right lg:pr-10">
                <p className="text-sm font-medium text-foreground">{job.period}</p>
                {job.place && <p className="text-sm text-[var(--txt-muted)]">{job.place}</p>}
              </div>
              <div
                className="rounded-[24px] border p-6 lg:p-8"
                style={{ borderColor: "var(--brd)", background: "var(--srf-1)" }}
              >
                <h3 className="font-serif text-foreground" style={{ fontSize: "var(--text-h4)" }}>
                  {job.role} <span className="text-accent">· {job.company}</span>
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[var(--txt-muted)] leading-relaxed">
                      <span aria-hidden="true" className="text-accent mt-[3px] text-[10px]">✦</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {job.stack.map((t) => <span key={t} className="chip">{t}</span>)}
                  {job.project && (
                    <Link
                      href={`/work/${job.project}`}
                      className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline underline-offset-4"
                    >
                      Read the case study <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {education.map((ed) => (
            <div key={ed.title} className="rounded-[20px] border p-5 flex gap-4 items-start" style={{ borderColor: "var(--brd)" }}>
              <span className="chip shrink-0">{ed.period}</span>
              <div>
                <p className="text-foreground font-medium leading-snug">{ed.title}</p>
                <p className="text-sm text-[var(--txt-muted)]">{ed.org}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
