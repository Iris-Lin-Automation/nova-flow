"use client";

import { useState } from "react";
import { faqs } from "@/lib/site";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section section-line">
      <div className="container-page">
        <p className="eyebrow">FAQ</p>
        <h2 className="h-section">你可能想问，先答在这里。</h2>

        <div className="panel mt-10 divide-y overflow-hidden" style={{ borderColor: "var(--line)" }}>
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.q} className="border-line">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-soft"
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-fg sm:text-base">{item.q}</span>
                  <span className="text-lg text-soft">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen ? (
                  <p className="px-5 pb-5 text-sm leading-7 text-muted">{item.a}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
