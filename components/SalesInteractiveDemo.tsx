"use client";

import { useMemo, useState } from "react";
import {
  demoCustomers,
  demoInquiries,
  listingProducts,
  type DemoInquiry,
} from "@/lib/salesDemoData";

type Variant = "inquiry" | "listing";

function sleepTick(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

function CustomerStrip({ inquiry }: { inquiry: DemoInquiry }) {
  const c = demoCustomers.find((x) => x.id === inquiry.customerId);
  if (!c) return null;
  return (
    <div className="grid gap-2 rounded-xl border border-white/10 bg-black/20 p-3 text-[12px] text-violet-100/80 sm:grid-cols-2">
      <p>
        <span className="text-violet-200/50">客户</span> {c.company} · {c.country}
      </p>
      <p>
        <span className="text-violet-200/50">联系人</span> {c.contact}
      </p>
      <p>
        <span className="text-violet-200/50">产品</span> {c.product} ({c.model})
      </p>
      <p>
        <span className="text-violet-200/50">历史报价</span> {c.lastQuote} · MOQ {c.moq}
      </p>
      <p className="sm:col-span-2">
        <span className="text-violet-200/50">备注</span> {c.note}
      </p>
    </div>
  );
}

function InquiryPanel() {
  const [activeId, setActiveId] = useState(demoInquiries[0].id);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [step, setStep] = useState(0);
  const inquiry = useMemo(
    () => demoInquiries.find((x) => x.id === activeId) ?? demoInquiries[0],
    [activeId],
  );

  async function run() {
    if (phase === "running") return;
    setPhase("running");
    setStep(0);
    for (let i = 1; i <= 3; i++) {
      await sleepTick(700);
      setStep(i);
    }
    setPhase("done");
  }

  function switchInquiry(id: string) {
    setActiveId(id);
    setPhase("idle");
    setStep(0);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {demoInquiries.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => switchInquiry(item.id)}
            className={`rounded-full px-3 py-1.5 text-[12px] font-semibold transition ${
              item.id === activeId
                ? "bg-white text-violet-950"
                : "border border-white/15 bg-white/5 text-violet-100/75"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <CustomerStrip inquiry={inquiry} />

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-black/25 p-4">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-violet-200/60 uppercase">
            客户来信 · 演示数据
          </p>
          <p className="mt-2 text-sm font-semibold text-white">{inquiry.subject}</p>
          <pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap rounded-lg bg-black/30 p-3 text-[12px] leading-5 text-violet-100/80">
            {inquiry.inbound}
          </pre>
          <button
            type="button"
            onClick={run}
            disabled={phase === "running"}
            className="mt-4 w-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          >
            {phase === "running" ? "正在调知识库…" : phase === "done" ? "再演示一次" : "一键生成专业回复"}
          </button>
        </div>

        <div className="rounded-xl border border-violet-300/25 bg-violet-500/10 p-4">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-violet-200/60 uppercase">
            Agent 输出
          </p>
          {phase === "idle" ? (
            <p className="mt-6 text-sm leading-6 text-violet-100/65">
              点左侧按钮：系统会先读客户表与 FAQ，再起草英文回复。锁价/账期仍需人确认。
            </p>
          ) : null}

          {phase !== "idle" ? (
            <ul className="mt-3 space-y-2">
              {inquiry.analysis.map((line, index) => (
                <li
                  key={line}
                  className={`text-[12px] leading-5 transition ${
                    step > index ? "text-emerald-200" : "text-violet-100/35"
                  }`}
                >
                  {step > index ? "✓ " : "· "}
                  {line}
                </li>
              ))}
            </ul>
          ) : null}

          {phase === "done" ? (
            <>
              <pre className="mt-4 max-h-64 overflow-auto whitespace-pre-wrap rounded-lg border border-white/10 bg-black/30 p-3 text-[12px] leading-5 text-violet-50">
                {inquiry.reply}
              </pre>
              <p className="mt-3 text-[12px] text-amber-200/90">{inquiry.priceHint}</p>
              <p className="mt-1 text-[11px] text-violet-200/55">
                演示说明：回复为预置模板，真实落地会接你们邮箱 / WhatsApp / 国际站后台。
              </p>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function ListingPanel() {
  const [activeId, setActiveId] = useState(listingProducts[0].id);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [lang, setLang] = useState<"en" | "es">("en");
  const product = useMemo(
    () => listingProducts.find((x) => x.id === activeId) ?? listingProducts[0],
    [activeId],
  );

  async function run() {
    if (phase === "running") return;
    setPhase("running");
    await sleepTick(900);
    setPhase("done");
  }

  function switchProduct(id: string) {
    setActiveId(id);
    setPhase("idle");
  }

  const title = lang === "en" ? product.titleEn : product.titleEs;
  const bullets = lang === "en" ? product.bulletsEn : product.bulletsEs;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {listingProducts.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => switchProduct(item.id)}
            className={`rounded-full px-3 py-1.5 text-[12px] font-semibold transition ${
              item.id === activeId
                ? "bg-white text-violet-950"
                : "border border-white/15 bg-white/5 text-violet-100/75"
            }`}
          >
            {item.nameZh}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-black/25 p-4">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-violet-200/60 uppercase">
            中文产品参数 · 演示数据
          </p>
          <p className="mt-2 text-sm font-semibold text-white">
            {product.nameZh} · {product.model}
          </p>
          <p className="mt-3 text-[12px] leading-5 text-violet-100/80">{product.params}</p>
          <ul className="mt-3 space-y-1.5 text-[12px] text-violet-100/75">
            {product.bulletsZh.map((b) => (
              <li key={b}>· {b}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={run}
            disabled={phase === "running"}
            className="mt-4 w-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          >
            {phase === "running" ? "生成中…" : phase === "done" ? "再生成一次" : "生成多语言 Listing"}
          </button>
        </div>

        <div className="rounded-xl border border-violet-300/25 bg-violet-500/10 p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-violet-200/60 uppercase">
              亚马逊 / 独立站文案
            </p>
            <div className="flex gap-1">
              {(["en", "es"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    lang === l ? "bg-white text-violet-950" : "bg-white/10 text-violet-100/70"
                  }`}
                >
                  {l === "en" ? "English" : "Español"}
                </button>
              ))}
            </div>
          </div>

          {phase === "idle" ? (
            <p className="mt-6 text-sm leading-6 text-violet-100/65">
              输入中文参数，输出英文 / 西班牙语标题、五点描述与详情。适合工厂转跨境、业务员英语弱的场景。
            </p>
          ) : null}
          {phase === "running" ? (
            <p className="mt-6 text-sm text-emerald-200">正在按出口模板扩写卖点…</p>
          ) : null}
          {phase === "done" ? (
            <>
              <p className="mt-3 text-sm font-semibold text-white">{title}</p>
              <ul className="mt-3 space-y-1.5 text-[12px] leading-5 text-violet-100/85">
                {bullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
              {lang === "en" ? (
                <p className="mt-4 text-[12px] leading-5 text-violet-100/75">{product.descEn}</p>
              ) : null}
              <p className="mt-3 text-[12px] text-amber-200/90">
                轻量落地参考：¥5,000–20,000 · 多语言内容工作流
              </p>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function SalesInteractiveDemo({ variant }: { variant: Variant }) {
  const isInquiry = variant === "inquiry";

  return (
    <div className="video-shell">
      <div className="relative overflow-hidden bg-[radial-gradient(circle_at_18%_12%,rgba(139,92,246,0.32),transparent_42%),radial-gradient(circle_at_88%_78%,rgba(14,165,233,0.16),transparent_40%),linear-gradient(150deg,#0b0714_0%,#141026_55%,#1e1b4b_140%)]">
        <div className="relative z-10 space-y-5 p-5 sm:p-8">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-violet-200/70 uppercase">
              {isInquiry ? "INQUIRY KB DEMO" : "LISTING DEMO"} · TABLET READY
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
              {isInquiry
                ? "询盘进来 → 调客户表 / FAQ → 30 秒出专业英文回复"
                : "中文参数 → 多语言 Listing 标题 / 五点 / 详情"}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-violet-100/70">
              {isInquiry
                ? "给传统外贸老板看的现场演示：客户记忆不再只在微信和 Excel 里。数据全部虚构，可平板直接点。"
                : "给工厂转跨境老板看的现场演示：不用等翻译两天。数据全部虚构，可平板直接点。"}
            </p>
          </div>

          {isInquiry ? <InquiryPanel /> : <ListingPanel />}
        </div>
      </div>
    </div>
  );
}
