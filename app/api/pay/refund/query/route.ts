import { NextResponse } from "next/server";
import { createAlipaySdk } from "@/lib/alipay/client";
import { getAlipayConfig } from "@/lib/alipay/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const outTradeNo = url.searchParams.get("out_trade_no")?.trim();
    const outRequestNo = url.searchParams.get("out_request_no")?.trim();
    if (!outTradeNo || !outRequestNo) {
      return NextResponse.json(
        { ok: false, error: "missing out_trade_no or out_request_no" },
        { status: 400 },
      );
    }
    const sdk = createAlipaySdk(getAlipayConfig());
    const result = await sdk.exec("alipay.trade.fastpay.refund.query", {
      bizContent: {
        out_trade_no: outTradeNo,
        out_request_no: outRequestNo,
      },
    });
    return NextResponse.json({ ok: true, result });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
