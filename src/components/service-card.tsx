import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ServiceIcon } from "@/components/service-icon";
import { serviceAccents, type ServiceItem } from "@/content/services";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  index,
}: {
  service: ServiceItem;
  index: number;
}) {
  const accent = serviceAccents[service.accent];

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex h-full flex-col rounded-3xl border border-ink/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-lift sm:p-7"
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "grid h-12 w-12 place-items-center rounded-2xl ring-1",
            accent.tile,
            accent.ring,
            accent.text,
          )}
        >
          <ServiceIcon name={service.icon} className="h-6 w-6" />
        </span>
        <span className="font-mono text-[11px] tracking-widest text-ink/25">
          0{index + 1}
        </span>
      </div>

      <h3 className="mt-6 text-lg font-semibold text-ink">
        {service.shortTitle}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/60">
        {service.summary}
      </p>

      <ul className="mt-5 space-y-2">
        {service.bullets.slice(0, 2).map((bullet) => (
          <li
            key={bullet}
            className="flex items-start gap-2 text-sm text-ink/70"
          >
            <Check className={cn("mt-0.5 h-4 w-4 shrink-0", accent.text)} />
            {bullet}
          </li>
        ))}
      </ul>

      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-brand-700">
        Explore service
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
