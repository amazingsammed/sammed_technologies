import { cn } from "@/lib/utils";

export function StatStrip({
  items,
  className,
}: {
  items: ReadonlyArray<{ value: string; label: string }>;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-card sm:grid-cols-4",
        className,
      )}
    >
      {items.map((item, index) => (
        <div
          key={item.label}
          className={cn(
            "px-5 py-6 sm:px-7 sm:py-7",
            index % 2 === 1 && "border-l border-ink/10",
            index >= 2 && "border-t border-ink/10",
            index > 0 && "sm:border-l sm:border-ink/10",
            "sm:border-t-0",
          )}
        >
          <p className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {item.value}
          </p>
          <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink/45">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}
