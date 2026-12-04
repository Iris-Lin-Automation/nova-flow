import { NextResponse } from "next/server";
import { loadWorkbenchState, upsertInquiry, writeAudit } from "@/lib/workbench-db/repo";
import type { InquiryStatus } from "@/lib/workbench-db/types";
import { applyScores } from "@/lib/workbench-db/score";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function POST(request: Request, ctx: Ctx) {
  try {
    const { id } = await ctx.params;
    const body = (await request.json()) as {
      status: InquiryStatus;
      reviewNote?: string;
      nextFollowUpAt?: string;
    };
    const state = await loadWorkbenchState();
    const current = state.inquiries.find((i) => i.id === id);
    if (!current) {
      return NextResponse.json({ ok: false, error: "inquiry not found" }, { status: 404 });
    }
    const patched = applyScores(
      [
        {
          ...current,
          status: body.status,
          ...(body.reviewNote !== undefined ? { reviewNote: body.reviewNote } : {}),
          ...(body.nextFollowUpAt ? { nextFollowUpAt: body.nextFollowUpAt } : {}),
        },
      ],
      (cid) => state.customers.find((c) => c.id === cid),
    )[0];
    await upsertInquiry(patched);
    await writeAudit("inquiry.status", "inquiry", id, {
      status: body.status,
      reviewNote: body.reviewNote,
    });
    return NextResponse.json({ ok: true, inquiry: patched });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
