"use client";

import { Flame } from "lucide-react";

/**
 * Visual placeholder standing in for real food/interior photography.
 * Replace with real photos before launch — never substitute with stock
 * or AI-generated imagery in production.
 */
export default function ImagePlaceholder({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-surface via-bg to-[#1a0508] ${className}`}
    >
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_20%,var(--color-secondary),transparent_60%)]" />
      <div className="relative flex flex-col items-center gap-2 text-muted/50 px-4 text-center">
        <Flame size={28} strokeWidth={1.2} />
        {label && (
          <span className="text-[10px] uppercase tracking-[0.15em] leading-tight">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
