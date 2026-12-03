import Image from "next/image";
import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import { ApprovalActions } from "@/components/dashboard/approval-actions";
import { DeleteEquipmentButton } from "@/components/dashboard/delete-equipment-button";
import { SummaryPills, type SummaryPill } from "@/components/dashboard/summary-pills";
import { StatusBadge } from "@/components/status-badge";
import {
  CATEGORY_LABELS,
  RENTAL_TYPE_SUFFIX,
} from "@/lib/constants";
import { formatDate, formatPrice } from "@/lib/format";
import type { Equipment } from "@/lib/types";

export function EquipmentList({
  items,
  variant,
  summary,
}: {
  items: Equipment[];
  variant: "owner" | "admin";
  summary?: SummaryPill[];
}) {
  return (
    <div className="mt-6">
      {summary ? <SummaryPills items={summary} /> : null}

      <div className="mt-4 space-y-3">
        {items.map((item) => {
          const cover = item.images?.[0];
          const editHref =
            variant === "owner"
              ? `/dashboard/owner/equipment/${item.id}/edit`
              : `/dashboard/admin/equipment/${item.id}/edit`;

          return (
            <article
              key={item.id}
              className="card-gg overflow-hidden p-4 transition-shadow duration-300 hover:shadow-[0_2px_4px_rgba(21,24,29,0.05),0_20px_40px_-24px_rgba(21,24,29,0.24)] sm:p-5"
            >
              <div className="flex items-start gap-4">
                <Link
                  href={`/equipment/${item.id}`}
                  className="relative block size-20 shrink-0 overflow-hidden rounded-xl border border-border bg-muted sm:size-24"
                  aria-label={`View ${item.name}`}
                >
                  {cover ? (
                    <Image
                      src={cover}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <span className="grid h-full place-items-center px-2 text-center text-[0.7rem] font-medium text-steel">
                      No photo
                    </span>
                  )}
                </Link>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/equipment/${item.id}`}
                      className="font-display text-lg font-bold tracking-[-0.02em] text-ink transition-colors hover:text-signal"
                    >
                      {item.name}
                    </Link>
                    <StatusBadge value={item.status} />
                  </div>
                  <p className="mt-1 text-sm text-steel">
                    {CATEGORY_LABELS[item.category]} · {item.location}
                  </p>

                  <dl className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                    <div className="flex items-baseline gap-1.5">
                      <dt className="text-steel">Rate</dt>
                      <dd className="font-semibold text-ink">
                        {formatPrice(item.price)}
                        <span className="font-normal text-steel">
                          {RENTAL_TYPE_SUFFIX[item.rentalType]}
                        </span>
                      </dd>
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <dt className="text-steel">Stock</dt>
                      <dd className="font-semibold text-ink">
                        {item.quantity}{" "}
                        <span className="font-normal text-steel">
                          unit{item.quantity === 1 ? "" : "s"}
                        </span>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-3.5">
                <p className="text-xs text-steel">
                  {variant === "admin"
                    ? `Owner · ${item.owner?.name ?? "—"}`
                    : `Listed ${formatDate(item.createdAt)}`}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  {variant === "admin" ? (
                    <ApprovalActions equipment={item} />
                  ) : null}
                  <div className="flex items-center gap-0.5 rounded-full border border-border bg-white p-0.5">
                    <Link
                      href={editHref}
                      title="Edit listing"
                      aria-label={`Edit ${item.name}`}
                      className="grid size-8 place-items-center rounded-full text-steel transition-colors hover:bg-muted hover:text-ink"
                    >
                      <Pencil className="size-4" />
                    </Link>
                    <Link
                      href={`/equipment/${item.id}`}
                      title="View public page"
                      aria-label={`View ${item.name}`}
                      className="grid size-8 place-items-center rounded-full text-steel transition-colors hover:bg-muted hover:text-ink"
                    >
                      <Eye className="size-4" />
                    </Link>
                    <DeleteEquipmentButton
                      equipmentId={item.id}
                      name={item.name}
                    />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
