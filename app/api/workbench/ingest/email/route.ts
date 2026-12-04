import { NextResponse } from "next/server";
import { ingestEmailToInquiry } from "@/lib/workbench-db/ingestEmail";
import { loadWorkbenchState, upsertInquiry, writeAudit } from "@/lib/workbench-db/repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      from: string;
      fromName?: string;
      subject: string;
      body: string;
      receivedAt?: string;
      messageId?: string;
    };
    const state = await loadWorkbenchState();
    const inquiry = ingestEmailToInquiry(body, state.customers, state.products, state.docs);
    await upsertInquiry(inquiry);
    await writeAudit("email.ingest", "inquiry", inquiry.id, {
      from: body.from,
      subject: body.subject,
    });
    return NextResponse.json({ ok: true, inquiry });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
