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
import { CATEGORY_LABELS, type Category } from "@/lib/constants";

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
    <section className="container-gg py-20 md:py-24">
      <SectionHeading
        overline="Browse by category"
        title="Six categories. One trusted source."
        description="Every listing is reviewed before it goes live, so what you book is what shows up."
        action={
          <Link
            href="/equipment"
            className="text-[0.95rem] font-semibold text-ink underline-offset-4 transition-colors hover:text-signal"
          >
            All equipment →
          </Link>
        }
      />

      <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const Icon = CATEGORY_ICONS[category];
          return (
            <RevealItem key={category}>
              <Link
                href={`/equipment?category=${category}`}
                className="card-gg group flex h-full flex-col justify-between gap-10 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_2px_4px_rgba(21,24,29,0.05),0_24px_48px_-24px_rgba(21,24,29,0.28)]"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-accent text-signal transition-colors group-hover:bg-signal group-hover:text-white">
                  <Icon className="size-6" strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">
                    {CATEGORY_LABELS[category]}
                  </h3>
                  <p className="mt-1.5 text-base leading-relaxed text-steel">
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
    <section className="container-gg py-10 md:py-14">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-white md:px-12 md:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-signal/20 blur-3xl"
        />
        <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[0.82rem] font-semibold text-signal">
              Why GadgetGo
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-bold leading-[1.08] tracking-[-0.035em]">
              Built for people who actually use the gear.
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-white/60">
              We built the marketplace we wanted as renters: clear specs, honest
              availability, and a checkout that does not fight you.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {BENEFITS.map((benefit, index) => (
              <Reveal key={benefit.title} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h3 className="font-display text-base font-bold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-white/60">
                    {benefit.body}
                  </p>
                </div>
              </Reveal>
            ))}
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
    <section className="container-gg py-20 md:py-24">
      <SectionHeading
        overline="How it works"
        title="Three steps from search to site."
        description="No phone calls, no waiting for a callback. The whole flow takes about two minutes."
      />

      <RevealGroup className="mt-10 grid gap-5 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <RevealItem key={step.title}>
            <div className="card-gg h-full p-6">
              <span className="grid size-11 place-items-center rounded-full bg-accent font-display text-base font-extrabold text-signal">
                {index + 1}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-steel">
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
        <div className="relative overflow-hidden rounded-[2rem] bg-signal px-6 py-12 text-white md:px-12 md:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-white/15 blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 left-1/3 size-64 rounded-full bg-ink/10 blur-2xl"
          />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-[0.82rem] font-semibold text-white/75">
                For owners
              </p>
              <h2 className="mt-3 max-w-xl font-display text-[clamp(1.8rem,2.8vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.035em]">
                Your equipment sits idle 300 days a year. Change that.
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-white/80">
                List it once, set your rate, and let the marketplace handle
                discovery, payments, and receipts. You approve every booking.
              </p>
            </div>
            <Link
              href="/register"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 text-base font-semibold text-ink shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Start listing
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
