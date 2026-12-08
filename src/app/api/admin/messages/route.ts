import { NextResponse, type NextRequest } from "next/server";
import { deleteMessage, isAdmin, listAll, setStatus } from "@/lib/messages";

export const dynamic = "force-dynamic";

const unauthorized = () => NextResponse.json({ error: "Wrong admin key." }, { status: 401 });

export async function GET(req: NextRequest) {
  if (!isAdmin(req.headers.get("x-admin-key"))) return unauthorized();
  return NextResponse.json({ messages: await listAll() });
}

export async function PATCH(req: NextRequest) {
  if (!isAdmin(req.headers.get("x-admin-key"))) return unauthorized();
  const { id, action } = (await req.json().catch(() => ({}))) as { id?: string; action?: string };
  if (!id || !["approve", "hide", "delete"].includes(action ?? "")) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (action === "delete") await deleteMessage(id);
  else await setStatus(id, action === "approve" ? "approved" : "pending");
  return NextResponse.json({ ok: true });
}
