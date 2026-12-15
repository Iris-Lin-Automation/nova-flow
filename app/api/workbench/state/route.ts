import { NextResponse } from "next/server";
import { isDemoMode } from "@/lib/workbench-db/client";
import { loadWorkbenchState } from "@/lib/workbench-db/repo";
import { seedWorkbenchDatabase } from "@/lib/workbench-db/seed";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PENDING = new Set([
  "新询盘",
  "已识别",
  "资料匹配",
  "草稿待审",
  "报价审核中",
]);

export async function GET() {
  try {
    await seedWorkbenchDatabase(false);
    const state = await loadWorkbenchState();
    const demo = isDemoMode();
    const metrics = {
      total: state.inquiries.length,
      pendingReply: state.inquiries.filter((i) => PENDING.has(i.status)).length,
      overdue: state.inquiries.filter((i) => i.overdue).length,
      urgent: state.inquiries.filter((i) => i.urgencyLabel === "紧切").length,
      followUpsOpen: state.followUps.filter((t) => !t.done).length,
      withDraft: state.inquiries.filter((i) => Boolean(i.draft)).length,
      auditCount: state.auditLogs.length,
      demoMode: demo,
      // 仅返回业务约束；不暴露 DATABASE_URL / 路线图等实现细节
      limitations: ["锁价与账期须人工确认后再发出"],
    };
    return NextResponse.json({ ok: true, demoMode: demo, ...state, metrics });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
