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
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel">
          {label}
        </p>
        {href ? (
          <ArrowUpRight className="size-3.5 text-steel transition-colors group-hover:text-signal" />
        ) : null}
      </div>
      <p
        className={cn(
          "tnum mt-3 font-display text-3xl font-semibold tracking-[-0.02em]",
          accent ? "text-signal" : "text-ink",
        )}
      >
        {value}
      </p>
      {hint ? <p className="mt-1 text-xs text-steel">{hint}</p> : null}
    </>
  );

  const className =
    "block border border-border bg-card p-5 transition-colors";

  if (href) {
    return (
      <Link href={href} className={cn(className, "group hover:border-ink")}>
        {body}
      </Link>
    );
  }

  return <div className={className}>{body}</div>;
}
