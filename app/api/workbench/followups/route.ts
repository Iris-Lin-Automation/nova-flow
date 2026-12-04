import { NextResponse } from "next/server";
import { buildFollowUpFromReply } from "@/lib/workbench-db/followUp";
import {
  appendCommunication,
  insertFollowUp,
  loadWorkbenchState,
  upsertInquiry,
  writeAudit,
} from "@/lib/workbench-db/repo";
import { applyScores } from "@/lib/workbench-db/score";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { inquiryId: string; replyText: string };
    const state = await loadWorkbenchState();
    const current = state.inquiries.find((i) => i.id === body.inquiryId);
    if (!current) {
      return NextResponse.json({ ok: false, error: "inquiry not found" }, { status: 404 });
    }
    const { inquiryPatch, task } = buildFollowUpFromReply(current, body.replyText);
    const patched = applyScores(
      [{ ...current, ...inquiryPatch }],
      (cid) => state.customers.find((c) => c.id === cid),
    )[0];
    await upsertInquiry(patched);
    await insertFollowUp(task);
    if (current.customerId) {
      await appendCommunication(current.customerId, {
        id: `cm-${Date.now()}`,
        date: task.createdAt.slice(0, 10),
        channel: current.channel === "WhatsApp" ? "WhatsApp" : "Email",
        summary: `客户回复（${task.intent}）：${body.replyText.slice(0, 80)}`,
      });
    }
    await writeAudit("followup.create", "follow_up", task.id, {
      inquiryId: body.inquiryId,
      intent: task.intent,
    });
    return NextResponse.json({ ok: true, inquiry: patched, task });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
