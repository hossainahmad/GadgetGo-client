import Link from "next/link";
import { EquipmentCard } from "@/components/equipment-card";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Hero } from "@/components/sections/hero";
import {
  CategoriesSection,
  HowItWorksSection,
  OwnerCtaSection,
  WhyChooseSection,
} from "@/components/sections/home-sections";
import {
  FALLBACK_REVIEWS,
  ReviewsSection,
  type Review,
} from "@/components/sections/reviews-section";
import { buttonVariants } from "@/components/ui/button";
import { apiServerSafe } from "@/lib/api";
import type { Equipment } from "@/lib/types";

async function getFeaturedEquipment(): Promise<Equipment[]> {
  const data = await apiServerSafe<{ items: Equipment[] }>(
    "/equipment/featured?limit=6",
  );
  return data?.items ?? [];
}

async function getReviews(): Promise<Review[]> {
  const data = await apiServerSafe<{ items: Review[] }>("/reviews/featured");
  return data?.items ?? FALLBACK_REVIEWS;
}

export default async function HomePage() {
  const [featured, reviews] = await Promise.all([
    getFeaturedEquipment(),
    getReviews(),
  ]);

  return (
    <>
      <Hero />
      <FeaturedSection items={featured} />
      <CategoriesSection />
      <WhyChooseSection />
      <HowItWorksSection />
      <ReviewsSection reviews={reviews} />
      <OwnerCtaSection />
    </>
  );
}

function FeaturedSection({ items }: { items: Equipment[] }) {
  return (
    <section className="container-gg py-20 md:py-28">
      <SectionHeading
        index="01"
        overline="Featured equipment"
        title="Six units, ready to book."
        description="A rotating selection from approved listings. Availability is live — if you can see it, you can reserve it."
        action={
          <Link
            href="/equipment"
            className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink underline-offset-4 hover:text-signal hover:underline"
          >
            View all →
          </Link>
        }
      />

      {items.length > 0 ? (
        <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.slice(0, 6).map((equipment) => (
            <RevealItem key={equipment.id}>
              <EquipmentCard equipment={equipment} />
            </RevealItem>
          ))}
        </RevealGroup>
      ) : (
        <div className="mt-10 border border-dashed border-border bg-card px-6 py-16 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
            No approved listings yet
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-steel">
            Once owners list equipment and an admin approves it, the six newest
            approved items appear here automatically.
          </p>
          <Link
            href="/register"
            className={`${buttonVariants({ size: "lg" })} mt-6 font-mono text-[11px] uppercase tracking-[0.1em]`}
          >
            Be the first to list
          </Link>
        </div>
      )}
    </section>
  );
}
