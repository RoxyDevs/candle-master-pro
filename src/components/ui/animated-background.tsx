"use client";

import { cn } from "@/lib/utils";

export default function AnimatedBackground() {
  return (
    <div
      className={cn(
        "fixed inset-0 -z-10 h-full w-full",
        "bg-[radial-gradient(rgb(255,255,255,0.05)_1px,transparent_1px)]",
        "bg-[length:20px_20px]",
        "animate-[move-bg_10s_linear_infinite]"
      )}
    />
  );
}
