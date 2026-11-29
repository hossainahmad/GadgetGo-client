import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EquipmentForm } from "@/components/dashboard/equipment-form";
import { apiServerSafe } from "@/lib/api";
import type { Equipment } from "@/lib/types";

export const metadata: Metadata = { title: "Update equipment" };

export default async function AdminEditEquipmentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await apiServerSafe<{ item: Equipment }>(`/equipment/${id}`);

  if (!data) notFound();

  return (
    <div>
      <header className="border-b border-border pb-5">
        <p className="overline">Admin dashboard</p>
        <h1 className="heading-display mt-2">Update listing</h1>
        <p className="mt-2 max-w-xl text-sm text-steel">
          Admin edits publish immediately and do not change the listing&apos;s
          review status.
        </p>
      </header>
      <EquipmentForm initial={data.item} variant="admin" />
    </div>
  );
}
