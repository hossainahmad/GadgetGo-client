import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="GadgetGo home"
      className={cn("group flex items-center gap-2.5", className)}
    >
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-6",
          invert ? "bg-paper text-ink" : "bg-signal text-white",
        )}
      >
        <span className="font-display text-sm font-extrabold leading-none tracking-tight">
          GG
        </span>
      </span>
      <span
        className={cn(
          "font-display text-[1.25rem] font-extrabold tracking-[-0.04em]",
          invert ? "text-paper" : "text-ink",
        )}
      >
        Gadget<span className="text-signal">Go</span>
      </span>
    </Link>
  );
}
