"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BookingDialog } from "@/components/equipment/booking-dialog";
import { FavoriteButton } from "@/components/equipment/favorite-button";
import { useAuth } from "@/components/providers/auth-provider";
import type { Equipment } from "@/lib/types";

export function EquipmentActions({ equipment }: { equipment: Equipment }) {
  const { user, loading } = useAuth();
  const [open, setOpen] = useState(false);

  if (loading) {
    return (
      <div
        aria-hidden
        className="h-10 w-full animate-pulse border border-border bg-muted"
      />
    );
  }

  if (!user) {
    return (
      <Link
        href={`/login?redirect=/equipment/${equipment.id}`}
        className="flex h-10 w-full items-center justify-center border border-ink bg-ink font-mono text-[11px] uppercase tracking-[0.1em] text-paper hover:border-signal hover:bg-signal hover:text-signal-ink"
      >
        Sign in to book
      </Link>
    );
  }

  if (user.role !== "customer") {
    return (
      <div className="border border-border bg-muted/50 px-3 py-2.5">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-steel">
          {user.role} preview
        </p>
        <p className="mt-1 text-xs leading-relaxed text-steel">
          Booking and favourites are available to customer accounts. You are
          seeing the listing exactly as a customer would.
        </p>
      </div>
    );
  }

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
