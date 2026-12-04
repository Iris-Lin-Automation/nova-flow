import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseDetails, getCaseBySlug } from "@/lib/cases";
import { HeroScreenVideo } from "@/components/HeroScreenVideo";
import { IndustryDemo } from "@/components/IndustryDemo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseDetails.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) return {};
  return {
    title: `${item.title} · Nova Flow`,
    description: item.summary[0],
  };
}

export default async function CaseDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) notFound();

  const demoVariant =
    slug === "logistics-tracking"
      ? ("logistics" as const)
      : slug === "trade-spec-qa"
        ? ("trade" as const)
        : null;

  return (
    <>
      <SiteHeader />
      <main>
        <section className="section section-line">
          <div className="container-page max-w-4xl">
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/" className="text-sm font-semibold text-muted hover:text-fg">
                ← 返回首页
              </Link>
              <Link href="/demo/report" className="text-sm font-semibold text-muted hover:text-fg">
                案例演示
              </Link>
              <Link href="/ai/enterprise" className="text-sm font-semibold text-muted hover:text-fg">
                全部企业案例
              </Link>
            </div>

            {demoVariant ? (
              <div className="mt-6">
                <IndustryDemo variant={demoVariant} />
              </div>
            ) : slug === "report-automation" ? (
              <div className="mt-6">
                <HeroScreenVideo
                  src="/videos/report-automation-demo.mp4"
                  poster="/videos/report-automation-demo-poster.jpg"
                  title="真实录屏：经营报表自动运行"
                />
              </div>
            ) : (
              <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-line">
                <Image
                  src={item.cover}
                  alt={item.title}
                  fill
                  unoptimized
                  className="object-cover"
                  priority
                  sizes="(max-width: 900px) 100vw, 800px"
                />
              </div>
            )}

            <p className="eyebrow mt-8">企业 AI · 真实落地</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              {item.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-soft">
              <span
                className={
                  item.status === "进行中"
                    ? "rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[11px] font-semibold text-amber-600"
                    : "rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600"
                }
              >
                {item.status}
              </span>
              <span>Nova Flow · {item.date}</span>
            </div>

            <div className="panel mt-8 p-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-soft uppercase">
                开篇摘要
              </p>
              <ol className="mt-4 space-y-3 text-sm leading-7 text-muted">
                {item.summary.map((line, index) => (
                  <li key={line}>
                    {index + 1}、{line}
                  </li>
                ))}
              </ol>
            </div>

            <article className="mt-10 space-y-10">
              <section>
                <h2 className="text-2xl font-semibold text-fg">{item.painTitle}</h2>
                <p className="mt-4 text-base leading-8 text-muted">{item.pain}</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-fg">{item.aiTitle}</h2>
                <div className="mt-5 space-y-5">
                  {item.aiBlocks.map((block) => (
                    <div key={block.title} className="panel p-5">
                      <h3 className="text-base font-semibold text-fg">{block.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-muted">{block.body}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-fg">{item.humanTitle}</h2>
                <p className="mt-4 text-base leading-8 text-muted">{item.human}</p>
              </section>

              <section className="panel p-5">
                <h2 className="text-lg font-semibold text-fg">状态与证据</h2>
                <p className="mt-3 text-sm leading-7 text-muted">{item.statusNote}</p>
              </section>

              {item.extras?.map((extra) => (
                <section key={extra.title} className="panel p-5">
                  <h2 className="text-lg font-semibold text-fg">{extra.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">{extra.body}</p>
                </section>
              ))}
            </article>

            <div className="panel mt-12 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-lg font-semibold text-fg">想让这套流程也替你跑起来？</p>
                <p className="mt-1 text-sm text-muted">聊聊你的业务里哪些重复活可以交给 AI。</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="/#contact" className="btn-primary">
                  预约流程试跑
                </a>
                <Link href="/ai/enterprise" className="btn-secondary">
                  返回案例列表
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
