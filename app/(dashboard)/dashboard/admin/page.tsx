import type { Metadata } from "next";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { StatCard } from "@/components/dashboard/stat-card";
import { apiServerSafe } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { AdminAnalytics } from "@/lib/types";

export const metadata: Metadata = { title: "Platform overview" };

export default async function AdminOverviewPage() {
  const data = await apiServerSafe<AdminAnalytics>("/analytics/admin");

  if (!data) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
        <p className="text-base font-semibold text-ink">
          Analytics unavailable
        </p>
        <p className="mx-auto mt-3 max-w-sm text-sm text-steel">
          We could not load platform metrics right now. Refresh the page to try
          again.
        </p>
      </div>
    );
  }

  return (
    <div>
      <header className="pb-3">
        <p className="overline">Admin dashboard</p>
        <h1 className="heading-display mt-2">Platform overview</h1>
        <p className="mt-2 max-w-xl text-base text-steel">
          Live totals across users, listings, bookings, and captured payments.
        </p>
      </header>

      <section
        aria-label="Platform totals"
        className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        <StatCard
          label="Total revenue"
          value={formatPrice(data.totalRevenue)}
          hint="Captured payments, all time"
          accent
        />
        <StatCard label="Total users" value={data.totalUsers} hint={`${data.totalOwners} owners`} />
        <StatCard label="Total equipment" value={data.totalEquipment} hint="All listings" />
        <StatCard label="Total bookings" value={data.totalBookings} hint="All time" />
        <StatCard
          label="Completed rentals"
          value={data.completedRentals}
          hint="Closed out successfully"
        />
        <StatCard
          label="Pending approvals"
          value={data.pendingApprovals}
          hint="Listings awaiting review"
          href="/dashboard/admin/equipment"
          accent={data.pendingApprovals > 0}
        />
      </section>

      <div className="mt-4 grid gap-4 xl:grid-cols-5">
        <section className="card-gg p-5 xl:col-span-3">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-base font-bold text-ink">
              Revenue
            </h2>
            <span className="text-sm font-medium text-ink">
              Last 12 months
            </span>
          </div>
          <div className="mt-4">
            <AnalyticsChart
              data={data.monthly}
              dataKey="revenue"
              seriesLabel="Revenue"
              currency
            />
          </div>
        </section>

        <section className="card-gg p-5 xl:col-span-2">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-base font-bold text-ink">
              Bookings
            </h2>
            <span className="text-sm font-medium text-ink">
              Per month
            </span>
          </div>
          <div className="mt-4">
            <AnalyticsChart
              data={data.monthly}
              dataKey="bookings"
              seriesLabel="Bookings"
              kind="bar"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
