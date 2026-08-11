import { services } from "@/lib/site";

export function Services() {
  return (
    <section id="services" className="section section-line">
      <div className="container-page">
        <p className="eyebrow">OFFERING</p>
        <h2 className="h-section">你能买到什么，三种合作方式。</h2>
        <p className="lead">
          费用结构对齐常见落地路径：诊断免费；单流程按复杂度报价；陪跑改为项目制（通常
          2–4 个月），先诊断、后报价、先跑通样例再扩大。
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {services.map((item) => (
            <article
              key={item.vol}
              className="panel flex flex-col p-6 transition hover:-translate-y-1 hover:shadow-glow"
            >
              <p className="text-[11px] font-semibold tracking-[0.16em] text-soft">
                VOL. {item.vol} · {item.note}
              </p>
              <h3 className="mt-4 text-xl font-semibold text-fg">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.subtitle}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 space-y-3 border-t border-line pt-5 text-sm leading-6 text-muted">
                <p>
                  <span className="font-semibold text-body">适合：</span>
                  {item.fit}
                </p>
                <p>
                  <span className="font-semibold text-body">内容：</span>
                  {item.content}
                </p>
                <p>
                  <span className="font-semibold text-body">交付：</span>
                  {item.deliverable}
                </p>
                <p>
                  <span className="font-semibold text-body">费用：</span>
                  {item.price}
                </p>
              </div>

              <a href="#contact" className="btn-secondary mt-auto w-full pt-5">
                {item.cta} →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
