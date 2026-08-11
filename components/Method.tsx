import { method } from "@/lib/site";

export function Method() {
  return (
    <section id="method" className="section section-line">
      <div className="container-page">
        <p className="eyebrow">METHOD</p>
        <h2 className="h-section">企业 AI 落地，三步走。</h2>
        <p className="lead">每个花钱、担责的节点都卡着人。AI 不付款、不审批、不绕流程。</p>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {method.map((item) => (
            <article key={item.step} className="panel p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft text-sm font-bold text-body shadow-glow">
                  {item.step}
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-soft uppercase">
                    {item.title}
                  </p>
                  <h3 className="text-lg font-semibold text-fg">{item.headline}</h3>
                </div>
              </div>
              <p className="mt-5 text-sm leading-7 text-muted">{item.body}</p>
              <p className="mt-4 rounded-lg border border-line bg-soft px-3 py-2 text-xs leading-5 text-soft">
                {item.end}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
