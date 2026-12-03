import type { Metadata } from "next";
import { BookingStatusSelect } from "@/components/dashboard/booking-status-select";
import { SummaryPills } from "@/components/dashboard/summary-pills";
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

  const active = items.filter((booking) => booking.bookingStatus === "active").length;
  const completed = items.filter((booking) => booking.bookingStatus === "completed").length;
  const cancelled = items.filter((booking) => booking.bookingStatus === "cancelled").length;
  const pending = items.filter((booking) => booking.bookingStatus === "pending").length;

  return (
    <div>
      <header className="pb-3">
        <p className="overline">Admin dashboard</p>
        <h1 className="heading-display mt-2">All rentals</h1>
        <p className="mt-2 max-w-xl text-base text-steel">
          Every booking on the platform, across all owners and customers.
        </p>
      </header>

      <SummaryPills
        className="mt-6"
        items={[
          { label: "All rentals", value: items.length },
          { label: "Pending", value: pending, tone: "amber" },
          { label: "Active", value: active, tone: "moss" },
          { label: "Completed", value: completed },
          { label: "Cancelled", value: cancelled, tone: "rust" },
        ]}
      />

      <div className="mt-4 overflow-x-auto rounded-2xl card-gg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Equipment</TableHead>
              <TableHead>Dates</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="py-12 text-center text-sm text-steel">
                  No bookings recorded yet.
                </TableCell>
              </TableRow>
            ) : (
              items.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell className="text-sm">
                    <span className="font-medium text-ink">
                      {booking.customer?.name ?? "—"}
                    </span>
                    <span className="mt-1 block text-sm text-steel">
                      Owner · {booking.owner?.name ?? "—"}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm">
                    {booking.equipmentName}
                    <span className="mt-1 block text-sm text-steel">
                      Qty {booking.quantity}
                    </span>
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-sm">
                    {formatDateRange(booking.startDate, booking.endDate)}
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    <span className="tnum block font-medium">
                      {formatPrice(booking.total, true)}
                    </span>
                    <span className="mt-1 block">
                      <StatusBadge value={booking.paymentStatus} />
                    </span>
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
