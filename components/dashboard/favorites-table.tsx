"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { apiClient } from "@/lib/api";
import { CATEGORY_LABELS, RENTAL_TYPE_LABELS } from "@/lib/constants";
import { formatDate, formatPrice } from "@/lib/format";
import type { FavoriteItem } from "@/lib/types";

export function FavoritesTable() {
  const [items, setItems] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const data = await apiClient<{ items: FavoriteItem[] }>("/favorites");
        if (!cancelled) setItems(data.items);
      } catch {
        if (!cancelled) toast.error("Could not load your favourites");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function remove(equipmentId: string) {
    setRemoving(equipmentId);
    try {
      await apiClient(`/favorites/${equipmentId}`, { method: "DELETE" });
      setItems((current) =>
        current.filter((item) => item.equipment.id !== equipmentId),
      );
      toast.success("Removed from favourites");
    } catch {
      toast.error("Could not remove that item");
    } finally {
      setRemoving(null);
    }
  }

  if (loading) {
    return (
      <div className="mt-8 flex items-center gap-2 text-sm text-steel">
        <Loader2 className="size-4 animate-spin" />
        Loading favourites…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mt-8 border border-dashed border-border bg-card px-6 py-16 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
          Nothing saved yet
        </p>
        <p className="mx-auto mt-3 max-w-sm text-sm text-steel">
          Tap “Save” on any equipment page to keep it here for later.
        </p>
        <Link
          href="/equipment"
          className="mt-6 inline-flex h-9 items-center border border-ink px-4 font-mono text-[10px] uppercase tracking-[0.1em] text-ink hover:bg-ink hover:text-paper"
        >
          Browse equipment
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-6 overflow-x-auto border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Equipment</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Rate</TableHead>
            <TableHead>Saved</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <Link
                  href={`/equipment/${item.equipment.id}`}
                  className="font-medium text-ink hover:text-signal"
                >
                  {item.equipment.name}
                </Link>
                <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-steel">
                  {item.equipment.location}
                </span>
              </TableCell>
              <TableCell className="text-sm text-steel">
                {CATEGORY_LABELS[item.equipment.category]}
              </TableCell>
              <TableCell className="tnum whitespace-nowrap text-sm">
                {formatPrice(item.equipment.price)}
                <span className="text-steel">
                  /{RENTAL_TYPE_LABELS[item.equipment.rentalType].toLowerCase()}
                </span>
              </TableCell>
              <TableCell className="whitespace-nowrap text-sm text-steel">
                {formatDate(item.createdAt)}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-3">
                  <Link
                    href={`/equipment/${item.equipment.id}`}
                    className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink hover:text-signal"
                  >
                    View
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => remove(item.equipment.id)}
                    disabled={removing === item.equipment.id}
                    aria-label="Remove from favourites"
                  >
                    {removing === item.equipment.id ? (
                      <Loader2 className="size-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="size-3.5 text-rust" />
                    )}
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
