import { ChevronDown } from "lucide-react";

export function FaqList({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="divide-y divide-ink/10 overflow-hidden rounded-3xl border border-ink/10 bg-white">
      {items.map((item) => (
        <details key={item.question} className="group px-6 py-5 sm:px-7">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown className="h-4 w-4 shrink-0 text-ink/35 transition group-open:rotate-180" />
          </summary>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink/60">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
