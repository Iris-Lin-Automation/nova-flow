import { site } from "@/lib/site";

export function FinalCTA() {
  return (
    <section id="home-final-cta" className="section section-line">
      <div className="container-page">
        <div className="panel overflow-hidden">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
            <div className="relative p-8 sm:p-10">
              <div className="pointer-events-none absolute -right-10 top-0 h-40 w-40 rounded-full bg-violet-600/20 blur-3xl" />
              <p className="eyebrow">FINAL CTA</p>
              <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                想知道你公司哪条流程，最值得先交给 AI？
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted">
                一次免费诊断就能有答案。不用先买系统、不用先学工具，先聊清楚值不值得做。
                重点看飞书协同与财务流程规范化。
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="btn-primary">
                  预约一次流程诊断 →
                </a>
                <a href={`mailto:${site.email}`} className="btn-secondary">
                  发邮件合作
                </a>
              </div>
              <p className="mt-3 text-sm text-soft">
                微信 {site.wechat} · 添加微信，免费获取《外贸/供应链单据 AI 识别与风控场景演示
                Video》
              </p>
            </div>

            <div
              id="contact"
              className="border-t border-line bg-soft p-8 sm:p-10 lg:border-t-0 lg:border-l"
            >
              <p className="text-xs font-semibold tracking-[0.16em] text-soft uppercase">
                CONTACT
              </p>
              <h3 className="mt-3 text-xl font-semibold text-fg">直接联系 Nova Flow</h3>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-soft">微信</dt>
                  <dd className="mt-1 font-semibold text-fg">{site.wechat}</dd>
                </div>
                <div>
                  <dt className="text-soft">邮箱</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${site.email}`}
                      className="font-semibold text-body transition hover:opacity-80"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-soft">擅长</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {site.focus.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
