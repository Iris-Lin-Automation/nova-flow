import { site } from "@/lib/site";

const liveItems = [
  { title: "日报已生成", tone: "ok" as const, delay: "0s" },
  { title: "异常待复核", tone: "warn" as const, delay: "0.35s" },
  { title: "审批待确认", tone: "info" as const, delay: "0.7s" },
];

export function Hero() {
  return (
    <section id="home-hero" className="section-line relative overflow-hidden">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 animate-floaty rounded-full bg-violet-600/20 blur-3xl hero-glow" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 animate-floaty rounded-full bg-fuchsia-600/15 blur-3xl hero-glow [animation-delay:1.2s]" />

      <div className="container-page relative grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-24">
        <div className="animate-rise">
          <p className="eyebrow">先在真实业务跑通 · 再帮你复制</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.15] tracking-tight text-fg sm:text-5xl">
            让 AI Agent 接手重复工作，
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-violet-600 bg-clip-text text-transparent">
              人只做决策。
            </span>
          </h1>
          <p className="lead">
            我不是外包公司——我是独立 AI 架构师，专注梳理业务流程痛点，
            帮中小企业团队做数字化转型与个人知识库搭建，优先落在
            <span className="font-semibold text-body"> 飞书协同 </span>
            与
            <span className="font-semibold text-body"> 财务流程规范化</span>。
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">
              免费流程诊断 → 看真实案例
            </a>
            <a href="/demo/delivery" className="btn-secondary">
              看案例演示
            </a>
          </div>
          <p className="mt-3 text-sm text-soft">微信 {site.wechat} · 不推销、先诊断</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {site.focus.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
        </div>

        <aside className="panel relative overflow-hidden p-5 sm:p-6 animate-rise [animation-delay:120ms]">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px scanline animate-shimmer" />
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-soft uppercase">
                Agent 作战台
              </p>
              <p className="mt-1 text-sm text-muted">采购 / 报表 / 审批自动运行</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-emerald-500">
              <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-emerald-400" />
              LIVE WORKFLOW
            </span>
          </div>

          <div className="space-y-3">
            {liveItems.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between rounded-xl border border-line bg-soft px-4 py-3 backdrop-blur"
                style={{ animation: `rise 0.6s ease-out ${item.delay} both` }}
              >
                <span className="text-sm font-medium text-fg">{item.title}</span>
                <span
                  className={
                    item.tone === "ok"
                      ? "h-2.5 w-2.5 animate-pulseDot rounded-full bg-emerald-400"
                      : item.tone === "warn"
                        ? "h-2.5 w-2.5 animate-pulseDot rounded-full bg-amber-400"
                        : "h-2.5 w-2.5 animate-pulseDot rounded-full bg-violet-400"
                  }
                />
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            {["01 输入规则", "02 Agent 执行", "03 人工审核"].map((step) => (
              <div
                key={step}
                className="rounded-lg border border-line bg-soft px-2 py-3 text-center text-[11px] font-medium text-muted"
              >
                {step}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
