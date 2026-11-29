"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BookingDialog } from "@/components/equipment/booking-dialog";
import { FavoriteButton } from "@/components/equipment/favorite-button";
import type { Equipment } from "@/lib/types";

export function EquipmentActions({ equipment }: { equipment: Equipment }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <Button
        size="lg"
        className="h-10 flex-1 font-mono text-[11px] uppercase tracking-[0.1em]"
        onClick={() => setOpen(true)}
        disabled={equipment.quantity <= 0}
      >
        {equipment.quantity > 0 ? "Book now" : "Out of stock"}
      </Button>
      <FavoriteButton equipmentId={equipment.id} />
      <BookingDialog equipment={equipment} open={open} onOpenChange={setOpen} />
    </div>
  );
}
