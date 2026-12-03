import type { Metadata } from "next";
import Link from "next/link";
import { Package } from "lucide-react";
import { EquipmentList } from "@/components/dashboard/equipment-list";
import { buttonVariants } from "@/components/ui/button";
import { apiServerSafe } from "@/lib/api";
import type { Equipment } from "@/lib/types";

export const metadata: Metadata = { title: "My equipment" };

export default async function OwnerEquipmentPage() {
  const data = await apiServerSafe<{ items: Equipment[] }>("/equipment/mine");
  const items = data?.items ?? [];

  const approved = items.filter((item) => item.status === "approved").length;
  const pending = items.filter((item) => item.status === "pending").length;
  const outOfStock = items.filter((item) => item.quantity === 0).length;

  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-4 pb-3">
        <div>
          <p className="overline">Owner dashboard</p>
          <h1 className="heading-display mt-2">My equipment</h1>
          <p className="mt-2 max-w-xl text-base text-steel">
            Everything you have listed, with its review status.
          </p>
        </div>
        <Link
          href="/dashboard/owner/add-equipment"
          className={buttonVariants({ size: "lg" })}
        >
          + Add equipment
        </Link>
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
            Add your first piece of equipment. An admin reviews it before it
            becomes bookable.
          </p>
        </div>
      ) : (
        <EquipmentList
          items={items}
          variant="owner"
          summary={[
            { label: "Listings", value: items.length },
            { label: "Approved", value: approved, tone: "moss" },
            { label: "Pending", value: pending, tone: "amber" },
            { label: "Out of stock", value: outOfStock, tone: "rust" },
          ]}
        />
      )}
    </div>
  );
}
