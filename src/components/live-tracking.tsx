import { EyeIcon, SearchIcon } from "lucide-react";

type Row = { name: string; count: number };

/** Illustrative panel for the native live tracking of searched and viewed products. */
export function LiveTracking({
  title,
  badge,
  searchedLabel,
  viewedLabel,
  searched,
  viewed,
}: {
  title: string;
  badge: string;
  searchedLabel: string;
  viewedLabel: string;
  searched: Row[];
  viewed: Row[];
}) {
  return (
    <div className="flex h-full flex-col rounded-3xl border bg-card p-6 shadow-lg lg:p-8">
      <div className="flex items-center justify-between gap-4">
        <span className="text-lg font-semibold">{title}</span>
        <span className="inline-flex items-center gap-2 rounded-full bg-go/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.15em]">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-go opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-go" />
          </span>
          {badge}
        </span>
      </div>
      <div className="mt-6 grid flex-1 gap-8 sm:grid-cols-2">
        <TrackingList icon={<SearchIcon className="size-4" />} label={searchedLabel} rows={searched} color="var(--primary)" />
        <TrackingList icon={<EyeIcon className="size-4" />} label={viewedLabel} rows={viewed} color="#FD6208" />
      </div>
    </div>
  );
}

function TrackingList({ icon, label, rows, color }: { icon: React.ReactNode; label: string; rows: Row[]; color: string }) {
  const max = Math.max(...rows.map((row) => row.count));
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
        {icon}
        {label}
      </div>
      <ol className="mt-4 flex flex-1 flex-col justify-between gap-3">
        {rows.map((row) => (
          <li key={row.name}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="truncate font-medium">{row.name}</span>
              <span className="tabular-nums text-muted-foreground">{row.count}</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full" style={{ width: `${(row.count / max) * 100}%`, background: color }} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
