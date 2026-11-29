import Link from "next/link";
import { Logo } from "@/components/logo";
import { CATEGORIES, CATEGORY_LABELS, MAIN_NAV } from "@/lib/constants";

function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="grain relative mt-24 bg-ink text-paper">
      <div className="container-gg relative py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo invert />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">
              A rental marketplace for professional equipment. Verified owners,
              transparent pricing, secure payments.
            </p>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GadgetGo on X"
              className="mt-6 inline-flex size-9 items-center justify-center border border-paper/20 text-paper/70 transition-colors hover:border-signal hover:text-signal"
            >
              <XLogo className="size-3.5" />
            </a>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/40">
              Platform
            </p>
            <ul className="mt-4 space-y-2.5">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-paper/70 transition-colors hover:text-signal"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/40">
              Categories
            </p>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    href={`/equipment?category=${category}`}
                    className="text-sm text-paper/70 transition-colors hover:text-signal"
                  >
                    {CATEGORY_LABELS[category]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/40">
              Account
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/login"
                  className="text-sm text-paper/70 transition-colors hover:text-signal"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="text-sm text-paper/70 transition-colors hover:text-signal"
                >
                  Create account
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/customer/rentals"
                  className="text-sm text-paper/70 transition-colors hover:text-signal"
                >
                  My rentals
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/owner/add-equipment"
                  className="text-sm text-paper/70 transition-colors hover:text-signal"
                >
                  List your equipment
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/15 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-paper/40">
            © {new Date().getFullYear()} GadgetGo — All rights reserved
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-paper/40">
            Built with Next.js · Express · MongoDB · Stripe
          </p>
        </div>
      </div>
    </footer>
  );
}
