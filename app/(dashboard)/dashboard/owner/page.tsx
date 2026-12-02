import type { Metadata } from "next";
import Link from "next/link";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { StatCard } from "@/components/dashboard/stat-card";
import { buttonVariants } from "@/components/ui/button";
import { apiServerSafe } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { OwnerAnalytics } from "@/lib/types";

export const metadata: Metadata = { title: "Business overview" };

export default async function OwnerOverviewPage() {
  const data = await apiServerSafe<OwnerAnalytics>("/analytics/owner");

  if (!data) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
        <p className="text-base font-semibold text-ink">
          Analytics unavailable
        </p>
        <p className="mx-auto mt-3 max-w-sm text-sm text-steel">
          We could not load your business metrics right now. Refresh the page to
          try again.
        </p>
      </div>
    );
  }

  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-4 pb-3">
        <div>
          <p className="overline">Owner dashboard</p>
          <h1 className="heading-display mt-2">Business overview</h1>
          <p className="mt-2 max-w-xl text-base text-steel">
            How your listings and rentals are performing, month by month.
          </p>
        </div>
        <Link
          href="/dashboard/owner/add-equipment"
          className={buttonVariants({ size: "lg" })}
        >
          + Add equipment
        </Link>
      </header>

      <section
        aria-label="Business totals"
        className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          label="Total earnings"
          value={formatPrice(data.totalEarnings)}
          hint="Captured payments, all time"
          accent
        />
        <StatCard
          label="Listed equipment"
          value={data.totalEquipment}
          hint={`${data.activeListings} approved`}
          href="/dashboard/owner/equipment"
        />
        <StatCard
          label="Active listings"
          value={data.activeListings}
          hint="Bookable right now"
        />
        <StatCard
          label="Completed rentals"
          value={data.completedRentals}
          hint="Closed out successfully"
        />
      </section>

      <section className="mt-4 card-gg p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-base font-bold text-ink">
            Monthly earnings
          </h2>
          <span className="text-sm font-medium text-ink">
            Last 12 months
          </span>
        </div>
        <div className="mt-4">
          <AnalyticsChart
            data={data.monthly}
            dataKey="earnings"
            seriesLabel="Earnings"
            currency
          />
        </div>
      </section>
    </div>
  );
}
