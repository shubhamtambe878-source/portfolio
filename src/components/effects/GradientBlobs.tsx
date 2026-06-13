"use client";

import { cn } from "@/lib/utils";

/**
 * Soft animated mesh-gradient blobs used as ambient section backgrounds.
 * Pure CSS (blur + keyframe drift) so it stays cheap and GPU-friendly.
 */
export function GradientBlobs({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute -left-24 top-0 h-[28rem] w-[28rem] rounded-full bg-primary/25 blur-[120px] animate-blob-move" />
      <div
        className="absolute right-0 top-24 h-[24rem] w-[24rem] rounded-full bg-secondary/22 blur-[120px] animate-blob-move"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[22rem] w-[22rem] rounded-full bg-indigo-400/20 blur-[120px] animate-blob-move"
        style={{ animationDelay: "-12s" }}
      />
    </div>
  );
}
