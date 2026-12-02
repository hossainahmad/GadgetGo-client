"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/providers/auth-provider";
import { apiClient, ApiRequestError } from "@/lib/api";
import type { FavoriteItem } from "@/lib/types";

export function FavoriteButton({ equipmentId }: { equipmentId: string }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const [checking, setChecking] = useState(true);
  const [busy, setBusy] = useState(false);

  // `checking` is only meaningful for a signed-in user; deriving it avoids a
  // synchronous setState in the effect below.
  const pending = loading || (user !== null && checking);

  useEffect(() => {
    let cancelled = false;

    if (loading || !user) return;

    async function check() {
      try {
        const data = await apiClient<{ items: FavoriteItem[] }>("/favorites");
        if (cancelled) return;
        setSaved(data.items.some((item) => item.equipment.id === equipmentId));
      } catch {
        // Non-critical: fall back to an unsaved state.
      } finally {
        if (!cancelled) setChecking(false);
      }
    }

    void check();
    return () => {
      cancelled = true;
    };
  }, [equipmentId, user, loading]);

  async function toggle() {
    if (!user) {
      router.push(`/login?redirect=/equipment/${equipmentId}`);
      return;
    }

    setBusy(true);
    try {
      if (saved) {
        await apiClient(`/favorites/${equipmentId}`, { method: "DELETE" });
        setSaved(false);
        toast.success("Removed from favourites");
      } else {
        await apiClient(`/favorites/${equipmentId}`, { method: "POST" });
        setSaved(true);
        toast.success("Saved to favourites");
      }
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof ApiRequestError
          ? error.message
          : "Could not update favourites",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      onClick={toggle}
      disabled={busy || pending}
      className="h-12 gap-2 px-5 text-base"
      aria-pressed={saved}
    >
      {busy || pending ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Heart className={saved ? "size-4 fill-signal text-signal" : "size-4"} />
      )}
      {saved ? "Saved" : "Save"}
    </Button>
  );
}
