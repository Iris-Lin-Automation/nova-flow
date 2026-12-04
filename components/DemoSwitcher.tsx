"use client";

import Link from "next/link";
import { DemoVideo } from "@/components/DemoVideo";
import { HeroScreenVideo } from "@/components/HeroScreenVideo";
import { IndustryDemo } from "@/components/IndustryDemo";
import { DeliveryPackDemo } from "@/components/DeliveryPackDemo";
import { InquiryWorkbenchDemo } from "@/components/InquiryWorkbenchDemo";
import { SalesInteractiveDemo } from "@/components/SalesInteractiveDemo";
import { demoTabs, type DemoSlug } from "@/lib/demos";

const reportPains = [
  "经营数据散落在多张表里，每月靠人往模板里拼，口径一变就要全链路重算",
  "出表慢、责任难追，老板要数字时还在等 Excel",
  "算完还要截图发群，文件版本多、对不上号",
];

const reportFeatures = [
  {
    title: "飞书里直接下指令",
    body: "对 Agent 说「帮我处理 5 月经营报表」，系统自动拉数、对齐口径、跑计算。",
  },
  {
    title: "脚本执行可授权",
    body: "跑批过程可见：允许一次 / 本会话 / 始终 / 拒绝，关键步骤人来点头。",
  },
  {
    title: "结果回写到桌面和会话",
    body: "完成后推送收入、环比、净利率等摘要，并把 Excel 发回飞书。",
  },
];

const qianchuanPains = [
  "每天早上要登好几个后台：抖店看 GMV / 订单 / 退款率，千川看消耗 / ROI",
  "再导表、Excel 算指标、截图发老板——数据还经常滞后",
  "多店铺一开，手工汇总更累，真正该盯的异常反而被淹没",
];

const qianchuanFeatures = [
  {
    title: "自动抓数汇总",
    body: "每天早上自动汇总店铺经营与广告消耗，不用再逐个后台导出。",
  },
  {
    title: "异常诊断提醒",
    body: "自动对比：哪家店下滑、哪个计划 ROI 低、哪个品退款异常、今天该优先盯什么。",
  },
  {
    title: "飞书一键推送",
    body: "结构化日报 / 周报自动发到飞书群，打开消息就能看全局。",
  },
];

function SideNotes({
  pains,
  features,
}: {
  pains: string[];
  features: { title: string; body: string }[];
}) {
  return (
    <div className="mt-8 grid gap-4 lg:grid-cols-2">
      <div className="panel p-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-soft uppercase">痛点</p>
        <ul className="mt-4 space-y-3 text-sm leading-7 text-muted">
          {pains.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="panel p-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-soft uppercase">能做什么</p>
        <div className="mt-4 space-y-4">
          {features.map((item, index) => (
            <div key={item.title}>
              <p className="text-sm font-semibold text-fg">
                {index + 1}. {item.title}
              </p>
              <p className="mt-1 text-sm leading-6 text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DemoSwitcher({ active }: { active: DemoSlug }) {
  const current = demoTabs.find((item) => item.slug === active) ?? demoTabs[0];

  return (
    <section className="section">
      <div className="container-page">
        <p className="eyebrow">CASE DEMOS</p>
        <h1 className="h-section">点顶部切换，看不同场景怎么跑。</h1>
        <p className="lead">{current.lead}</p>

        <nav className="mt-8 flex flex-wrap gap-2" aria-label="案例演示切换">
          {demoTabs.map((tab) => {
            const on = tab.slug === active;
            return (
              <Link
                key={tab.slug}
                href={`/demo/${tab.slug}`}
                prefetch
                className={
                  on
                    ? "rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-glow"
                    : "rounded-full border border-line bg-soft px-4 py-2 text-sm font-semibold text-muted transition hover:text-fg"
                }
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        <h2 className="mt-10 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          {current.title}
        </h2>

        <div className="mt-6">
          {active === "delivery" ? <DeliveryPackDemo /> : null}
          {active === "inquiry" ? <InquiryWorkbenchDemo /> : null}
          {active === "listing" ? <SalesInteractiveDemo variant="listing" /> : null}
          {active === "report" ? (
            <HeroScreenVideo
              src="/videos/report-automation-demo.mp4"
              poster="/videos/report-automation-demo-poster.jpg"
              title="真实录屏：经营报表自动运行"
            />
          ) : null}
          {active === "qianchuan" ? (
            <DemoVideo
              src="/videos/feishu-ops-dashboard.mp4"
              poster="/videos/feishu-ops-dashboard-poster.jpg"
              title="千川 / 抖店经营仪表盘 · 演示"
              caption="滑入视口自动静音播放，可打开声音或用控制条操作。"
            />
          ) : null}
          {active === "logistics" ? <IndustryDemo variant="logistics" /> : null}
          {active === "trade" ? <IndustryDemo variant="trade" /> : null}
        </div>

        {active === "report" ? (
          <SideNotes pains={reportPains} features={reportFeatures} />
        ) : null}
        {active === "qianchuan" ? (
          <SideNotes pains={qianchuanPains} features={qianchuanFeatures} />
        ) : null}

        <div className="panel mt-8 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-base font-semibold text-fg">想让这套流程接到你们飞书？</p>
            <p className="mt-1 text-sm text-muted">先免费诊断一条最耗人的流程，再决定要不要试跑。</p>
          </div>
          <a href="/#contact" className="btn-primary shrink-0">
            预约流程试跑
          </a>
        </div>
      </div>
    </section>
  );
}
