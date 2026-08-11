import { pains } from "@/lib/site";

export function PainPoints() {
  return (
    <section className="section section-line relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_360px_at_50%_0%,rgba(139,92,246,0.16),transparent_60%)]" />
      <div className="container-page relative">
        <p className="eyebrow">PAIN CHECK</p>
        <h2 className="h-section">这些事，还在耗你的人吗？</h2>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {pains.map((pain) => (
            <li
              key={pain}
              className="rounded-xl border border-line bg-soft px-5 py-4 text-sm leading-6 text-muted backdrop-blur"
            >
              {pain}
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm text-soft">说的是你？先做一次免费诊断，看看哪条最值得改。</p>
        <a href="#contact" className="btn-primary mt-4">
          预约免费诊断 →
        </a>
      </div>
    </section>
  );
}
