import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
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
        "group card-gg flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_2px_4px_rgba(21,24,29,0.05),0_24px_48px_-24px_rgba(21,24,29,0.28)]",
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
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-muted">
            <span className="text-sm font-medium text-steel">No image</span>
          </div>
        )}

        <span
          className={cn(
            "absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur",
            available
              ? "bg-white/95 text-moss"
              : "bg-white/95 text-rust",
          )}
        >
          {available ? `${equipment.quantity} available` : "Unavailable"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-signal">
          {CATEGORY_LABELS[equipment.category]} ·{" "}
          {RENTAL_TYPE_LABELS[equipment.rentalType]}
        </p>
        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-ink line-clamp-2-safe">
          {equipment.name}
        </h3>
        <p className="mt-1.5 flex items-center gap-1 text-sm text-steel">
          <MapPin className="size-3.5 shrink-0" />
          {equipment.location}
        </p>

        <div className="mt-5 flex items-end justify-between border-t border-border pt-4">
          <p className="tnum font-display text-xl font-bold text-ink">
            {formatPrice(equipment.price)}
            <span className="ml-1 text-sm font-medium text-steel">
              {RENTAL_TYPE_SUFFIX[equipment.rentalType]}
            </span>
          </p>
          <span className="text-sm font-semibold text-steel transition-colors group-hover:text-signal">
            View details →
          </span>
        </div>
      </div>
    </Link>
  );
}
