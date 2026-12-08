"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { sections } from "@/data/profile";

/**
 * Star menu — a four-point old-rose star that splits apart into a
 * constellation of sections. Each point of the star flies off, and the
 * sections appear as stars on an arc. The active section glows.
 */

const PETALS = [
  // Each petal is one point of the star, drawn from the centre (50,50).
  { d: "M50 50 L44 40 L50 6 L56 40 Z",  dx: 0,   dy: -26, rot: -20 },
  { d: "M50 50 L60 44 L94 50 L60 56 Z", dx: 26,  dy: 0,   rot: 20 },
  { d: "M50 50 L56 60 L50 94 L44 60 Z", dx: 0,   dy: 26,  rot: -20 },
  { d: "M50 50 L40 56 L6 50 L40 44 Z",  dx: -26, dy: 0,   rot: 20 },
];

export function StarMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("hero");
  const [compact, setCompact] = useState(false);
  const [mounted, setMounted] = useState(false);
  const reduced = useReducedMotion();
  const firstLink = useRef<HTMLAnchorElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Track the section in view.
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Rendered into <body> through a portal: the page wrapper (template.tsx)
  // keeps a transform/filter, which would otherwise stop position:fixed
  // from sticking to the screen.
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Tighter constellation on small screens.
  useEffect(() => {
    const fit = () => setCompact(window.innerWidth < 640 || window.innerHeight < 640);
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  // Escape closes, focus moves into the menu when it opens.
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => firstLink.current?.focus(), 120);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Constellation: evenly spaced rows rising above the star, bowing out to
  // the left like a crescent so the labels never overlap.
  const n = sections.length;
  const step = compact ? 40 : 46;
  const bow = compact ? 34 : 70;
  const points = sections.map((s, i) => {
    const t = i / (n - 1);
    return { ...s, x: -10 - Math.sin(t * Math.PI) * bow, y: -(n - i) * step - 6 };
  });

  const activeLabel = sections.find((s) => s.id === active)?.label ?? "Menu";

  if (!mounted) return null;

  return createPortal(
    <>
      {/* Soft veil behind the open menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="veil"
            className="fixed inset-0 z-[90]"
            style={{ background: "radial-gradient(circle at calc(100% - 56px) calc(100% - 56px), color-mix(in srgb, var(--srf-0) 92%, transparent) 0%, color-mix(in srgb, var(--srf-0) 55%, transparent) 45%, transparent 75%)", backdropFilter: "blur(3px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <nav aria-label="Sections" className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-[95]">
        {/* Constellation */}
        <AnimatePresence>
          {open && (
            <motion.ul
              key="constellation"
              id="star-menu"
              className="absolute left-8 top-8"
              initial="closed"
              animate="open"
              exit="closed"
            >
              {/* Thread joining the stars */}
              <motion.svg
                className="absolute pointer-events-none overflow-visible"
                style={{ left: 0, top: 0 }}
                width="1" height="1"
                aria-hidden="true"
              >
                <motion.path
                  d={`M ${points.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")}`}
                  fill="none"
                  stroke="var(--acc)"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                  variants={{ closed: { pathLength: 0 }, open: { pathLength: 1 } }}
                  transition={{ duration: reduced ? 0 : 0.6, ease: "easeOut" }}
                />
              </motion.svg>

              {points.map((p, i) => {
                const isActive = p.id === active;
                return (
                  <motion.li
                    key={p.id}
                    className="absolute"
                    style={{ left: 0, top: 0 }}
                    variants={{
                      closed: { x: 0, y: 0, opacity: 0, scale: 0.4 },
                      open: { x: p.x, y: p.y, opacity: 1, scale: 1 },
                    }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 260, damping: 22, delay: i * 0.035 }
                    }
                  >
                    <a
                      ref={i === 0 ? firstLink : undefined}
                      href={`#${p.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? "location" : undefined}
                      className="group absolute -translate-y-1/2 flex flex-row-reverse items-center gap-2.5 whitespace-nowrap"
                      style={{ right: -11 }}
                    >
                      <svg width="22" height="22" viewBox="0 0 100 100" aria-hidden="true"
                        className="shrink-0 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-125 group-focus-visible:scale-125">
                        <path
                          d="M50 4 C54 38 62 46 96 50 C62 54 54 62 50 96 C46 62 38 54 4 50 C38 46 46 38 50 4 Z"
                          fill={isActive ? "var(--acc)" : "var(--srf-1)"}
                          stroke="var(--acc)"
                          strokeWidth="5"
                        />
                      </svg>
                      <span
                        className="rounded-full border px-3.5 py-1.5 text-[13px] font-medium shadow-sm transition-colors group-hover:border-[var(--acc)] group-hover:text-[var(--acc)]"
                        style={{
                          background: isActive ? "var(--txt)" : "var(--srf-1)",
                          color: isActive ? "var(--srf-0)" : "var(--txt)",
                          borderColor: isActive ? "var(--txt)" : "var(--brd)",
                        }}
                      >
                        <span className="font-serif italic text-[var(--acc)] mr-1.5">{String(i + 1).padStart(2, "0")}</span>
                        {p.label}
                      </span>
                    </a>
                  </motion.li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>

        {/* The star itself */}
        <button
          ref={button}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="star-menu"
          aria-label={open ? "Close section menu" : `Open section menu — current section: ${activeLabel}`}
          className="group relative grid place-items-center h-16 w-16 rounded-full border shadow-lg"
          style={{ background: "var(--srf-1)", borderColor: "var(--brd)" }}
        >
          {/* Halo ping while closed */}
          {!open && (
            <span
              aria-hidden="true"
              className="star-halo absolute inset-0 rounded-full border"
              style={{ borderColor: "var(--acc)", animation: "star-halo 2.8s ease-out infinite" }}
            />
          )}

          {/* Scroll-progress ring */}
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="32" cy="32" r="30" fill="none" stroke="var(--brd)" strokeWidth="1.5" />
            <motion.circle
              cx="32" cy="32" r="30" fill="none" stroke="var(--acc)" strokeWidth="1.5" strokeLinecap="round"
              style={{ pathLength: progress }}
            />
          </svg>

          {/* Four petals: together a star, apart a burst */}
          <svg
            viewBox="0 0 100 100"
            className={`relative h-9 w-9 overflow-visible ${open ? "" : "star-idle"}`}
            style={{ animation: open ? "none" : "star-breathe 4s ease-in-out infinite" }}
            aria-hidden="true"
          >
            {PETALS.map((pt, i) => (
              <motion.path
                key={i}
                d={pt.d}
                fill="var(--acc)"
                initial={false}
                animate={
                  open
                    ? { x: pt.dx * 1.6, y: pt.dy * 1.6, rotate: pt.rot * 3, opacity: 0, scale: 0.3 }
                    : { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }
                }
                style={{ originX: "50px", originY: "50px", transformBox: "view-box" }}
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 18, delay: i * 0.03 }}
              />
            ))}
            <motion.circle
              cx="50" cy="50" r="7"
              fill="var(--srf-1)"
              stroke="var(--acc)"
              strokeWidth="3"
              animate={{ scale: open ? 0 : 0.6 }}
              style={{ originX: "50px", originY: "50px" }}
            />
            {/* Close mark, revealed once the star has split */}
            <motion.g
              stroke="var(--acc)"
              strokeWidth="7"
              strokeLinecap="round"
              initial={false}
              animate={{ opacity: open ? 1 : 0, rotate: open ? 0 : -90, scale: open ? 1 : 0.4 }}
              transition={reduced ? { duration: 0 } : { delay: open ? 0.12 : 0, duration: 0.3 }}
              style={{ originX: "50px", originY: "50px" }}
            >
              <line x1="34" y1="34" x2="66" y2="66" />
              <line x1="66" y1="34" x2="34" y2="66" />
            </motion.g>
          </svg>
        </button>
      </nav>
    </>,
    document.body,
  );
}
