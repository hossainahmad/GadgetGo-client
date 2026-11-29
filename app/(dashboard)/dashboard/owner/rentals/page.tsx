import type { Metadata } from "next";
import { BookingStatusSelect } from "@/components/dashboard/booking-status-select";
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

export const metadata: Metadata = { title: "My equipment rental" };

export default async function OwnerRentalsPage() {
  const data = await apiServerSafe<{ items: Booking[] }>("/bookings/owner");
  const items = data?.items ?? [];

  return (
    <div>
      <header className="border-b border-border pb-5">
        <p className="overline">Owner dashboard</p>
        <h1 className="heading-display mt-2">My equipment rental</h1>
        <p className="mt-2 max-w-xl text-sm text-steel">
          Bookings made against your listings, including the renter&apos;s contact details.
        </p>
      </header>

      {items.length === 0 ? (
        <div className="mt-8 border border-dashed border-border bg-card px-6 py-16 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
            No bookings yet
          </p>
          <p className="mx-auto mt-3 max-w-sm text-sm text-steel">
            Once a customer pays for one of your listings it will show up here.
          </p>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Equipment</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Manage</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell>
                    <span className="font-medium text-ink">
                      {booking.customer?.name ?? "Customer"}
                    </span>
                    <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-steel">
                      {booking.contactNumber}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm">{booking.equipmentName}</TableCell>
                  <TableCell className="whitespace-nowrap text-sm">
                    {formatDateRange(booking.startDate, booking.endDate)}
                    <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-steel">
                      booked {formatDate(booking.createdAt)}
                    </span>
                  </TableCell>
                  <TableCell className="tnum text-right text-sm">{booking.quantity}</TableCell>
                  <TableCell className="tnum text-right font-medium">
                    {formatPrice(booking.total, true)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge value={booking.paymentStatus} />
                  </TableCell>
                  <TableCell>
                    <StatusBadge value={booking.bookingStatus} />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end">
                      <BookingStatusSelect
                        bookingId={booking.id}
                        status={booking.bookingStatus}
                      />
                    </div>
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
