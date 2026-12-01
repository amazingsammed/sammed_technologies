import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A lightweight entrance animation that works without JavaScript.
 * Content is always present in the document; the CSS animation only
 * handles the visual reveal, so nothing can get stuck hidden if an
 * observer or script fails.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      className={cn("animate-fade-up", className)}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
