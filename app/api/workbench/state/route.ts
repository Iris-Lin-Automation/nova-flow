import { NextResponse } from "next/server";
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
    const metrics = {
      total: state.inquiries.length,
      pendingReply: state.inquiries.filter((i) => PENDING.has(i.status)).length,
      overdue: state.inquiries.filter((i) => i.overdue).length,
      urgent: state.inquiries.filter((i) => i.urgencyLabel === "紧切").length,
      followUpsOpen: state.followUps.filter((t) => !t.done).length,
      withDraft: state.inquiries.filter((i) => Boolean(i.draft)).length,
      auditCount: state.auditLogs.length,
      limitations: [
        "尚未接真实 WhatsApp（墨鸽二期）",
        "邮件/WhatsApp 入站目前可模拟",
        "锁价与账期必须人工确认后发出",
      ],
    };
    return NextResponse.json({ ok: true, ...state, metrics });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
