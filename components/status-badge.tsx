import { cn } from "@/lib/utils";

type BadgeTone = "pending" | "approved" | "rejected" | "paid" | "unpaid" | "neutral";

const TONES: Record<BadgeTone, string> = {
  pending: "border-amber/30 bg-amber/10 text-amber",
  approved: "border-moss/30 bg-moss/10 text-moss",
  paid: "border-moss/30 bg-moss/10 text-moss",
  rejected: "border-rust/30 bg-rust/10 text-rust",
  unpaid: "border-border bg-muted text-steel",
  neutral: "border-border bg-muted text-steel",
};

const STATUS_TONE: Record<string, BadgeTone> = {
  pending: "pending",
  approved: "approved",
  rejected: "rejected",
  paid: "paid",
  unpaid: "unpaid",
  failed: "rejected",
  refunded: "neutral",
  confirmed: "approved",
  active: "approved",
  completed: "approved",
  cancelled: "rejected",
};

export function StatusBadge({
  value,
  label,
  className,
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const tone = STATUS_TONE[value] ?? "neutral";
  return (
    <span
      className={cn(
        "inline-flex items-center border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em]",
        TONES[tone],
        className,
      )}
    >
      {label ?? value}
    </span>
  );
}
