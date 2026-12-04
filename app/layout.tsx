import type { Metadata } from "next";
import "./globals.css";
import { HashScroll } from "@/components/HashScroll";
import { ThemeProvider } from "@/components/ThemeProvider";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} · B2B 场景化 Agent 落地`,
  description:
    "NOVA FLOW 专注 B2B 场景化 Agent 落地：飞书协同、财务流程规范化、企业私有知识库与 SOP 规则引擎，帮传统企业完成数字员工与工作流改造。",
  keywords: [
    "Nova Flow",
    "AI 落地",
    "飞书",
    "财务流程",
    "数字化转型",
    "知识库",
    "Agent",
  ],
};

const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem('nova-theme');
    if (t !== 'light' && t !== 'dark') t = 'dark';
    document.documentElement.classList.remove('light','dark');
    document.documentElement.classList.add(t);
    document.documentElement.style.colorScheme = t;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider>
          <HashScroll />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
