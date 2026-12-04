import { NextResponse } from "next/server";
import { getAlipayConfig } from "@/lib/alipay/config";
import { DEMO_ORDERS, DEMO_REPORT } from "@/lib/alipay/reportBuilder";
import {
  DEMO_OWNER_KEY,
  ownerFromRequest,
  setOwnerCookieHeader,
} from "@/lib/alipay/owner";
import { getReportCredits, listDeliveryReports, listPayOrders } from "@/lib/alipay/pay-db";
import { randomUUID } from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const demo = url.searchParams.get("demo") === "payathon";
    const cfg = getAlipayConfig();

    if (demo) {
      return NextResponse.json({
        ok: true,
        mode: "demo",
        env: cfg.mode,
        reportCredits: 0,
        demoCreditsHint: "Demo 可查看预置报告，不发放真实额度",
        orders: DEMO_ORDERS,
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
        ownerKey: DEMO_OWNER_KEY,
      });
    }

    let ownerKey = ownerFromRequest(request);
    let setCookie: string | null = null;
    if (!ownerKey || ownerKey.startsWith("demo:")) {
      ownerKey = randomUUID();
      setCookie = setOwnerCookieHeader(ownerKey);
    }

    const [credits, orders, reports] = await Promise.all([
      getReportCredits(ownerKey, cfg.mode),
      listPayOrders(ownerKey, 20),
      listDeliveryReports(ownerKey, 20),
    ]);

    const res = NextResponse.json({
      ok: true,
      mode: cfg.mode,
      env: cfg.mode,
      reportCredits: credits,
      orders,
      reports,
      ownerKey,
      product: {
        code: "report_pack",
        subject: "询盘交付报告包",
        amountYuan: process.env.ALIPAY_UNLOCK_AMOUNT || "0.01",
      },
    });
    if (setCookie) res.headers.append("Set-Cookie", setCookie);
    return res;
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
