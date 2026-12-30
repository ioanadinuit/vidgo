import { cn } from "@/lib/utils";

/**
 * The official Vendy Stack logo, stacked: "Vendy" over "stack". Light theme shows the navy
 * original; dark theme swaps to the white variant (same orange).
 */
export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center", className)}>
      <img
        src="/assets/vendystack-logo-lockup.svg"
        alt="Vendy Stack"
        width={913}
        height={444}
        className="h-10 w-auto dark:hidden"
      />
      <img
        src="/assets/vendystack-logo-lockup-dark.svg"
        alt="Vendy Stack"
        width={913}
        height={444}
        className="hidden h-10 w-auto dark:block"
      />
    </span>
  );
}
