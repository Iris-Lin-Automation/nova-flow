import { NextResponse } from "next/server";
import { createAlipaySdk } from "@/lib/alipay/client";
import { getAlipayConfig } from "@/lib/alipay/config";
import { findPayOrder, markOrderRefunded, newOutTradeNo } from "@/lib/alipay/pay-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { outTradeNo?: string; refundAmount?: string };
    const outTradeNo = body.outTradeNo?.trim();
    if (!outTradeNo) {
      return NextResponse.json({ ok: false, error: "missing outTradeNo" }, { status: 400 });
    }
    const order = await findPayOrder(outTradeNo);
    if (!order) {
      return NextResponse.json({ ok: false, error: "order not found" }, { status: 404 });
    }
    const refundAmount = (body.refundAmount || order.totalAmount).trim();
    const outRequestNo = newOutTradeNo("RF");
    const sdk = createAlipaySdk(getAlipayConfig());
    const result = (await sdk.exec("alipay.trade.refund", {
      bizContent: {
        out_trade_no: outTradeNo,
        refund_amount: refundAmount,
        out_request_no: outRequestNo,
      },
    })) as { code?: string; msg?: string; subMsg?: string };
    // 仅在支付宝确认退款成功后回滚本地额度，避免失败仍标 REFUNDED
    if (result.code === "10000") {
      await markOrderRefunded(outTradeNo, true);
    }
    return NextResponse.json({
      ok: result.code === "10000",
      outRequestNo,
      result,
      error: result.code === "10000" ? undefined : result.subMsg || result.msg || result.code,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
