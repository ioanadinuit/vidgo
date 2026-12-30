"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Slides its content in the first time it scrolls into view.
 * The hidden state is CSS only (.reveal); a <noscript> rule in the page keeps it visible without JavaScript.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  from = "left",
}: {
  children: React.ReactNode;
  className?: string;
  /** Milliseconds to wait after entering the viewport */
  delay?: number;
  from?: "left" | "up" | "top";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", from === "up" ? "reveal-up" : from === "top" ? "reveal-top" : "reveal-left", shown && "is-in", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
