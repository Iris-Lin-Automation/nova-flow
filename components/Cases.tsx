import Image from "next/image";
import Link from "next/link";
import { caseDetails } from "@/lib/cases";
import { metrics } from "@/lib/site";
import { MotionShowcase } from "@/components/MotionShowcase";

export function Cases() {
  return (
    <section id="cases" className="section section-line">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">ENTERPRISE</p>
            <h2 className="h-section">企业落地，先把一条真实流程跑通。</h2>
          </div>
          <Link href="/ai/enterprise" className="btn-secondary">
            全部企业案例 →
          </Link>
        </div>
        <p className="lead">
          采购跟单、经营出表、财务体检、异常闭环、调度中枢、知识问答——都适合先试一条：过程可追踪，结果可复核。
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-soft">
          案例主题对齐常见企业落地场景，表述已按 Nova Flow 口径重写，强调飞书协同与人审边界。
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((item) => (
            <article key={item.label} className="panel p-5 transition hover:shadow-glow">
              <p className="text-xs font-medium text-soft">{item.label}</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-fg">{item.value}</p>
              <p className="mt-3 text-sm leading-6 text-muted">{item.desc}</p>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <MotionShowcase
            variant="cases"
            title="企业案例矩阵 · 原创动态示意"
            caption="5 个已落地 · 1 个进行中。卡片轮播展示能力版图。"
          />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {caseDetails.map((item, index) => (
            <Link
              key={item.slug}
              href={`/ai/enterprise/${item.slug}`}
              className="group overflow-hidden rounded-2xl border border-line bg-soft transition hover:shadow-glow"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={item.cover}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-soft">
                    {String(index + 1).padStart(2, "0")} · {item.date}
                  </span>
                  <span
                    className={
                      item.status === "进行中"
                        ? "rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[11px] font-semibold text-amber-600"
                        : "rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600"
                    }
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-fg">
                  {item.title.split("：")[0]}
                </h3>
                <p className="mt-1 text-sm text-muted">{item.shortDesc} →</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="panel mt-10 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-semibold text-fg">有一条流程想先试？</p>
            <p className="mt-1 text-sm text-muted">
              先拿一个采购、报表、对账或飞书审批流程跑起来，比空谈 AI 更快。
            </p>
          </div>
          <a href="#contact" className="btn-primary shrink-0">
            预约流程试跑
          </a>
        </div>
      </div>
    </section>
  );
}
