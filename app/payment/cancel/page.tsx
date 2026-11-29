import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Payment cancelled" };

export default function PaymentCancelPage() {
  return (
    <div className="container-gg py-20 md:py-28">
      <div className="mx-auto max-w-lg border border-border bg-card px-6 py-14 text-center">
        <p className="overline">Checkout cancelled</p>
        <h1 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
          No payment was taken
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-steel">
          Your booking was not confirmed and nothing has been charged. You can
          start again whenever you are ready.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/equipment" className={buttonVariants({ size: "lg" })}>
            Back to equipment
          </Link>
          <Link
            href="/dashboard/customer/rentals"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            My rentals
          </Link>
        </div>
      </div>
    </div>
  );
}
