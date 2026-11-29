import type { Metadata } from "next";
import { HowItWorksSection } from "@/components/sections/home-sections";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Search, book, and pay for rental equipment in three steps. Availability is checked against real bookings.",
};

const FAQ = [
  {
    question: "How is availability calculated?",
    answer:
      "Every booking that is pending, confirmed, or active reserves stock for its date range. When you request dates, we sum the overlapping reservations and only allow the booking if enough units remain. Two bookings for different weeks never block each other.",
  },
  {
    question: "When am I charged?",
    answer:
      "Payment is taken at checkout through Stripe. The booking is created first, then confirmed the moment Stripe reports the payment as successful.",
  },
  {
    question: "What is the service fee?",
    answer:
      "A flat 5% of the rental subtotal, shown as a separate line before you pay. There are no other platform charges.",
  },
  {
    question: "How do I become an owner?",
    answer:
      "New accounts start as customers. Ask an admin to change your role from the All Users screen, then the Add Equipment option appears in your dashboard.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="border-b border-border bg-card">
        <div className="container-gg py-16 md:py-20">
          <p className="overline">How it works</p>
          <h1 className="heading-display mt-3 max-w-2xl">
            From search to site in about two minutes.
          </h1>
          <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-steel">
            GadgetGo exists because renting professional equipment should not
            involve three phone calls and a bank transfer. Here is the whole
            process.
          </p>
        </div>
      </section>

      <HowItWorksSection />

      <section className="border-t border-border">
        <div className="container-gg py-16 md:py-20">
          <p className="overline">Common questions</p>
          <h2 className="heading-display mt-3">Details worth knowing</h2>
          <dl className="mt-8 max-w-3xl border-t border-border">
            {FAQ.map((item) => (
              <div key={item.question} className="border-b border-border py-6">
                <dt className="font-display text-[1rem] font-medium text-ink">
                  {item.question}
                </dt>
                <dd className="mt-2 text-[0.9rem] leading-relaxed text-steel">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
