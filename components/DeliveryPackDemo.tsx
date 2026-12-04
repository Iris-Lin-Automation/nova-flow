"use client";

import { useState } from "react";
import {
  askExamples,
  connectChannels,
  deliveryClient,
  handoverChecklist,
  packFolders,
  scatterSources,
  steps,
  type DeliveryStepId,
} from "@/lib/deliveryPackData";

function StepNav({
  active,
  onChange,
}: {
  active: DeliveryStepId;
  onChange: (id: DeliveryStepId) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {steps.map((s) => {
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
            <span className={on ? "text-violet-600" : "text-violet-200/50"}>{s.n}</span> {s.title}
          </button>
        );
      })}
    </div>
  );
}

function ScatterView() {
  return (
    <div className="space-y-4">
      <p className="text-sm leading-6 text-violet-100/75">
        以<strong className="text-white">五金卫浴工贸一体</strong>为例：询盘能回，但资料散在五个地方——老板自己最清楚，外人接不住。
      </p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {scatterSources.map((src) => (
          <div
            key={src.id}
            className="rounded-xl border border-rose-300/20 bg-rose-500/10 p-4"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-400/20 text-sm font-bold text-rose-100">
                {src.icon}
              </span>
              <p className="text-sm font-semibold text-white">{src.where}</p>
            </div>
            <ul className="mt-3 space-y-1 text-[12px] leading-5 text-rose-50/80">
              {src.items.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] font-medium text-amber-200/90">痛点：{src.pain}</p>
          </div>
        ))}
      </div>
      <p className="rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-[12px] leading-5 text-violet-100/70">
        现场话术：「不是你们不会用 AI，是<strong className="text-white">客户记忆和产品规矩没有一个统一入口</strong>。下一页我给你们收成一个交付包。」
      </p>
    </div>
  );
}

