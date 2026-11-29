"use client";

import React, { useState } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { type Project, featuredProject, catalogProjects } from "@/data/projects";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useCursor } from "@/hooks/useCursorContext";
import { cn } from "@/lib/utils";
import { ease, duration, stagger, spring, viewport, viewportEarly } from "@/lib/motion";

// ── Section ───────────────────────────────────────────────────────────────────

export function Projects() {
  return (
    <section
      id="work"
      aria-label="Work"
      className="relative isolate py-[var(--section-py)]"
    >
      <div className="max-w-[var(--content-max)] mx-auto px-[var(--section-px)]">
        <SectionHeader />
        <FeaturedCase />
        <MoreSection />
      </div>
    </section>
  );
}

// ── Section header ────────────────────────────────────────────────────────────

function SectionHeader() {
  return (
    <motion.div
      className="flex items-center gap-6 mb-16 lg:mb-20"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: duration.slow, ease: ease.out }}
      viewport={{ once: true, amount: 0.5 }}
    >
      <span className="text-[var(--text-overline)] uppercase tracking-[0.22em] text-accent font-medium shrink-0">
        Featured Work
      </span>
      <div className="flex-1 h-px" style={{ background: "var(--brd)" }} />
      <span
        className="shrink-0 font-serif italic"
        style={{ fontSize: "var(--text-overline)", color: "var(--txt-subtle)" }}
      >
        01 / 0{1}
      </span>
    </motion.div>
  );
}

// ── Featured case study ───────────────────────────────────────────────────────

