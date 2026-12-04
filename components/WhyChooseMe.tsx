import { whyChoose } from "@/lib/site";

export function WhyChooseMe() {
  return (
    <section id="why" className="section section-line">
      <div className="container-page">
        <p className="eyebrow">WHY NOVA FLOW</p>
        <h2 className="h-section">为什么选 NOVA FLOW，而不是传统外包？</h2>
        <p className="lead">
          企业一定会比较同行。差别不在 PPT，而在能不能直连真正干活、真正对结果负责的交付链路。
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="panel p-6">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-soft uppercase">
              常见外包路径
            </p>
            <h3 className="mt-3 text-xl font-semibold text-fg">层层转接，难问责</h3>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-muted">
              {whyChoose.outsourcing.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="panel relative overflow-hidden p-6">
            <div className="pointer-events-none absolute -right-8 top-0 h-36 w-36 rounded-full bg-violet-500/20 blur-3xl" />
            <p className="text-[11px] font-semibold tracking-[0.16em] text-soft uppercase">
              直接找 Nova Flow
            </p>
            <h3 className="mt-3 text-xl font-semibold text-fg">直连交付，对结果负责</h3>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-muted">
              {whyChoose.direct.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {whyChoose.highlights.map((item) => (
            <div key={item.title} className="panel p-5">
              <p className="text-sm font-semibold text-fg">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
