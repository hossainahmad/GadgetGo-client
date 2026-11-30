"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/components/providers/auth-provider";
import { apiClient, ApiRequestError } from "@/lib/api";
import { formatPrice, toInputDate } from "@/lib/format";
import type { Equipment, Quote } from "@/lib/types";

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function BookingDialog({
  equipment,
  open,
  onOpenChange,
}: {
  equipment: Equipment;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { user } = useAuth();

  const today = useMemo(() => new Date(), []);
  const [startDate, setStartDate] = useState(toInputDate(today));
  const [endDate, setEndDate] = useState(toInputDate(addDays(today, 3)));
  const [quantity, setQuantity] = useState(1);
  const [contactNumber, setContactNumber] = useState(user?.phone ?? "");
  const [deliveryAddress, setDeliveryAddress] = useState(user?.address ?? "");
  const [notes, setNotes] = useState("");

  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [quoting, setQuoting] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchQuote = useCallback(async () => {
    if (!startDate || !endDate) return;
    setQuoting(true);
    setQuoteError(null);

    try {
      const result = await apiClient<Quote>("/bookings/quote", {
        method: "POST",
        body: {
          equipmentId: equipment.id,
          startDate,
          endDate,
          quantity,
        },
      });
      setQuote(result);
    } catch (error) {
      setQuote(null);
      setQuoteError(
        error instanceof ApiRequestError
          ? error.message
          : "Could not calculate a price",
      );
    } finally {
      setQuoting(false);
    }
  }, [equipment.id, startDate, endDate, quantity]);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => void fetchQuote(), 350);
    return () => clearTimeout(timer);
  }, [open, fetchQuote]);

  async function handleCheckout(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!quote) {
      toast.error(quoteError ?? "Set valid dates first");
      return;
    }
    if (contactNumber.trim().length < 6) {
      toast.error("Add a contact number the owner can reach");
      return;
    }
    if (deliveryAddress.trim().length < 5) {
      toast.error("Add a delivery address");
      return;
    }

    setSubmitting(true);
    try {
      const result = await apiClient<{ url: string }>("/bookings/checkout", {
        method: "POST",
        body: {
          equipmentId: equipment.id,
          startDate,
          endDate,
          quantity,
          contactNumber,
          deliveryAddress,
          notes,
        },
      });

      if (!result.url) {
        toast.error("Stripe did not return a checkout URL");
        return;
      }

      window.location.href = result.url;
    } catch (error) {
      toast.error(
        error instanceof ApiRequestError
          ? error.message
          : "Checkout could not be started",
      );
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <p className="overline">Reserve</p>
          <DialogTitle className="font-display text-xl tracking-[-0.01em]">
            {equipment.name}
          </DialogTitle>
          <DialogDescription className="text-sm text-steel">
            {formatPrice(equipment.price)} per {equipment.rentalType.replace("ly", "")} ·
            {" "}
            {equipment.quantity} in stock
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleCheckout} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="start" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
                Start date
              </Label>
              <Input
                id="start"
                type="date"
                value={startDate}
                min={toInputDate(today)}
                onChange={(event) => setStartDate(event.target.value)}
                className="h-9"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="end" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
                End date
              </Label>
              <Input
                id="end"
                type="date"
                value={endDate}
                min={startDate}
                onChange={(event) => setEndDate(event.target.value)}
                className="h-9"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="quantity" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
              Quantity
            </Label>
            <Input
              id="quantity"
              type="number"
              min={1}
              max={equipment.quantity}
              value={quantity}
              onChange={(event) => {
                const next = Number(event.target.value);
                setQuantity(
                  Math.min(
                    equipment.quantity,
                    Math.max(1, Number.isFinite(next) ? Math.floor(next) : 1),
                  ),
                );
              }}
              className="h-9"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="contact" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
              Contact number
            </Label>
            <Input
              id="contact"
              value={contactNumber}
              onChange={(event) => setContactNumber(event.target.value)}
              placeholder="+880 1XXX XXXXXX"
              className="h-9"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="address" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
              Delivery address
            </Label>
            <Input
              id="address"
              value={deliveryAddress}
              onChange={(event) => setDeliveryAddress(event.target.value)}
              placeholder="House, road, area, city"
              className="h-9"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="notes" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
              Additional notes
            </Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Anything the owner should know"
              rows={2}
            />
          </div>

          <div className="border border-border bg-paper/60 p-4">
            {quoting ? (
              <div className="flex items-center gap-2 text-sm text-steel">
                <Loader2 className="size-3.5 animate-spin" />
                Checking availability…
              </div>
            ) : quoteError ? (
              <p className="text-sm text-rust">{quoteError}</p>
            ) : quote ? (
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-steel">
                    {formatPrice(quote.unitPrice)} × {quote.durationUnits}{" "}
                    {equipment.rentalType.replace("ly", "")}
                    {quote.durationUnits === 1 ? "" : "s"} × {quote.quantity}
                  </dt>
                  <dd className="tnum text-ink">{formatPrice(quote.subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-steel">Service fee (5%)</dt>
                  <dd className="tnum text-ink">{formatPrice(quote.serviceFee, true)}</dd>
                </div>
                <div className="mt-2 flex justify-between border-t border-border pt-2">
                  <dt className="font-medium text-ink">Total</dt>
                  <dd className="tnum font-display text-lg font-semibold text-ink">
                    {formatPrice(quote.total, true)}
                  </dd>
                </div>
                <p className="pt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-steel">
                  {quote.available} available for these dates
                </p>
              </dl>
            ) : (
              <p className="text-sm text-steel">Pick your dates to see the total.</p>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            className="h-10 w-full font-mono text-[11px] uppercase tracking-[0.1em]"
            disabled={submitting || !quote || Boolean(quoteError)}
          >
            {submitting ? "Opening checkout…" : "Continue to payment"}
          </Button>
          <p className="text-center font-mono text-[10px] uppercase tracking-[0.1em] text-steel">
            Secured by Stripe · You will be redirected
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
