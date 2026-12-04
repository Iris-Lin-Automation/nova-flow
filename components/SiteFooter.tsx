import { site } from "@/lib/site";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-soft">
      <div className="container-page flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href="/" className="text-sm font-semibold text-fg hover:opacity-80">
            {site.name}
          </Link>
          <p className="mt-1 text-xs text-soft">
            {site.tagline} · 专注飞书、财务与企业业务资产落地
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-xs">
            <Link href="/" className="text-muted hover:text-fg">
              返回首页
            </Link>
            <Link href="/demo/delivery" className="text-muted hover:text-fg">
              案例演示
            </Link>
            <Link href="/ai/enterprise" className="text-muted hover:text-fg">
              企业案例
            </Link>
            <Link href="/#contact" className="text-muted hover:text-fg">
              联系合作
            </Link>
          </div>
        </div>
        <div className="text-xs text-soft">
          <p>微信 {site.wechat}</p>
          <p>{site.email}</p>
        </div>
      </div>
    </footer>
  );
}
