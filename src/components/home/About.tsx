"use client";

import { motion, useReducedMotion } from "framer-motion";
import { availability, languages } from "@/data/profile";
import { Heading } from "@/components/home/Heading";
import { ease } from "@/lib/motion";

const PRINCIPLES = [
  { n: "i.", title: "Domain first", body: "At Yazaki I spent two days reading BOM specs before writing a line of the parser. The data model is the real design document." },
  { n: "ii.", title: "The model is one part", body: "Scoring, rules and checks around a model stay deterministic, tested and easy to audit. The LLM explains; it does not decide." },
  { n: "iii.", title: "Ship, then measure", body: "Real users find what development hides. I deploy early, measure, and write down what broke and how I fixed it." },
];

export function About() {
  const reduced = useReducedMotion();
  const fade = (d = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.6, ease: ease.out, delay: d },
  });

  return (
    <section id="story" aria-labelledby="about-title" className="py-[var(--section-py)]">
      <div className="section-shell">
        <Heading id="about-title" index="04" overline="About" title="I follow the request" accent="all the way down." />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div className="space-y-6 text-[1.06rem] leading-[1.85] text-foreground font-light">
            <motion.p {...fade()}>
              I&apos;m a fifth-year software engineering student at <strong className="font-medium">EMSI Rabat</strong> (DDSI track).
              I started coding because I wanted to understand how things actually work, and that question
              is still how I approach every system: what happens between the input and the answer?
            </motion.p>
            <motion.p {...fade(0.05)}>
              Most of my work sits where machine learning meets real software — computer vision, explainable AI,
              data pipelines and LLM tools — where the model is only one part of the product. I build the schema,
              the API, the model and the interface, so the layers never contradict each other.
            </motion.p>
            <motion.p {...fade(0.1)} className="text-[var(--txt-muted)]">
              {availability.long}, as an {availability.roles.join(", ").replace(/, ([^,]*)$/, " or $1")}.
            </motion.p>

            <motion.dl {...fade(0.15)} className="grid grid-cols-3 gap-4 pt-4">
              {languages.map((l) => (
                <div key={l.name} className="rounded-[18px] border p-4" style={{ borderColor: "var(--brd)" }}>
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-[var(--txt-muted)]">{l.name}</dt>
                  <dd className="font-serif text-2xl text-foreground mt-1">{l.level}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <ol className="space-y-4">
            {PRINCIPLES.map((p, i) => (
              <motion.li
                key={p.title}
                {...fade(i * 0.08)}
                className="rounded-[22px] border p-6"
                style={{ borderColor: "var(--brd)", background: "var(--srf-1)" }}
              >
                <p className="flex items-baseline gap-3">
                  <span className="font-serif italic text-accent text-lg">{p.n}</span>
                  <span className="font-serif text-xl text-foreground">{p.title}</span>
                </p>
                <p className="mt-2 text-[var(--txt-muted)] leading-relaxed">{p.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
