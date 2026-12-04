"use client";

import { useState, type CSSProperties } from "react";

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
  padding: "10px 18px",
  fontWeight: 600,
  cursor: "pointer",
};

const btnGhost: CSSProperties = {
  appearance: "none",
  border: "1px solid rgba(23, 50, 77, 0.18)",
  borderRadius: 8,
  background: "transparent",
  color: "#17324d",
  padding: "10px 18px",
  fontWeight: 600,
  textDecoration: "none",
  display: "inline-block",
};

export default function PayPage() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outTradeNo, setOutTradeNo] = useState<string | null>(null);
  const [mode, setMode] = useState<string | null>(null);

  async function startPay() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/pay/create", { method: "POST" });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        paymentHtml?: string;
        outTradeNo?: string;
        mode?: string;
      };
      if (!res.ok || !data.ok || !data.paymentHtml) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      setOutTradeNo(data.outTradeNo || null);
      setMode(data.mode || null);
      const container = document.createElement("div");
      container.innerHTML = data.paymentHtml;
      container.style.position = "fixed";
      container.style.inset = "0";
      container.style.zIndex = "9999";
      container.style.background = "white";
      document.body.appendChild(container);
      const form = container.querySelector("form");
      if (form) form.submit();
      else throw new Error("支付表单缺失，无法跳转收银台");
    } catch (e) {
      setError(e instanceof Error ? e.message : "下单失败");
      setBusy(false);
    }
  }

  return (
    <main style={shell}>
      <div style={panel}>
        <div style={{ marginBottom: 18 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              color: "#17324d",
              fontWeight: 700,
            }}
          >
            <span
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                background: "#17324d",
                color: "#f4efe6",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
              }}
            >
              询
            </span>
            站外询盘中枢 · Vibe Pay
          </div>
        </div>
        <section style={card}>
          <h1 style={{ margin: "0 0 12px", fontSize: 28, color: "#17324d" }}>
            购买询盘交付报告包
          </h1>
          <p style={{ margin: "0 0 16px", lineHeight: 1.65, color: "#5f6d7a" }}>
            核心询盘、AI 草稿、报价与跟进均可免费使用。本页仅购买增值商品：把勾选的询盘打包成客户经理交付报告（含意向、匹配、草稿要点、闸门与跟进）。
          </p>
          <ul style={{ margin: "0 0 20px", paddingLeft: 18, color: "#1a2836", lineHeight: 1.7 }}>
            <li>商品：report_pack · 每笔增加 1 次报告生成额度</li>
            <li>沙箱订单会标记为测试环境，以查单 / 异步通知为准</li>
            <li>评委免付体验：/workbench/?demo=payathon</li>
          </ul>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <button
              type="button"
              disabled={busy}
              onClick={startPay}
              style={{ ...btnPrimary, opacity: busy ? 0.55 : 1 }}
            >
              {busy ? "正在跳转收银台…" : "支付宝购买 ¥0.01（测试单）"}
            </button>
            <a href="/workbench/?demo=payathon#/reports" style={btnGhost}>
              Payathon 演示模式
            </a>
            <a href="/workbench/#/" style={btnGhost}>
              回询盘中心
            </a>
          </div>
          {outTradeNo ? (
            <p style={{ marginTop: 14, fontSize: 12, color: "#5f6d7a" }}>
              商户订单号 {outTradeNo}
              {mode ? ` · ${mode}` : ""}
            </p>
          ) : null}
          {error ? (
            <p style={{ marginTop: 12, color: "#a33b3b", fontSize: 14 }}>{error}</p>
          ) : null}
        </section>
      </div>
    </main>
  );
}
