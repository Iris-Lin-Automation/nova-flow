"use client";

import { useEffect, useState } from "react";
import {
  inquiryFlowCaps,
  inquiryPainPoints,
  inquiryWbClient,
  inquiryWbSteps,
  type InquiryWbStepId,
} from "@/lib/inquiryWorkbenchData";

const WORKBENCH_HREF = "/workbench/";

type LiveMetrics = {
  total: number;
  pendingReply: number;
  overdue: number;
  urgent: number;
  followUpsOpen: number;
  withDraft: number;
  auditCount: number;
  limitations?: string[];
};

function StepNav({
  active,
  onChange,
}: {
  active: InquiryWbStepId;
  onChange: (id: InquiryWbStepId) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {inquiryWbSteps.map((s) => {
        const on = s.id === active;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => onChange(s.id)}
            className={`rounded-full px-3 py-1.5 text-left text-[12px] font-semibold transition sm:px-3.5 ${
              on
                ? "bg-white text-violet-950"
                : "border border-white/15 bg-white/5 text-violet-100/75 hover:bg-white/10"
            }`}
          >
            <span className={on ? "text-violet-600" : "text-violet-200/50"}>{s.n}</span>{" "}
            {s.title}
          </button>
        );
      })}
    </div>
  );
}

function PainView() {
  return (
    <div className="space-y-4">
      <p className="text-sm leading-6 text-violet-100/75">
        江门五金/卫浴/小家电厂常见情况：询盘能来，但跟进靠人记。车间也许上了 ERP，
        <strong className="text-white">站外前台仍散在邮箱和微信</strong>
        ——缺的是处理中枢，不是再买一套获客群发。
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {inquiryPainPoints.map((p) => (
          <div key={p.where} className="rounded-xl border border-rose-300/20 bg-rose-500/10 p-4">
            <p className="text-sm font-semibold text-white">{p.where}</p>
            <ul className="mt-2 space-y-1 text-[12px] leading-5 text-rose-50/80">
              {p.items.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] font-medium text-amber-200/90">痛点：{p.pain}</p>
          </div>
        ))}
      </div>
      <p className="rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-[12px] leading-5 text-violet-100/70">
        现场话术：「不是再上一套大 CRM，也不是挂分销卖获客工具；是把站外询盘认客户、找资料、出草稿、人审、盯跟进收成一个台。」
      </p>
    </div>
  );
}

