"use client";

import { Suspense, useEffect, useMemo, useState, type CSSProperties } from "react";
import { useSearchParams } from "next/navigation";

type QueryResult = {
  ok?: boolean;
  error?: string;
  tradeStatus?: string;
  tradeNo?: string;
  granted?: boolean;
  order?: {
    outTradeNo: string;
    status: string;
    tradeNo?: string;
    totalAmount: string;
    env?: string;
    creditsGranted?: number;
  };
};

const shell: CSSProperties = {
  minHeight: "100vh",
  margin: 0,
  color: "#1a2836",
  fontFamily: '"DM Sans", "PingFang SC", "Microsoft YaHei", sans-serif',
  background: "linear-gradient(180deg, #f7f4ee 0%, #f4f1ea 55%, #ebe6dc 100%)",
};

const panel: CSSProperties = {
  maxWidth: 640,
  margin: "0 auto",
  padding: "48px 24px",
};

const card: CSSProperties = {
  background: "#fffcf7",
  border: "1px solid rgba(23, 50, 77, 0.1)",
  borderRadius: 10,
  boxShadow: "0 8px 24px rgba(21, 36, 51, 0.06)",
  padding: 28,
};

const btnPrimary: CSSProperties = {
  appearance: "none",
  border: "none",
  borderRadius: 8,
  background: "#a87a32",
  color: "#fffdf8",
  padding: "10px 16px",
  fontWeight: 600,
  textDecoration: "none",
  display: "inline-block",
};

const btnGhost: CSSProperties = {
  appearance: "none",
  border: "1px solid rgba(23, 50, 77, 0.18)",
  borderRadius: 8,
  background: "transparent",
  color: "#17324d",
  padding: "10px 16px",
  fontWeight: 600,
  textDecoration: "none",
  display: "inline-block",
  cursor: "pointer",
};

function PayReturnInner() {
  const sp = useSearchParams();
  const outTradeNo = useMemo(
    () => sp.get("out_trade_no") || sp.get("outTradeNo") || "",
    [sp],
  );
  const [data, setData] = useState<QueryResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!outTradeNo) {
      setError("缺少商户订单号。请从工作台或支付页重新发起。");
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/pay/query?out_trade_no=${encodeURIComponent(outTradeNo)}`);
        const json = (await res.json()) as QueryResult;
        if (cancelled) return;
        if (!res.ok || json.ok === false) setError(json.error || `HTTP ${res.status}`);
        else setData(json);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "查单失败");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [outTradeNo]);

  const paid =
    data?.order?.status === "PAID" ||
    data?.tradeStatus === "TRADE_SUCCESS" ||
    data?.tradeStatus === "TRADE_FINISHED";
  const tradeNo = data?.tradeNo || data?.order?.tradeNo || "";

  return (
    <main style={shell}>
      <div style={panel}>
        <section style={card}>
          <p style={{ margin: 0, fontSize: 13, color: "#5f6d7a" }}>支付结果 · 询盘交付报告包</p>
          <h1 style={{ margin: "10px 0 12px", fontSize: 28, color: "#17324d" }}>
            {paid ? "支付成功，报告额度已到账" : "支付处理中 / 待确认"}
          </h1>
          <p style={{ margin: "0 0 16px", lineHeight: 1.65, color: "#5f6d7a", fontSize: 14 }}>
            以服务端查单 / 异步通知为准。参赛请复制收款方账单中的{" "}
            <strong style={{ color: "#17324d" }}>28 位支付宝订单号（trade_no）</strong>。
            {data?.order?.env === "sandbox" ? " 当前为沙箱测试单。" : ""}
          </p>
          {error ? <p style={{ color: "#a33b3b", fontSize: 14 }}>{error}</p> : null}
          {data ? (
            <div
              style={{
                border: "1px solid rgba(23, 50, 77, 0.1)",
                borderRadius: 8,
                background: "#f7f4ee",
                padding: 14,
                fontSize: 13,
                lineHeight: 1.75,
                marginBottom: 16,
              }}
            >
              <div>商户订单号：{data.order?.outTradeNo || outTradeNo}</div>
              <div>支付宝状态：{data.tradeStatus || "未知"}</div>
              <div>本地订单：{data.order?.status || "未知"}</div>
              <div>支付宝交易号：{tradeNo || "（未返回，可刷新查单）"}</div>
              <div>金额：¥{data.order?.totalAmount || "-"}</div>
              <div>发放额度：{data.order?.creditsGranted ?? (paid ? 1 : 0)}</div>
            </div>
          ) : !error ? (
            <p style={{ fontSize: 13, color: "#5f6d7a" }}>正在查单…</p>
          ) : null}
          {paid && tradeNo ? (
            <button
              type="button"
              style={{ ...btnGhost, marginBottom: 12 }}
              onClick={() => navigator.clipboard?.writeText(tradeNo)}
            >
              复制 trade_no
            </button>
          ) : null}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <button type="button" style={btnGhost} onClick={() => window.location.reload()}>
              刷新查单
            </button>
            <a href="/workbench/#/reports" style={btnPrimary}>
              去生成交付报告
            </a>
            <a href="/workbench/#/" style={btnGhost}>
              回询盘中心
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

export default function PayReturnPage() {
  return (
    <Suspense
      fallback={
        <main style={shell}>
          <div style={panel}>
            <section style={card}>加载支付结果…</section>
          </div>
        </main>
      }
    >
      <PayReturnInner />
    </Suspense>
  );
}
