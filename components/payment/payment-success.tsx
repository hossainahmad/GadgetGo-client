"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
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
          <div className="flex flex-col items-center gap-4 border border-border bg-card px-6 py-16 text-center">
            <Loader2 className="size-6 animate-spin text-signal" />
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
              Confirming your payment…
            </p>
          </div>
        ) : state.kind === "error" ? (
          <div className="border border-border bg-card px-6 py-16 text-center">
            <XCircle className="mx-auto size-8 text-amber" />
            <h1 className="mt-4 font-display text-xl font-semibold text-ink">
              Payment not confirmed
            </h1>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-steel">
              {state.message}
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link
                href="/dashboard/customer/rentals"
                className={cn(buttonVariants({ size: "lg" }), "h-9")}
              >
                My rentals
              </Link>
              <Link
                href="/equipment"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-9")}
              >
                Browse equipment
              </Link>
            </div>
          </div>
        ) : (
          <div className="border border-border bg-card">
            <div className="border-b border-border px-6 py-10 text-center">
              <CheckCircle2 className="mx-auto size-9 text-moss" />
              <h1 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                Booking confirmed
              </h1>
              <p className="mt-2 text-sm text-steel">
                A receipt has been saved to your dashboard.
              </p>
            </div>

            <div className="px-6 py-6">
              <dl className="space-y-2.5 text-sm">
                <Row label="Equipment" value={state.booking.equipmentName} />
                <Row
                  label="Dates"
                  value={formatDateRange(state.booking.startDate, state.booking.endDate)}
                />
                <Row label="Quantity" value={String(state.booking.quantity)} />
                <Row label="Total" value={formatPrice(state.booking.total, true)} />
                <div className="flex items-center justify-between pt-2">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
                    Payment
                  </dt>
                  <dd>
                    <StatusBadge value={state.booking.paymentStatus} />
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
                    Booking
                  </dt>
                  <dd>
                    <StatusBadge value={state.booking.bookingStatus} />
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex gap-3 border-t border-border pt-6">
                <Link
                  href="/dashboard/customer/rentals"
                  className={cn(buttonVariants({ size: "lg" }), "h-9 flex-1 justify-center font-mono text-[10px] uppercase tracking-[0.1em]")}
                >
                  View my rentals
                </Link>
                <Link
                  href="/equipment"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-9 flex-1 justify-center font-mono text-[10px] uppercase tracking-[0.1em]")}
                >
                  Keep browsing
                </Link>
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
      <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
        {label}
      </dt>
      <dd className="text-right text-ink">{value}</dd>
    </div>
  );
}
