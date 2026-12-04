import Image from "next/image";

const cards = [
  {
    tag: "企业流程",
    title: "流程卡在群聊里",
    body: "需求、审批、跟进、反馈都靠人记，适合先做流程地图和责任节点。",
    image: "/images/marquee/process.jpg",
  },
  {
    tag: "报表自动化",
    title: "周报月报反复做",
    body: "表格、系统、截图、口径来回搬运，适合做自动取数、生成和复核。",
    image: "/images/marquee/report.jpg",
  },
  {
    tag: "财务审计",
    title: "底稿和证据难复核",
    body: "底稿、函证、盘点、对账、异常检查，适合做留痕和证据链工具。",
    image: "/images/marquee/audit.jpg",
  },
  {
    tag: "飞书协同",
    title: "资料散在各处",
    body: "日程、文件、待办和知识库没有串起来，适合做团队助理与统一入口。",
    image: "/images/marquee/hermes.jpg",
  },
  {
    tag: "企业知识库",
    title: "制度 SOP 不好查",
    body: "制度、话术、产品资料散落各处，适合做成可检索、带出处的知识库。",
    image: "/images/marquee/content.jpg",
  },
  {
    tag: "内部小工具",
    title: "小需求没人排期",
    body: "临时看板、表单校验、批量处理、页面原型，可以先做轻量工具试点。",
    image: "/images/marquee/tools.png",
  },
  {
    tag: "数据校验",
    title: "异常靠人工盯",
    body: "退款、库存、费用、台账和口径比对，适合做规则引擎和异常提醒。",
    image: "/images/marquee/data.jpg",
  },
  {
    tag: "长期陪跑",
    title: "上线后没人迭代",
    body: "AI 落地不是一次交付，适合按年持续迭代场景、工具和团队用法。",
    image: "/images/marquee/iterate.jpg",
  },
];

function Card({
  tag,
  title,
  body,
  image,
}: (typeof cards)[number]) {
  return (
    <article className="group w-[310px] shrink-0 overflow-hidden rounded-[28px] border border-line bg-[var(--surface)] shadow-panel transition duration-300 hover:-translate-y-1 hover:shadow-glow sm:w-[360px]">
      <div className="relative h-[190px] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          unoptimized
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
          sizes="360px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-violet-200/80 uppercase">
            {tag}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-white">{title}</h3>
        </div>
      </div>
      <div className="p-5">
        <p className="text-sm leading-6 text-muted">{body}</p>
      </div>
    </article>
  );
}

export function ProcessMarquee() {
  const loop = [...cards, ...cards];

  return (
    <section id="process-scope" className="section section-line overflow-hidden">
      <div className="container-page">
        <p className="eyebrow">SCOPE</p>
        <h2 className="h-section">
          不是只做四件事，
          <span className="text-muted">而是解决一类流程问题。</span>
        </h2>
        <p className="lead">
          企业流程、财务审计、飞书协同、知识库、内部工具都可以做。关键不是先限定品类，而是先看真实症状，再判断适合咨询、小方案、定制系统还是年度陪跑。
        </p>
      </div>

      <div className="mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_7%,black_93%,transparent)]">
        <div className="process-marquee flex w-max gap-5 px-6">
          <div className="flex gap-5">
            {loop.map((card, index) => (
              <Card key={`${card.title}-${index}`} {...card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
