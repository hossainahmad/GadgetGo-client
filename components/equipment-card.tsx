import Image from "next/image";
import Link from "next/link";
import {
  CATEGORY_LABELS,
  RENTAL_TYPE_LABELS,
  RENTAL_TYPE_SUFFIX,
} from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import type { Equipment } from "@/lib/types";
import { cn } from "@/lib/utils";

export function EquipmentCard({
  equipment,
  className,
}: {
  equipment: Equipment;
  className?: string;
}) {
  const cover = equipment.images?.[0];
  const available = equipment.quantity > 0;

  return (
    <Link
      href={`/equipment/${equipment.id}`}
      className={cn(
        "group flex h-full flex-col border border-border bg-card transition-colors hover:border-ink/40",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {cover ? (
          <Image
            src={cover}
            alt={equipment.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-ink/5">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
              No image
            </span>
          </div>
        )}

        <span
          className={cn(
            "absolute left-3 top-3 border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] backdrop-blur",
            available
              ? "border-moss/30 bg-white/90 text-moss"
              : "border-rust/30 bg-white/90 text-rust",
          )}
        >
          {available ? `${equipment.quantity} available` : "Unavailable"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="overline">
          {CATEGORY_LABELS[equipment.category]} ·{" "}
          {RENTAL_TYPE_LABELS[equipment.rentalType]}
        </p>
        <h3 className="mt-1.5 font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.01em] text-ink line-clamp-2-safe">
          {equipment.name}
        </h3>
        <p className="mt-1 text-[0.8rem] text-steel">{equipment.location}</p>

        <div className="mt-auto flex items-end justify-between border-t border-border pt-3">
          <p className="tnum font-display text-lg font-semibold text-ink">
            {formatPrice(equipment.price)}
            <span className="ml-0.5 font-sans text-[11px] font-normal text-steel">
              {RENTAL_TYPE_SUFFIX[equipment.rentalType]}
            </span>
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel transition-colors group-hover:text-signal">
            View details →
          </span>
        </div>
      </div>
    </Link>
  );
}
