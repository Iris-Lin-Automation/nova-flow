import { NextResponse } from "next/server";
import { generateReply } from "@/lib/workbench-db/replyEngine";
import { loadWorkbenchState, upsertInquiry, writeAudit } from "@/lib/workbench-db/repo";
import { applyScores } from "@/lib/workbench-db/score";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function POST(_request: Request, ctx: Ctx) {
  try {
    const { id } = await ctx.params;
    const state = await loadWorkbenchState();
    const current = state.inquiries.find((i) => i.id === id);
    if (!current) {
      return NextResponse.json({ ok: false, error: "inquiry not found" }, { status: 404 });
    }
    const result = await generateReply(current, {
      customers: state.customers,
      products: state.products,
      docs: state.docs,
      faqs: state.faqs,
    });
    const patched = applyScores(
      [
        {
          ...current,
          draft: result.draft,
          sources: result.sources,
          status: result.status,
          qualityGate: result.qualityGate,
        },
      ],
      (cid) => state.customers.find((c) => c.id === cid),
    )[0];
    await upsertInquiry(patched);
    await writeAudit("inquiry.draft", "inquiry", id, {
      hits: result.hits,
      retrieveProvider: result.retrieveProvider,
      qualityGate: result.qualityGate,
    });
    return NextResponse.json({ ok: true, inquiry: patched, hits: result.hits });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