function PackView() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-emerald-300/25 bg-emerald-500/10 p-4">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-emerald-200/70 uppercase">
          交付包名称
        </p>
        <p className="mt-1 text-lg font-semibold text-white">{deliveryClient.packName}</p>
        <p className="mt-1 text-[12px] text-emerald-100/75">
          客户：{deliveryClient.fullName} · {deliveryClient.cycle}
        </p>
      </div>
      <p className="text-sm leading-6 text-violet-100/75">
        把散落资料<strong className="text-white">清洗、命名、归类</strong>后，变成可移交的文件夹结构（可放飞书云文档 / 企业网盘 / 客户电脑本地）。这不是「卖一个网页」，是<strong className="text-white">一套可交接的业务资产</strong>。
      </p>
      <div className="grid gap-3 lg:grid-cols-2">
        {packFolders.map((folder) => (
          <div key={folder.path} className="rounded-xl border border-white/10 bg-black/25 p-4">
            <p className="font-mono text-sm font-semibold text-sky-200">📁 {folder.path}/</p>
            <ul className="mt-2 space-y-1 font-mono text-[11px] leading-5 text-violet-100/70">
              {folder.files.map((f) => (
                <li key={f}>  {f}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {[
          ["整理前", "微信截图 + 杂乱 Excel"],
          ["整理中", "统一字段：客户/型号/报价/交期"],
          ["整理后", "任何人按目录能找到、AI 能检索"],
        ].map(([t, b]) => (
          <div key={t} className="rounded-xl border border-white/10 bg-white/5 px-3 py-3">
            <p className="text-[11px] font-semibold text-violet-200/60">{t}</p>
            <p className="mt-1 text-[12px] text-violet-50">{b}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ConnectView() {
  return (
    <div className="space-y-4">
      <p className="text-sm leading-6 text-violet-100/75">
        交付包入库后，接到团队每天真正在用的入口。原则：
        <strong className="text-white">助手出草稿，人点发送；锁价/账期必须人审。</strong>
      </p>
      <div className="space-y-3">
        {connectChannels.map((ch) => (
          <div key={ch.id} className="rounded-xl border border-white/10 bg-black/25 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-base font-semibold text-white">{ch.name}</p>
              <span className="rounded-full bg-violet-500/20 px-2.5 py-0.5 text-[11px] text-violet-100">
                使用者：{ch.who}
              </span>
            </div>
            <p className="mt-2 text-[13px] leading-6 text-violet-100/80">{ch.how}</p>
            <p className="mt-2 text-[12px] text-amber-200/85">边界：{ch.boundary}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-sky-300/20 bg-sky-500/10 px-4 py-3 text-[12px] leading-5 text-sky-50/90">
        接到对方电脑上的样子：飞书工作台多一个「润泽询盘助手」；或企微客户侧边栏能「调历史报价」。不是让老板再学一个新后台。
      </div>
    </div>
  );
}

function AskView() {
  const [active, setActive] = useState(askExamples[0].id);
  const q = askExamples.find((x) => x.id === active) ?? askExamples[0];

  return (
    <div className="space-y-4">
      <p className="text-sm leading-6 text-violet-100/75">
        整理 + 接入之后：<strong className="text-white">新人、跟单、老板</strong>用同一套库问询盘——不用翻老板微信。
      </p>
      <div className="flex flex-wrap gap-2">
        {askExamples.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item.id)}
            className={`rounded-full px-3 py-1.5 text-[12px] font-semibold ${
              item.id === active
                ? "bg-white text-violet-950"
                : "border border-white/15 bg-white/5 text-violet-100/75"
            }`}
          >
            {item.asker}
          </button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-black/25 p-4">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-violet-200/60 uppercase">
            飞书 / 企微里提问
          </p>
          <p className="mt-3 text-sm font-semibold text-white">「{q.question}」</p>
          <p className="mt-4 text-[11px] text-violet-200/55">命中资料</p>
          <ul className="mt-2 space-y-1.5 text-[12px] text-emerald-200/90">
            {q.hits.map((h) => (
              <li key={h}>✓ {h}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-violet-300/25 bg-violet-500/10 p-4">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-violet-200/60 uppercase">
            助手回答（待人发送）
          </p>
          <pre className="mt-3 whitespace-pre-wrap text-[12px] leading-5 text-violet-50">{q.answer}</pre>
        </div>
      </div>
    </div>
  );
}

function HandoverView() {
  return (
    <div className="space-y-4">
      <p className="text-sm leading-6 text-violet-100/75">
        「搬到对方电脑上」= 留下<strong className="text-white">账号入口 + 已整理资料 + 规则 + 会用的人</strong>，不是留一个演示链接。
      </p>
      <div className="overflow-hidden rounded-xl border border-white/10">
        <table className="w-full text-left text-[12px]">
          <thead className="bg-white/5 text-violet-200/70">
            <tr>
              <th className="px-4 py-2.5 font-semibold">交付物</th>
              <th className="px-4 py-2.5 font-semibold">谁负责</th>
            </tr>
          </thead>
          <tbody>
            {handoverChecklist.map((row) => (
              <tr key={row.item} className="border-t border-white/10">
                <td className="px-4 py-2.5 text-violet-50">{row.item}</td>
                <td className="px-4 py-2.5 text-violet-100/65">{row.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-black/25 p-4">
          <p className="text-[11px] font-semibold text-violet-200/60">你现场怎么说</p>
          <p className="mt-2 text-[13px] leading-6 text-violet-50">
            「我先按你们卫浴的真实询盘，帮你们收一版交付包；接飞书或企微。试用一个场景——新人问得出 Carlos / Hans 的历史，再决定要不要扩。」
          </p>
        </div>
        <div className="rounded-xl border border-amber-300/20 bg-amber-500/10 p-4">
          <p className="text-[11px] font-semibold text-amber-200/80">报价锚点</p>
          <p className="mt-2 text-[13px] leading-6 text-amber-50">
            {deliveryClient.priceHint}
            <br />
            含：资料整理首批 + 单入口接入 + 3 条试跑 + 交接培训。
          </p>
        </div>
      </div>
    </div>
  );
}

export function DeliveryPackDemo() {
  const [active, setActive] = useState<DeliveryStepId>("scatter");
  const meta = steps.find((s) => s.id === active) ?? steps[0];
  const idx = steps.findIndex((s) => s.id === active);

  function next() {
    const n = steps[Math.min(idx + 1, steps.length - 1)];
    setActive(n.id);
  }
  function prev() {
    const n = steps[Math.max(idx - 1, 0)];
    setActive(n.id);
  }

  return (
    <div className="video-shell">
      <div className="relative overflow-hidden bg-[radial-gradient(circle_at_18%_12%,rgba(139,92,246,0.32),transparent_42%),radial-gradient(circle_at_88%_78%,rgba(245,158,11,0.12),transparent_40%),linear-gradient(150deg,#0b0714_0%,#141026_55%,#1e1b4b_140%)]">
        <div className="relative z-10 space-y-5 p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-violet-200/70 uppercase">
                CLIENT DELIVERY PACK · 五金卫浴
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                从「资料散落」到「接到飞书/企微，谁都能问询盘」
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-violet-100/70">
                演示客户：{deliveryClient.fullName} · {deliveryClient.size}
                。这是独立交付包故事线——给老板看「搬到我们公司电脑上」到底交什么。
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-[11px] text-violet-100/70">
              步骤 {meta.n} / 05
              <br />
              <span className="text-white">{meta.subtitle}</span>
            </div>
          </div>

          <StepNav active={active} onChange={setActive} />

          <div className="min-h-[320px] rounded-2xl border border-white/10 bg-black/20 p-4 sm:p-5">
            <p className="mb-4 text-sm font-semibold text-white">
              {meta.n} · {meta.title}
            </p>
            {active === "scatter" ? <ScatterView /> : null}
            {active === "pack" ? <PackView /> : null}
            {active === "connect" ? <ConnectView /> : null}
            {active === "ask" ? <AskView /> : null}
            {active === "handover" ? <HandoverView /> : null}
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
            <p className="text-[11px] text-violet-200/50">平板演示：按顺序点完 5 步 ≈ 2 分钟</p>
            <button
              type="button"
              onClick={next}
              disabled={idx === steps.length - 1}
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
