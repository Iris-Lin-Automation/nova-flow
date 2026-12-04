"use client";

import { useEffect, useState } from "react";

type IndustryDemoProps = {
  variant: "logistics" | "trade";
};

type Frame = {
  tag: string;
  title: string;
  body: string;
  kind: "track" | "qa" | "audit";
  card: Record<string, string>;
};

const logisticsFrames: Frame[] = [
  {
    tag: "收单",
    kind: "track",
    title: "运单进入协同群 / 系统",
    body: "调度或客户丢进单号后，Agent 自动识别并建档跟踪。",
    card: { no: "YD20260812-0831", status: "已识别", tip: "开始轮询节点" },
  },
  {
    tag: "知识库",
    kind: "qa",
    title: "私有规则库秒查：港口单证 / 计费 / SOP",
    body: "挂载航线车队计费、超期堆存费、报关验货 SOP。调度随手问检疫单证，对照规则库给标准流程。",
    card: {
      q: "特种货走该港口要什么检疫单证？",
      a: "需动植物检疫证 + 装箱照片自检清单",
      tip: "出处：报关验货 SOP §4.2 · 港口规则库",
    },
  },
  {
    tag: "追踪",
    kind: "track",
    title: "自动抓取节点状态",
    body: "定时拉取到港、在途、预约、签收；异常不用专人逐票打电话盯。",
    card: { no: "YD20260812-0831", status: "在途 · 延误风险", tip: "较计划晚 6h" },
  },
  {
    tag: "告警",
    kind: "track",
    title: "异常自动生成格式化卡片",
    body: "到港 / 延误 / 滞留命中后，推送给调度与客户，口径统一、可追溯。",
    card: { no: "YD20260812-0831", status: "滞留待调度", tip: "已推飞书 · 待人工确认" },
  },
  {
    tag: "审计",
    kind: "audit",
    title: "操作留痕 + 风控拦截",
    body: "谁改字段、谁点确认全程记日志；毛利过低或费用超标自动生成风控审计并推总经理。",
    card: {
      q: "审计事件",
      a: "调度张某 14:22 确认改约 · AI 未越权下单",
      tip: "风控：堆存费预估超阈值 → 已推送负责人",
    },
  },
  {
    tag: "人审",
    kind: "track",
    title: "调度只处理例外",
    body: "正常流转静默推进；改约、改派、客户安抚仍由人决策。",
    card: { no: "YD20260812-0831", status: "待调度确认", tip: "建议：改约明日 09:00" },
  },
];

const tradeFrames: Frame[] = [
  {
    tag: "知识库",
    kind: "qa",
    title: "私有知识库：规格书 / MSDS / 关税 / 报价",
    body: "挂载化工塑料规格书、HS 关税表、历史阶梯报价与合同条款。新人不用总问老人。",
    card: {
      q: "挂载范围",
      a: "MSDS · HS Code · 阶梯报价 · 合同条款",
      tip: "私有库 · 权限分级可配",
    },
  },
  {
    tag: "提问",
    kind: "qa",
    title: "微信群口语提问",
    body: "“某牌号耐温多少？发往越南关税多少？”——业务员随手问，不用翻几百份 PDF。",
    card: {
      q: "PP-XXX 耐温？发越南关税？",
      a: "检索私有知识库中…",
      tip: "规格书 + 关税表 + 报价单",
    },
  },
  {
    tag: "作答",
    kind: "qa",
    title: "3 秒返回答案并附出处",
    body: "从 PDF 知识库精准检索，答案可回溯原文页码，降低“乱说”风险。",
    card: {
      q: "PP-XXX 耐温？发越南关税？",
      a: "耐温 110℃ · 越南 HS 参考税率 6.5%",
      tip: "出处：规格书 P.3 / 关税表 2026-Q3",
    },
  },
  {
    tag: "摘要",
    kind: "qa",
    title: "询盘自动提炼成一行需求",
    body: "客户杂乱描述 → 结构化摘要写入台账，老板一眼看到今天要啥。",
    card: {
      q: "客户微信询盘",
      a: "要 PP-XXX · 20 吨 · 含税到厂 · 本周可提",
      tip: "已写入询盘台账",
    },
  },
  {
    tag: "审计",
    kind: "audit",
    title: "全流程审计：改价、确认、权限都留痕",
    body: "AI 提取、员工改字段、老板审批步步可追；底价库按岗位授权，访问全留痕。",
    card: {
      q: "审计事件",
      a: "业务李某改数量 20→25 吨 · 特价待审批",
      tip: "风控：毛利预估 <5% → 已拦截并推送总经理",
    },
  },
  {
    tag: "人审",
    kind: "qa",
    title: "关键报价仍由人确认",
    body: "AI 负责查与记；锁价、信用、交期承诺留给业务负责人，AI 绝不越权乱填。",
    card: {
      q: "待确认事项",
      a: "特价需主管审批",
      tip: "已 @负责人 · 操作已入审计日志",
    },
  },
];

