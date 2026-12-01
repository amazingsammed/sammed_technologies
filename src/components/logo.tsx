import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  light = false,
  className,
  onClick,
}: {
  light?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-3", className)}
      aria-label="Sammed Technologies — home"
      onClick={onClick}
    >
      <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white p-1 shadow-[0_0_0_1px_rgba(7,11,31,0.08)]">
        <Image
          src="/wolf-mark.png"
          alt=""
          width={48}
          height={48}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[15px] font-semibold tracking-tight",
            light ? "text-white" : "text-ink",
          )}
        >
          Sammed
        </span>
        <span
          className={cn(
            "mt-1 text-[9px] font-semibold uppercase tracking-[0.22em]",
            light ? "text-white/50" : "text-ink/45",
          )}
        >
          Technologies
        </span>
      </span>
    </Link>
  );
}
