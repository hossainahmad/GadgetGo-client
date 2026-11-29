import type { Metadata } from "next";
import Link from "next/link";
import { StatusBadge } from "@/components/status-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { apiServerSafe } from "@/lib/api";
import { formatDate, formatDateRange, formatPrice } from "@/lib/format";
import type { Booking } from "@/lib/types";

export const metadata: Metadata = { title: "My rentals" };

export default async function MyRentalsPage() {
  const data = await apiServerSafe<{ items: Booking[] }>("/bookings/mine");
  const items = data?.items ?? [];

  return (
    <div>
      <header className="border-b border-border pb-5">
        <p className="overline">Customer dashboard</p>
        <h1 className="heading-display mt-2">My rentals</h1>
        <p className="mt-2 max-w-xl text-sm text-steel">
          Every booking you have made, with its payment and fulfilment status.
        </p>
      </header>

      {items.length === 0 ? (
        <div className="mt-8 border border-dashed border-border bg-card px-6 py-16 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
            No rentals yet
          </p>
          <p className="mx-auto mt-3 max-w-sm text-sm text-steel">
            Once you book equipment it will appear here with its receipt and status.
          </p>
          <Link
            href="/equipment"
            className="mt-6 inline-flex h-9 items-center border border-ink px-4 font-mono text-[10px] uppercase tracking-[0.1em] text-ink hover:bg-ink hover:text-paper"
          >
            Browse equipment
          </Link>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Equipment</TableHead>
                <TableHead>Rental dates</TableHead>
                <TableHead>Booked</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell>
                    <Link
                      href={`/equipment/${booking.equipmentId}`}
                      className="font-medium text-ink hover:text-signal"
                    >
                      {booking.equipmentName}
                    </Link>
                    <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-steel">
                      {booking.quantity} unit{booking.quantity === 1 ? "" : "s"} ·{" "}
                      {booking.durationUnits} {booking.rentalType.replace("ly", "")}
                      {booking.durationUnits === 1 ? "" : "s"}
                    </span>
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-sm">
                    {formatDateRange(booking.startDate, booking.endDate)}
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-sm text-steel">
                    {formatDate(booking.createdAt)}
                  </TableCell>
                  <TableCell className="tnum text-right font-medium">
                    {formatPrice(booking.total, true)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge value={booking.paymentStatus} />
                  </TableCell>
                  <TableCell>
                    <StatusBadge value={booking.bookingStatus} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
