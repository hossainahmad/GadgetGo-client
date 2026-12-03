import { cn } from "@/lib/utils";

type Tone = "moss" | "amber" | "rust" | "steel";

const TONE_DOTS: Record<Tone, string> = {
  moss: "bg-moss",
  amber: "bg-amber",
  rust: "bg-rust",
  steel: "bg-steel",
};

export interface SummaryPill {
  label: string;
  value: number | string;
  tone?: Tone;
}

export function SummaryPills({
  items,
  className,
}: {
  items: SummaryPill[];
  className?: string;
}) {
  if (items.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {items.map((stat) => (
        <span
          key={stat.label}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-sm shadow-[0_1px_2px_rgba(21,24,29,0.04)]"
        >
          <span
            aria-hidden
            className={cn(
              "size-1.5 rounded-full",
              TONE_DOTS[stat.tone ?? "steel"],
            )}
          />
          <span className="text-steel">{stat.label}</span>
          <span className="tnum font-semibold text-ink">{stat.value}</span>
        </span>
      ))}
    </div>
  );
}
