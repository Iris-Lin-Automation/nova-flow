import Image from "next/image";
import Link from "next/link";
import { caseDetails } from "@/lib/cases";
import { metrics } from "@/lib/site";

export function Cases() {
  return (
    <section id="cases" className="section section-line">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">ENTERPRISE</p>
            <h2 className="h-section">企业落地，先把一条真实流程跑通。</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/demo/delivery" className="btn-secondary">
              切换案例演示 →
            </Link>
            <Link href="/ai/enterprise" className="btn-secondary">
              全部企业案例 →
            </Link>
          </div>
        </div>
        <p className="lead">
          物流追踪、大宗规格、采购跟单、经营出表、财务体检——都适合先试一条。完整录屏和交互演示在「案例演示」里切换，不堆在首页。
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
                  unoptimized
                  className="object-cover transition duration-200 group-hover:scale-[1.02]"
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
                <h3 className="mt-3 text-base font-semibold leading-6 text-fg">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.shortDesc} →</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
