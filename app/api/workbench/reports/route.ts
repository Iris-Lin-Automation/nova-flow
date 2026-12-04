import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getAlipayConfig } from "@/lib/alipay/config";
import {
  DEMO_OWNER_KEY,
  ownerFromRequest,
  setOwnerCookieHeader,
} from "@/lib/alipay/owner";
import {
  consumeReportCredit,
  getReportCredits,
  insertDeliveryReport,
  listDeliveryReports,
} from "@/lib/alipay/pay-db";
import { buildDeliveryReportBody, DEMO_REPORT } from "@/lib/alipay/reportBuilder";
import { loadWorkbenchState } from "@/lib/workbench-db/repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const demo = url.searchParams.get("demo") === "payathon";
    if (demo) {
      return NextResponse.json({
        ok: true,
        mode: "demo",
        reports: [
          {
            id: DEMO_REPORT.id,
            title: DEMO_REPORT.title,
            inquiryIds: DEMO_REPORT.inquiryIds,
            body: DEMO_REPORT.body,
            source: "demo",
            createdAt: new Date().toISOString(),
          },
        ],
      });
    }

    let ownerKey = ownerFromRequest(request);
    let setCookie: string | null = null;
    if (!ownerKey || ownerKey.startsWith("demo:")) {
      ownerKey = randomUUID();
      setCookie = setOwnerCookieHeader(ownerKey);
    }
    const reports = await listDeliveryReports(ownerKey, 30);
    const res = NextResponse.json({ ok: true, reports, ownerKey });
    if (setCookie) res.headers.append("Set-Cookie", setCookie);
    return res;
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      inquiryIds?: string[];
      demo?: boolean;
    };
    const inquiryIds = (body.inquiryIds || []).filter(Boolean);
    if (!inquiryIds.length) {
      return NextResponse.json({ ok: false, error: "missing inquiryIds" }, { status: 400 });
    }

    // Demo: return preset only — never grant real credits / never write paid entitlement
    if (body.demo === true) {
      return NextResponse.json({
        ok: true,
        mode: "demo",
        report: {
          id: DEMO_REPORT.id,
          title: DEMO_REPORT.title,
          inquiryIds: DEMO_REPORT.inquiryIds,
          body: DEMO_REPORT.body,
          source: "demo",
          createdAt: new Date().toISOString(),
        },
        reportCredits: 0,
        note: "Demo 预置报告，非真实付费交付",
      });
    }

    const cfg = getAlipayConfig();
    let ownerKey = ownerFromRequest(request);
    let setCookie: string | null = null;
    if (!ownerKey || ownerKey === DEMO_OWNER_KEY || ownerKey.startsWith("demo:")) {
      ownerKey = randomUUID();
      setCookie = setOwnerCookieHeader(ownerKey);
    }

    const creditsBefore = await getReportCredits(ownerKey, cfg.mode);
    if (creditsBefore < 1) {
      const res = NextResponse.json(
        {
          ok: false,
          error: "no_report_credits",
          message: "报告额度不足，请先购买询盘交付报告包",
          reportCredits: 0,
        },
        { status: 402 },
      );
      if (setCookie) res.headers.append("Set-Cookie", setCookie);
      return res;
    }

    const state = await loadWorkbenchState();
    const selected = state.inquiries.filter((i) => inquiryIds.includes(i.id));
    if (!selected.length) {
      return NextResponse.json({ ok: false, error: "inquiries not found" }, { status: 404 });
    }

    const remaining = await consumeReportCredit(ownerKey, cfg.mode);
    if (remaining === null) {
      return NextResponse.json(
        { ok: false, error: "no_report_credits", reportCredits: 0 },
        { status: 402 },
      );
    }

    const title = `询盘交付报告 · ${selected.length} 条 · ${new Date().toLocaleDateString("zh-CN")}`;
    const reportBody = buildDeliveryReportBody({
      inquiries: selected,
      customers: state.customers,
      followUps: state.followUps,
    });
    const report = await insertDeliveryReport({
      id: `rpt_${randomUUID().slice(0, 8)}`,
      ownerKey,
      inquiryIds: selected.map((i) => i.id),
      title,
      body: reportBody,
      source: "paid",
    });

    const res = NextResponse.json({
      ok: true,
      mode: cfg.mode,
      report,
      reportCredits: remaining,
    });
    if (setCookie) res.headers.append("Set-Cookie", setCookie);
    return res;
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
