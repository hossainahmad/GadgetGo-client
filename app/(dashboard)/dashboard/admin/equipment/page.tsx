import type { Metadata } from "next";
import Link from "next/link";
import { ApprovalActions } from "@/components/dashboard/approval-actions";
import { DeleteEquipmentButton } from "@/components/dashboard/delete-equipment-button";
import { StatusBadge } from "@/components/status-badge";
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

export const metadata: Metadata = { title: "All equipment" };

export default async function AdminEquipmentPage() {
  const data = await apiServerSafe<{ items: Equipment[] }>(
    "/equipment/admin/all",
  );
  const items = data?.items ?? [];

  const pendingCount = items.filter((item) => item.status === "pending").length;

  return (
    <div>
      <header className="border-b border-border pb-5">
        <p className="overline">Admin dashboard</p>
        <h1 className="heading-display mt-2">All equipment</h1>
        <p className="mt-2 max-w-xl text-sm text-steel">
          {pendingCount > 0
            ? `${pendingCount} listing${pendingCount === 1 ? "" : "s"} waiting for review.`
            : "No listings are waiting for review."}{" "}
          Approving publishes the listing to the public catalogue immediately.
        </p>
      </header>

      <div className="mt-6 overflow-x-auto border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Equipment</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Rate</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Decision</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="py-12 text-center text-sm text-steel">
                  No listings yet.
                </TableCell>
              </TableRow>
            ) : (
              items.map((item) => (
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
                    {item.owner?.name ?? "—"}
                  </TableCell>
                  <TableCell className="text-sm text-steel">
                    {CATEGORY_LABELS[item.category]}
                  </TableCell>
                  <TableCell className="tnum text-right text-sm">
                    {formatPrice(item.price)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge value={item.status} />
                  </TableCell>
                  <TableCell>
                    <ApprovalActions equipment={item} />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/dashboard/admin/equipment/${item.id}/edit`}
                        className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink hover:text-signal"
                      >
                        Update
                      </Link>
                      <DeleteEquipmentButton
                        equipmentId={item.id}
                        name={item.name}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
