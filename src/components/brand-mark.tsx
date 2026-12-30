import { cn } from "@/lib/utils";

/** The Vendy Stack mark (shopping bag with a V-shaped arrow) on a white disc. Reads on dark and light. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <img
      src="/assets/vendystack-mark.svg"
      alt=""
      aria-hidden="true"
      width={32}
      height={32}
      className={cn("shrink-0 rounded-full", className)}
    />
  );
}
