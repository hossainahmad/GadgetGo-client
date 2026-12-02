import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InvoiceView } from "@/components/invoice/invoice-view";
import { ApiRequestError, apiServer } from "@/lib/api";
import type { BookingInvoice } from "@/lib/types";

export const metadata: Metadata = { title: "Invoice" };

export default async function InvoicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let data: BookingInvoice;
  try {
    data = await apiServer<BookingInvoice>(`/bookings/${id}`);
  } catch (error) {
    if (
      error instanceof ApiRequestError &&
      (error.status === 403 || error.status === 404)
    ) {
      notFound();
    }
    throw error;
  }

  return (
    <InvoiceView
      booking={data.item}
      customer={data.customer}
      payment={data.payment}
    />
  );
}
