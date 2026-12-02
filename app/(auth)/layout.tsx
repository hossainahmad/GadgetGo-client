import { Logo } from "@/components/logo";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-dvh bg-background lg:grid-cols-[1fr_1.05fr]">
      <div className="hidden p-6 lg:block">
        <aside className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-ink p-12 text-white">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-signal/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full bg-amber/15 blur-3xl"
          />

          <p className="relative text-sm font-medium text-white/60">
            GadgetGo — rental marketplace
          </p>

          <div className="relative">
            <p className="font-display text-[clamp(2.2rem,3.4vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.04em]">
              The gear is already
              <br />
              out there.
              <br />
              <span className="text-signal">Borrow it.</span>
            </p>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-white/60">
              One account gives you access to every approved listing, a saved
              favourites list, and a record of every booking you have made.
            </p>
          </div>

          <dl className="relative grid grid-cols-2 gap-6 border-t border-white/15 pt-6">
            {[
              ["1,200+", "Items listed"],
              ["340", "Verified owners"],
              ["4.8", "Average rating"],
              ["24h", "Approval time"],
            ].map(([value, label]) => (
              <div key={label}>
                <dd className="tnum font-display text-2xl font-extrabold">{value}</dd>
                <dt className="mt-1 text-sm text-white/50">{label}</dt>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <div className="flex flex-col px-5 py-8 md:px-12">
        <div className="flex items-center justify-between">
          <Logo />
          <Link
            href="/"
            className="text-sm font-medium text-steel transition-colors hover:text-ink"
          >
            ← Back to site
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </div>
  );
}