function CapsView({ highlight }: { highlight?: string }) {
  return (
    <div className="space-y-4">
      <p className="text-sm leading-6 text-violet-100/75">
        工作台六块能力（与交付包演示同一套「可点开」风格）。
        {highlight ? (
          <>
            {" "}
            当前聚焦：<strong className="text-white">{highlight}</strong>
          </>
        ) : null}
      </p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {inquiryFlowCaps.map((c) => (
          <div
            key={c.title}
            className={`rounded-xl border p-4 ${
              highlight === c.title
                ? "border-emerald-300/40 bg-emerald-500/15"
                : "border-white/10 bg-black/25"
            }`}
          >
            <p className="text-sm font-semibold text-white">{c.title}</p>
            <p className="mt-2 text-[12px] leading-5 text-violet-100/70">{c.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function MetricsStrip({ metrics }: { metrics: LiveMetrics | null }) {
  if (!metrics) {
    return (
      <p className="text-[11px] text-violet-200/50">正在读取云端库计数…</p>
    );
  }
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2 text-[12px]">
        <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-1 text-violet-50">
          询盘 {metrics.total}
        </span>
        <span className="rounded-full border border-amber-300/30 bg-amber-500/15 px-2.5 py-1 text-amber-50">
          待回复 {metrics.pendingReply}
        </span>
        <span className="rounded-full border border-rose-300/30 bg-rose-500/15 px-2.5 py-1 text-rose-50">
          超时 {metrics.overdue}
        </span>
        <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-1 text-violet-50">
          跟进 {metrics.followUpsOpen}
        </span>
        <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-1 text-violet-50">
          审计 {metrics.auditCount}
        </span>
      </div>
      {metrics.limitations?.[0] ? (
        <p className="text-[11px] leading-5 text-violet-200/55">
          未完成：{metrics.limitations.join(" · ")}
        </p>
      ) : null}
    </div>
  );
}

function OpenView({ metrics }: { metrics: LiveMetrics | null }) {
  return (
    <div className="space-y-4">
      <p className="text-sm leading-6 text-violet-100/75">
        下面嵌的是完整「站外询盘中枢」演示站（已并入 Nova Flow）。可切换询盘中心、档案、知识库、AI
        助手（含质量闸门）、跟进与通道接入。
      </p>
      <MetricsStrip metrics={metrics} />
      <div className="overflow-hidden rounded-xl border border-white/15 bg-black/40">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
          <p className="text-[11px] font-semibold tracking-wide text-violet-200/70">
            LIVE WORKBENCH · /workbench/
          </p>
          <a
            href={WORKBENCH_HREF}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-3 py-1 text-[11px] font-semibold text-white"
          >
            新标签全屏打开
          </a>
        </div>
        <iframe
          title="站外询盘中枢"
          src={WORKBENCH_HREF}
          className="h-[min(70vh,640px)] w-full bg-[#f4f1ea]"
        />
      </div>
    </div>
  );
}

export function InquiryWorkbenchDemo() {
  const [active, setActive] = useState<InquiryWbStepId>("pain");
  const [metrics, setMetrics] = useState<LiveMetrics | null>(null);
  const meta = inquiryWbSteps.find((s) => s.id === active) ?? inquiryWbSteps[0];
  const idx = inquiryWbSteps.findIndex((s) => s.id === active);

  useEffect(() => {
    let cancelled = false;
    ;(async () => {
      try {
        const res = await fetch("/api/workbench/state");
        const data = (await res.json()) as { ok?: boolean; metrics?: LiveMetrics };
        if (!cancelled && data.ok && data.metrics) setMetrics(data.metrics);
      } catch {
        if (!cancelled) setMetrics(null);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  function next() {
    const n = inquiryWbSteps[Math.min(idx + 1, inquiryWbSteps.length - 1)];
    setActive(n.id);
  }
  function prev() {
    const n = inquiryWbSteps[Math.max(idx - 1, 0)];
    setActive(n.id);
  }

  const highlightMap: Partial<Record<InquiryWbStepId, string>> = {
    center: "询盘中心",
    match: "客户档案",
    draft: "AI 回复助手",
    follow: "跟进提醒",
  };

  return (
    <div className="video-shell">
      <div className="relative overflow-hidden bg-[radial-gradient(circle_at_18%_12%,rgba(139,92,246,0.32),transparent_42%),radial-gradient(circle_at_88%_78%,rgba(245,158,11,0.12),transparent_40%),linear-gradient(150deg,#0b0714_0%,#141026_55%,#1e1b4b_140%)]">
        <div className="relative z-10 space-y-5 p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-violet-200/70 uppercase">
                OFF-PLATFORM INQUIRY DESK · 站外询盘中枢
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                询盘进来之后，一台跟到底
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-violet-100/70">
                {inquiryWbClient.fullName} · {inquiryWbClient.size} · {inquiryWbClient.cycle}
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-[11px] text-violet-100/70">
              步骤 {meta.n} / 06
              <br />
              <span className="text-white">{meta.subtitle}</span>
            </div>
          </div>

          <MetricsStrip metrics={metrics} />

          <StepNav active={active} onChange={setActive} />

          <div className="min-h-[320px] rounded-2xl border border-white/10 bg-black/20 p-4 sm:p-5">
            <p className="mb-4 text-sm font-semibold text-white">
              {meta.n} · {meta.title}
            </p>
            {active === "pain" ? <PainView /> : null}
            {active === "center" || active === "match" || active === "draft" || active === "follow" ? (
              <CapsView highlight={highlightMap[active]} />
            ) : null}
            {active === "open" ? <OpenView metrics={metrics} /> : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={prev}
              disabled={idx === 0}
              className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-violet-100 disabled:opacity-30"
            >
              上一步
            </button>
            <p className="text-[11px] text-violet-200/50">点到最后一步可展开完整工作台</p>
            <button
              type="button"
              onClick={next}
              disabled={idx === inquiryWbSteps.length - 1}
              className="rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-30"
            >
              下一步
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
