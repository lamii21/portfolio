"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { staggerContainer, staggerChild, wipeIn, fadeUp, viewport } from "@/lib/motion";
import { siteConfig } from "@/data/site";

// Generated every day by the GitHub Action in github.com/lamii21/lamii21
const CONTRIBUTION_GRID =
  "https://raw.githubusercontent.com/lamii21/lamii21/output/snake-dark.svg";

// ─────────────────────────────────────────────────────────────────────────────
// Honest framing: every project shown here links to its own public repo.
// This section is about the code being accessible, not about OSS maintenance.
// ─────────────────────────────────────────────────────────────────────────────

const REPOS = [
  {
    name: "Industrial Vision AI",
    description: "Steel-defect classification. CNN, ResNet50, MobileNetV2, Grad-CAM. 26 ms per image on CPU.",
    stack: ["TensorFlow", "FastAPI", "React"],
    href: "https://github.com/lamii21/Industrial-Vision-AI",
    highlight: true,
  },
  {
    name: "MeowVerse AI",
    description: "Explainable vision platform. FAISS similarity search, Grad-CAM from scratch. 650 tests.",
    stack: ["Next.js", "FastAPI", "PostgreSQL"],
    href: "https://github.com/lamii21/MEOWVERSE-AI-",
    highlight: false,
  },
  {
    name: "MindTrace",
    description: "Auditable AI decision twin. The LLM extracts and explains. It never decides.",
    stack: ["Python", "LLMs", "Event sourcing"],
    href: "https://github.com/lamii21/Mindtrace---AI-Decision-Twin",
    highlight: false,
  },
  {
    name: "FlowForge ETL",
    description: "BOM automation built at Yazaki. Weekly cycle from 8 hours to under 4 minutes.",
    stack: ["Python", "Pandas", "FastAPI"],
    href: "https://github.com/lamii21/FlowForge-ETL",
    highlight: false,
  },
  {
    name: "Big Data Multi-Tenant",
    description: "Bronze, Silver, Gold lakehouse. Kafka streaming into Spark and Delta Lake.",
    stack: ["Spark", "Kafka", "Delta Lake"],
    href: "https://github.com/lamii21/Big-Data-multi-tenant-",
    highlight: false,
  },
  {
    name: "HandyMath",
    description: "Full-stack math education platform. Django REST, React, PostgreSQL.",
    stack: ["Django", "React", "PostgreSQL"],
    href: "https://github.com/lamii21/HandyMath",
    highlight: false,
  },
  {
    name: "HijabShop",
    description: "Full-stack e-commerce. JWT auth, orders, recommendations, admin dashboard.",
    stack: ["Spring Boot", "MySQL", "React"],
    href: "https://github.com/lamii21/HijabiShop",
    highlight: false,
  },
  {
    name: "Riad Lbanat",
    description: "Restaurant management system for a real client. ASP.NET Core, SQL Server.",
    stack: ["C#", "ASP.NET", "SQL Server"],
    href: "https://github.com/lamii21/Riad-lbanat",
    highlight: false,
  },
] as const;

const PRINCIPLES = [
  "Every project repository is public — the code is readable by anyone.",
  "Commit messages explain the why, not the what.",
  "Schemas, API contracts, and architecture decisions are documented inline.",
] as const;

// ─────────────────────────────────────────────────────────────────────────────

