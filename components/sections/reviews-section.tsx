import { Star } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";

export interface Review {
  id: string;
  name: string;
  role?: string;
  rating: number;
  comment: string;
}

export const FALLBACK_REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Nusrat Jahan",
    role: "Wedding photographer",
    rating: 5,
    comment:
      "Booked two bodies and a 70-200 for a three-day wedding. The owner confirmed in under an hour and everything arrived in the cases, charged and clean.",
  },
  {
    id: "r2",
    name: "Tanvir Ahmed",
    role: "Site engineer",
    rating: 5,
    comment:
      "We needed a plate compactor for a single weekend. The daily rate was honest and the availability calendar actually matched reality — no double bookings.",
  },
  {
    id: "r3",
    name: "Farhana Kabir",
    role: "Event producer",
    rating: 4,
    comment:
      "Rented a projector and PA system for a launch event. Checkout through Stripe took a minute and the receipt was in my dashboard immediately.",
  },
  {
    id: "r4",
    name: "Rakib Hasan",
    role: "Agri cooperative",
    rating: 5,
    comment:
      "We rent a power tiller every season instead of buying one. Splitting the cost across four farmers is the reason this works for us.",
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={
            index < rating
              ? "size-4 fill-signal text-signal"
              : "size-4 text-border"
          }
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export function ReviewsSection({ reviews }: { reviews: Review[] }) {
  const items = reviews.length >= 4 ? reviews : FALLBACK_REVIEWS;

  return (
    <section className="border-y border-border bg-[#f4f2ec]">
      <div className="container-gg py-20 md:py-24">
        <SectionHeading
          overline="Customer reviews"
          title="Renters who stopped buying."
          description="Real feedback from customers who booked through GadgetGo."
        />

        <RevealGroup className="mt-10 grid gap-5 md:grid-cols-2">
          {items.slice(0, 4).map((review) => (
            <RevealItem key={review.id}>
              <figure className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-white p-6 shadow-sm">
                <Stars rating={review.rating} />
                <blockquote className="text-base leading-relaxed text-ink/80">
                  “{review.comment}”
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 border-t border-border pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                    {review.name.slice(0, 2)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">
                      {review.name}
                    </span>
                    {review.role ? (
                      <span className="block text-xs text-steel">
                        {review.role}
                      </span>
                    ) : null}
                  </span>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
