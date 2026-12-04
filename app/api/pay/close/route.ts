import { NextResponse } from "next/server";
import { createAlipaySdk } from "@/lib/alipay/client";
import { getAlipayConfig } from "@/lib/alipay/config";
import { findPayOrder, markOrderClosed } from "@/lib/alipay/pay-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { outTradeNo?: string };
    const outTradeNo = body.outTradeNo?.trim();
    if (!outTradeNo) {
      return NextResponse.json({ ok: false, error: "missing outTradeNo" }, { status: 400 });
    }
    if (!(await findPayOrder(outTradeNo))) {
      return NextResponse.json({ ok: false, error: "order not found" }, { status: 404 });
    }
    const sdk = createAlipaySdk(getAlipayConfig());
    const result = await sdk.exec("alipay.trade.close", {
      bizContent: { out_trade_no: outTradeNo },
    });
    await markOrderClosed(outTradeNo);
    return NextResponse.json({ ok: true, result });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
