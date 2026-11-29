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
          "relative grid size-8 shrink-0 place-items-center overflow-hidden border",
          invert ? "border-paper/30 bg-paper" : "border-ink bg-ink",
        )}
      >
        <span
          aria-hidden
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, var(--signal) 0 2px, transparent 2px 7px)",
          }}
        />
        <span
          className={cn(
            "relative font-mono text-[12px] font-bold leading-none tracking-tight",
            invert ? "text-ink" : "text-paper",
          )}
        >
          GG
        </span>
      </span>
      <span
        className={cn(
          "font-display text-[1.15rem] font-semibold tracking-[-0.02em]",
          invert ? "text-paper" : "text-ink",
        )}
      >
        Gadget<span className="text-signal">Go</span>
      </span>
    </Link>
  );
}
