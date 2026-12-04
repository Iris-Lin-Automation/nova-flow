import Image from "next/image";
import Link from "next/link";
import { caseDetails } from "@/lib/cases";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata = {
  title: "企业 AI 落地案例 · Nova Flow",
  description: "采购、报表、审计、经营闭环和多 Agent 调度等真实落地案例。",
};

export default function EnterpriseCasesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section section-line">
          <div className="container-page">
            <Link
              href="/"
              className="text-sm font-semibold text-muted transition hover:text-fg"
            >
              ← 返回首页
            </Link>
            <p className="eyebrow mt-6">ENTERPRISE CASES</p>
            <h1 className="h-section">企业 AI 落地案例</h1>
            <p className="lead">
              八个场景，同一套写法：业务卡点 → Agent 接手段 → 人守决策口 → 落地状态。录屏和交互演示请到顶部「案例演示」切换，不堆在这一页。
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {caseDetails.map((item) => (
                <Link
                  key={item.slug}
                  href={`/ai/enterprise/${item.slug}`}
                  className="panel group overflow-hidden transition hover:-translate-y-1 hover:shadow-glow"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={item.cover}
                      alt={item.title}
                      fill
                      unoptimized
                      className="object-cover transition duration-200 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={
                          item.status === "进行中"
                            ? "rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[11px] font-semibold text-amber-600"
                            : "rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600"
                        }
                      >
                        {item.status}
                      </span>
                      <span className="text-xs text-soft">{item.date}</span>
                    </div>
                    <h2 className="mt-3 text-base font-semibold leading-6 text-fg">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm text-muted">{item.shortDesc} →</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
