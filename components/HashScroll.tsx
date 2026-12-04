"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Ensures /#section works when arriving from other pages. */
export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/" && !pathname.startsWith("/demo")) return;
    const hash = window.location.hash;
    if (!hash) return;

    const id = decodeURIComponent(hash.slice(1));
    const scroll = () => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    requestAnimationFrame(scroll);
    const timer = window.setTimeout(scroll, 80);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
