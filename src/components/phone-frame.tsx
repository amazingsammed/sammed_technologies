import Image from "next/image";
import { cn } from "@/lib/utils";

export function PhoneFrame({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative rounded-[2.4rem] border-[6px] border-ink-700 bg-ink-800 p-1 shadow-2xl",
        className,
      )}
    >
      <div className="relative aspect-[133/296] overflow-hidden rounded-[2rem] bg-gradient-to-b from-ink-700 via-ink-800 to-brand-900">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          loading={priority ? undefined : "eager"}
          className="object-cover object-top"
          sizes="(min-width: 1024px) 260px, 220px"
        />
      </div>
    </div>
  );
}
