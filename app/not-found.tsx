import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-gg grid min-h-[70dvh] place-items-center py-20">
      <div className="max-w-md text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-[clamp(2rem,5vw,3rem)] font-semibold tracking-[-0.03em] text-ink">
          This page does not exist
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-steel">
          The listing may have been removed, or the link may be mistyped.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/equipment" className={buttonVariants({ size: "lg" })}>
            Browse equipment
          </Link>
          <Link
            href="/"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
