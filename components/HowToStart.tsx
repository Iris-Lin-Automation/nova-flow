import { steps } from "@/lib/site";

export function HowToStart() {
  return (
    <section className="section section-line">
      <div className="container-page">
        <p className="eyebrow">START</p>
        <h2 className="h-section">怎么开始，四步。</h2>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => (
            <li key={item.title} className="panel p-5 transition hover:shadow-glow">
              <span className="text-xs font-semibold tracking-[0.16em] text-soft">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-base font-semibold text-fg">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-2xl border border-dashed border-line bg-soft px-6 py-8">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-soft uppercase">
            ENTERPRISE ASSET
          </p>
          <p className="mt-3 max-w-3xl text-lg font-semibold text-fg">
            除流程 Agent 外，我们也帮企业沉淀私有知识库与 SOP 规则引擎——让制度、规格、报价成为可调用的业务资产。
          </p>
          <a href="#contact" className="mt-4 inline-flex text-sm font-semibold text-body transition hover:opacity-80">
            聊企业私有知识库搭建 →
          </a>
        </div>
      </div>
    </section>
  );
}
