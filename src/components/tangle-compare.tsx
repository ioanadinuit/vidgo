import { ArrowRightIcon, BoxesIcon, CreditCardIcon, DatabaseIcon, FileTextIcon, StoreIcon, TruckIcon } from "lucide-react";

import { BrandMark } from "@/components/brand-mark";

const tanglePaths = [
  "M20 80 C 60 10, 100 150, 140 60 S 200 20, 220 90",
  "M30 40 C 90 120, 120 0, 170 110 S 230 140, 210 40",
  "M15 120 C 70 60, 60 20, 120 90 S 190 150, 225 60",
  "M40 20 C 20 90, 150 150, 160 30 S 100 100, 200 130",
  "M60 140 C 110 70, 200 160, 190 40 S 80 30, 40 90",
  "M25 60 C 120 20, 60 140, 150 120 S 230 20, 180 20",
  "M50 110 C 90 30, 160 90, 110 40 S 40 150, 205 105",
];

/** Six integrations around the hub: three on the left, three on the right. Coordinates in a 300 x 180 box. */
const nodePositions = [
  { x: 50, y: 28 },
  { x: 250, y: 28 },
  { x: 50, y: 90 },
  { x: 250, y: 90 },
  { x: 50, y: 152 },
  { x: 250, y: 152 },
];

const nodeIcons = [
  <CreditCardIcon key="payments" className="size-4" />,
  <TruckIcon key="couriers" className="size-4" />,
  <FileTextIcon key="invoices" className="size-4" />,
  <StoreIcon key="marketplace" className="size-4" />,
  <BoxesIcon key="suppliers" className="size-4" />,
  <DatabaseIcon key="erp" className="size-4" />,
];

const HUB = { x: 150, y: 90 };

function curve(p: { x: number; y: number }) {
  const mid = (p.x + HUB.x) / 2;
  return `M${p.x} ${p.y} C ${mid} ${p.y}, ${mid} ${HUB.y}, ${HUB.x} ${HUB.y}`;
}

export function TangleCompare({ tangle, clean, nodes }: { tangle: string; clean: string; nodes: string[] }) {
  return (
    <div className="grid items-stretch gap-6 md:grid-cols-[1fr_auto_1fr]">
      <figure className="flex flex-col justify-between rounded-2xl border bg-card p-6 text-center">
        <svg viewBox="0 0 240 160" className="tangle-knot mx-auto w-full max-w-sm" aria-hidden>
          {tanglePaths.map((d) => (
            <path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="text-muted-foreground/45" />
          ))}
          <circle cx="118" cy="78" r="5" fill="#FD6208" opacity="0.8" />
          <circle cx="78" cy="60" r="3.5" fill="#FD6208" opacity="0.6" />
          <circle cx="165" cy="98" r="3.5" fill="#FD6208" opacity="0.6" />
        </svg>
        <figcaption className="mt-5 text-xl font-semibold text-muted-foreground">{tangle}</figcaption>
      </figure>

      <div className="flex items-center justify-center text-primary" aria-hidden>
        <span className="tangle-arrow flex size-14 items-center justify-center rounded-full bg-primary/15">
          <ArrowRightIcon className="size-7 rotate-90 md:rotate-0" />
        </span>
      </div>

      <figure className="flex flex-col justify-between rounded-2xl border border-primary/30 bg-primary/5 p-6 text-center">
        {/* Phones: three integrations above the mark, three under it */}
        <div className="sm:hidden">
          <ul className="grid grid-cols-3 gap-2">
            {nodes.slice(0, 3).map((node, i) => (
              <li key={node} className="flex flex-col items-center gap-1.5 rounded-xl border border-primary/40 bg-background px-1 py-2.5 text-xs font-semibold shadow-md">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">{nodeIcons[0 + i]}</span>
                {node}
              </li>
            ))}
          </ul>
          <span className="mx-auto block h-5 w-px bg-primary/40" aria-hidden />
          <BrandMark className="mx-auto size-16 shadow-[0_0_28px_rgba(59,125,216,0.55)]" />
          <span className="mx-auto block h-5 w-px bg-primary/40" aria-hidden />
          <ul className="grid grid-cols-3 gap-2">
            {nodes.slice(3, 6).map((node, i) => (
              <li key={node} className="flex flex-col items-center gap-1.5 rounded-xl border border-primary/40 bg-background px-1 py-2.5 text-xs font-semibold shadow-md">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">{nodeIcons[3 + i]}</span>
                {node}
              </li>
            ))}
          </ul>
        </div>

        <div className="tangle-clean relative mx-auto hidden aspect-[5/3] w-full max-w-md sm:block">
          <svg viewBox="0 0 300 180" className="absolute inset-0 size-full" aria-hidden>
            <defs>
              <radialGradient id="hub-glow">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx={HUB.x} cy={HUB.y} r="58" fill="url(#hub-glow)" />
            <circle className="hub-ring" cx={HUB.x} cy={HUB.y} r="30" fill="none" stroke="var(--primary)" strokeWidth="1" opacity="0.5" />
            {nodePositions.map((p) => (
              <g key={`${p.x}-${p.y}`}>
                <path d={curve(p)} fill="none" stroke="var(--primary)" strokeWidth="1.6" opacity="0.3" />
                <path className="hub-flow" d={curve(p)} fill="none" stroke="var(--primary)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="2 16" />
              </g>
            ))}
          </svg>
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <BrandMark className="size-16 shadow-[0_0_28px_rgba(59,125,216,0.55)]" />
          </span>
          {nodes.map((node, i) => (
            <span
              key={node}
              className="absolute inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-xl border border-primary/40 bg-background px-3 py-2 text-sm font-semibold shadow-md"
              style={{ left: `${(nodePositions[i].x / 300) * 100}%`, top: `${(nodePositions[i].y / 180) * 100}%` }}
            >
              <span className="flex size-7 items-center justify-center rounded-lg bg-primary/15 text-primary">{nodeIcons[i]}</span>
              {node}
            </span>
          ))}
        </div>
        <figcaption className="mt-5 text-xl font-semibold text-primary">{clean}</figcaption>
      </figure>
    </div>
  );
}
