import { ArrowUpRight } from "lucide-react";
import { AppIcon } from "@/components/app-icon";
import type { AppItem } from "@/content/apps";
import { cn } from "@/lib/utils";

export function AppCard({
  app,
  tone = "light",
}: {
  app: AppItem;
  tone?: "light" | "dark";
}) {
  return (
    <a
      href={app.playStore}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex h-full flex-col rounded-3xl border p-6 transition duration-300 hover:-translate-y-1",
        tone === "dark"
          ? "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]"
          : "border-ink/10 bg-white hover:border-brand-500/30 hover:shadow-lift",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <AppIcon src={app.icon} alt={`${app.name} icon`} className="h-14 w-14" />
        <span
          className={cn(
            "rounded-full px-2.5 py-1 text-[11px] font-medium",
            tone === "dark"
              ? "bg-white/10 text-white/60"
              : "bg-ink/5 text-ink/55",
          )}
        >
          {app.category}
        </span>
      </div>

      <h3
        className={cn(
          "mt-5 text-lg font-semibold",
          tone === "dark" ? "text-white" : "text-ink",
        )}
      >
        {app.name}
      </h3>
      <p
        className={cn(
          "mt-2 text-sm leading-relaxed",
          tone === "dark" ? "text-white/55" : "text-ink/60",
        )}
      >
        {app.tagline}
      </p>

      <div
        className={cn(
          "mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs",
          tone === "dark" ? "text-white/45" : "text-ink/45",
        )}
      >
        <span className="font-medium">{app.downloads} downloads</span>
        {app.rating ? (
          <>
            <span className="h-1 w-1 rounded-full bg-current opacity-40" />
            <span>{app.rating}★</span>
          </>
        ) : null}
      </div>

      <span
        className={cn(
          "mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold",
          tone === "dark" ? "text-accent" : "text-brand-700",
        )}
      >
        View on Google Play
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}
