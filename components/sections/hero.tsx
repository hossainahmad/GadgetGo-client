"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STATS = [
  { value: "1,200+", label: "Items listed" },
  { value: "340", label: "Verified owners" },
  { value: "4.8", label: "Avg. rating" },
  { value: "24h", label: "Approval time" },
];

export function Hero() {
  const reduce = useReducedMotion();

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="grain relative overflow-hidden bg-ink text-paper">
      <div className="container-gg relative grid gap-12 py-16 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-24">
        <div className="lg:col-span-7">
          <motion.p {...fade(0)} className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/50">
            01 — Equipment rental marketplace
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-5 font-display text-[clamp(2.4rem,5.5vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.03em]"
          >
            Rent the gear
            <br />
            you need.
            <br />
            <span className="text-signal">Skip the price tag.</span>
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-6 max-w-lg text-[0.98rem] leading-relaxed text-paper/65"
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
                "h-11 gap-2 px-5 font-mono text-[11px] uppercase tracking-[0.1em]",
              )}
            >
              Browse equipment
              <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/register"
              className="inline-flex h-11 items-center border border-paper/25 px-5 font-mono text-[11px] uppercase tracking-[0.1em] text-paper transition-colors hover:border-signal hover:text-signal"
            >
              List your gear
            </Link>
          </motion.div>

          <motion.dl
            {...fade(0.32)}
            className="mt-12 grid max-w-xl grid-cols-2 gap-y-6 border-t border-paper/15 pt-6 sm:grid-cols-4"
          >
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper/40">
                  {stat.label}
                </dt>
                <dd className="tnum mt-1 font-display text-xl font-semibold text-paper">
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          {...fade(0.2)}
          className="relative lg:col-span-5 lg:justify-self-end"
        >
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden border border-paper/20 bg-ink-soft">
            <Image
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80"
              alt="Professional camera equipment laid out on a workbench"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 border-t border-paper/20 bg-ink/85 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/45">
                    Featured unit
                  </p>
                  <p className="mt-1 font-display text-sm font-medium text-paper">
                    Sony A7 IV · Mirrorless
                  </p>
                </div>
                <div className="text-right">
                  <p className="tnum font-display text-lg font-semibold text-signal">
                    $48
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-paper/45">
                    per day
                  </p>
                </div>
              </div>
            </div>
          </div>

          <span
            aria-hidden
            className="absolute -left-3 -top-3 size-16 border-l border-t border-signal/60"
          />
          <span
            aria-hidden
            className="absolute -bottom-3 -right-3 size-16 border-b border-r border-signal/60"
          />
        </motion.div>
      </div>
    </section>
  );
}
