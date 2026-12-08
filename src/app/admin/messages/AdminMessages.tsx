"use client";

import { useCallback, useEffect, useState } from "react";

interface Msg {
  id: string;
  name: string;
  relation: string;
  role?: string;
  message: string;
  createdAt: string;
  status: "pending" | "approved";
}

/** Moderation screen: approve, hide or delete messages. Key = GUESTBOOK_ADMIN_KEY. */
export function AdminMessages() {
  const [key, setKey] = useState("");
  const [authed, setAuthed] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [error, setError] = useState("");

  const load = useCallback(async (k: string) => {
    setError("");
    const res = await fetch("/api/admin/messages", { headers: { "x-admin-key": k }, cache: "no-store" });
    if (!res.ok) {
      setAuthed(false);
      setError(res.status === 401 ? "Wrong key." : "Could not load messages.");
      return;
    }
    const d = await res.json();
    setMessages(d.messages ?? []);
    setAuthed(true);
    try { sessionStorage.setItem("gb-key", k); } catch {}
  }, []);

  useEffect(() => {
    let k: string | null = null;
    try { k = sessionStorage.getItem("gb-key"); } catch {}
    if (k) {
      const id = requestAnimationFrame(() => { setKey(k as string); load(k as string); });
      return () => cancelAnimationFrame(id);
    }
  }, [load]);

  async function act(id: string, action: "approve" | "hide" | "delete") {
    if (action === "delete" && !window.confirm("Delete this message for good?")) return;
    await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-key": key },
      body: JSON.stringify({ id, action }),
    });
    load(key);
  }

  const pending = messages.filter((m) => m.status === "pending");
  const approved = messages.filter((m) => m.status === "approved");

  return (
    <main className="min-h-screen py-16">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="font-serif text-4xl text-foreground mb-8">Messages</h1>

        {!authed ? (
          <form onSubmit={(e) => { e.preventDefault(); load(key); }} className="flex gap-3">
            <input type="password" value={key} onChange={(e) => setKey(e.target.value)} placeholder="Admin key"
              className="flex-1 rounded-full border px-5 py-3 bg-[var(--srf-1)]" style={{ borderColor: "var(--brd)" }} />
            <button className="rounded-full px-6 py-3 text-sm font-medium" style={{ background: "var(--txt)", color: "var(--srf-0)" }}>Open</button>
          </form>
        ) : (
          <>
            {[{ title: `Waiting for approval (${pending.length})`, list: pending }, { title: `On the site (${approved.length})`, list: approved }].map((g) => (
              <section key={g.title} className="mb-12">
                <h2 className="font-serif text-2xl mb-4 text-foreground">{g.title}</h2>
                {g.list.length === 0 && <p className="text-[var(--txt-muted)]">Nothing here.</p>}
                <ul className="space-y-4">
                  {g.list.map((m) => (
                    <li key={m.id} className="rounded-2xl border p-5" style={{ borderColor: "var(--brd)", background: "var(--srf-1)" }}>
                      <p className="text-sm font-medium text-foreground">{m.name} <span className="text-[var(--txt-muted)] font-normal">· {m.relation}{m.role ? ` · ${m.role}` : ""}</span></p>
                      <p className="text-xs text-[var(--txt-muted)] mb-3">{new Date(m.createdAt).toLocaleString()}</p>
                      <p className="whitespace-pre-line text-foreground">{m.message}</p>
                      <div className="mt-4 flex gap-2 text-sm">
                        {m.status === "pending"
                          ? <button onClick={() => act(m.id, "approve")} className="rounded-full px-4 py-2 font-medium" style={{ background: "var(--acc)", color: "#fff" }}>Approve</button>
                          : <button onClick={() => act(m.id, "hide")} className="rounded-full border px-4 py-2" style={{ borderColor: "var(--brd-strong)" }}>Hide</button>}
                        <button onClick={() => act(m.id, "delete")} className="rounded-full border px-4 py-2 text-[#A2424F]" style={{ borderColor: "var(--brd)" }}>Delete</button>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </>
        )}
        {error && <p className="mt-4 text-sm text-[#A2424F]">{error}</p>}
      </div>
    </main>
  );
}
