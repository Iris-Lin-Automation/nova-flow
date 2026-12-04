import { NextResponse } from "next/server";
import { createAlipaySdk } from "@/lib/alipay/client";
import { getAlipayConfig, PAY_PRODUCT } from "@/lib/alipay/config";
import {
  amountEquals,
  findPayOrder,
  markOrderClosed,
  markOrderPaidAndGrant,
} from "@/lib/alipay/pay-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const outTradeNo = url.searchParams.get("out_trade_no")?.trim();
    if (!outTradeNo) {
      return NextResponse.json({ ok: false, error: "missing out_trade_no" }, { status: 400 });
    }

    const local = await findPayOrder(outTradeNo);
    const cfg = getAlipayConfig();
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
      buyerUserId?: string;
      buyer_user_id?: string;
    };

    const tradeStatus = result.tradeStatus || result.trade_status;
    const tradeNo = result.tradeNo || result.trade_no;
    const totalAmount = result.totalAmount || result.total_amount;
    let order = local;
    let granted = false;

    if (result.code === "10000" && local) {
      if (
        (tradeStatus === "TRADE_SUCCESS" || tradeStatus === "TRADE_FINISHED") &&
        tradeNo &&
        amountEquals(local.totalAmount, totalAmount || local.totalAmount)
      ) {
        const paid = await markOrderPaidAndGrant({
          outTradeNo,
          tradeNo,
          credits: PAY_PRODUCT.creditsPerPurchase,
          buyerId: result.buyerUserId || result.buyer_user_id,
        });
        order = paid.order;
        granted = paid.granted;
      } else if (tradeStatus === "TRADE_CLOSED") {
        order = (await markOrderClosed(outTradeNo)) ?? order;
      }
    }

    return NextResponse.json({
      ok: true,
      alipayCode: result.code,
      tradeStatus,
      tradeNo,
      order,
      granted,
      productCode: PAY_PRODUCT.code,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
