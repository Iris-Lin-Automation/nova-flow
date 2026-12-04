import { NextResponse } from "next/server";
import { createAlipaySdk } from "@/lib/alipay/client";
import { getAlipayConfig, PAY_PRODUCT } from "@/lib/alipay/config";
import {
  amountEquals,
  findPayOrder,
  markOrderPaidAndGrant,
  markOrderRefunded,
} from "@/lib/alipay/pay-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function readFormParams(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("application/x-www-form-urlencoded")) {
    const text = await request.text();
    const params = new URLSearchParams(text);
    const out: Record<string, string> = {};
    params.forEach((v, k) => {
      out[k] = v;
    });
    return out;
  }
  try {
    return (await request.json()) as Record<string, string>;
  } catch {
    return {} as Record<string, string>;
  }
}

export async function POST(request: Request) {
  try {
    const params = await readFormParams(request);
    const cfg = getAlipayConfig();
    const sdk = createAlipaySdk(cfg);

    const signed = sdk.checkNotifySignV2(params);
    if (!signed) {
      return new NextResponse("fail", { status: 200, headers: { "Content-Type": "text/plain" } });
    }

    const outTradeNo = params.out_trade_no;
    const tradeNo = params.trade_no;
    const tradeStatus = params.trade_status;
    const totalAmount = params.total_amount;
    const order = await findPayOrder(outTradeNo);

    if (
      !order ||
      params.app_id !== cfg.appId ||
      !amountEquals(order.totalAmount, totalAmount)
    ) {
      return new NextResponse("fail", { status: 200, headers: { "Content-Type": "text/plain" } });
    }

    const isRefund =
      Boolean(params.gmt_refund) ||
      Boolean(params.refund_fee) ||
      Boolean(params.out_biz_no);

    if (isRefund) {
      await markOrderRefunded(outTradeNo, true);
      return new NextResponse("success", {
        status: 200,
        headers: { "Content-Type": "text/plain" },
      });
    }

    if (
      (tradeStatus === "TRADE_SUCCESS" || tradeStatus === "TRADE_FINISHED") &&
      tradeNo
    ) {
      await markOrderPaidAndGrant({
        outTradeNo,
        tradeNo,
        credits: PAY_PRODUCT.creditsPerPurchase,
        notifyId: params.notify_id,
        buyerId: params.buyer_id,
      });
    }

    return new NextResponse("success", {
      status: 200,
      headers: { "Content-Type": "text/plain" },
    });
  } catch {
    return new NextResponse("fail", { status: 200, headers: { "Content-Type": "text/plain" } });
  }
}
