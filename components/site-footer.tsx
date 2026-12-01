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
    <footer className="mt-24 border-t border-border bg-white">
      <div className="container-gg py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-steel">
              A rental marketplace for professional equipment. Verified owners,
              transparent pricing, secure payments.
            </p>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GadgetGo on X"
              className="mt-6 inline-flex size-10 items-center justify-center rounded-full border border-border text-steel transition-colors hover:border-ink hover:text-ink"
            >
              <XLogo className="size-3.5" />
            </a>
          </div>

          <div>
            <p className="text-sm font-semibold text-ink">Platform</p>
            <ul className="mt-4 space-y-3">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.95rem] text-steel transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-ink">Categories</p>
            <ul className="mt-4 space-y-3">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    href={`/equipment?category=${category}`}
                    className="text-[0.95rem] text-steel transition-colors hover:text-ink"
                  >
                    {CATEGORY_LABELS[category]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-ink">Account</p>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/login"
                  className="text-[0.95rem] text-steel transition-colors hover:text-ink"
                >
                  Log in
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="text-[0.95rem] text-steel transition-colors hover:text-ink"
                >
                  Create account
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/customer/rentals"
                  className="text-[0.95rem] text-steel transition-colors hover:text-ink"
                >
                  My rentals
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/owner/add-equipment"
                  className="text-[0.95rem] text-steel transition-colors hover:text-ink"
                >
                  List your equipment
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-steel">
            © {new Date().getFullYear()} GadgetGo. All rights reserved.
          </p>
          <p className="text-sm text-steel">
            Built with Next.js · Express · MongoDB · Stripe
          </p>
        </div>
      </div>
    </footer>
  );
}
