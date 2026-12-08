/**
 * Guestbook storage — recommendations left by professors, colleagues and friends.
 *
 * Production: Upstash Redis over its REST API. The Vercel ↔ Upstash
 * integration injects KV_REST_API_URL and KV_REST_API_TOKEN automatically
 * (UPSTASH_REDIS_REST_URL / _TOKEN are accepted too).
 *
 * Development without those variables: an in-memory store, so the form can
 * be tried locally. In production without them, the API reports that
 * messages are not open yet instead of losing anything.
 *
 * Every new message is "pending" and only appears on the site once Lamiae
 * approves it on /admin/messages.
 */

import { createHash, randomUUID } from "node:crypto";

export const RELATIONS = ["Professor", "Supervisor", "Colleague", "Classmate", "Friend", "Client"] as const;
export type Relation = (typeof RELATIONS)[number];
export type MessageStatus = "pending" | "approved";

export interface GuestMessage {
  id: string;
  name: string;
  relation: Relation;
  role?: string;      // e.g. "Professor of Data Science, EMSI"
  message: string;
  createdAt: string;  // ISO date
  status: MessageStatus;
}

/** What visitors receive — never more than this. */
export type PublicMessage = Pick<GuestMessage, "id" | "name" | "relation" | "role" | "message" | "createdAt">;

export const LIMITS = { name: 60, role: 90, message: 700, minMessage: 20 } as const;

const HASH_KEY = "guestbook:messages";

const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

export const storageReady = Boolean(url && token) || process.env.NODE_ENV !== "production";

// ── Low-level store ──────────────────────────────────────────────────────────

const memory = globalThis as unknown as { __guestbook?: Map<string, string>; __guestbookRate?: Map<string, number[]> };
memory.__guestbook ??= new Map();
memory.__guestbookRate ??= new Map();

async function redis<T = unknown>(command: (string | number)[]): Promise<T> {
  const res = await fetch(url as string, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Storage error ${res.status}`);
  const data = (await res.json()) as { result: T; error?: string };
  if (data.error) throw new Error(data.error);
  return data.result;
}

const useRedis = Boolean(url && token);

async function getAll(): Promise<GuestMessage[]> {
  let raw: string[];
  if (useRedis) {
    // HGETALL returns [field, value, field, value, ...]
    const flat = (await redis<string[]>(["HGETALL", HASH_KEY])) ?? [];
    raw = flat.filter((_, i) => i % 2 === 1);
  } else {
    raw = [...memory.__guestbook!.values()];
  }
  return raw
    .map((r) => { try { return JSON.parse(r) as GuestMessage; } catch { return null; } })
    .filter((m): m is GuestMessage => m !== null)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

async function put(m: GuestMessage) {
  const value = JSON.stringify(m);
  if (useRedis) await redis(["HSET", HASH_KEY, m.id, value]);
  else memory.__guestbook!.set(m.id, value);
}

async function remove(id: string) {
  if (useRedis) await redis(["HDEL", HASH_KEY, id]);
  else memory.__guestbook!.delete(id);
}

async function getOne(id: string): Promise<GuestMessage | null> {
  if (useRedis) {
    const r = await redis<string | null>(["HGET", HASH_KEY, id]);
    return r ? (JSON.parse(r) as GuestMessage) : null;
  }
  const r = memory.__guestbook!.get(id);
  return r ? (JSON.parse(r) as GuestMessage) : null;
}

// ── Public API ───────────────────────────────────────────────────────────────

export async function listApproved(): Promise<PublicMessage[]> {
  const all = await getAll();
  return all
    .filter((m) => m.status === "approved")
    .map(({ id, name, relation, role, message, createdAt }) => ({ id, name, relation, role, message, createdAt }));
}

export async function listAll(): Promise<GuestMessage[]> {
  return getAll();
}

export async function setStatus(id: string, status: MessageStatus) {
  const m = await getOne(id);
  if (!m) return false;
  await put({ ...m, status });
  return true;
}

export async function deleteMessage(id: string) {
  await remove(id);
  return true;
}

const clean = (s: unknown, max: number) =>
  typeof s === "string" ? s.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";

const cleanMessage = (s: unknown, max: number) =>
  typeof s === "string"
    ? s.replace(/\r\n/g, "\n").replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, " ").replace(/\n{3,}/g, "\n\n").trim().slice(0, max)
    : "";

export type CreateResult = { ok: true } | { ok: false; error: string; status: number };

export async function createMessage(input: Record<string, unknown>, ip: string): Promise<CreateResult> {
  // Honeypot: real people never fill the hidden "website" field.
  if (typeof input.website === "string" && input.website.length > 0) return { ok: true };

  const name = clean(input.name, LIMITS.name);
  const role = clean(input.role, LIMITS.role);
  const message = cleanMessage(input.message, LIMITS.message);
  const relation = RELATIONS.includes(input.relation as Relation) ? (input.relation as Relation) : null;

  if (name.length < 2) return { ok: false, error: "Please write your name.", status: 400 };
  if (!relation) return { ok: false, error: "Please choose how you know Lamiae.", status: 400 };
  if (message.length < LIMITS.minMessage) return { ok: false, error: `Your message needs at least ${LIMITS.minMessage} characters.`, status: 400 };
  if (input.consent !== true) return { ok: false, error: "Please agree that your name and message can be shown.", status: 400 };
  if ((message.match(/https?:\/\//g) ?? []).length > 1) return { ok: false, error: "Please keep links out of the message.", status: 400 };

  if (!(await allow(ip))) return { ok: false, error: "Too many messages from this connection. Please try again later.", status: 429 };

  await put({
    id: randomUUID(),
    name,
    relation,
    role: role || undefined,
    message,
    createdAt: new Date().toISOString(),
    status: "pending",
  });
  return { ok: true };
}

/** At most 3 messages per connection per hour. The IP is only kept as a hash. */
async function allow(ip: string): Promise<boolean> {
  const key = `guestbook:rate:${createHash("sha256").update(ip + (token ?? "dev")).digest("hex").slice(0, 32)}`;
  if (useRedis) {
    const count = await redis<number>(["INCR", key]);
    if (count === 1) await redis(["EXPIRE", key, 3600]);
    return count <= 3;
  }
  const now = Date.now();
  const hits = (memory.__guestbookRate!.get(key) ?? []).filter((t) => now - t < 3_600_000);
  hits.push(now);
  memory.__guestbookRate!.set(key, hits);
  return hits.length <= 3;
}

/** Constant-time comparison of the admin key. */
export function isAdmin(key: string | null): boolean {
  const expected = process.env.GUESTBOOK_ADMIN_KEY;
  if (!expected || !key) return process.env.NODE_ENV !== "production" && !expected && key === "dev";
  const a = createHash("sha256").update(key).digest();
  const b = createHash("sha256").update(expected).digest();
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}
