"use client";

import { motion, useReducedMotion } from "framer-motion";
import { certifications, type Certification } from "@/data/profile";
import { Heading } from "@/components/home/Heading";
import { ease } from "@/lib/motion";

export function Certifications() {
  const main = certifications.filter((c) => c.onCv);
  const other = certifications.filter((c) => !c.onCv);

  return (
    <section id="certifications" aria-labelledby="cert-title" className="py-[var(--section-py)]">
      <div className="section-shell">
        <Heading
          id="cert-title"
          index="06"
          overline="Certifications"
          title="Credentials"
          accent="I went and got."
          lede="AI, machine learning and DevOps certifications earned alongside my degree."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {main.map((c, i) => <CertCard key={c.title} cert={c} index={i} featured />)}
        </div>

        {other.length > 0 && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {other.map((c, i) => <CertCard key={c.title} cert={c} index={i + main.length} />)}
          </div>
        )}
      </div>
    </section>
  );
}

function CertCard({ cert, index, featured = false }: { cert: Certification; index: number; featured?: boolean }) {
  const reduced = useReducedMotion();
  const Wrapper = cert.url ? "a" : "div";
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 22, rotate: featured ? -1.5 : 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: ease.out, delay: (index % 4) * 0.07 }}
    >
      <Wrapper
        {...(cert.url ? { href: cert.url, target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`group relative flex h-full ${featured ? "flex-col gap-6 p-7" : "items-center gap-4 p-5"} rounded-[24px] border transition-colors hover:border-[var(--acc)]`}
        style={{ borderColor: "var(--brd)", background: featured ? "var(--srf-1)" : "transparent" }}
      >
        <Seal size={featured ? 64 : 40} />
        <div className="flex flex-col gap-1.5">
          <p className={`font-serif text-foreground leading-snug ${featured ? "text-xl" : "text-base"}`}>{cert.title}</p>
          <p className="text-sm text-[var(--txt-muted)]">
            {cert.issuer}
            {cert.date && <> · {cert.date}</>}
          </p>
        </div>
        {featured && (
          <span className="absolute top-6 right-6 text-[10px] uppercase tracking-[0.2em] font-medium text-accent">Certified</span>
        )}
      </Wrapper>
    </motion.div>
  );
}

/** Old-rose wax seal — scalloped edge, sparkle centre. Turns on hover. */
function Seal({ size }: { size: number }) {
  const bumps = 16;
  const r = 44, R = 50;
  let d = "";
  for (let i = 0; i <= bumps * 2; i++) {
    const a = (i / (bumps * 2)) * Math.PI * 2;
    const rad = i % 2 === 0 ? R : r;
    d += `${i === 0 ? "M" : "L"}${(50 + rad * Math.cos(a)).toFixed(2)},${(50 + rad * Math.sin(a)).toFixed(2)} `;
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-700 group-hover:rotate-[72deg]"
    >
      <path d={d + "Z"} fill="var(--acc)" fillOpacity="0.14" stroke="var(--acc)" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="var(--acc)" strokeOpacity="0.55" strokeDasharray="2 3" />
      <path d="M50 30 C52 44 56 48 70 50 C56 52 52 56 50 70 C48 56 44 52 30 50 C44 48 48 44 50 30 Z" fill="var(--acc)" />
    </svg>
  );
}
