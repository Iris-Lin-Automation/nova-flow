"use client";

import { useEffect, useRef, useState } from "react";

type HeroScreenVideoProps = {
  src: string;
  poster?: string;
  title?: string;
};

export function HeroScreenVideo({
  src,
  poster,
  title = "真实录屏：经营报表自动运行",
}: HeroScreenVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="hero-screen overflow-hidden rounded-[18px] border border-[var(--video-border)] bg-[#12091f] shadow-[var(--video-shadow)]">
      <div className="flex items-center gap-3 border-b border-[var(--line)] bg-[rgba(23,16,38,0.92)] px-3 py-2.5">
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <p className="min-w-0 flex-1 truncate text-center text-[12px] font-medium text-muted">
          {title}
        </p>
        <button
          type="button"
          className="shrink-0 rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--chip-fg)] hover:brightness-110"
          onClick={() => {
            const video = ref.current;
            if (!video) return;
            const next = !muted;
            setMuted(next);
            video.muted = next;
            if (!next) video.play().catch(() => undefined);
          }}
        >
          {muted ? "打开声音" : "静音"}
        </button>
      </div>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted={muted}
        loop
        playsInline
        controls
        preload="metadata"
        className="hero-screen-video block w-full bg-black"
      />
    </div>
  );
}
