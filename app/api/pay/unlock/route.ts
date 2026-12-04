import { NextResponse } from "next/server";
import { getAlipayConfig, PAY_PRODUCT } from "@/lib/alipay/config";
import { createAlipaySdk } from "@/lib/alipay/client";
import {
  amountEquals,
  findPayOrder,
  getReportCredits,
  markOrderPaidAndGrant,
} from "@/lib/alipay/pay-db";
import { ownerFromRequest } from "@/lib/alipay/owner";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** 兼容旧前端：返回报告额度与订单支付态（不再表示草稿解锁） */
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const outTradeNo = url.searchParams.get("out_trade_no")?.trim() || "";
    const cfg = getAlipayConfig();
    const ownerKey = ownerFromRequest(request);

    if (outTradeNo) {
      const local = await findPayOrder(outTradeNo);
      if (local?.status === "PAID") {
        return NextResponse.json({
          ok: true,
          unlocked: true,
          kind: "report_pack",
          outTradeNo: local.outTradeNo,
          tradeNo: local.tradeNo,
          reportCredits: ownerKey
            ? await getReportCredits(ownerKey, cfg.mode)
            : local.creditsGranted,
        });
      }

      const sdk = createAlipaySdk(cfg);
      const result = (await sdk.exec("alipay.trade.query", {
        bizContent: { out_trade_no: outTradeNo },
      })) as {
        code?: string;
        tradeStatus?: string;
        trade_status?: string;
        tradeNo?: string;
        trade_no?: string;
        totalAmount?: string;
        total_amount?: string;
      };
      const tradeStatus = result.tradeStatus || result.trade_status;
      const tradeNo = result.tradeNo || result.trade_no;
      const totalAmount = result.totalAmount || result.total_amount;
      if (
        result.code === "10000" &&
        local &&
        (tradeStatus === "TRADE_SUCCESS" || tradeStatus === "TRADE_FINISHED") &&
        tradeNo &&
        amountEquals(local.totalAmount, totalAmount || local.totalAmount)
      ) {
        const paid = await markOrderPaidAndGrant({
          outTradeNo,
          tradeNo,
          credits: PAY_PRODUCT.creditsPerPurchase,
        });
        return NextResponse.json({
          ok: true,
          unlocked: true,
          kind: "report_pack",
          outTradeNo,
          tradeNo,
          granted: paid.granted,
          reportCredits: await getReportCredits(paid.order.ownerKey, cfg.mode),
        });
      }

      return NextResponse.json({
        ok: true,
        unlocked: false,
        kind: "report_pack",
        outTradeNo,
        tradeStatus: tradeStatus || null,
      });
    }

    if (!ownerKey || ownerKey.startsWith("demo:")) {
      return NextResponse.json({ ok: true, unlocked: false, reportCredits: 0, kind: "report_pack" });
    }
    const credits = await getReportCredits(ownerKey, cfg.mode);
    return NextResponse.json({
      ok: true,
      unlocked: credits > 0,
      reportCredits: credits,
      kind: "report_pack",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
