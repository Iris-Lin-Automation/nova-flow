"use client";

import { useEffect, useState } from "react";

type MotionShowcaseProps = {
  variant?: "overview" | "cases";
  title: string;
  caption?: string;
  className?: string;
};

const overviewSteps = [
  { label: "飞书单据入库", detail: "审批 / 对账 / 报销材料自动归集" },
  { label: "规则引擎拆解", detail: "口径、阈值、例外条件白纸黑字" },
  { label: "Agent 执行", detail: "读材料、跑规则、标异常、出结果" },
  { label: "人工复核", detail: "关键节点人签字，钱和责不交给 AI" },
];

const caseCards = [
  { name: "运单盯进度", status: "已落地", note: "延误滞留自动推卡片" },
  { name: "规格秒问秒回", status: "已落地", note: "询盘自动记成一行" },
  { name: "采购自动排任务", status: "已落地", note: "链接进任务，人只拍板" },
  { name: "多表合成报表", status: "已落地", note: "口径对齐，一键交付" },
  { name: "财务表自动体检", status: "已落地", note: "异常标出，人签字" },
  { name: "指令排队推飞书", status: "已落地", note: "忙时不丢单，到点交" },
];

export function MotionShowcase({
  variant = "overview",
  title,
  caption,
  className = "",
}: MotionShowcaseProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const total = variant === "overview" ? overviewSteps.length : caseCards.length;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [variant]);

  return (
    <div className={`video-shell group ${className}`}>
      <div className="relative min-h-[340px] overflow-hidden bg-[radial-gradient(circle_at_20%_15%,rgba(139,92,246,0.35),transparent_42%),radial-gradient(circle_at_85%_80%,rgba(217,70,239,0.18),transparent_40%),linear-gradient(145deg,#0b0714_0%,#171025_55%,#2e1065_140%)] sm:min-h-[400px]">
        <div className="pointer-events-none absolute inset-0 opacity-50">
          <div className="absolute left-0 top-[28%] h-px w-full animate-flow bg-gradient-to-r from-transparent via-violet-300 to-transparent" />
          <div className="absolute left-0 top-[48%] h-px w-full animate-flow bg-gradient-to-r from-transparent via-fuchsia-300 to-transparent [animation-delay:0.7s]" />
          <div className="absolute left-0 top-[68%] h-px w-full animate-flow bg-gradient-to-r from-transparent via-violet-200 to-transparent [animation-delay:1.3s]" />
        </div>

        <div className="relative z-10 grid gap-6 p-5 sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-violet-200/70 uppercase">
              Nova Flow · Live Motion
            </p>
            <p className="mt-3 text-2xl font-semibold text-white sm:text-3xl">{title}</p>
            {caption ? (
              <p className="mt-3 max-w-md text-sm leading-6 text-violet-100/70">{caption}</p>
            ) : null}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-emerald-400" />
              原创示意动效 · 非原站录像
            </div>
          </div>

          {variant === "overview" ? (
            <div className="space-y-3">
              {overviewSteps.map((step, index) => {
                const on = index === active;
                return (
                  <div
                    key={step.label}
                    className={`rounded-xl border px-4 py-3 transition duration-500 ${
                      on
                        ? "border-violet-300/45 bg-white/10 shadow-glow"
                        : "border-white/10 bg-white/5 opacity-55"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-white">
                        0{index + 1} · {step.label}
                      </p>
                      {on ? (
                        <span className="text-[10px] font-semibold tracking-wide text-violet-200">
                          RUNNING
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-xs leading-5 text-violet-100/70">{step.detail}</p>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {caseCards.map((card, index) => {
                const on = index === active;
                return (
                  <div
                    key={card.name}
                    className={`rounded-xl border px-4 py-3 transition duration-500 ${
                      on
                        ? "border-fuchsia-300/40 bg-fuchsia-500/10 shadow-glow"
                        : "border-white/10 bg-white/5 opacity-50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-white">{card.name}</p>
                      <span
                        className={
                          card.status === "进行中"
                            ? "rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-semibold text-amber-200"
                            : "rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-200"
                        }
                      >
                        {card.status}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-violet-100/70">{card.note}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
