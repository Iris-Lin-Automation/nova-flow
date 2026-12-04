"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import { site } from "@/lib/site";

const links = [
  { href: "/#services", label: "合作方式" },
  { href: "/#why", label: "为什么选我们" },
  { href: "/#method", label: "三步落地" },
  { href: "/ai/enterprise", label: "企业案例", match: "/ai/enterprise" },
  { href: "/demo/delivery", label: "案例演示", match: "/demo" },
  { href: "/#faq", label: "常见问题" },
  { href: "/#contact", label: "联系" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header sticky top-0 z-40 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" prefetch>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold tracking-tight text-white shadow-glow">
            NF
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-wide text-fg">
              {site.name}
            </span>
            <span className="block text-[11px] text-soft">{site.tagline}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {links.map((link) => {
            const active = link.match ? pathname.startsWith(link.match) : false;
            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch
                className={
                  active
                    ? "text-sm font-semibold text-fg"
                    : "text-sm text-muted transition hover:text-fg"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link href="/#contact" className="btn-primary !py-2.5 !text-xs sm:!text-sm" prefetch>
            预约诊断
          </Link>
        </div>
      </div>
    </header>
  );
}
