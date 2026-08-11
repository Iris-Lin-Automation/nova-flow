"use client";

import { ThemeToggle } from "@/components/ThemeToggle";
import { site } from "@/lib/site";

const links = [
  { href: "#services", label: "合作方式" },
  { href: "#why", label: "为什么选我" },
  { href: "#method", label: "三步落地" },
  { href: "#cases", label: "企业案例" },
  { href: "#faq", label: "常见问题" },
  { href: "#contact", label: "联系" },
];

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-40 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#home-hero" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold tracking-tight text-white shadow-glow">
            NF
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-wide text-fg">
              {site.name}
            </span>
            <span className="block text-[11px] text-soft">{site.tagline}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition hover:text-fg"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a href="#contact" className="btn-primary !py-2.5 !text-xs sm:!text-sm">
            预约诊断
          </a>
        </div>
      </div>
    </header>
  );
}
