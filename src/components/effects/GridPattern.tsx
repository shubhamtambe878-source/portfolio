import { cn } from "@/lib/utils";

/** Subtle background grid, radially masked so it fades toward the edges. */
export function GridPattern({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:54px_54px] mask-radial",
        className
      )}
    />
  );
}
