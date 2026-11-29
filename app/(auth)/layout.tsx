import { Logo } from "@/components/logo";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-5 py-8 md:px-12">
        <div className="flex items-center justify-between">
          <Logo />
          <Link
            href="/"
            className="font-mono text-[11px] uppercase tracking-[0.1em] text-steel transition-colors hover:text-ink"
          >
            ← Back to site
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </div>

      <aside className="grain relative hidden bg-ink p-12 text-paper lg:flex lg:flex-col lg:justify-between">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45">
          GadgetGo — rental marketplace
        </p>

        <div>
          <p className="font-display text-[clamp(2rem,3.2vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            The gear is already
            <br />
            out there.
            <br />
            <span className="text-signal">Borrow it.</span>
          </p>
          <p className="mt-6 max-w-sm text-[0.92rem] leading-relaxed text-paper/55">
            One account gives you access to every approved listing, a saved
            favourites list, and a record of every booking you have made.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-6 border-t border-paper/15 pt-6">
          {[
            ["1,200+", "Items listed"],
            ["340", "Verified owners"],
            ["4.8", "Average rating"],
            ["24h", "Approval time"],
          ].map(([value, label]) => (
            <div key={label}>
              <dd className="tnum font-display text-xl font-semibold">{value}</dd>
              <dt className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/40">
                {label}
              </dt>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
}
