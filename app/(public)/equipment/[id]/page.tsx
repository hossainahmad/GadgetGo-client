import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EquipmentActions } from "@/components/equipment/equipment-actions";
import { StatusBadge } from "@/components/status-badge";
import { apiServerSafe } from "@/lib/api";
import {
  CATEGORY_LABELS,
  RENTAL_TYPE_LABELS,
  RENTAL_TYPE_SUFFIX,
} from "@/lib/constants";
import { formatDate, formatPrice } from "@/lib/format";
import type { Equipment } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const data = await apiServerSafe<{ item: Equipment }>(`/equipment/${id}`);
  if (!data) return { title: "Equipment not found" };
  return {
    title: data.item.name,
    description: data.item.description.slice(0, 150),
  };
}

export default async function EquipmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await apiServerSafe<{ item: Equipment }>(`/equipment/${id}`);

  if (!data) notFound();
  const equipment = data.item;

  const specs: [string, string][] = [
    ["Category", CATEGORY_LABELS[equipment.category]],
    ["Rental type", RENTAL_TYPE_LABELS[equipment.rentalType]],
    ["Location", equipment.location],
    ["Condition", equipment.condition],
    ["Brand", equipment.brand || "—"],
    ["Model", equipment.model || "—"],
    ["Units in stock", String(equipment.quantity)],
    ["Listed", formatDate(equipment.createdAt)],
  ];

  return (
    <div className="container-gg py-8 md:py-12">
      <nav className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span aria-hidden>/</span>
        <Link href="/equipment" className="hover:text-ink">
          Equipment
        </Link>
        <span aria-hidden>/</span>
        <span className="text-ink">{equipment.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-border bg-muted">
            {equipment.images[0] ? (
              <Image
                src={equipment.images[0]}
                alt={equipment.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            ) : (
              <div className="grid h-full place-items-center font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
                No image provided
              </div>
            )}
          </div>

          {equipment.images.length > 1 ? (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {equipment.images.slice(1, 5).map((image) => (
                <div
                  key={image}
                  className="relative aspect-square overflow-hidden border border-border bg-muted"
                >
                  <Image
                    src={image}
                    alt={`${equipment.name} detail`}
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="font-display text-lg font-semibold tracking-[-0.01em] text-ink">
              About this equipment
            </h2>
            <p className="mt-3 whitespace-pre-line text-[0.92rem] leading-relaxed text-ink/75">
              {equipment.description}
            </p>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-lg font-semibold tracking-[-0.01em] text-ink">
              Specifications
            </h2>
            <dl className="mt-3 border-t border-border">
              {specs.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4 border-b border-border py-2.5"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
                    {label}
                  </dt>
                  <dd className="text-right text-sm text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {equipment.terms ? (
            <section className="mt-10">
              <h2 className="font-display text-lg font-semibold tracking-[-0.01em] text-ink">
                Rental terms & conditions
              </h2>
              <div className="mt-3 border-l-2 border-signal bg-card p-4">
                <p className="whitespace-pre-line text-[0.88rem] leading-relaxed text-ink/70">
                  {equipment.terms}
                </p>
              </div>
            </section>
          ) : null}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="border border-border bg-card p-6">
            <div className="flex items-start justify-between gap-3">
              <p className="overline">
                {CATEGORY_LABELS[equipment.category]}
              </p>
              {equipment.status !== "approved" ? (
                <StatusBadge
                  value={equipment.status}
                  label={`${equipment.status} — not public`}
                />
              ) : (
                <StatusBadge
                  value={equipment.quantity > 0 ? "approved" : "rejected"}
                  label={equipment.quantity > 0 ? "Available" : "Unavailable"}
                />
              )}
            </div>

            <h1 className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.02em] text-ink">
              {equipment.name}
            </h1>

            <p className="mt-2 text-sm text-steel">{equipment.location}</p>

            <div className="mt-5 flex items-end gap-1 border-t border-border pt-5">
              <p className="tnum font-display text-3xl font-semibold text-ink">
                {formatPrice(equipment.price)}
              </p>
              <p className="pb-1 font-mono text-[11px] uppercase tracking-[0.1em] text-steel">
                {RENTAL_TYPE_SUFFIX[equipment.rentalType]}
              </p>
            </div>

            <div className="mt-5">
              <EquipmentActions equipment={equipment} />
            </div>

            <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-steel">
              Availability is verified against existing bookings before payment.
              A 5% service fee is added at checkout.
            </p>
          </div>

          {equipment.owner ? (
            <div className="mt-4 border border-border bg-card p-6">
              <p className="overline">Listed by</p>
              <div className="mt-3 flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center overflow-hidden border border-border bg-ink font-mono text-[11px] text-paper">
                  {equipment.owner.image ? (
                    <Image
                      src={equipment.owner.image}
                      alt={equipment.owner.name}
                      width={40}
                      height={40}
                      className="size-10 object-cover"
                    />
                  ) : (
                    equipment.owner.name.slice(0, 2).toUpperCase()
                  )}
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">
                    {equipment.owner.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-steel">
                    Member since {formatDate(equipment.owner.createdAt ?? new Date())}
                  </p>
                </div>
              </div>
              <p className="mt-4 border-t border-border pt-4 text-[0.82rem] leading-relaxed text-steel">
                Every owner is reviewed before their listings go live. Contact
                details are shared once a booking is confirmed.
              </p>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
