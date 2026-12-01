import Image from "next/image";
import { cn } from "@/lib/utils";

export function AppScreenshot({
  src,
  alt,
  tone = "light",
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  tone?: "light" | "dark";
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[526/296] overflow-hidden rounded-2xl border",
        tone === "dark"
          ? "border-white/10 bg-ink-800"
          : "border-ink/10 bg-surface",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        sizes="(min-width: 1024px) 50vw, 100vw"
      />
    </div>
  );
}
