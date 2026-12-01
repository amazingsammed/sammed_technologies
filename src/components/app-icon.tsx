import Image from "next/image";
import { cn } from "@/lib/utils";

export function AppIcon({
  src,
  alt,
  size = 56,
  className,
}: {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline-grid shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-white to-brand-50 p-1 ring-1 ring-ink/10",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        className="h-full w-full rounded-[0.65rem] object-cover"
      />
    </span>
  );
}
