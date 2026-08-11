import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} · AI 落地企业与个人提效`,
  description:
    "Nova Flow 个人独立 AI 架构师：梳理业务流程痛点，专注飞书协同、财务流程规范化，帮助中小企业数字化转型与个人知识库搭建。",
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
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
