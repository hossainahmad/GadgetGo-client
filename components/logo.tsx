import Link from "next/link";
import Image from "next/image";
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
      className={cn("group flex shrink-0 items-center gap-2", className)}
    >
      <Image
        src="/gadgetGoLogo2.png"
        width={144}
        height={72}
        alt=""
        priority
        className="h-9 w-auto shrink-0 transition-transform duration-300 group-hover:-rotate-6"
      />
      <span
        className={cn(
          "hidden font-display text-[1.25rem] font-extrabold tracking-[-0.04em] sm:inline",
          invert ? "text-paper" : "text-ink",
        )}
      >
        Gadget<span className="text-signal">Go</span>
      </span>
    </Link>
  );
}
