"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { featuredProjects, type Project } from "@/data/projects";
import { Heading } from "@/components/home/Heading";
import { ease } from "@/lib/motion";

/** Headline number per project, same wording as the CV. */
const HEADLINE: Record<string, { value: string; label: string; context?: string }> = {
  "industrial-vision-ai": { value: "0 / 270", label: "errors on the test set · 26 ms per image", context: "Personal project · 2026" },
  meowverse:              { value: "650",     label: "automated tests · Grad-CAM written from scratch", context: "Personal project · 2026" },
  "flowforge-etl":        { value: "8 h → 4 min", label: "weekly BOM cycle", context: "Built at Yazaki Morocco · 2025" },
  "big-data-multi-tenant":{ value: "3 layers", label: "Bronze · Silver · Gold lakehouse", context: "EMSI · Big Data ecosystem · 2026" },
};

const ONE_LINER: Record<string, string> = {
  "industrial-vision-ai": "Steel defect detection with CNN, ResNet50 and MobileNetV2, Grad-CAM heatmaps and a FastAPI + React app that keeps the quality operator in charge.",
  meowverse: "Explainable AI platform: breed classification, FAISS similarity search and Grad-CAM — every output labelled as a real prediction, AI-generated, or a fallback.",
  "flowforge-etl": "Replaced a manual Excel process for bills of materials with versioned master BOMs, automated part matching, role-based access and a full audit trail.",
  "big-data-multi-tenant": "Order events stream from Kafka into Spark and Delta Lake on MinIO, then feed graph analysis with GraphX and GraphFrames.",
};

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-[var(--section-py)]">
      <div className="section-shell">
        <Heading
          id="work-title"
          index="01"
          overline="Selected work"
          title="Models that ship"
          accent="with the software around them."
          lede="Four projects, in the same order as my CV and GitHub. Each one has real numbers, a public repository and a write-up of what broke."
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {featuredProjects.map((p, i) => (
            <WorkCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkCard({ project: p, index }: { project: Project; index: number }) {
  const reduced = useReducedMotion();
  const big = index === 0 || index === 3;
  const h = HEADLINE[p.id];

  return (
    <motion.article
      className={`card-sheen group relative flex flex-col rounded-[28px] border overflow-hidden ${big ? "lg:col-span-7" : "lg:col-span-5"}`}
      style={{ borderColor: "var(--brd)", background: "var(--srf-1)" }}
      initial={reduced ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: ease.out, delay: (index % 2) * 0.08 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {/* Visual */}
      <div
        className="relative h-52 lg:h-60 border-b overflow-hidden"
        style={{ borderColor: "var(--brd)", background: "linear-gradient(160deg, var(--srf-2), var(--srf-0))" }}
      >
        <Visual id={p.id} />
        <span className="absolute top-5 left-5 chip">{p.category.split(" · ").slice(0, 2).join(" · ")}</span>
        <span className="absolute top-5 right-6 font-serif italic text-accent text-lg">0{index + 1}</span>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-5 p-7 lg:p-9 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="font-serif text-accent" style={{ fontSize: "clamp(1.9rem, 3vw, 2.6rem)", letterSpacing: "-0.03em", lineHeight: 1 }}>
            {h?.value}
          </span>
          <span className="text-sm text-[var(--txt-muted)]">{h?.label}</span>
        </div>

        <div>
          <h3 className="font-serif text-foreground mb-2" style={{ fontSize: "var(--text-h3)", letterSpacing: "-0.02em" }}>
            {p.title}
          </h3>
          {h?.context && (
            <p className="text-[11px] uppercase tracking-[0.18em] font-medium text-[var(--txt-subtle)] mb-3">{h.context}</p>
          )}
          <p className="text-[var(--txt-muted)] leading-relaxed">{ONE_LINER[p.id] ?? p.system}</p>
        </div>

        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
          {p.tech.slice(0, 6).map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          <Link
            href={`/work/${p.id}`}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors"
            style={{ background: "var(--txt)", color: "var(--srf-0)" }}
          >
            Case study <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          {p.repo && (
            <a
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-[var(--acc)]"
              style={{ borderColor: "var(--brd-strong)" }}
            >
              <Github size={15} aria-hidden="true" /> Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// ── Abstract visuals, drawn in the site palette ──────────────────────────────

function Visual({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const common = "absolute inset-0 w-full h-full";

  if (id === "industrial-vision-ai") {
    // 6×4 grid of steel patches; one patch carries a Grad-CAM heat blob and a detection box.
    return (
      <svg className={common} viewBox="0 0 600 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="iv-heat">
            <stop offset="0%" stopColor="var(--acc)" stopOpacity="0.85" />
            <stop offset="55%" stopColor="var(--acc)" stopOpacity="0.25" />
            <stop offset="100%" stopColor="var(--acc)" stopOpacity="0" />
          </radialGradient>
        </defs>
        {Array.from({ length: 24 }).map((_, i) => {
          const x = 120 + (i % 6) * 62, y = 30 + Math.floor(i / 6) * 50;
          return <rect key={i} x={x} y={y} width="54" height="42" rx="6" fill="var(--srf-1)" stroke="var(--brd)" />;
        })}
        <motion.circle
          cx="337" cy="106" r="46" fill="url(#iv-heat)"
          animate={reduced ? {} : { r: [40, 52, 40] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <rect x="306" y="80" width="62" height="50" rx="6" fill="none" stroke="var(--acc)" strokeWidth="1.6" />
        <text x="306" y="74" fontSize="10" fill="var(--acc)" fontFamily="var(--font-inter)">scratches · Grad-CAM</text>
        <text x="120" y="226" fontSize="10" fill="var(--txt-subtle)" fontFamily="var(--font-inter)">prediction ≠ validated status — the operator decides</text>
      </svg>
    );
  }

  if (id === "meowverse") {
    // Embedding space: a query point and its nearest neighbours.
    const pts = [[150,60],[190,150],[240,95],[300,180],[360,70],[410,140],[460,95],[500,170],[270,40],[430,200],[330,120],[210,200]];
    return (
      <svg className={common} viewBox="0 0 600 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {pts.map(([x, y], i) => (
          <line key={`l${i}`} x1="330" y1="120" x2={x} y2={y} stroke="var(--acc-light)" strokeWidth={i < 4 ? 1.4 : 0.6} strokeDasharray={i < 4 ? "0" : "3 4"} />
        ))}
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i < 4 ? 6 : 4} fill={i < 4 ? "var(--acc)" : "var(--brd-strong)"} />
        ))}
        <motion.circle cx="330" cy="120" r="10" fill="var(--txt)"
          animate={reduced ? {} : { scale: [1, 1.25, 1] }} transition={{ duration: 2.4, repeat: Infinity }} style={{ transformOrigin: "330px 120px" }} />
        <circle cx="330" cy="120" r="34" fill="none" stroke="var(--acc)" strokeOpacity="0.5" />
        <text x="140" y="226" fontSize="10" fill="var(--txt-subtle)" fontFamily="var(--font-inter)">FAISS · exact inner-product search · real prediction / AI-generated / fallback</text>
      </svg>
    );
  }

  if (id === "flowforge-etl") {
    return (
      <svg className={common} viewBox="0 0 600 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <text x="110" y="62" fontSize="11" fill="var(--txt-muted)" fontFamily="var(--font-inter)">Before · manual Excel</text>
        <rect x="110" y="72" width="380" height="26" rx="13" fill="var(--srf-2)" stroke="var(--brd)" />
        <motion.rect x="110" y="72" height="26" rx="13" fill="var(--brd-strong)"
          initial={{ width: reduced ? 380 : 0 }} whileInView={{ width: 380 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: "easeOut" }} />
        <text x="498" y="90" fontSize="12" fill="var(--txt)" fontFamily="var(--font-inter)">8 h</text>
        <text x="110" y="142" fontSize="11" fill="var(--txt-muted)" fontFamily="var(--font-inter)">After · FlowForge ETL</text>
        <rect x="110" y="152" width="380" height="26" rx="13" fill="var(--srf-2)" stroke="var(--brd)" />
        <motion.rect x="110" y="152" height="26" rx="13" fill="var(--acc)"
          initial={{ width: reduced ? 26 : 0 }} whileInView={{ width: 26 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 1.2 }} />
        <text x="146" y="170" fontSize="12" fill="var(--acc)" fontFamily="var(--font-inter)">&lt; 4 min</text>
      </svg>
    );
  }

  // big-data-multi-tenant: medallion layers fed by a stream.
  const layers = [
    { y: 46, label: "Bronze · raw events", fill: "#C9A27E" },
    { y: 102, label: "Silver · cleaned", fill: "#B9B4AE" },
    { y: 158, label: "Gold · aggregates", fill: "#D4B26A" },
  ];
  return (
    <svg className={common} viewBox="0 0 600 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <text x="80" y="36" fontSize="10" fill="var(--txt-subtle)" fontFamily="var(--font-inter)">Kafka · 3 partitions</text>
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <line x1="80" y1={70 + r * 40} x2="250" y2={70 + r * 40} stroke="var(--brd-strong)" strokeDasharray="2 6" />
          {!reduced && (
            <motion.circle r="4" cy={70 + r * 40} fill="var(--acc)"
              animate={{ cx: [80, 250] }} transition={{ duration: 2 + r * 0.4, repeat: Infinity, ease: "linear", delay: r * 0.5 }} />
          )}
        </g>
      ))}
      <rect x="262" y="60" width="70" height="100" rx="12" fill="var(--srf-1)" stroke="var(--acc)" />
      <text x="297" y="114" textAnchor="middle" fontSize="11" fill="var(--txt)" fontFamily="var(--font-inter)">Spark</text>
      {layers.map((l) => (
        <g key={l.label}>
          <line x1="332" y1="110" x2="360" y2={l.y + 17} stroke="var(--brd-strong)" />
          <rect x="360" y={l.y} width="170" height="34" rx="10" fill={l.fill} fillOpacity="0.22" stroke={l.fill} />
          <text x="374" y={l.y + 21} fontSize="11" fill="var(--txt)" fontFamily="var(--font-inter)">{l.label}</text>
        </g>
      ))}
    </svg>
  );
}
