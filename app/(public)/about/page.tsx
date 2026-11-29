import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "GadgetGo is an equipment rental marketplace connecting verified owners with people who need professional gear for a specific period.",
};

const PRINCIPLES = [
  {
    title: "Verified before visible",
    body: "No listing reaches the catalogue until a human has approved it. That single gate removes most of the risk from both sides of the transaction.",
  },
  {
    title: "Honest availability",
    body: "Stock is reserved against real date ranges, not a counter that drifts. If the calendar says a unit is free, it is free.",
  },
  {
    title: "Payments you can audit",
    body: "Stripe handles the money. Every transaction is recorded against a booking with a receipt you can download later.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="grain bg-ink text-paper">
        <div className="container-gg py-16 md:py-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45">
            About GadgetGo
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Most professional equipment is idle most of the time.
            <span className="text-signal"> We fixed the distribution.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-paper/60">
            A wedding photographer needs a second body for three days. A farmer
            needs a tiller for one season. A site engineer needs a compactor for a
            weekend. Buying is the wrong answer for all three.
          </p>
        </div>
      </section>

      <section className="container-gg py-16 md:py-20">
        <p className="overline">What we hold ourselves to</p>
        <div className="mt-8 grid gap-px border border-border bg-border md:grid-cols-3">
          {PRINCIPLES.map((principle, index) => (
            <div key={principle.title} className="bg-card p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-3 font-display text-[1.05rem] font-semibold text-ink">
                {principle.title}
              </h2>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-steel">
                {principle.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start gap-4 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-lg text-sm leading-relaxed text-steel">
            GadgetGo is built as a full-stack reference implementation: Next.js on
            the front, Express and MongoDB behind it, Stripe for payments.
          </p>
          <div className="flex gap-3">
            <Link href="/equipment" className={buttonVariants({ size: "lg" })}>
              Browse equipment
            </Link>
            <Link
              href="/register"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Create account
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
