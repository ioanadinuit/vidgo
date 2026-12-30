"use client";

import { useEffect, useRef, useState } from "react";

const DURATION = 2200;

/** Rising chart for the home page: the arrow climbs while the number counts up to its value. */
export function GrowthChart({ value, label, caption }: { value: string; label: string; caption: string }) {
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<"static" | "wait" | "run">("static");
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const separator = value.includes(",") ? "," : ".";
    const target = parseFloat(value.replace(",", "."));
    const suffix = value.replace(/[\d.,\s]/g, "");
    const format = (n: number) => n.toFixed(2).replace(".", separator) + suffix;

    setPhase("wait");
    setShown(format(0));
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setPhase("run");
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setShown(progress === 1 ? value : format(target * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.45 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <figure ref={ref} className={`uptime-chart growth-${phase} relative overflow-hidden rounded-3xl border bg-card p-6 lg:p-8`}>
      <div className="absolute left-6 top-6 z-10 lg:left-8 lg:top-8">
        <div className="font-sans text-4xl font-bold tabular-nums tracking-tight lg:text-5xl">{shown}</div>
        <div className="mt-1 text-base text-muted-foreground">{label}</div>
      </div>
      <svg viewBox="0 0 480 340" className="block w-full" aria-hidden>
        <g className="growth-bars">
          <polygon points="40,280 150,200 150,340 40,340" fill="var(--primary)" opacity="0.10" />
          <polygon points="150,200 185,230 185,340 150,340" fill="var(--primary)" opacity="0.18" />
          <polygon points="185,230 270,140 270,340 185,340" fill="var(--primary)" opacity="0.10" />
          <polygon points="270,140 310,175 310,340 270,340" fill="var(--primary)" opacity="0.18" />
          <polygon points="310,175 418,72 418,340 310,340" fill="var(--primary)" opacity="0.10" />
        </g>
        <polyline
          className="growth-line"
          points="40,280 150,200 185,230 270,140 310,175 418,72"
          fill="none"
          stroke="#FD6208"
          strokeWidth="9"
          strokeLinejoin="miter"
          pathLength={1}
        />
        <polygon className="growth-head" points="446,44 392,62 428,98" fill="#FD6208" />
      </svg>
      <figcaption className="mt-4 text-center text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}
