"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { apiClient, ApiRequestError } from "@/lib/api";
import {
  BOOKING_STATUS_LABELS,
  type BookingStatus,
} from "@/lib/constants";

const MANAGEABLE: BookingStatus[] = [
  "confirmed",
  "active",
  "completed",
  "cancelled",
];

export function BookingStatusSelect({
  bookingId,
  status,
}: {
  bookingId: string;
  status: BookingStatus;
}) {
  const router = useRouter();
  const [value, setValue] = useState<BookingStatus>(status);
  const [busy, setBusy] = useState(false);

  async function update(next: string) {
    if (next === value) return;
    setBusy(true);
    try {
      await apiClient(`/bookings/${bookingId}/status`, {
        method: "PATCH",
        body: { bookingStatus: next },
      });
      setValue(next as BookingStatus);
      toast.success("Booking updated");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof ApiRequestError
          ? error.message
          : "Could not update the booking",
      );
    } finally {
      setBusy(false);
    }
  }

  const options = MANAGEABLE.includes(value)
    ? MANAGEABLE
    : ([value, ...MANAGEABLE] as BookingStatus[]);

  return (
    <Select value={value} onValueChange={(next) => update(next as string)}>
      <SelectTrigger
        size="sm"
        disabled={busy}
        className="h-9 min-w-[9rem] text-sm font-medium"
        aria-label="Booking status"
      >
        {busy ? (
          <Loader2 className="size-3 animate-spin" />
        ) : (
          <SelectValue>
            {(value) =>
              BOOKING_STATUS_LABELS[value as BookingStatus] ?? String(value)
            }
          </SelectValue>
        )}
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem
            key={option}
            value={option}
            disabled={option === "pending"}
          >
            {BOOKING_STATUS_LABELS[option]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