function CardBody({ frame }: { frame: Frame }) {
  if (frame.kind === "track") {
    return (
      <>
        <p className="text-xs text-violet-200/70">运单</p>
        <p className="mt-1 text-sm font-semibold text-white">{frame.card.no}</p>
        <p className="mt-3 text-xs text-violet-200/70">当前状态</p>
        <p className="mt-1 text-base font-semibold text-sky-200">{frame.card.status}</p>
        <p className="mt-3 text-xs leading-5 text-violet-100/65">{frame.card.tip}</p>
      </>
    );
  }

  return (
    <>
      <p className="text-xs text-violet-200/70">{frame.kind === "audit" ? "审计" : "输入"}</p>
      <p className="mt-1 text-sm font-semibold text-white">{frame.card.q}</p>
      <p className="mt-3 text-xs text-violet-200/70">{frame.kind === "audit" ? "记录" : "输出"}</p>
      <p
        className={`mt-1 text-base font-semibold ${
          frame.kind === "audit" ? "text-amber-200" : "text-fuchsia-200"
        }`}
      >
        {frame.card.a}
      </p>
      <p className="mt-3 text-xs leading-5 text-violet-100/65">{frame.card.tip}</p>
    </>
  );
}

export function IndustryDemo({ variant }: IndustryDemoProps) {
  const frames = variant === "logistics" ? logisticsFrames : tradeFrames;
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % frames.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [frames.length]);

  const frame = frames[active];
  const isLogistics = variant === "logistics";

  return (
    <div className="video-shell">
      <div className="relative min-h-[380px] overflow-hidden bg-[radial-gradient(circle_at_18%_12%,rgba(139,92,246,0.32),transparent_42%),radial-gradient(circle_at_88%_78%,rgba(14,165,233,0.16),transparent_40%),linear-gradient(150deg,#0b0714_0%,#141026_55%,#1e1b4b_140%)] sm:min-h-[440px]">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute left-0 top-1/3 h-px w-full animate-flow bg-gradient-to-r from-transparent via-sky-300 to-transparent" />
          <div className="absolute left-0 top-2/3 h-px w-full animate-flow bg-gradient-to-r from-transparent via-violet-300 to-transparent [animation-delay:1s]" />
        </div>

        <div className="relative z-10 grid gap-6 p-5 sm:p-8 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-violet-200/70 uppercase">
              {isLogistics ? "LOGISTICS DEMO" : "TRADE DEMO"} · RAG + AUDIT
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
              {isLogistics
                ? "物流追踪催办 × 规则知识库 × 审计留痕"
                : "大宗查答摘要 × 私有知识库 × 风控审计"}
            </h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-violet-100/70">
              {isLogistics
                ? "节点自动盯 + 港口/计费/SOP 秒查 + 操作与风控全留痕。行业通用示意，隐去具体公司名。"
                : "规格关税秒回出处 + 询盘一行入库 + 改价审批步步可追。适用于外贸 / 大宗 / 工业品场景。"}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {frames.map((item, index) => (
                <button
                  key={item.tag}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                    index === active
                      ? "bg-white text-violet-950"
                      : "border border-white/15 bg-white/5 text-violet-100/70"
                  }`}
                >
                  {item.tag}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-violet-200/70 uppercase">
                {frame.tag} · LIVE
              </p>
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-emerald-400" />
                自动演示中
              </span>
            </div>

            <p className="text-lg font-semibold text-white">{frame.title}</p>
            <p className="mt-2 text-sm leading-6 text-violet-100/70">{frame.body}</p>

            <div className="mt-5 rounded-xl border border-violet-300/25 bg-violet-500/10 p-4">
              <CardBody frame={frame} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