function FeaturedCase() {
  const p = featuredProject;

  const STORY_BLOCKS = [
    { label: "Problem",       text: p.problem      },
    { label: "Solution",      text: p.solution     },
    { label: "Architecture",  text: p.architecture },
  ] as const;

  return (
    <div className="mb-24 lg:mb-32">

      {/* Top meta */}
      <motion.div
        className="flex flex-wrap items-center gap-3 mb-7"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: duration.slow, ease: ease.out }}
        viewport={viewport}
      >
        {p.category.split(" · ").map((tag) => (
          <span
            key={tag}
            className="text-[var(--text-overline)] uppercase tracking-[0.18em] font-medium px-3 py-1 rounded-full border"
            style={{ borderColor: "var(--brd)", color: "var(--txt-subtle)" }}
          >
            {tag}
          </span>
        ))}
        <span
          className="text-[var(--text-overline)] uppercase tracking-[0.18em] font-medium"
          style={{ color: "var(--txt-subtle)" }}
        >
          {p.year}
        </span>
        {p.metrics && (
          <span
            className="text-[var(--text-overline)] uppercase tracking-[0.18em] font-medium text-accent"
          >
            · {p.metrics}
          </span>
        )}
      </motion.div>

      {/* Title */}
      <div className="overflow-hidden mb-4">
        <motion.h2
          className="font-serif text-foreground leading-[0.94] tracking-[-0.04em]"
          style={{ fontSize: "clamp(2.75rem, 6vw, 5.25rem)" }}
          initial={{ y: "105%", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.05, duration: duration.deliberate, ease: ease.out }}
          viewport={viewport}
        >
          {p.title}
        </motion.h2>
      </div>

      {/* Tagline */}
      <motion.p
        className="font-serif italic mb-10 lg:mb-12"
        style={{ fontSize: "clamp(1.05rem, 1.9vw, 1.35rem)", color: "var(--txt-muted)" }}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: duration.slow, ease: ease.out }}
        viewport={viewport}
      >
        "The same mind made every layer."
      </motion.p>

      {/* Content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[54fr_46fr] gap-14 xl:gap-20 items-start">

        {/* Left: story */}
        <div>
          {/* Wipe divider */}
          <motion.div
            className="h-px mb-10 origin-left"
            style={{ background: "var(--brd)" }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.85, ease: ease.out }}
            viewport={{ once: true, amount: 0.8 }}
          />

          {/* Story blocks */}
          <div className="space-y-10 mb-10">
            {STORY_BLOCKS.map(({ label, text }, i) => text && (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * stagger.sm, duration: duration.slow, ease: ease.out }}
                viewport={viewportEarly}
              >
                <div className="flex items-center gap-4 mb-3">
                  <motion.div
                    className="h-px w-10 origin-left"
                    style={{ background: "linear-gradient(90deg, var(--acc), var(--acc-light))" }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ delay: i * stagger.sm + 0.1, duration: 0.5, ease: ease.out }}
                    viewport={viewportEarly}
                  />
                  <h3 className="text-[var(--text-overline)] uppercase tracking-[0.22em] font-medium text-accent">
                    {label}
                  </h3>
                </div>
                <p
                  className="text-foreground leading-[1.85] font-light"
                  style={{ fontSize: "clamp(0.9375rem, 1.35vw, 1.05rem)" }}
                >
                  {text}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Honest note */}
          {p.honest && (
            <motion.aside
              className="py-5 pl-6 mb-10 rounded-r-lg"
              style={{
                borderLeft: "2px solid var(--acc)",
                background: "linear-gradient(90deg, rgba(183,110,121,0.05) 0%, transparent 80%)",
              }}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: duration.slow, ease: ease.out }}
              viewport={{ once: true, amount: 0.6 }}
            >
              <p
                className="font-serif italic leading-relaxed"
                style={{ fontSize: "clamp(0.9rem, 1.3vw, 1rem)", color: "var(--txt-muted)" }}
              >
                {p.honest}
              </p>
            </motion.aside>
          )}

          {/* Divider */}
          <div className="h-px mb-8" style={{ background: "var(--brd)" }} />

          {/* Tech + links */}
          <motion.div
            className="flex flex-wrap items-center justify-between gap-5"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.slow, ease: ease.out }}
            viewport={viewport}
          >
            <div className="flex flex-wrap gap-2">
              {p.tech.map((t, i) => (
                <motion.span
                  key={t}
                  className="inline-flex items-center px-3 py-1.5 rounded-full border uppercase tracking-[0.13em] font-medium"
                  style={{
                    fontSize: "var(--text-overline)",
                    borderColor: "var(--brd)",
                    color: "var(--txt-muted)",
                    background: "var(--srf-1)",
                  }}
                  initial={{ opacity: 0, scale: 0.88 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04, duration: duration.base, ease: ease.gentle }}
                  viewport={viewport}
                >
                  {t}
                </motion.span>
              ))}
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <MagneticButton
                href={`/work/${p.id}`}
                aria-label={`View ${p.title} case study`}
              >
                View Case Study
                <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </MagneticButton>
              {p.repo && (
                <MagneticButton
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${p.title} on GitHub`}
                >
                  GitHub
                  <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </MagneticButton>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right: architecture visual */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 32, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: duration.cinematic, ease: ease.out, delay: 0.15 }}
          viewport={viewportEarly}
        >
          <FeaturedVisual />

          {/* Floating metric chips */}
          <motion.div
            className="absolute -top-4 -right-2 lg:-right-6 flex items-center gap-1.5 px-3.5 py-2 rounded-full border shadow-sm"
            style={{ background: "var(--srf-1)", borderColor: "var(--brd)" }}
            initial={{ opacity: 0, scale: 0.8, y: 8 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.45, ease: ease.gentle }}
            viewport={{ once: true }}
          >
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span
                className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full opacity-55"
                style={{ background: "rgb(34,197,94)" }}
              />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ background: "rgb(34,197,94)" }} />
            </span>
            <span className="text-[9px] uppercase tracking-[0.18em] font-medium whitespace-nowrap" style={{ color: "var(--txt-muted)" }}>
              Solo build
            </span>
          </motion.div>

          <motion.div
            className="absolute -bottom-3 -left-2 lg:-left-6 flex items-center px-3.5 py-2 rounded-full border shadow-sm"
            style={{ background: "var(--srf-1)", borderColor: "var(--brd)" }}
            initial={{ opacity: 0, scale: 0.8, y: -8 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.45, ease: ease.gentle }}
            viewport={{ once: true }}
          >
            <span className="text-[9px] uppercase tracking-[0.18em] font-medium whitespace-nowrap" style={{ color: "var(--txt-muted)" }}>
              4 months · Full deployment
            </span>
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
}

// ── Featured architecture visual ──────────────────────────────────────────────
// HandyMath: Camera → OpenCV OCR → SymPy solver → Django REST → PostgreSQL + Three.js

function FeaturedVisual() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl"
      style={{
        border: "1px solid var(--brd)",
        background: "var(--srf-1)",
        aspectRatio: "4 / 3",
      }}
      aria-hidden="true"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 40%, rgba(183,110,121,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.22,
          backgroundImage: "radial-gradient(circle, rgba(183,110,121,0.5) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage: "radial-gradient(ellipse 90% 90% at 50% 50%, black 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 90% 90% at 50% 50%, black 30%, transparent 80%)",
        }}
      />

      <svg viewBox="0 0 400 300" className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="feat-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--acc)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--acc)" stopOpacity="0.12" />
          </linearGradient>
          <filter id="feat-glow">
            <feGaussianBlur stdDeviation="3" in="SourceGraphic" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Top row: Camera → OpenCV → SymPy → Django → PostgreSQL */}
        {/* Camera */}
        <rect x="12" y="98" width="62" height="52" rx="8" fill="rgba(183,110,121,0.05)" stroke="rgba(183,110,121,0.25)" strokeWidth="0.9" />
        <text x="43" y="120" textAnchor="middle" fontSize="14" fontFamily="inherit">📷</text>
        <text x="43" y="136" textAnchor="middle" fontSize="7.5" fill="var(--txt)" fontFamily="inherit">Camera</text>
        <text x="43" y="146" textAnchor="middle" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="inherit">input</text>

        <line x1="74" y1="124" x2="96" y2="124" stroke="url(#feat-grad)" strokeWidth="1.3" strokeDasharray="4 3" />
        <text x="85" y="119" textAnchor="middle" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="monospace">OCR</text>

        {/* OpenCV */}
        <rect x="96" y="94" width="72" height="60" rx="8" fill="rgba(183,110,121,0.08)" stroke="rgba(183,110,121,0.28)" strokeWidth="1" />
        <text x="132" y="116" textAnchor="middle" fontSize="9" fill="var(--acc)" fontFamily="monospace" fontWeight="700">OpenCV</text>
        <text x="132" y="129" textAnchor="middle" fontSize="7" fill="var(--txt-subtle)" fontFamily="inherit">binarize</text>
        <text x="132" y="140" textAnchor="middle" fontSize="7" fill="var(--txt-subtle)" fontFamily="inherit">denoise</text>
        <text x="132" y="150" textAnchor="middle" fontSize="7" fill="var(--txt-subtle)" fontFamily="inherit">detect regions</text>

        <line x1="168" y1="124" x2="192" y2="124" stroke="url(#feat-grad)" strokeWidth="1.3" strokeDasharray="4 3" />

        {/* SymPy */}
        <rect x="192" y="88" width="72" height="72" rx="8" fill="rgba(183,110,121,0.10)" stroke="var(--acc)" strokeWidth="1.4" filter="url(#feat-glow)" />
        <text x="228" y="108" textAnchor="middle" fontSize="9" fill="var(--acc)" fontFamily="monospace" fontWeight="700">SymPy</text>
        <text x="228" y="121" textAnchor="middle" fontSize="7" fill="var(--txt)" fontFamily="inherit">parse expr</text>
        <text x="228" y="132" textAnchor="middle" fontSize="7" fill="var(--txt)" fontFamily="inherit">solve symbolic</text>
        <text x="228" y="143" textAnchor="middle" fontSize="7" fill="var(--txt-subtle)" fontFamily="inherit">step-by-step</text>
        <text x="228" y="154" textAnchor="middle" fontSize="7" fill="var(--txt-subtle)" fontFamily="inherit">output</text>

        <line x1="264" y1="124" x2="286" y2="124" stroke="url(#feat-grad)" strokeWidth="1.3" strokeDasharray="4 3" />

        {/* Django REST */}
        <rect x="286" y="94" width="70" height="60" rx="8" fill="rgba(183,110,121,0.07)" stroke="rgba(183,110,121,0.28)" strokeWidth="1" />
        <text x="321" y="112" textAnchor="middle" fontSize="8" fill="var(--acc)" fontFamily="monospace" fontWeight="700">Django</text>
        <text x="321" y="124" textAnchor="middle" fontSize="7" fill="var(--txt)" fontFamily="inherit">REST API</text>
        <text x="321" y="136" textAnchor="middle" fontSize="7" fill="var(--txt-subtle)" fontFamily="inherit">JWT auth</text>
        <text x="321" y="148" textAnchor="middle" fontSize="7" fill="var(--txt-subtle)" fontFamily="inherit">serializers</text>

        <line x1="356" y1="124" x2="374" y2="124" stroke="url(#feat-grad)" strokeWidth="1.3" strokeDasharray="4 3" />

        {/* PostgreSQL */}
        <rect x="326" y="188" width="62" height="46" rx="8" fill="rgba(183,110,121,0.05)" stroke="rgba(183,110,121,0.22)" strokeWidth="0.9" />
        <line x1="321" y1="154" x2="321" y2="202" stroke="rgba(183,110,121,0.25)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="321" y1="202" x2="326" y2="202" stroke="rgba(183,110,121,0.25)" strokeWidth="1" />
        <text x="357" y="207" textAnchor="middle" fontSize="7" fill="var(--txt)" fontFamily="inherit">PostgreSQL</text>
        <text x="357" y="219" textAnchor="middle" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="inherit">Progress</text>
        <text x="357" y="229" textAnchor="middle" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="inherit">schema</text>

        {/* Three.js branch — going down from SymPy */}
        <line x1="228" y1="160" x2="228" y2="202" stroke="rgba(183,110,121,0.3)" strokeWidth="1" strokeDasharray="4 3" />
        <rect x="170" y="202" width="116" height="42" rx="8" fill="rgba(183,110,121,0.07)" stroke="rgba(183,110,121,0.3)" strokeWidth="1" />
        <text x="228" y="219" textAnchor="middle" fontSize="8" fill="var(--acc)" fontFamily="monospace" fontWeight="700">Three.js</text>
        <text x="228" y="232" textAnchor="middle" fontSize="7" fill="var(--txt-subtle)" fontFamily="inherit">3D function graph</text>
        <text x="228" y="242" textAnchor="middle" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="inherit">React hook lifecycle</text>

        {/* React client top-right */}
        <rect x="374" y="94" width="18" height="60" rx="4" fill="rgba(183,110,121,0.05)" stroke="rgba(183,110,121,0.2)" strokeWidth="0.7" />
        <text x="383" y="128" textAnchor="middle" fontSize="7" fill="var(--txt-subtle)" fontFamily="monospace" transform="rotate(-90 383 128)">React</text>

        {/* Animated dots */}
        <circle r="2.2" fill="var(--acc)" opacity="0.75">
          <animateMotion dur="2.6s" repeatCount="indefinite"><mpath href="#fp1" /></animateMotion>
        </circle>
        <path id="fp1" d="M74,124 L96,124" fill="none" />
        <circle r="2.2" fill="var(--acc)" opacity="0.75">
          <animateMotion dur="2.6s" begin="0.85s" repeatCount="indefinite"><mpath href="#fp2" /></animateMotion>
        </circle>
        <path id="fp2" d="M168,124 L192,124" fill="none" />
        <circle r="2.2" fill="var(--acc)" opacity="0.75">
          <animateMotion dur="2.6s" begin="1.7s" repeatCount="indefinite"><mpath href="#fp3" /></animateMotion>
        </circle>
        <path id="fp3" d="M264,124 L286,124" fill="none" />

        <text x="12" y="30" fontSize="8" fill="var(--txt-subtle)" fontFamily="monospace" opacity="0.6">System Architecture · HandyMath</text>
        <text x="12" y="42" fontSize="7" fill="var(--txt-subtle)" fontFamily="monospace" opacity="0.5">Camera → OCR → Symbolic solver → API → 3D viz</text>
      </svg>
    </div>
  );
}

// ── More projects section ──────────────────────────────────────────────────────

function MoreSection() {
  return (
    <>
      {/* Header */}
      <motion.div
        className="flex items-center gap-6 mb-10"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: duration.slow, ease: ease.out }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <span className="text-[var(--text-overline)] uppercase tracking-[0.22em] text-accent font-medium shrink-0">
          More Work
        </span>
        <div className="flex-1 h-px" style={{ background: "var(--brd)" }} />
        <span
          className="shrink-0 font-serif italic"
          style={{ fontSize: "var(--text-overline)", color: "var(--txt-subtle)" }}
        >
          {catalogProjects.length} projects
        </span>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
        {catalogProjects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </>
  );
}

// ── Catalog project card ───────────────────────────────────────────────────────

interface CardProps {
  project: Project;
  index: number;
}

const ProjectCard = React.memo(function ProjectCard({ project, index }: CardProps) {
  const { setMode } = useCursor();
  const prefersReduced = useReducedMotion();
  const router = useRouter();

  // 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 380, damping: 30 });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 380, damping: 30 });

  // Cursor shimmer
  const shimmerLeft = useTransform(mouseX, [-0.5, 0.5], [0, 100]);
  const shimmerTop  = useTransform(mouseY, [-0.5, 0.5], [0, 100]);
  const shimmerBg   = useMotionTemplate`radial-gradient(circle at ${shimmerLeft}% ${shimmerTop}%, rgba(183,110,121,0.10) 0%, transparent 52%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top)  / rect.height - 0.5);
  }
  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    setMode("default");
  }

  const hasProblem = !!project.problem;

  return (
    <motion.article
      className={cn(
        "card-gradient-border",
        "group relative flex flex-col rounded-2xl overflow-hidden",
      )}
      style={prefersReduced ? { cursor: "pointer" } : { transformPerspective: 900, rotateX, rotateY, cursor: "pointer" }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * stagger.xs, duration: duration.slow, ease: ease.out }}
      viewport={viewportEarly}
      whileHover={{ y: -5, transition: spring.snappy }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setMode("project")}
      onClick={() => router.push(`/work/${project.id}`)}
      tabIndex={0}
      role="link"
      aria-label={`View ${project.title} case study`}
      onKeyDown={(e) => { if (e.key === "Enter") router.push(`/work/${project.id}`); }}
    >
      {/* Shimmer overlay */}
      {!prefersReduced && (
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-600 rounded-2xl z-10"
          style={{ background: shimmerBg }}
          aria-hidden="true"
        />
      )}

      {/* ── Main content ─────────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-6 lg:p-7">

        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-5 relative z-10">
          <div className="min-w-0">
            <p
              className="text-[var(--text-overline)] uppercase tracking-[0.18em] font-medium mb-1 truncate"
              style={{ color: "var(--txt-subtle)" }}
            >
              {project.category}
            </p>
            <h3
              className="font-serif text-foreground leading-tight"
              style={{ fontSize: "clamp(1.125rem, 1.8vw, 1.35rem)" }}
            >
              {project.title}
            </h3>
            {project.status === "in-progress" && (
              <span className="inline-flex items-center gap-1.5 mt-2">
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ background: "#D4A76A" }}
                />
                <span
                  className="uppercase tracking-[0.15em] font-medium"
                  style={{ fontSize: "8.5px", color: "#D4A76A" }}
                >
                  In Progress
                </span>
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0 pt-0.5">
            <span
              className="text-[var(--text-overline)] font-medium tabular-nums"
              style={{ color: "var(--txt-subtle)" }}
            >
              {project.year}
            </span>
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-6 h-6 rounded-full border text-[var(--txt-subtle)] hover:border-[var(--acc)] hover:text-accent transition-colors duration-200"
                style={{ borderColor: "var(--brd)" }}
                aria-label={`View ${project.title} on GitHub`}
                onClick={(e) => e.stopPropagation()}
              >
                <ArrowUpRight size={11} strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Abstract visual preview */}
        <div className="relative mb-5 overflow-hidden rounded-xl" style={{ height: 148 }}>
          <ProjectVisual id={project.id} />
        </div>

        {/* System description */}
        <p
          className="text-muted-foreground font-light leading-relaxed mb-4 relative z-10 flex-1"
          style={{ fontSize: "clamp(0.875rem, 1.2vw, 0.9375rem)" }}
        >
          {project.system}
        </p>

        {/* Impact metric */}
        {project.metrics && (
          <p
            className="text-[var(--text-overline)] uppercase tracking-[0.16em] font-medium text-accent mb-4 relative z-10"
          >
            {project.metrics}
          </p>
        )}

        {/* Tech pills */}
        <div
          className="pt-4 border-t flex flex-wrap gap-1.5 relative z-10"
          style={{ borderColor: "var(--brd)" }}
        >
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="inline-flex items-center px-2.5 py-[3px] rounded-md border uppercase tracking-[0.09em] font-medium"
              style={{
                fontSize: "8.5px",
                color: "var(--txt-muted)",
                borderColor: "var(--brd)",
                background: "var(--srf-0)",
              }}
            >
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span
              className="inline-flex items-center px-2 py-[3px] rounded-md font-medium"
              style={{ fontSize: "8.5px", color: "var(--txt-subtle)", background: "var(--srf-0)" }}
            >
              +{project.tech.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* ── Hover story overlay ───────────────────────────────────────── */}
      {hasProblem && (
        <div
          className="absolute inset-x-0 bottom-0 z-20 translate-y-full group-hover:translate-y-0"
          style={{
            transition: "transform 0.48s cubic-bezier(0.22,1,0.36,1)",
            height: "52%",
            background: "var(--glass-bg)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            borderTop: "1px solid var(--glass-brd)",
            padding: "1.25rem 1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          {project.problem && (
            <div>
              <p
                className="text-[var(--text-overline)] uppercase tracking-[0.18em] font-medium text-accent mb-1"
              >
                Problem
              </p>
              <p
                className="font-light leading-snug"
                style={{ fontSize: "12px", color: "var(--txt-muted)" }}
              >
                {project.problem.length > 120
                  ? project.problem.slice(0, 120) + "…"
                  : project.problem}
              </p>
            </div>
          )}
          {project.solution && (
            <div>
              <p
                className="text-[var(--text-overline)] uppercase tracking-[0.18em] font-medium text-accent mb-1"
              >
                Solution
              </p>
              <p
                className="font-light leading-snug"
                style={{ fontSize: "12px", color: "var(--txt-muted)" }}
              >
                {project.solution.length > 100
                  ? project.solution.slice(0, 100) + "…"
                  : project.solution}
              </p>
            </div>
          )}
          {project.architecture && (
            <p
              className="font-mono text-[10px] leading-snug mt-auto pt-2"
              style={{ color: "var(--txt-subtle)", borderTop: "1px solid var(--brd)" }}
            >
              ⌥ {project.architecture}
            </p>
          )}
          <p
            className="text-[9px] uppercase tracking-[0.18em] font-medium mt-3 flex items-center gap-1"
            style={{ color: "rgba(183,110,121,0.7)" }}
          >
            Full Case Study
            <ArrowUpRight size={10} strokeWidth={1.75} aria-hidden="true" />
          </p>
        </div>
      )}
    </motion.article>
  );
});

