"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CATEGORY_LABELS } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import type { Equipment } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATS = [
  { value: "1,200+", label: "Items listed" },
  { value: "340", label: "Verified owners" },
  { value: "4.8", label: "Average rating" },
  { value: "24h", label: "Approval time" },
];

const PERIODS = { daily: "day", weekly: "week", monthly: "month" } as const;

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80";

export function Hero({ featured }: { featured?: Equipment }) {
  const reduce = useReducedMotion();

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  const image = featured?.images?.[0] ?? FALLBACK_IMAGE;
  const isListingImage = Boolean(featured?.images?.[0]);

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-48 size-[34rem] rounded-full bg-signal/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 bottom-0 size-[26rem] rounded-full bg-amber/10 blur-3xl"
      />

      <div className="container-gg relative grid gap-14 py-14 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-20">
        <div className="lg:col-span-7">
          <motion.div {...fade(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-[0.82rem] font-semibold text-ink shadow-sm">
              <span className="size-1.5 rounded-full bg-signal" />
              Equipment rental, without the paperwork
            </span>
          </motion.div>

          <motion.h1
            {...fade(0.08)}
            className="mt-6 font-display text-[clamp(2.7rem,5.6vw,4.5rem)] font-extrabold leading-[1.01] tracking-[-0.045em] text-ink"
          >
            Rent the gear
            <br />
            you need.
            <br />
            <span className="text-signal">Skip the price tag.</span>
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-steel"
          >
            Cameras, excavators, generators, drones. Book professional equipment
            from verified owners by the day, week, or month — pay securely and
            get back to work.
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/equipment"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 gap-2 px-6 text-base",
              )}
            >
              Browse equipment
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/register"
              className="inline-flex h-12 items-center rounded-full border border-border bg-white px-6 text-base font-medium text-ink shadow-sm transition-colors hover:border-ink/20 hover:bg-muted"
            >
              List your gear
            </Link>
          </motion.div>

          <motion.dl
            {...fade(0.32)}
            className="mt-12 grid max-w-xl grid-cols-2 gap-y-6 border-t border-border pt-8 sm:grid-cols-4"
          >
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dd className="tnum font-display text-2xl font-extrabold text-ink">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-sm text-steel">{stat.label}</dt>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          {...fade(0.2)}
          className="relative w-full max-w-md lg:col-span-5 lg:justify-self-end"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-border/70 bg-[#f3efe6] shadow-[0_40px_80px_-40px_rgba(21,24,29,0.35)]">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-28 size-72 rounded-full bg-signal/15 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-28 -left-20 size-64 rounded-full bg-amber/20 blur-3xl"
            />

            <Image
              src={image}
              alt={
                featured
                  ? `${featured.name}, available to rent on GadgetGo`
                  : "Professional camera equipment laid out on a workbench"
              }
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 448px"
              className={cn(
                "object-contain p-8",
                isListingImage && "mix-blend-multiply",
              )}
            />

            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-ink shadow-sm backdrop-blur">
              <Star className="size-3.5 fill-signal text-signal" />
              Featured unit
            </span>

            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">
                    {featured?.name ?? "Sony A7 IV · Mirrorless"}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-steel">
                    {featured
                      ? `${CATEGORY_LABELS[featured.category]} · ${featured.location}`
                      : "Photography · Downtown Dhaka"}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="tnum font-display text-xl font-extrabold text-ink">
                    {featured ? formatPrice(featured.price) : "$48"}
                  </p>
                  <p className="text-xs text-steel">
                    per {featured ? PERIODS[featured.rentalType] : "day"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