export function OpenSource() {
  const reduced = useReducedMotion();

  return (
    <section
      id="oss"
      aria-label="Open source and GitHub"
      className="py-[var(--section-py)] relative overflow-hidden"
      style={{ background: "#0C0A08", color: "#E8E4DE" }}
    >
      {/* Ambient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 80% 30%, rgba(201,127,137,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-[var(--content-max)] mx-auto px-[var(--section-px)] relative z-10">

        <SectionLabel
          label="Open Source"
          labelColor="#C97F89"
          ruleColor="rgba(201,127,137,0.18)"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-20">

          {/* Left: Statement + principles */}
          <div>
            <motion.div
              variants={wipeIn}
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <div className="flex items-center gap-3 mb-6">
                <Github size={28} style={{ color: "#C97F89" }} />
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm transition-colors duration-200"
                  style={{ color: "#7A7068" }}
                >
                  github.com/lamii21
                  <ExternalLink size={11} className="inline ml-1.5" />
                </a>
              </div>

              <p
                className="font-serif italic leading-relaxed mb-8"
                style={{ fontSize: "clamp(1.1rem, 2vw, 1.5rem)", color: "#E8E4DE", lineHeight: 1.42 }}
              >
                Every project repository is public. The code is readable.
              </p>

              <p
                className="font-light leading-[1.78] mb-10"
                style={{ fontSize: "0.875rem", color: "#7A7068" }}
              >
                I don&apos;t have contributions to external open-source projects yet.
                What I do have is public repositories where anyone can read the schema,
                the API layer, and the architecture decisions — and see exactly how I build.
              </p>
            </motion.div>

            {/* Principles */}
            <motion.ul
              className="space-y-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {PRINCIPLES.map((p, i) => (
                <motion.li
                  key={i}
                  variants={staggerChild}
                  className="flex items-start gap-3"
                >
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: "#C97F89" }}
                  />
                  <span style={{ fontSize: "0.8125rem", color: "#7A7068", lineHeight: 1.7 }}>
                    {p}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Right: Repo grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {REPOS.map((repo) => (
              <motion.a
                key={repo.name}
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${repo.name} on GitHub`}
                variants={staggerChild}
                className="group rounded-xl p-4 border transition-all duration-300 block"
                style={{
                  background: repo.highlight ? "rgba(201,127,137,0.06)" : "rgba(26,22,16,0.8)",
                  borderColor: repo.highlight ? "rgba(201,127,137,0.22)" : "rgba(201,127,137,0.08)",
                }}
                whileHover={reduced ? {} : {
                  y: -3,
                  borderColor: "rgba(201,127,137,0.3)",
                }}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3
                    className="font-mono font-medium text-sm transition-colors duration-200 group-hover:text-[#C97F89]"
                    style={{ color: "#E8E4DE" }}
                  >
                    {repo.name}
                  </h3>
                  <ExternalLink
                    size={11}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 mt-0.5 shrink-0"
                    style={{ color: "#C97F89" }}
                  />
                </div>
                <p
                  className="text-[12px] leading-relaxed mb-3"
                  style={{ color: "#5A5248" }}
                >
                  {repo.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {repo.stack.map((s) => (
                    <span
                      key={s}
                      className="text-[10px] px-1.5 py-0.5 rounded"
                      style={{
                        fontFamily: "ui-monospace, monospace",
                        background: "rgba(201,127,137,0.08)",
                        color: "#7A7068",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </motion.div>

        </div>

        {/* Contribution grid — regenerated daily by the lamii21/lamii21 profile repo */}
        <motion.a
          href={siteConfig.links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View contribution activity on GitHub"
          className="group mt-16 lg:mt-20 block rounded-2xl border p-5 sm:p-7 transition-colors duration-300"
          style={{ background: "rgba(26,22,16,0.8)", borderColor: "rgba(201,127,137,0.08)" }}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          whileHover={reduced ? {} : { borderColor: "rgba(201,127,137,0.3)" }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
            <p
              className="font-serif italic"
              style={{ fontSize: "clamp(1rem, 1.6vw, 1.25rem)", color: "#E8E4DE" }}
            >
              A year of commits.
            </p>
            <span
              className="font-mono text-[11px] tracking-[0.14em] uppercase transition-colors duration-200 group-hover:text-[#C97F89]"
              style={{ color: "#7A7068" }}
            >
              Contribution activity · updated daily
              <ExternalLink size={11} className="inline ml-1.5 -mt-0.5" />
            </span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- remote animated SVG, must not be optimized */}
          <img
            src={CONTRIBUTION_GRID}
            alt="GitHub contribution grid for lamii21, drawn in old rose"
            width={880}
            height={192}
            loading="lazy"
            decoding="async"
            className="w-full h-auto"
          />
        </motion.a>
      </div>
    </section>
  );
}
