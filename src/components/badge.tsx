import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "light" | "dark" | "brand" | "accent" | "outline";

const tones: Record<Tone, string> = {
  light: "bg-ink/5 text-ink/65 ring-1 ring-ink/10",
  dark: "bg-white/5 text-white/70 ring-1 ring-white/10",
  brand: "bg-brand-50 text-brand-700 ring-1 ring-brand-100",
  accent: "bg-accent text-ink ring-1 ring-accent-600/30",
  outline: "border border-ink/12 bg-transparent text-ink/60",
};

export function Badge({
  children,
  tone = "light",
  dot = false,
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {dot ? (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-accent" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
      ) : null}
      {children}
    </span>
  );
}
