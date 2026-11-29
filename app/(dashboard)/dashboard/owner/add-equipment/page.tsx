import type { Metadata } from "next";
import { EquipmentForm } from "@/components/dashboard/equipment-form";

export const metadata: Metadata = { title: "Add equipment" };

export default function AddEquipmentPage() {
  return (
    <div>
      <header className="border-b border-border pb-5">
        <p className="overline">Owner dashboard</p>
        <h1 className="heading-display mt-2">Add equipment</h1>
        <p className="mt-2 max-w-xl text-sm text-steel">
          List a unit for rent. It stays private until an admin approves it.
        </p>
      </header>
      <EquipmentForm />
    </div>
  );
}
