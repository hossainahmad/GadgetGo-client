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
        className="h-12 w-full animate-pulse rounded-full bg-muted"
      />
    );
  }

  if (!user) {
    return (
      <Link
        href={`/login?redirect=/equipment/${equipment.id}`}
        className="flex h-12 w-full items-center justify-center rounded-full bg-ink text-base font-semibold text-white transition-colors hover:bg-signal"
      >
        Sign in to book
      </Link>
    );
  }

  if (user.role !== "customer") {
    return (
      <div className="rounded-xl bg-muted px-4 py-3">
        <p className="text-sm font-semibold capitalize text-ink">
          {user.role} preview
        </p>
        <p className="mt-1 text-sm leading-relaxed text-steel">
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
        className="h-12 flex-1 text-base"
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
