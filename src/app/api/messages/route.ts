import { NextResponse, type NextRequest } from "next/server";
import { createMessage, listApproved, storageReady } from "@/lib/messages";

export const dynamic = "force-dynamic";

/** Approved messages only — what the public section shows. */
export async function GET() {
  if (!storageReady) return NextResponse.json({ messages: [], open: false });
  try {
    return NextResponse.json({ messages: await listApproved(), open: true });
  } catch {
    return NextResponse.json({ messages: [], open: true, error: "Messages could not be loaded." }, { status: 502 });
  }
}

/** New message — stored as pending until approved. */
export async function POST(req: NextRequest) {
  if (!storageReady) {
    return NextResponse.json({ error: "Messages are not open yet. Please come back soon." }, { status: 503 });
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  try {
    const result = await createMessage(body, ip);
    if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Your message could not be saved. Please try again." }, { status: 502 });
  }
}
