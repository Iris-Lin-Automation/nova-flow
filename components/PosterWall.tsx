import Image from "next/image";
import Link from "next/link";

const posters = [
  {
    tag: "经营日报",
    title: "经营数据自动出表",
    body: "日报、异常、待办同一屏推进，人只审关键结论。",
    image: "/images/posters/report.webp",
    href: "/ai/enterprise/report-automation",
  },
  {
    tag: "飞书协同",
    title: "审批催办自动跟进",
    body: "消息排队、定时触发、产物回写飞书，人只看例外。",
    image: "/images/posters/hermes.webp",
    href: "/ai/enterprise/agent-orchestration",
  },
  {
    tag: "企业知识库",
    title: "一问就答带出处",
    body: "制度、流程、FAQ 统一检索，回答可回溯。",
    image: "/images/posters/qa.webp",
    href: "/ai/enterprise/qa-knowledge-base",
  },
  {
    tag: "SOP 规则引擎",
    title: "业务规则沉淀成可执行资产",
    body: "计费、审批、风控规则结构化，随时被 Agent 调用与审计。",
    image: "/images/posters/pkb.webp",
    href: "/ai/enterprise/qa-knowledge-base",
  },
];

export function PosterWall() {
  return (
    <section id="posters" className="section section-line">
      <div className="container-page">
        <p className="eyebrow">CASE POSTER</p>
        <h2 className="h-section">案例海报，自己在墙上走。</h2>
        <p className="lead">
          经营日报、协同调度、企业私有知识库、SOP 规则引擎——每张海报都能点进对应案例。
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {posters.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative overflow-hidden rounded-2xl border border-line transition hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-200 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-violet-200 uppercase">
                    {item.tag}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/75">{item.body}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Link href="/ai/enterprise" className="btn-secondary">
            看完整案例 →
          </Link>
        </div>
      </div>
    </section>
  );
}
