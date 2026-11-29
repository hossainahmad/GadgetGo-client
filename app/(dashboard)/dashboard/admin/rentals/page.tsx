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
import { formatDateRange, formatPrice } from "@/lib/format";
import type { Booking } from "@/lib/types";

export const metadata: Metadata = { title: "All rentals" };

export default async function AdminRentalsPage() {
  const data = await apiServerSafe<{ items: Booking[] }>("/bookings");
  const items = data?.items ?? [];

  return (
    <div>
      <header className="border-b border-border pb-5">
        <p className="overline">Admin dashboard</p>
        <h1 className="heading-display mt-2">All rentals</h1>
        <p className="mt-2 max-w-xl text-sm text-steel">
          Every booking on the platform, across all owners and customers.
        </p>
      </header>

      <div className="mt-6 overflow-x-auto border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Equipment</TableHead>
              <TableHead>Dates</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Manage</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="py-12 text-center text-sm text-steel">
                  No bookings recorded yet.
                </TableCell>
              </TableRow>
            ) : (
              items.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell className="text-sm">{booking.customer?.name ?? "—"}</TableCell>
                  <TableCell className="text-sm">{booking.owner?.name ?? "—"}</TableCell>
                  <TableCell className="text-sm">{booking.equipmentName}</TableCell>
                  <TableCell className="whitespace-nowrap text-sm">
                    {formatDateRange(booking.startDate, booking.endDate)}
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
                  <TableCell className="text-right">
                    <div className="flex justify-end">
                      <BookingStatusSelect
                        bookingId={booking.id}
                        status={booking.bookingStatus}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
