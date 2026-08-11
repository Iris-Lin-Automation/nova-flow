"use client";

import { useTheme } from "@/components/ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-soft px-3 text-xs font-semibold text-fg transition hover:opacity-90"
      aria-label={isDark ? "切换到浅色主题" : "切换到深色主题"}
      title={isDark ? "切换到浅色" : "切换到深色"}
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-[10px] text-white">
        {isDark ? "暗" : "亮"}
      </span>
      <span className="hidden sm:inline">{isDark ? "浅色" : "深色"}</span>
    </button>
  );
}
