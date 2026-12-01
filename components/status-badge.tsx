import { cn } from "@/lib/utils";

type BadgeTone = "pending" | "approved" | "rejected" | "paid" | "unpaid" | "neutral";

const TONES: Record<BadgeTone, string> = {
  pending: "border-amber/20 bg-amber/10 text-amber",
  approved: "border-moss/20 bg-moss/10 text-moss",
  paid: "border-moss/20 bg-moss/10 text-moss",
  rejected: "border-rust/20 bg-rust/10 text-rust",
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
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold capitalize",
        TONES[tone],
        className,
      )}
    >
      {label ?? value}
    </span>
  );
}
