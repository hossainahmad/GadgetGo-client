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
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-40 size-[30rem] rounded-full bg-signal/10 blur-3xl"
        />
        <div className="container-gg relative py-16 md:py-24">
          <p className="overline">About GadgetGo</p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-extrabold leading-[1.04] tracking-[-0.045em] text-ink">
            Most professional equipment is idle most of the time.
            <span className="text-signal"> We fixed the distribution.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel">
            A wedding photographer needs a second body for three days. A farmer
            needs a tiller for one season. A site engineer needs a compactor for a
            weekend. Buying is the wrong answer for all three.
          </p>
        </div>
      </section>

      <section className="container-gg py-14 md:py-20">
        <p className="overline">What we hold ourselves to</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {PRINCIPLES.map((principle, index) => (
            <div key={principle.title} className="card-gg p-6">
              <span className="grid size-10 place-items-center rounded-full bg-accent font-display text-sm font-extrabold text-accent-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-5 font-display text-xl font-bold text-ink">
                {principle.title}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-steel">
                {principle.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start gap-5 rounded-[2rem] bg-ink px-6 py-10 text-white md:flex-row md:items-center md:justify-between md:px-10">
          <p className="max-w-xl text-base leading-relaxed text-white/65">
            GadgetGo is built as a full-stack reference implementation: Next.js on
            the front, Express and MongoDB behind it, Stripe for payments.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/equipment"
              className="inline-flex h-12 items-center rounded-full bg-white px-6 text-base font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              Browse equipment
            </Link>
            <Link
              href="/register"
              className={`${buttonVariants({ variant: "outline", size: "lg" })} h-12 border-white/20 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white`}
            >
              Create account
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
