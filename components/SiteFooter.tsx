import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-soft">
      <div className="container-page flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-fg">{site.name}</p>
          <p className="mt-1 text-xs text-soft">
            {site.tagline} · 专注飞书与财务流程落地
          </p>
        </div>
        <div className="text-xs text-soft">
          <p>微信 {site.wechat}</p>
          <p>{site.email}</p>
        </div>
      </div>
    </footer>
  );
}
