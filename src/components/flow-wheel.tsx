import { RotateCcwIcon, ArrowRightIcon } from "lucide-react";

import { BrandMark } from "@/components/brand-mark";

type FlowWheelProps = {
  center: string;
  forwardLabel: string;
  returnLabel: string;
  forward: string[];
  back: string[];
  note: string;
};

const RADIUS = 39;

export function FlowWheel({ center, forwardLabel, returnLabel, forward, back, note }: FlowWheelProps) {
  const steps = [
    ...forward.map((label) => ({ label, back: false })),
    ...back.map((label) => ({ label, back: true })),
  ];

  return (
    <div>
      {/* Wheel, from md up */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[580px] md:block">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
          <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="var(--border)" strokeWidth="0.6" />
          <g className="flow-wheel-spin">
            <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="var(--primary)" strokeWidth="0.6" strokeDasharray="4 6" strokeLinecap="round" opacity="0.7" />
            <circle cx="50" cy={50 - RADIUS} r="1.4" fill="#FD6208" />
          </g>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
          <BrandMark className="size-14" />
          <span className="max-w-[11rem] text-lg font-semibold leading-snug text-balance">{center}</span>
        </div>
        {steps.map((step, i) => {
          const angle = (-90 + (360 / steps.length) * i) * (Math.PI / 180);
          const left = 50 + RADIUS * Math.cos(angle);
          const top = 50 + RADIUS * Math.sin(angle);
          return (
            <div
              key={step.label}
              className="absolute size-9 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              {/* The number sits exactly on the ring; its label hangs below it. */}
              <span
                className={
                  step.back
                    ? "flex size-9 items-center justify-center rounded-full bg-[#FD6208] text-sm font-bold text-white shadow-md"
                    : "flex size-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-md"
                }
              >
                {i + 1}
              </span>
              <span className="absolute left-1/2 top-full mt-1.5 block w-36 -translate-x-1/2 rounded-lg bg-background/90 px-2 py-0.5 text-center text-sm font-medium leading-tight backdrop-blur">
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Two short lists, on phones */}
      <div className="grid gap-6 md:hidden">
        <FlowList label={forwardLabel} items={forward} start={1} back={false} />
        <FlowList label={returnLabel} items={back} start={forward.length + 1} back />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
        <span className="hidden items-center gap-2 md:inline-flex">
          <span className="size-3 rounded-full bg-primary" />
          {forwardLabel}
        </span>
        <span className="hidden items-center gap-2 md:inline-flex">
          <span className="size-3 rounded-full bg-[#FD6208]" />
          {returnLabel}
        </span>
        <span>{note}</span>
      </div>
    </div>
  );
}

function FlowList({ label, items, start, back }: { label: string; items: string[]; start: number; back: boolean }) {
  return (
    <div className="rounded-2xl border bg-card p-5">
      <span className={back ? "inline-flex items-center gap-2 font-semibold text-[#B84300]" : "inline-flex items-center gap-2 font-semibold text-primary"}>
        {back ? <RotateCcwIcon className="size-4" /> : <ArrowRightIcon className="size-4" />}
        {label}
      </span>
      <ol className="mt-4 space-y-3">
        {items.map((item, i) => (
          <li key={item} className="flex items-center gap-3">
            <span
              className={
                back
                  ? "flex size-7 shrink-0 items-center justify-center rounded-full bg-[#FD6208] text-xs font-bold text-white"
                  : "flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground"
              }
            >
              {start + i}
            </span>
            <span className="font-medium">{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
