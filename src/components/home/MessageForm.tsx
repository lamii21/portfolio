"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send } from "lucide-react";

const RELATIONS = ["Professor", "Supervisor", "Colleague", "Classmate", "Friend", "Client"] as const;
const MAX = 700;

/** Form for leaving a recommendation. Messages wait for approval. */
export function MessageForm({ onSent }: { onSent?: () => void }) {
  const [name, setName] = useState("");
  const [relation, setRelation] = useState<string>("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, relation, role, message, consent, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setState("sent");
      onSent?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  const field =
    "w-full rounded-2xl border bg-[var(--srf-0)] px-4 py-3 text-[15px] text-foreground placeholder:text-[var(--txt-subtle)] outline-none transition-colors focus:border-[var(--acc)]";

  return (
    <div className="relative rounded-[28px] border p-6 lg:p-8" style={{ borderColor: "var(--brd)", background: "var(--srf-1)" }}>
      <AnimatePresence mode="wait">
        {state === "sent" ? (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center gap-4 py-10"
            role="status"
          >
            <svg width="56" height="56" viewBox="0 0 100 100" aria-hidden="true">
              <path d="M50 4 C54 38 62 46 96 50 C62 54 54 62 50 96 C46 62 38 54 4 50 C38 46 46 38 50 4 Z" fill="var(--acc)" />
            </svg>
            <p className="font-serif text-2xl text-foreground">Thank you, {name.split(" ")[0]}.</p>
            <p className="text-[var(--txt-muted)] max-w-sm">
              Your message is saved. It will appear on the site once Lamiae has read it.
            </p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} className="flex flex-col gap-4" noValidate>
            <p className="font-serif text-2xl text-foreground">Leave a message</p>
            <p className="text-sm text-[var(--txt-muted)] -mt-2">
              Worked with me, taught me, studied with me? A few honest words help recruiters more than anything I can write.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-[11px] uppercase tracking-[0.18em] font-medium text-[var(--txt-muted)]">Your name *</span>
                <input className={field} style={{ borderColor: "var(--brd)" }} value={name} onChange={(e) => setName(e.target.value)}
                  maxLength={60} required autoComplete="name" placeholder="Full name" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[11px] uppercase tracking-[0.18em] font-medium text-[var(--txt-muted)]">You are my… *</span>
                <select className={field} style={{ borderColor: "var(--brd)" }} value={relation} onChange={(e) => setRelation(e.target.value)} required>
                  <option value="" disabled>Choose</option>
                  {RELATIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-[11px] uppercase tracking-[0.18em] font-medium text-[var(--txt-muted)]">Role & organisation</span>
              <input className={field} style={{ borderColor: "var(--brd)" }} value={role} onChange={(e) => setRole(e.target.value)}
                maxLength={90} placeholder="e.g. Professor of Big Data, EMSI Rabat" />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="flex justify-between text-[11px] uppercase tracking-[0.18em] font-medium text-[var(--txt-muted)]">
                <span>Your message *</span>
                <span className="normal-case tracking-normal tabular-nums">{message.length}/{MAX}</span>
              </span>
              <textarea className={`${field} min-h-[140px] resize-y`} style={{ borderColor: "var(--brd)" }} value={message}
                onChange={(e) => setMessage(e.target.value)} maxLength={MAX} required
                placeholder="What was it like to work or study with Lamiae? English or French are both welcome." />
            </label>

            {/* Honeypot — hidden from people, tempting for bots */}
            <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)}
              className="absolute -left-[9999px] h-0 w-0 opacity-0" aria-hidden="true" name="website" />

            <label className="flex items-start gap-3 text-sm text-[var(--txt-muted)] cursor-pointer">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[var(--acc)]" />
              <span>I agree that my name, role and message can be shown publicly on this portfolio.</span>
            </label>

            {state === "error" && <p className="text-sm text-[#A2424F]" role="alert">{error}</p>}

            <button
              type="submit"
              disabled={state === "sending"}
              className="self-start inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-opacity disabled:opacity-60"
              style={{ background: "var(--txt)", color: "var(--srf-0)" }}
            >
              <Send size={15} aria-hidden="true" />
              {state === "sending" ? "Sending…" : "Send my message"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
