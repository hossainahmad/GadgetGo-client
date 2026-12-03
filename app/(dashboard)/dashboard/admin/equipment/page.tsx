import type { Metadata } from "next";
import { Package } from "lucide-react";
import { EquipmentList } from "@/components/dashboard/equipment-list";
import { apiServerSafe } from "@/lib/api";
import type { Equipment } from "@/lib/types";

export const metadata: Metadata = { title: "All equipment" };

export default async function AdminEquipmentPage() {
  const data = await apiServerSafe<{ items: Equipment[] }>(
    "/equipment/admin/all",
  );
  const items = data?.items ?? [];

  const pendingCount = items.filter((item) => item.status === "pending").length;
  const approvedCount = items.filter((item) => item.status === "approved").length;
  const rejectedCount = items.filter((item) => item.status === "rejected").length;

  return (
    <div>
      <header className="pb-3">
        <p className="overline">Admin dashboard</p>
        <h1 className="heading-display mt-2">All equipment</h1>
        <p className="mt-2 max-w-xl text-base text-steel">
          {pendingCount > 0
            ? `${pendingCount} listing${pendingCount === 1 ? "" : "s"} waiting for review.`
            : "No listings are waiting for review."}{" "}
          Approving publishes the listing to the public catalogue immediately.
        </p>
      </header>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-accent text-signal">
            <Package className="size-5" />
          </span>
          <p className="mt-4 text-base font-semibold text-ink">
            No listings yet
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-steel">
            Owner submissions will appear here for review.
          </p>
        </div>
      ) : (
        <EquipmentList
          items={items}
          variant="admin"
          summary={[
            { label: "All listings", value: items.length },
            { label: "Pending", value: pendingCount, tone: "amber" },
            { label: "Approved", value: approvedCount, tone: "moss" },
            { label: "Rejected", value: rejectedCount, tone: "rust" },
          ]}
        />
      )}
    </div>
  );
}
