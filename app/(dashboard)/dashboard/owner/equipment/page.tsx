import type { Metadata } from "next";
import Link from "next/link";
import { DeleteEquipmentButton } from "@/components/dashboard/delete-equipment-button";
import { StatusBadge } from "@/components/status-badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { apiServerSafe } from "@/lib/api";
import { CATEGORY_LABELS } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import type { Equipment } from "@/lib/types";

export const metadata: Metadata = { title: "My equipment" };

export default async function OwnerEquipmentPage() {
  const data = await apiServerSafe<{ items: Equipment[] }>("/equipment/mine");
  const items = data?.items ?? [];

  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
        <div>
          <p className="overline">Owner dashboard</p>
          <h1 className="heading-display mt-2">My equipment</h1>
          <p className="mt-2 max-w-xl text-sm text-steel">
            Everything you have listed, with its review status.
          </p>
        </div>
        <Link
          href="/dashboard/owner/add-equipment"
          className={`${buttonVariants({ size: "lg" })} h-9 font-mono text-[10px] uppercase tracking-[0.1em]`}
        >
          + Add equipment
        </Link>
      </header>

      {items.length === 0 ? (
        <div className="mt-8 border border-dashed border-border bg-card px-6 py-16 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
            No listings yet
          </p>
          <p className="mx-auto mt-3 max-w-sm text-sm text-steel">
            Add your first piece of equipment. An admin reviews it before it
            becomes bookable.
          </p>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Equipment</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Rate</TableHead>
                <TableHead className="text-right">Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Link
                      href={`/equipment/${item.id}`}
                      className="font-medium text-ink hover:text-signal"
                    >
                      {item.name}
                    </Link>
                    <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-steel">
                      {item.location}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm text-steel">
                    {CATEGORY_LABELS[item.category]}
                  </TableCell>
                  <TableCell className="tnum text-right text-sm">
                    {formatPrice(item.price)}
                  </TableCell>
                  <TableCell className="tnum text-right text-sm">
                    {item.quantity}
                  </TableCell>
                  <TableCell>
                    <StatusBadge value={item.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/dashboard/owner/equipment/${item.id}/edit`}
                        className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink hover:text-signal"
                      >
                        Update
                      </Link>
                      <Link
                        href={`/equipment/${item.id}`}
                        className="font-mono text-[10px] uppercase tracking-[0.1em] text-steel hover:text-ink"
                      >
                        View
                      </Link>
                      <DeleteEquipmentButton equipmentId={item.id} name={item.name} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
