"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, ReceiptText, XCircle } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { apiClient } from "@/lib/api";
import { formatDateRange, formatPrice } from "@/lib/format";
import type { Booking } from "@/lib/types";
import { cn } from "@/lib/utils";

type State =
  | { kind: "loading" }
  | { kind: "ok"; booking: Booking }
  | { kind: "error"; message: string };

export function PaymentSuccess({ sessionId }: { sessionId: string | null }) {
  const [state, setState] = useState<State>(() =>
    sessionId
      ? { kind: "loading" }
      : { kind: "error", message: "No checkout session was provided." },
  );

  useEffect(() => {
    if (!sessionId) return;
    const id = sessionId;
    let cancelled = false;

    async function verify() {
      try {
        const data = await apiClient<{ item: Booking }>(
          `/payments/verify?session_id=${encodeURIComponent(id)}`,
        );
        if (!cancelled) setState({ kind: "ok", booking: data.item });
      } catch {
        if (!cancelled) {
          setState({
            kind: "error",
            message:
              "We could not confirm this payment yet. If you were charged, the booking will appear in your dashboard shortly.",
          });
        }
      }
    }

    void verify();
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  return (
    <div className="container-gg py-16 md:py-24">
      <div className="mx-auto max-w-lg">
        {state.kind === "loading" ? (
          <div className="flex flex-col items-center gap-4 card-gg px-6 py-16 text-center">
            <Loader2 className="size-6 animate-spin text-signal" />
            <p className="text-base font-medium text-ink">
              Confirming your payment…
            </p>
          </div>
        ) : state.kind === "error" ? (
          <div className="card-gg px-6 py-16 text-center">
            <XCircle className="mx-auto size-8 text-amber" />
            <h1 className="mt-4 font-display text-xl font-bold text-ink">
              Payment not confirmed
            </h1>
            <p className="mx-auto mt-3 max-w-sm text-base leading-relaxed text-steel">
              {state.message}
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link
                href="/dashboard/customer/rentals"
                className={cn(buttonVariants({ size: "lg" }), "h-11")}
              >
                My rentals
              </Link>
              <Link
                href="/equipment"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11")}
              >
                Browse equipment
              </Link>
            </div>
          </div>
        ) : (
          <div className="card-gg">
            <div className="border-b border-border px-6 py-10 text-center">
              <CheckCircle2 className="mx-auto size-9 text-moss" />
              <h1 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-ink">
                Booking confirmed
              </h1>
              <p className="mt-2 text-sm text-steel">
                Your payment is confirmed. The invoice is ready to view, print,
                or save as a PDF.
              </p>
            </div>

            <div className="px-6 py-6">
              <dl className="space-y-3 text-base">
                <Row label="Equipment" value={state.booking.equipmentName} />
                <Row
                  label="Dates"
                  value={formatDateRange(state.booking.startDate, state.booking.endDate)}
                />
                <Row label="Quantity" value={String(state.booking.quantity)} />
                <Row label="Total" value={formatPrice(state.booking.total, true)} />
                <div className="flex items-center justify-between pt-2">
                  <dt className="font-medium text-ink">
                    Payment
                  </dt>
                  <dd>
                    <StatusBadge value={state.booking.paymentStatus} />
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="font-medium text-ink">
                    Booking
                  </dt>
                  <dd>
                    <StatusBadge value={state.booking.bookingStatus} />
                  </dd>
                </div>
              </dl>

              <div className="mt-6 space-y-3 border-t border-border pt-6">
                <Link
                  href={`/invoice/${state.booking.id}`}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-11 w-full justify-center gap-2 text-base",
                  )}
                >
                  <ReceiptText className="size-4" />
                  View invoice
                </Link>
                <div className="flex gap-3">
                  <Link
                    href="/dashboard/customer/rentals"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "h-11 flex-1 justify-center text-base",
                    )}
                  >
                    My rentals
                  </Link>
                  <Link
                    href="/equipment"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "h-11 flex-1 justify-center text-base",
                    )}
                  >
                    Keep browsing
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-steel">{label}</dt>
      <dd className="text-right font-medium text-ink">{value}</dd>
    </div>
  );
}