// ── Abstract project visuals ───────────────────────────────────────────────────
// SVG-based abstract representations — never fake screenshots.

function ProjectVisual({ id }: { id: string }) {
  const BG = (
    <div
      className="absolute inset-0"
      style={{ background: "radial-gradient(ellipse 80% 70% at 50% 40%, rgba(183,110,121,0.07) 0%, transparent 70%)" }}
    />
  );

  const base = "absolute inset-0 w-full h-full";

  if (id === "riad-lbanat") {
    return (
      <div className="absolute inset-0" style={{ background: "var(--srf-1)" }} aria-hidden="true">
        {BG}
        <svg viewBox="0 0 320 148" className={base}>
          {/* Table header */}
          <rect x="20" y="20" width="280" height="22" rx="4" fill="rgba(183,110,121,0.12)" stroke="rgba(183,110,121,0.25)" strokeWidth="0.8" />
          <text x="36" y="34" fontSize="7" fill="var(--acc)" fontFamily="monospace" fontWeight="700">ORDER</text>
          <text x="96" y="34" fontSize="7" fill="var(--acc)" fontFamily="monospace" fontWeight="700">ITEM</text>
          <text x="180" y="34" fontSize="7" fill="var(--acc)" fontFamily="monospace" fontWeight="700">STATUS</text>
          <text x="250" y="34" fontSize="7" fill="var(--acc)" fontFamily="monospace" fontWeight="700">TOTAL</text>
          {/* Rows */}
          {[
            { y: 55,  id: "#4821", item: "Tagine · 2×", status: "Done",    total: "240 MAD", hi: false },
            { y: 76,  id: "#4822", item: "Couscous · 1×", status: "Prep",  total: "85 MAD",  hi: true  },
            { y: 97,  id: "#4823", item: "Mint Tea · 4×", status: "Sent",  total: "60 MAD",  hi: false },
            { y: 118, id: "#4824", item: "Mechoui · 1×", status: "New",    total: "320 MAD", hi: false },
          ].map(({ y, id: oid, item, status, total, hi }) => (
            <g key={y}>
              {hi && <rect x="20" y={y - 12} width="280" height="18" rx="3" fill="rgba(183,110,121,0.07)" />}
              <text x="36" y={y} fontSize="7" fill="var(--txt-muted)" fontFamily="monospace">{oid}</text>
              <text x="96" y={y} fontSize="7" fill={hi ? "var(--txt)" : "var(--txt-subtle)"} fontFamily="inherit">{item}</text>
              <rect x="178" y={y - 10} width="38" height="13" rx="4"
                fill={status === "Done" ? "rgba(34,197,94,0.12)" : status === "New" ? "rgba(183,110,121,0.14)" : "rgba(234,179,8,0.12)"}
                stroke={status === "Done" ? "rgba(34,197,94,0.3)" : status === "New" ? "rgba(183,110,121,0.3)" : "rgba(234,179,8,0.3)"}
                strokeWidth="0.6" />
              <text x="197" y={y} textAnchor="middle" fontSize="6.5"
                fill={status === "Done" ? "rgb(34,197,94)" : status === "New" ? "var(--acc)" : "rgb(202,138,4)"}
                fontFamily="inherit">{status}</text>
              <text x="250" y={y} fontSize="7" fill="var(--txt-subtle)" fontFamily="monospace">{total}</text>
            </g>
          ))}
          <line x1="20" y1="130" x2="300" y2="130" stroke="rgba(183,110,121,0.1)" strokeWidth="0.6" />
        </svg>
      </div>
    );
  }

  if (id === "flowforge-etl") {
    return (
      <div className="absolute inset-0" style={{ background: "var(--srf-1)" }} aria-hidden="true">
        {BG}
        <svg viewBox="0 0 320 148" className={base}>
          <defs>
            <linearGradient id="flow-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--acc)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="var(--acc)" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          {/* Pipeline nodes */}
          {[
            { x: 24,  label: "RAW",       sub: "CSV files",   icon: "📂" },
            { x: 97,  label: "TRANSFORM", sub: "Pandas",      icon: "⚡" },
            { x: 184, label: "STORE",     sub: "SQLAlchemy",  icon: "🗄" },
            { x: 257, label: "EXPOSE",    sub: "FastAPI",     icon: "🔌" },
          ].map(({ x, label, sub, icon }, i) => (
            <g key={i}>
              <rect x={x} y="45" width="55" height="58" rx="8"
                fill={i === 1 || i === 2 ? "rgba(183,110,121,0.10)" : "rgba(183,110,121,0.05)"}
                stroke={i === 1 ? "var(--acc)" : "rgba(183,110,121,0.25)"}
                strokeWidth={i === 1 ? "1.2" : "0.8"} />
              <text x={x + 27} y="66" textAnchor="middle" fontSize="14" fontFamily="inherit">{icon}</text>
              <text x={x + 27} y="82" textAnchor="middle" fontSize="7" fill="var(--txt)" fontFamily="inherit" fontWeight={i === 1 ? "600" : "400"}>{label}</text>
              <text x={x + 27} y="94" textAnchor="middle" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="monospace">{sub}</text>
            </g>
          ))}
          {/* Arrows */}
          {[79, 152, 239].map((x) => (
            <g key={x}>
              <line x1={x} y1="74" x2={x + 18} y2="74" stroke="url(#flow-grad)" strokeWidth="1.2" strokeDasharray="4 3" />
              <polygon points={`${x + 18},70 ${x + 25},74 ${x + 18},78`} fill="rgba(183,110,121,0.4)" />
            </g>
          ))}
          {/* Animated dot */}
          <circle r="2.5" fill="var(--acc)" opacity="0.8">
            <animateMotion dur="3s" repeatCount="indefinite">
              <mpath href="#pipeline-path" />
            </animateMotion>
          </circle>
          <path id="pipeline-path" d="M24,74 L312,74" fill="none" />
          {/* Labels */}
          <text x="160" y="128" textAnchor="middle" fontSize="7" fill="var(--txt-subtle)" fontFamily="monospace" opacity="0.7">
            Automated · Zero manual steps
          </text>
        </svg>
      </div>
    );
  }

  if (id === "nacim2") {
    return (
      <div className="absolute inset-0" style={{ background: "var(--srf-1)" }} aria-hidden="true">
        {BG}
        <svg viewBox="0 0 320 148" className={base}>
          {/* Search bar */}
          <rect x="20" y="16" width="280" height="20" rx="6" fill="rgba(183,110,121,0.05)" stroke="rgba(183,110,121,0.2)" strokeWidth="0.8" />
          <text x="35" y="29" fontSize="7.5" fill="var(--txt-subtle)" fontFamily="inherit">🔍  Search land in Rabat…</text>
          {/* Property cards grid 3×2 */}
          {[
            { x: 20,  y: 48, hi: false },
            { x: 120, y: 48, hi: true  },
            { x: 220, y: 48, hi: false },
            { x: 20,  y: 98, hi: false },
            { x: 120, y: 98, hi: false },
            { x: 220, y: 98, hi: false },
          ].map(({ x, y, hi }, i) => (
            <g key={i}>
              <rect x={x} y={y} width="90" height="44" rx="6"
                fill={hi ? "rgba(183,110,121,0.10)" : "rgba(183,110,121,0.04)"}
                stroke={hi ? "var(--acc)" : "rgba(183,110,121,0.18)"}
                strokeWidth={hi ? "1.2" : "0.7"} />
              {/* Land icon */}
              <rect x={x + 6} y={y + 6} width="20" height="14" rx="2" fill={hi ? "rgba(183,110,121,0.25)" : "rgba(183,110,121,0.1)"} />
              <text x={x + 16} y={y + 17} textAnchor="middle" fontSize="9" fontFamily="inherit">🏡</text>
              <rect x={x + 32} y={y + 8} width="45" height="4" rx="2" fill="rgba(183,110,121,0.12)" />
              <rect x={x + 32} y={y + 16} width="30" height="3" rx="1.5" fill="rgba(183,110,121,0.08)" />
              <rect x={x + 32} y={y + 23} width="38" height="3" rx="1.5" fill="rgba(183,110,121,0.08)" />
              <text x={x + 8} y={y + 40} fontSize="6" fill={hi ? "var(--acc)" : "var(--txt-subtle)"} fontFamily="monospace">
                {hi ? "✓ Selected" : `${120 + i * 35}m²`}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (id === "yazaki") {
    return (
      <div className="absolute inset-0" style={{ background: "var(--srf-1)" }} aria-hidden="true">
        {BG}
        <svg viewBox="0 0 320 148" className={base}>
          <text x="20" y="28" fontSize="8.5" fill="var(--txt-subtle)" fontFamily="inherit">Weekly BOM Processing Time</text>
          {/* Before bar */}
          <text x="20" y="56" fontSize="7.5" fill="var(--txt-muted)" fontFamily="inherit">Before</text>
          <rect x="20" y="62" width="248" height="22" rx="5" fill="rgba(183,110,121,0.08)" stroke="rgba(183,110,121,0.2)" strokeWidth="0.8" />
          <rect x="20" y="62" width="248" height="22" rx="5" fill="rgba(183,110,121,0.18)" />
          <text x="275" y="77" fontSize="9" fill="var(--txt-muted)" fontFamily="monospace" fontWeight="700">8h</text>
          {/* After bar */}
          <text x="20" y="106" fontSize="7.5" fill="var(--txt-muted)" fontFamily="inherit">After</text>
          <rect x="20" y="112" width="248" height="22" rx="5" fill="rgba(183,110,121,0.04)" stroke="rgba(183,110,121,0.15)" strokeWidth="0.8" />
          <rect x="20" y="112" width="9" height="22" rx="5" fill="var(--acc)" />
          <text x="275" y="127" fontSize="9" fill="var(--acc)" fontFamily="monospace" fontWeight="700">4m</text>
          {/* Delta label */}
          <text x="160" y="95" textAnchor="middle" fontSize="7.5" fill="var(--txt-subtle)" fontFamily="inherit" opacity="0.8">
            ↓ 99.2% reduction
          </text>
        </svg>
      </div>
    );
  }

  if (id === "mindtrace") {
    return (
      <div className="absolute inset-0" style={{ background: "var(--srf-1)" }} aria-hidden="true">
        {BG}
        <svg width="100%" height="100%" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet">
          {/* Decision flow: input → scoring layers → verdict */}
          {/* Input node */}
          <rect x="20" y="85" width="60" height="30" rx="6"
            fill="rgba(130,180,212,0.12)" stroke="rgba(130,180,212,0.35)" strokeWidth="1" />
          <text x="50" y="104" textAnchor="middle" fill="rgba(130,180,212,0.8)" fontSize="7" fontFamily="monospace">preferences</text>
          {/* Arrow */}
          <line x1="80" y1="100" x2="105" y2="100" stroke="rgba(130,180,212,0.3)" strokeWidth="1" markerEnd="url(#arr)" />
          {/* MCDA box */}
          <rect x="108" y="72" width="72" height="56" rx="8"
            fill="rgba(183,110,121,0.10)" stroke="rgba(183,110,121,0.40)" strokeWidth="1.2" />
          <text x="144" y="95" textAnchor="middle" fill="rgba(183,110,121,0.9)" fontSize="7.5" fontFamily="monospace" fontWeight="600">MCDA</text>
          <text x="144" y="108" textAnchor="middle" fill="rgba(183,110,121,0.6)" fontSize="6" fontFamily="monospace">scoring</text>
          <text x="144" y="120" textAnchor="middle" fill="rgba(183,110,121,0.5)" fontSize="5.5" fontFamily="monospace">deterministic</text>
          {/* Arrow */}
          <line x1="180" y1="100" x2="205" y2="100" stroke="rgba(183,110,121,0.3)" strokeWidth="1" markerEnd="url(#arr2)" />
          {/* Verdict */}
          <rect x="208" y="82" width="70" height="36" rx="6"
            fill="rgba(107,168,120,0.10)" stroke="rgba(107,168,120,0.35)" strokeWidth="1" />
          <text x="243" y="99" textAnchor="middle" fill="rgba(107,168,120,0.9)" fontSize="7" fontFamily="monospace" fontWeight="600">ACCEPT</text>
          <text x="243" y="110" textAnchor="middle" fill="rgba(107,168,120,0.5)" fontSize="5.5" fontFamily="monospace">p=0.87 ± 0.06</text>
          {/* LLM label (below) */}
          <text x="144" y="148" textAnchor="middle" fill="rgba(130,180,212,0.4)" fontSize="6" fontFamily="monospace">LLM: explain only ↑</text>
          <defs>
            <marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="rgba(130,180,212,0.4)" />
            </marker>
            <marker id="arr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="rgba(183,110,121,0.4)" />
            </marker>
          </defs>
        </svg>
      </div>
    );
  }

  if (id === "meowverse") {
    return (
      <div className="absolute inset-0" style={{ background: "var(--srf-1)" }} aria-hidden="true">
        {BG}
        <svg width="100%" height="100%" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet">
          {/* Cat breed card + confidence bar + Grad-CAM hint */}
          <rect x="30" y="30" width="80" height="80" rx="10"
            fill="rgba(183,110,121,0.08)" stroke="rgba(183,110,121,0.25)" strokeWidth="1" />
          {/* Cat face (simple) */}
          <circle cx="70" cy="62" r="18" fill="rgba(183,110,121,0.15)" stroke="rgba(183,110,121,0.30)" strokeWidth="1" />
          <circle cx="64" cy="59" r="2.5" fill="rgba(183,110,121,0.6)" />
          <circle cx="76" cy="59" r="2.5" fill="rgba(183,110,121,0.6)" />
          <path d="M66,68 Q70,72 74,68" stroke="rgba(183,110,121,0.5)" strokeWidth="1" fill="none" strokeLinecap="round" />
          {/* Ears */}
          <polygon points="55,46 60,36 65,46" fill="rgba(183,110,121,0.20)" stroke="rgba(183,110,121,0.30)" strokeWidth="0.8" />
          <polygon points="75,46 80,36 85,46" fill="rgba(183,110,121,0.20)" stroke="rgba(183,110,121,0.30)" strokeWidth="0.8" />
          {/* Grad-CAM overlay hint */}
          <rect x="30" y="30" width="80" height="80" rx="10"
            fill="url(#gcam)" opacity="0.35" />
          {/* Breed label */}
          <text x="70" y="122" textAnchor="middle" fill="rgba(183,110,121,0.8)" fontSize="7" fontFamily="monospace">British Shorthair</text>
          {/* Confidence bar */}
          <rect x="130" y="40" width="110" height="8" rx="3" fill="rgba(107,168,120,0.10)" stroke="rgba(107,168,120,0.2)" strokeWidth="0.8" />
          <rect x="130" y="40" width="96" height="8" rx="3" fill="rgba(107,168,120,0.45)" />
          <text x="130" y="60" fill="rgba(107,168,120,0.7)" fontSize="6.5" fontFamily="monospace">top-1  87.5%</text>
          {/* Test badge */}
          <rect x="130" y="70" width="110" height="22" rx="4"
            fill="rgba(130,180,212,0.08)" stroke="rgba(130,180,212,0.20)" strokeWidth="0.8" />
          <text x="185" y="82" textAnchor="middle" fill="rgba(130,180,212,0.75)" fontSize="6.5" fontFamily="monospace">457 backend tests ✓</text>
          <text x="185" y="92" textAnchor="middle" fill="rgba(130,180,212,0.55)" fontSize="6" fontFamily="monospace">193 frontend tests ✓</text>
          {/* Provenance tag */}
          <rect x="130" y="102" width="72" height="14" rx="10"
            fill="rgba(212,167,106,0.10)" stroke="rgba(212,167,106,0.25)" strokeWidth="0.8" />
          <text x="166" y="112" textAnchor="middle" fill="rgba(212,167,106,0.75)" fontSize="5.5" fontFamily="monospace" letterSpacing="0.08em">REAL PREDICTION</text>
          <defs>
            <radialGradient id="gcam" cx="60%" cy="55%" r="45%">
              <stop offset="0%" stopColor="rgba(212,167,106,0.7)" />
              <stop offset="100%" stopColor="rgba(212,167,106,0)" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    );
  }

  if (id === "novabank360") {
    return (
      <div className="absolute inset-0" style={{ background: "var(--srf-1)" }} aria-hidden="true">
        {BG}
        <svg viewBox="0 0 320 148" className={base}>
          {/* Axes */}
          <line x1="30" y1="20" x2="30" y2="120" stroke="rgba(183,110,121,0.2)" strokeWidth="0.8" />
          <line x1="30" y1="120" x2="300" y2="120" stroke="rgba(183,110,121,0.2)" strokeWidth="0.8" />
          {/* Grid lines */}
          {[40, 60, 80, 100].map((y) => (
            <line key={y} x1="30" y1={y} x2="300" y2={y} stroke="rgba(183,110,121,0.07)" strokeWidth="0.6" strokeDasharray="4 4" />
          ))}
          {/* Confidence band */}
          <path
            d="M30,95 C60,88 90,72 120,70 C150,68 180,58 210,50 C240,42 270,35 300,30 L300,60 C270,65 240,70 210,75 C180,78 150,84 120,92 C90,98 60,105 30,108 Z"
            fill="rgba(183,110,121,0.10)"
          />
          {/* Main forecast line */}
          <path
            d="M30,95 C60,88 90,72 120,70 C150,68 180,58 210,50 C240,42 270,35 300,30"
            fill="none" stroke="var(--acc)" strokeWidth="1.8" strokeLinecap="round"
          />
          {/* Prediction boundary */}
          <line x1="210" y1="20" x2="210" y2="120" stroke="rgba(183,110,121,0.35)" strokeWidth="1" strokeDasharray="4 3" />
          <text x="213" y="30" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="monospace">Predict →</text>
          {/* Axis labels */}
          <text x="20" y="128" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="monospace">t=0</text>
          <text x="284" y="128" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="monospace">t=n</text>
          <text x="14" y="52" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="monospace" transform="rotate(-90 14,52)">price</text>
          <text x="60" y="140" fontSize="7" fill="var(--txt-subtle)" fontFamily="inherit" opacity="0.7">LSTM · Keras · Confidence band</text>
        </svg>
      </div>
    );
  }

  if (id === "smart-rh") {
    return (
      <div className="absolute inset-0" style={{ background: "var(--srf-1)" }} aria-hidden="true">
        {BG}
        <svg viewBox="0 0 320 148" className={base}>
          <defs>
            <linearGradient id="srh-g" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--acc)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--acc)" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          {/* Two tenant boxes on left */}
          {[
            { y: 24, label: "Tenant A", color: "rgba(183,110,121,0.12)" },
            { y: 78, label: "Tenant B", color: "rgba(183,110,121,0.07)" },
          ].map(({ y, label, color }) => (
            <g key={y}>
              <rect x="12" y={y} width="68" height="38" rx="6" fill={color} stroke="rgba(183,110,121,0.25)" strokeWidth="0.8" />
              <text x="46" y={y + 18} textAnchor="middle" fontSize="7.5" fill="var(--txt)" fontFamily="inherit">{label}</text>
              <text x="46" y={y + 30} textAnchor="middle" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="monospace">HR data</text>
            </g>
          ))}
          {/* Lines to RBAC */}
          <line x1="80" y1="43" x2="120" y2="75" stroke="url(#srh-g)" strokeWidth="1" strokeDasharray="4 3" />
          <line x1="80" y1="97" x2="120" y2="85" stroke="url(#srh-g)" strokeWidth="1" strokeDasharray="4 3" />
          {/* RBAC / Auth core */}
          <rect x="120" y="60" width="76" height="50" rx="8" fill="rgba(183,110,121,0.12)" stroke="var(--acc)" strokeWidth="1.2" />
          <text x="158" y="80" textAnchor="middle" fontSize="8" fill="var(--acc)" fontFamily="monospace" fontWeight="700">RBAC</text>
          <text x="158" y="93" textAnchor="middle" fontSize="7" fill="var(--txt)" fontFamily="inherit">Django + JWT</text>
          <text x="158" y="105" textAnchor="middle" fontSize="7" fill="var(--txt-subtle)" fontFamily="inherit">Row-level security</text>
          {/* Arrow to isolated PG */}
          <line x1="196" y1="85" x2="224" y2="85" stroke="url(#srh-g)" strokeWidth="1.2" strokeDasharray="4 3" />
          {/* PostgreSQL with RLS */}
          <rect x="224" y="62" width="72" height="46" rx="6" fill="rgba(183,110,121,0.06)" stroke="rgba(183,110,121,0.28)" strokeWidth="0.9" />
          <text x="260" y="81" textAnchor="middle" fontSize="7.5" fill="var(--txt)" fontFamily="inherit">PostgreSQL</text>
          <text x="260" y="93" textAnchor="middle" fontSize="6.5" fill="var(--acc)" fontFamily="monospace">Row-level</text>
          <text x="260" y="103" textAnchor="middle" fontSize="6.5" fill="var(--acc)" fontFamily="monospace">security</text>
          {/* AI badge bottom */}
          <rect x="120" y="124" width="76" height="18" rx="4" fill="rgba(183,110,121,0.07)" stroke="rgba(183,110,121,0.2)" strokeWidth="0.7" />
          <text x="158" y="136" textAnchor="middle" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="inherit">AI scoring · recruitment</text>
        </svg>
      </div>
    );
  }

  if (id === "recrute-ai") {
    return (
      <div className="absolute inset-0" style={{ background: "var(--srf-1)" }} aria-hidden="true">
        {BG}
        <svg viewBox="0 0 320 148" className={base}>
          <defs>
            <linearGradient id="rai-g" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--acc)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--acc)" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          {/* Pipeline: CV → NLP → Score */}
          {[
            { x: 14,  icon: "📄", label: "CV", sub: "Upload" },
            { x: 80,  icon: "🔍", label: "NLP", sub: "Parse" },
            { x: 148, icon: "⚖", label: "ML", sub: "Score" },
          ].map(({ x, icon, label, sub }) => (
            <g key={x}>
              <rect x={x} y="35" width="52" height="50" rx="7" fill="rgba(183,110,121,0.07)" stroke="rgba(183,110,121,0.25)" strokeWidth="0.9" />
              <text x={x + 26} y="57" textAnchor="middle" fontSize="13" fontFamily="inherit">{icon}</text>
              <text x={x + 26} y="71" textAnchor="middle" fontSize="7.5" fill="var(--txt)" fontFamily="inherit">{label}</text>
              <text x={x + 26} y="81" textAnchor="middle" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="inherit">{sub}</text>
            </g>
          ))}
          {/* Arrows */}
          {[66, 132].map((x) => (
            <line key={x} x1={x} y1="60" x2={x + 14} y2="60" stroke="url(#rai-g)" strokeWidth="1.2" strokeDasharray="4 3" />
          ))}
          {/* Ranked candidates */}
          <text x="228" y="30" textAnchor="middle" fontSize="7.5" fill="var(--txt-subtle)" fontFamily="inherit">Ranked</text>
          {[
            { score: 94, label: "Candidate A", top: true },
            { score: 78, label: "Candidate B", top: false },
            { score: 61, label: "Candidate C", top: false },
          ].map(({ score, label, top }, i) => (
            <g key={i}>
              <rect x="206" y={40 + i * 32} width="104" height="24" rx="5"
                fill={top ? "rgba(183,110,121,0.10)" : "rgba(183,110,121,0.04)"}
                stroke={top ? "var(--acc)" : "rgba(183,110,121,0.18)"}
                strokeWidth={top ? "1" : "0.7"} />
              <text x="214" y={56 + i * 32} fontSize="7" fill="var(--txt-subtle)" fontFamily="monospace">{score}%</text>
              <text x="244" y={56 + i * 32} fontSize="7" fill={top ? "var(--txt)" : "var(--txt-subtle)"} fontFamily="inherit">{label}</text>
              <rect x="214" y={47 + i * 32} width={Math.round(score * 0.62)} height="4" rx="2"
                fill={top ? "var(--acc)" : "rgba(183,110,121,0.3)"} />
            </g>
          ))}
          <line x1="200" y1="60" x2="206" y2="52" stroke="url(#rai-g)" strokeWidth="1.1" strokeDasharray="3 3" />
          <text x="160" y="122" textAnchor="middle" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="monospace" opacity="0.8">ML · NLP · Explainable scores</text>
        </svg>
      </div>
    );
  }

  if (id === "hijabshop") {
    return (
      <div className="absolute inset-0" style={{ background: "var(--srf-1)" }} aria-hidden="true">
        {BG}
        <svg viewBox="0 0 320 148" className={base}>
          {/* Product grid */}
          {[
            { x: 14,  y: 18, hi: false },
            { x: 76,  y: 18, hi: true  },
            { x: 138, y: 18, hi: false },
            { x: 14,  y: 72, hi: false },
            { x: 76,  y: 72, hi: false },
            { x: 138, y: 72, hi: false },
          ].map(({ x, y, hi }, i) => (
            <g key={i}>
              <rect x={x} y={y} width="52" height="46" rx="5"
                fill={hi ? "rgba(183,110,121,0.10)" : "rgba(183,110,121,0.04)"}
                stroke={hi ? "var(--acc)" : "rgba(183,110,121,0.18)"}
                strokeWidth={hi ? "1.2" : "0.7"} />
              {/* Color swatch */}
              <rect x={x + 4} y={y + 4} width="20" height="14" rx="2"
                fill={hi ? "rgba(183,110,121,0.3)" : "rgba(183,110,121,0.12)"} />
              <rect x={x + 28} y={y + 6} width="18" height="3.5" rx="1.5" fill="rgba(183,110,121,0.15)" />
              <rect x={x + 28} y={y + 14} width="12" height="3" rx="1.5" fill="rgba(183,110,121,0.1)" />
              {hi && <text x={x + 26} y={y + 42} fontSize="6" fill="var(--acc)" fontFamily="monospace">Selected</text>}
            </g>
          ))}
          {/* Recommendation panel */}
          <rect x="204" y="12" width="108" height="122" rx="8" fill="rgba(183,110,121,0.08)" stroke="rgba(183,110,121,0.28)" strokeWidth="1" />
          <text x="258" y="30" textAnchor="middle" fontSize="7.5" fill="var(--acc)" fontFamily="monospace" fontWeight="700">AI Match</text>
          <line x1="214" y1="36" x2="302" y2="36" stroke="rgba(183,110,121,0.2)" strokeWidth="0.6" />
          {/* Color pairs */}
          {[
            { c1: "rgba(183,110,121,0.7)", c2: "rgba(139,90,100,0.5)", label: "Complementary" },
            { c1: "rgba(183,110,121,0.5)", c2: "rgba(220,160,100,0.6)", label: "Analogous" },
            { c1: "rgba(183,110,121,0.4)", c2: "rgba(120,120,120,0.5)", label: "Neutral pair" },
          ].map(({ c1, c2, label }, i) => (
            <g key={i}>
              <circle cx="224" cy={52 + i * 30} r="9" fill={c1} />
              <circle cx="242" cy={52 + i * 30} r="9" fill={c2} />
              <text x="260" y={56 + i * 30} fontSize="7" fill="var(--txt-subtle)" fontFamily="inherit">{label}</text>
            </g>
          ))}
          <text x="258" y="130" textAnchor="middle" fontSize="6.5" fill="var(--txt-subtle)" fontFamily="monospace" opacity="0.8">Color theory · AI</text>
        </svg>
      </div>
    );
  }

  if (id === "orderhub") {
    return (
      <div className="absolute inset-0" style={{ background: "var(--srf-1)" }} aria-hidden="true">
        {BG}
        <svg viewBox="0 0 320 148" className={base}>
          <defs>
            <linearGradient id="oh-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--acc)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="var(--acc)" stopOpacity="0.12" />
            </linearGradient>
            <filter id="oh-glow">
              <feGaussianBlur stdDeviation="2.5" in="SourceGraphic" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* Left: source stores */}
          {(["Store A", "Store B", "Store C"] as const).map((label, i) => (
            <g key={label}>
              <rect x="10" y={18 + i * 36} width="52" height="24" rx="5"
                fill="rgba(183,110,121,0.05)" stroke="rgba(183,110,121,0.2)" strokeWidth="0.7" />
              <text x="36" y={33 + i * 36} textAnchor="middle" fontSize="6.5"
                fill="var(--txt-subtle)" fontFamily="monospace">{label}</text>
              <line x1="62" y1={30 + i * 36} x2="102" y2="74"
                stroke="rgba(183,110,121,0.15)" strokeWidth="0.8" strokeDasharray="3 2" />
            </g>
          ))}

          {/* Center: OrderHub backend */}
          <rect x="100" y="46" width="82" height="56" rx="8"
            fill="rgba(183,110,121,0.12)" stroke="var(--acc)" strokeWidth="1.3" filter="url(#oh-glow)" />
          <text x="141" y="66" textAnchor="middle" fontSize="8" fill="var(--acc)" fontFamily="monospace" fontWeight="700">OrderHub</text>
          <text x="141" y="79" textAnchor="middle" fontSize="6.5" fill="var(--txt)" fontFamily="inherit">Webhook · API</text>
          <text x="141" y="91" textAnchor="middle" fontSize="6" fill="var(--txt-subtle)" fontFamily="monospace">Supabase</text>

          {/* Arrow to dashboard */}
          <line x1="182" y1="74" x2="206" y2="74" stroke="url(#oh-grad)" strokeWidth="1.2" strokeDasharray="4 3" />
          <polygon points="206,70 213,74 206,78" fill="rgba(183,110,121,0.45)" />

          {/* Right: dashboard */}
          <rect x="211" y="18" width="100" height="112" rx="7"
            fill="rgba(183,110,121,0.06)" stroke="rgba(183,110,121,0.2)" strokeWidth="0.8" />
          <rect x="211" y="18" width="100" height="18" rx="7"
            fill="rgba(183,110,121,0.09)" />
          <text x="261" y="30" textAnchor="middle" fontSize="6.5" fill="var(--acc)" fontFamily="monospace" fontWeight="700">Dashboard</text>

          {/* Order rows */}
          {[
            { oid: "#001", status: "New",     fill: "rgba(183,110,121,0.3)",  clr: "var(--acc)" },
            { oid: "#002", status: "Shipped", fill: "rgba(107,168,120,0.28)", clr: "#6BA878" },
            { oid: "#003", status: "Pending", fill: "rgba(212,167,106,0.28)", clr: "#D4A76A" },
            { oid: "#004", status: "Done",    fill: "rgba(34,197,94,0.18)",   clr: "rgb(34,197,94)" },
          ].map(({ oid, status, fill, clr }, i) => (
            <g key={oid}>
              <text x="220" y={50 + i * 22} fontSize="6.5" fill="var(--txt-subtle)" fontFamily="monospace">{oid}</text>
              <rect x="244" y={40 + i * 22} width="40" height="13" rx="3" fill={fill} />
              <text x="264" y={50 + i * 22} textAnchor="middle" fontSize="6" fill={clr} fontFamily="inherit">{status}</text>
            </g>
          ))}

          {/* Animated flow dots */}
          <circle r="2" fill="var(--acc)" opacity="0.85">
            <animateMotion dur="2.2s" repeatCount="indefinite">
              <mpath href="#oh-p1" />
            </animateMotion>
          </circle>
          <path id="oh-p1" d="M62,30 L102,74" fill="none" />
          <circle r="2" fill="var(--acc)" opacity="0.85">
            <animateMotion dur="2.2s" begin="0.7s" repeatCount="indefinite">
              <mpath href="#oh-p2" />
            </animateMotion>
          </circle>
          <path id="oh-p2" d="M62,66 L102,74" fill="none" />
          <circle r="2" fill="var(--acc)" opacity="0.85">
            <animateMotion dur="1.4s" begin="0.4s" repeatCount="indefinite">
              <mpath href="#oh-p3" />
            </animateMotion>
          </circle>
          <path id="oh-p3" d="M182,74 L206,74" fill="none" />

          {/* In-progress pulse */}
          <circle cx="302" cy="28" r="3.5" fill="#D4A76A" opacity="0.6">
            <animate attributeName="opacity" values="0.3;0.85;0.3" dur="2.2s" repeatCount="indefinite" />
          </circle>
          <text x="302" y="44" textAnchor="middle" fontSize="5.5" fill="#D4A76A" fontFamily="monospace">dev</text>

          <text x="10" y="140" fontSize="7" fill="var(--txt-subtle)" fontFamily="monospace" opacity="0.6">
            Multi-store · Real-time sync · Yzy Digital Technologies
          </text>
        </svg>
      </div>
    );
  }

  if (id === "kawaii-memory-game") {
    return (
      <div className="absolute inset-0" style={{ background: "var(--srf-1)" }} aria-hidden="true">
        {BG}
        <svg viewBox="0 0 320 148" className={base}>
          {/* Title */}
          <text x="14" y="20" fontSize="8.5" fill="var(--acc)" fontFamily="monospace" fontWeight="700" opacity="0.8">Kawaii Memory Game</text>

          {/* Card grid — 4 cols × 3 rows */}
          {[
            /* row 1 */
            { x: 14,  y: 28, state: "matched", sym: "♡" },
            { x: 64,  y: 28, state: "matched", sym: "♡" },
            { x: 114, y: 28, state: "up",      sym: "★" },
            { x: 164, y: 28, state: "up",      sym: "★" },
            { x: 214, y: 28, state: "down",    sym: ""  },
            { x: 264, y: 28, state: "down",    sym: ""  },
            /* row 2 */
            { x: 14,  y: 75, state: "down",    sym: ""  },
            { x: 64,  y: 75, state: "matched", sym: "✿" },
            { x: 114, y: 75, state: "down",    sym: ""  },
            { x: 164, y: 75, state: "matched", sym: "✿" },
            { x: 214, y: 75, state: "down",    sym: ""  },
            { x: 264, y: 75, state: "down",    sym: ""  },
            /* row 3 */
            { x: 14,  y: 122, state: "down",   sym: ""  },
            { x: 64,  y: 122, state: "down",   sym: ""  },
            { x: 114, y: 122, state: "down",   sym: ""  },
            { x: 164, y: 122, state: "down",   sym: ""  },
            { x: 214, y: 122, state: "down",   sym: ""  },
            { x: 264, y: 122, state: "down",   sym: ""  },
          ].map(({ x, y, state, sym }, i) => (
            <g key={i}>
              {state === "down" && (
                <>
                  <rect x={x} y={y} width="44" height="38" rx="5"
                    fill="rgba(183,110,121,0.10)" stroke="rgba(183,110,121,0.22)" strokeWidth="0.8" />
                  {/* kawaii back pattern — two small dots */}
                  <circle cx={x + 16} cy={y + 19} r="2.5" fill="rgba(183,110,121,0.30)" />
                  <circle cx={x + 28} cy={y + 19} r="2.5" fill="rgba(183,110,121,0.30)" />
                </>
              )}
              {state === "up" && (
                <>
                  <rect x={x} y={y} width="44" height="38" rx="5"
                    fill="rgba(183,110,121,0.18)" stroke="rgba(183,110,121,0.55)" strokeWidth="1" />
                  <text x={x + 22} y={y + 24} textAnchor="middle" fontSize="16"
                    fill="var(--acc)" dominantBaseline="middle">{sym}</text>
                </>
              )}
              {state === "matched" && (
                <>
                  <rect x={x} y={y} width="44" height="38" rx="5"
                    fill="rgba(107,168,120,0.12)" stroke="rgba(107,168,120,0.35)" strokeWidth="0.8" />
                  <text x={x + 22} y={y + 24} textAnchor="middle" fontSize="16"
                    fill="rgba(107,168,120,0.9)" dominantBaseline="middle">{sym}</text>
                </>
              )}
            </g>
          ))}

          {/* Score */}
          <rect x="14" y="30" width="0" height="0" />
          <text x="306" y="20" textAnchor="end" fontSize="7.5" fill="var(--txt-muted)" fontFamily="monospace">
            Pairs: 3 / 9
          </text>
        </svg>
      </div>
    );
  }

  // Default fallback (shouldn't be reached for known IDs)
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ background: "var(--srf-1)" }}
      aria-hidden="true"
    >
      {BG}
      <span className="text-[var(--txt-subtle)] font-mono text-xs uppercase tracking-widest">
        {id}
      </span>
    </div>
  );
}
