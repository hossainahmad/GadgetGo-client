import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Cpu,
  HardHat,
  PartyPopper,
  Sprout,
  Truck,
} from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { CATEGORY_LABELS, type Category } from "@/lib/constants";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<Category, React.ElementType> = {
  construction: HardHat,
  photography: Camera,
  vehicles: Truck,
  agriculture: Sprout,
  electronics: Cpu,
  event: PartyPopper,
};

const CATEGORY_BLURBS: Record<Category, string> = {
  construction: "Excavators, mixers, compactors, scaffolding",
  photography: "Bodies, glass, lighting, gimbals, drones",
  vehicles: "Vans, pickups, trailers, passenger cars",
  agriculture: "Tractors, tillers, harvesters, sprayers",
  electronics: "Projectors, audio, displays, networking",
  event: "Staging, seating, lighting, sound systems",
};

export function CategoriesSection() {
  const categories = Object.keys(CATEGORY_LABELS) as Category[];

  return (
    <section className="container-gg py-20 md:py-28">
      <SectionHeading
        index="02"
        overline="Browse by category"
        title="Six categories. One trusted source."
        description="Every listing is reviewed before it goes live, so what you book is what shows up."
        action={
          <Link
            href="/equipment"
            className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink underline-offset-4 hover:text-signal hover:underline"
          >
            All equipment →
          </Link>
        }
      />

      <RevealGroup className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => {
          const Icon = CATEGORY_ICONS[category];
          return (
            <RevealItem key={category}>
              <Link
                href={`/equipment?category=${category}`}
                className="group flex h-full flex-col justify-between gap-8 bg-card p-6 transition-colors hover:bg-paper"
              >
                <div className="flex items-start justify-between">
                  <Icon
                    className="size-5 text-ink/60 transition-colors group-hover:text-signal"
                    strokeWidth={1.6}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-[1.05rem] font-semibold tracking-[-0.01em] text-ink">
                    {CATEGORY_LABELS[category]}
                  </h3>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-steel">
                    {CATEGORY_BLURBS[category]}
                  </p>
                </div>
              </Link>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}

const BENEFITS = [
  {
    title: "Affordable, transparent pricing",
    body: "Rates are published up front — daily, weekly, or monthly. No hidden fees, no surprise deposits at pickup.",
  },
  {
    title: "Verified equipment owners",
    body: "Every owner is reviewed and every listing is approved by our team before it can be booked.",
  },
  {
    title: "Flexible rental periods",
    body: "Book for a single afternoon or an entire quarter. Availability is checked against real overlapping bookings.",
  },
  {
    title: "Secure payments",
    body: "Checkout runs through Stripe. We never see your card details, and receipts are stored against your booking.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="bg-ink text-paper">
      <div className="container-gg py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45">
              03 — Why GadgetGo
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
              Built for people who
              <br />
              actually use the gear.
            </h2>
            <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-paper/55">
              We built the marketplace we wanted as renters: clear specs, honest
              availability, and a checkout that does not fight you.
            </p>
          </div>

          <div className="lg:col-span-8">
            <dl className="border-t border-paper/15">
              {BENEFITS.map((benefit, index) => (
                <Reveal key={benefit.title} delay={index * 0.05}>
                  <div className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-paper/15 py-6 md:grid-cols-[3rem_14rem_1fr] md:gap-6">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-signal">
                      {String(index + 1).padStart(2, "0")}
                    </dt>
                    <dt className="font-display text-[0.98rem] font-medium text-paper">
                      {benefit.title}
                    </dt>
                    <dd className="col-span-2 text-[0.88rem] leading-relaxed text-paper/55 md:col-span-1">
                      {benefit.body}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    title: "Find the gear",
    body: "Search by name or location, filter by category, rental type, and price. Availability is live.",
  },
  {
    title: "Book your dates",
    body: "Pick a start and end date, set the quantity you need, and add a delivery address.",
  },
  {
    title: "Pay and collect",
    body: "Complete checkout with Stripe. Your booking is confirmed the moment payment clears.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="container-gg py-20 md:py-28">
      <SectionHeading
        index="04"
        overline="How it works"
        title="Three steps from search to site."
        description="No phone calls, no waiting for a callback. The whole flow takes about two minutes."
      />

      <RevealGroup className="mt-12 grid gap-8 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <RevealItem key={step.title}>
            <div className="relative border-t border-border pt-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-signal">
                Step {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.01em] text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-steel">
                {step.body}
              </p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}

export function OwnerCtaSection() {
  return (
    <section className="container-gg pb-4">
      <Reveal>
        <div className="grain relative overflow-hidden border border-ink bg-ink px-6 py-12 text-paper md:px-12 md:py-16">
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45">
                05 — For owners
              </p>
              <h2 className="mt-3 max-w-xl font-display text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold leading-[1.12] tracking-[-0.02em]">
                Your equipment sits idle 300 days a year.
                <span className="text-signal"> Change that.</span>
              </h2>
              <p className="mt-3 max-w-lg text-[0.9rem] leading-relaxed text-paper/55">
                List it once, set your rate, and let the marketplace handle
                discovery, payments, and receipts. You approve every booking.
              </p>
            </div>
            <Link
              href="/register"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 shrink-0 px-6 font-mono text-[11px] uppercase tracking-[0.1em]",
              )}
            >
              Start listing
              <ArrowRight className="ml-2 size-3.5" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
