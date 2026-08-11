"use client";

import { useEffect, useRef, useState } from "react";

type DemoVideoProps = {
  src: string;
  poster?: string;
  title: string;
  caption?: string;
};

export function DemoVideo({ src, poster, title, caption }: DemoVideoProps) {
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
      { threshold: 0.4 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="video-shell">
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted={muted}
        loop
        playsInline
        controls
        preload="metadata"
        className="w-full"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 pt-16">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-white">{title}</p>
            {caption ? <p className="mt-1 text-xs text-violet-100/75">{caption}</p> : null}
          </div>
          <button
            type="button"
            className="pointer-events-auto rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-xs font-medium text-white backdrop-blur hover:bg-black/65"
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
      </div>
    </div>
  );
}
