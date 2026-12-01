import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  hint,
  href,
  accent = false,
}: {
  label: string;
  value: string | number;
  hint?: string;
  href?: string;
  accent?: boolean;
}) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-steel">{label}</p>
        {href ? (
          <ArrowUpRight className="size-4 text-steel transition-colors group-hover:text-signal" />
        ) : null}
      </div>
      <p
        className={cn(
          "tnum mt-3 font-display text-4xl font-extrabold tracking-[-0.03em]",
          accent ? "text-signal" : "text-ink",
        )}
      >
        {value}
      </p>
      {hint ? <p className="mt-1.5 text-sm text-steel">{hint}</p> : null}
    </>
  );

  const className = "card-gg block p-5 transition-all";

  if (href) {
    return (
      <Link
        href={href}
        className={cn(
          className,
          "group hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgba(21,24,29,0.05),0_24px_48px_-24px_rgba(21,24,29,0.24)]",
        )}
      >
        {body}
      </Link>
    );
  }

  return <div className={className}>{body}</div>;
}
