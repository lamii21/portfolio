"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heading } from "@/components/home/Heading";
import { MessageForm } from "@/components/home/MessageForm";
import { ease } from "@/lib/motion";

interface PublicMessage {
  id: string;
  name: string;
  relation: string;
  role?: string;
  message: string;
  createdAt: string;
}

/** "Kind words" — approved messages from professors, colleagues and friends, plus the form. */
export function Messages() {
  const [messages, setMessages] = useState<PublicMessage[] | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    let alive = true;
    fetch("/api/messages", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => alive && setMessages(Array.isArray(d.messages) ? d.messages : []))
      .catch(() => alive && setMessages([]));
    return () => { alive = false; };
  }, []);

  const has = messages && messages.length > 0;

  return (
    <section id="messages" aria-labelledby="messages-title" className="py-[var(--section-py)]">
      <div className="section-shell">
        <Heading
          id="messages-title"
          index="07"
          overline="Kind words"
          title="What people"
          accent="say about working with me."
          lede="Messages from professors, supervisors, colleagues and friends. Each one is read before it appears here."
        />

        <div className={`grid gap-8 ${has ? "lg:grid-cols-[1.25fr_1fr]" : "lg:grid-cols-[1fr_1.1fr]"} items-start`}>
          {/* Wall of messages */}
          <div>
            {messages === null ? (
              <div className="grid gap-4 sm:grid-cols-2" aria-hidden="true">
                {[0, 1].map((i) => <div key={i} className="h-40 rounded-[24px] animate-pulse" style={{ background: "var(--srf-1)" }} />)}
              </div>
            ) : has ? (
              <ul className="columns-1 sm:columns-2 gap-4 [&>li]:mb-4">
                {messages!.map((m, i) => (
                  <motion.li
                    key={m.id}
                    className="break-inside-avoid rounded-[24px] border p-6 relative"
                    style={{ borderColor: "var(--brd)", background: i % 3 === 0 ? "var(--srf-1)" : "var(--srf-0)" }}
                    initial={reduced ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, ease: ease.out, delay: (i % 4) * 0.06 }}
                  >
                    <span aria-hidden="true" className="absolute -top-3 left-6 font-serif text-5xl leading-none text-accent">“</span>
                    <blockquote className="font-serif italic text-[1.08rem] leading-relaxed text-foreground whitespace-pre-line pt-2">
                      {m.message}
                    </blockquote>
                    <footer className="mt-5 flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full font-serif text-lg text-[var(--srf-0)]" style={{ background: "var(--acc)" }} aria-hidden="true">
                        {m.name.charAt(0).toUpperCase()}
                      </span>
                      <span className="flex flex-col">
                        <span className="text-sm font-medium text-foreground">{m.name}</span>
                        <span className="text-xs text-[var(--txt-muted)]">{m.role ? `${m.relation} · ${m.role}` : m.relation}</span>
                      </span>
                    </footer>
                  </motion.li>
                ))}
              </ul>
            ) : (
              <div className="rounded-[28px] border border-dashed p-8 lg:p-10 flex flex-col gap-4" style={{ borderColor: "var(--brd-strong)" }}>
                <svg width="44" height="44" viewBox="0 0 100 100" aria-hidden="true">
                  <path d="M50 4 C54 38 62 46 96 50 C62 54 54 62 50 96 C46 62 38 54 4 50 C38 46 46 38 50 4 Z" fill="none" stroke="var(--acc)" strokeWidth="4" />
                </svg>
                <p className="font-serif text-2xl text-foreground">This wall is waiting for its first message.</p>
                <p className="text-[var(--txt-muted)] leading-relaxed">
                  If you have taught me, supervised me or built something with me, your words would mean a lot — and they help recruiters see how I work with people.
                </p>
              </div>
            )}
          </div>

          <MessageForm />
        </div>
      </div>
    </section>
  );
}
