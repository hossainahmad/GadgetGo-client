import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/logo";
import { PrintInvoiceButton } from "@/components/invoice/print-button";
import { StatusBadge } from "@/components/status-badge";
import { RENTAL_TYPE_SUFFIX } from "@/lib/constants";
import { formatDate, formatDateRange, formatPrice } from "@/lib/format";
import type { Booking, BookingPayment, InvoiceCustomer } from "@/lib/types";

export function InvoiceView({
  booking,
  customer,
  payment,
}: {
  booking: Booking;
  customer: InvoiceCustomer | null;
  payment: BookingPayment | null;
}) {
  const issuedYear = new Date(booking.createdAt).getFullYear();
  const invoiceNumber = `INV-${issuedYear}-${booking.id.slice(-6).toUpperCase()}`;
  const rentalSuffix = RENTAL_TYPE_SUFFIX[booking.rentalType];
  const unitLabel = rentalSuffix.replace("/", "");
  const paidAt = payment?.paidAt ?? null;
  const billingName = customer?.name ?? booking.customer?.name ?? "Customer";

  return (
    <div className="min-h-dvh bg-[#f2f0ea] py-6 print:min-h-0 print:bg-white print:py-0">
      <div className="mx-auto w-full max-w-3xl px-4 print:max-w-none print:px-0">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/dashboard/customer/rentals"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-steel transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-4" />
            Back to my rentals
          </Link>
          <PrintInvoiceButton />
        </div>

        <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_1px_2px_rgba(21,24,29,0.04),0_24px_48px_-24px_rgba(21,24,29,0.18)] print:rounded-none print:border-0 print:shadow-none">
          <header className="flex flex-wrap items-start justify-between gap-6 border-b border-border px-6 py-7 sm:px-8">
            <div>
              <Logo />
              <p className="mt-3 text-sm text-steel">
                GadgetGo — rental marketplace
              </p>
            </div>
            <div className="sm:text-right">
              <p className="overline">Invoice</p>
              <p className="mt-1 font-display text-xl font-bold tracking-[-0.03em] text-ink sm:text-2xl">
                {invoiceNumber}
              </p>
              <div className="mt-2">
                <StatusBadge value={booking.paymentStatus} />
              </div>
            </div>
          </header>

          <section className="grid gap-8 border-b border-border px-6 py-6 sm:grid-cols-2 sm:px-8">
            <div>
              <p className="overline">Billed to</p>
              <p className="mt-2 font-semibold text-ink">{billingName}</p>
              {customer?.email ? (
                <p className="text-sm text-steel">{customer.email}</p>
              ) : null}
              {booking.deliveryAddress ? (
                <p className="mt-1 max-w-xs text-sm leading-relaxed text-steel">
                  {booking.deliveryAddress}
                </p>
              ) : null}
              {booking.contactNumber ? (
                <p className="text-sm text-steel">{booking.contactNumber}</p>
              ) : null}
            </div>

            <dl className="space-y-2 text-sm sm:text-right">
              <MetaRow label="Invoice date" value={formatDate(booking.createdAt)} />
              <MetaRow label="Paid on" value={paidAt ? formatDate(paidAt) : "—"} />
              <MetaRow
                label="Payment method"
                value={payment ? "Stripe" : "—"}
              />
              <MetaRow
                label="Fulfilled by"
                value={booking.owner?.name ?? "GadgetGo owner"}
              />
            </dl>
          </section>

          <section className="px-6 py-6 sm:px-8">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-steel">
                  <th className="pb-3 font-semibold">Item</th>
                  <th className="hidden pb-3 font-semibold sm:table-cell">
                    Rental period
                  </th>
                  <th className="pb-3 pr-5 text-right font-semibold">Qty</th>
                  <th className="hidden pb-3 pr-5 text-right font-semibold sm:table-cell">
                    Rate
                  </th>
                  <th className="pb-3 text-right font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border align-top">
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      {booking.equipmentImage ? (
                        <Image
                          src={booking.equipmentImage}
                          alt=""
                          width={48}
                          height={48}
                          className="size-12 shrink-0 rounded-lg border border-border object-cover"
                        />
                      ) : null}
                      <div>
                        <p className="font-semibold text-ink">
                          {booking.equipmentName}
                        </p>
                        <p className="text-xs text-steel">
                          {booking.durationUnits} {unitLabel}
                          {booking.durationUnits === 1 ? "" : "s"} rental
                        </p>
                        <p className="text-xs text-steel sm:hidden">
                          {formatDateRange(booking.startDate, booking.endDate)}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="hidden py-4 pr-4 text-steel sm:table-cell">
                    {formatDateRange(booking.startDate, booking.endDate)}
                  </td>
                  <td className="tnum py-4 pr-5 text-right">{booking.quantity}</td>
                  <td className="tnum hidden whitespace-nowrap py-4 pr-5 text-right sm:table-cell">
                    {formatPrice(booking.unitPrice, true)}
                    <span className="text-steel">{rentalSuffix}</span>
                  </td>
                  <td className="tnum py-4 text-right font-medium">
                    {formatPrice(booking.subtotal, true)}
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="ml-auto mt-6 w-full max-w-xs space-y-2 text-sm">
              <TotalRow label="Subtotal" value={formatPrice(booking.subtotal, true)} />
              <TotalRow label="Service fee" value={formatPrice(booking.serviceFee, true)} />
              <div className="flex items-center justify-between border-t border-border pt-3 text-base font-semibold text-ink">
                <span>Total</span>
                <span className="tnum">{formatPrice(booking.total, true)}</span>
              </div>
              {payment?.reference ? (
                <div className="border-t border-border pt-3">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-steel">
                    Payment reference
                  </p>
                  <p className="mt-1 break-all font-mono text-[0.7rem] text-steel">
                    {payment.reference}
                  </p>
                </div>
              ) : null}
            </div>
          </section>

          <footer className="border-t border-border bg-[#faf9f6] px-6 py-5 text-xs leading-relaxed text-steel sm:px-8 print:bg-white">
            <p className="font-semibold text-ink">
              Thank you for renting with GadgetGo.
            </p>
            <p className="mt-1">
              This invoice confirms the amount received for booking{" "}
              <span className="font-mono">{booking.id}</span>. Keep it for your
              records.
            </p>
          </footer>
        </article>

        <p className="mt-4 text-center text-xs text-steel print:hidden">
          Tip: choose “Save as PDF” in the print dialog to download this invoice.
        </p>
      </div>
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6">
      <dt className="text-steel">{label}</dt>
      <dd className="text-right font-medium text-ink">{value}</dd>
    </div>
  );
}

function TotalRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-steel">{label}</span>
      <span className="tnum font-medium text-ink">{value}</span>
    </div>
  );
}
