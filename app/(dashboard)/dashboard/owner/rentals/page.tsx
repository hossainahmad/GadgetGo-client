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
import { formatDate, formatDateRange, formatPrice } from "@/lib/format";
import type { Booking } from "@/lib/types";

export const metadata: Metadata = { title: "My equipment rental" };

export default async function OwnerRentalsPage() {
  const data = await apiServerSafe<{ items: Booking[] }>("/bookings/owner");
  const items = data?.items ?? [];

  const active = items.filter((booking) => booking.bookingStatus === "active").length;
  const completed = items.filter((booking) => booking.bookingStatus === "completed").length;
  const cancelled = items.filter((booking) => booking.bookingStatus === "cancelled").length;
  const pending = items.filter((booking) => booking.bookingStatus === "pending").length;

  return (
    <div>
      <header className="pb-3">
        <p className="overline">Owner dashboard</p>
        <h1 className="heading-display mt-2">My equipment rental</h1>
        <p className="mt-2 max-w-xl text-base text-steel">
          Bookings made against your listings, including the renter&apos;s contact details.
        </p>
      </header>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <p className="text-base font-semibold text-ink">
            No bookings yet
          </p>
          <p className="mx-auto mt-3 max-w-sm text-sm text-steel">
            Once a customer pays for one of your listings it will show up here.
          </p>
        </div>
      ) : (
        <>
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
                {items.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell>
                      <span className="font-medium text-ink">
                        {booking.customer?.name ?? "Customer"}
                      </span>
                      <span className="mt-1 block text-sm text-steel">
                        {booking.contactNumber}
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
                      <span className="mt-1 block text-sm text-steel">
                        booked {formatDate(booking.createdAt)}
                      </span>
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
                ))}
              </TableBody>
            </Table>
          </div>
        </>
      )}
    </div>
  );
}
