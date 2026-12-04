import { NextResponse } from "next/server";
import { createAlipaySdk } from "@/lib/alipay/client";
import { getAlipayConfig, getPublicBaseUrl, PAY_PRODUCT } from "@/lib/alipay/config";
import { ownerFromRequest, setOwnerCookieHeader } from "@/lib/alipay/owner";
import { createPayOrder, newOutTradeNo } from "@/lib/alipay/pay-db";
import { randomUUID } from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const cfg = getAlipayConfig();
    const base = getPublicBaseUrl(request.url);
    let ownerKey = ownerFromRequest(request);
    let setCookie: string | null = null;
    if (!ownerKey || ownerKey.startsWith("demo:")) {
      ownerKey = randomUUID();
      setCookie = setOwnerCookieHeader(ownerKey);
    }

    const outTradeNo = newOutTradeNo();
    const totalAmount = PAY_PRODUCT.amountYuan;

    await createPayOrder({
      outTradeNo,
      productCode: PAY_PRODUCT.code,
      subject: PAY_PRODUCT.subject,
      totalAmount,
      env: cfg.mode,
      ownerKey,
      meta: { channel: "alipay_page_pay" },
    });

    const sdk = createAlipaySdk(cfg);
    const notifyUrl =
      (process.env.ALIPAY_NOTIFY_URL || "").trim() ||
      `${base}/api/pay/notify`;
    const paymentHtml = sdk.pageExec("alipay.trade.page.pay", "POST", {
      returnUrl: `${base}/pay/return?out_trade_no=${encodeURIComponent(outTradeNo)}`,
      notifyUrl,
      bizContent: {
        out_trade_no: outTradeNo,
        total_amount: totalAmount,
        subject: PAY_PRODUCT.subject,
        product_code: "FAST_INSTANT_TRADE_PAY",
      },
    });

    const res = NextResponse.json({
      ok: true,
      outTradeNo,
      totalAmount,
      mode: cfg.mode,
      productCode: PAY_PRODUCT.code,
      credits: PAY_PRODUCT.creditsPerPurchase,
      paymentHtml,
      queryUrl: `${base}/api/pay/query?out_trade_no=${encodeURIComponent(outTradeNo)}`,
      returnUrl: `${base}/pay/return`,
    });
    if (setCookie) res.headers.append("Set-Cookie", setCookie);
    return res;
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
