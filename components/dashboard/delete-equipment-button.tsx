"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { apiClient, ApiRequestError } from "@/lib/api";

export function DeleteEquipmentButton({
  equipmentId,
  name,
}: {
  equipmentId: string;
  name: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function remove() {
    if (!window.confirm(`Delete “${name}”? This cannot be undone.`)) return;

    setBusy(true);
    try {
      await apiClient(`/equipment/${equipmentId}`, { method: "DELETE" });
      toast.success("Listing deleted");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof ApiRequestError ? error.message : "Could not delete the listing",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={remove}
      disabled={busy}
      title={`Delete ${name}`}
      aria-label={`Delete ${name}`}
    >
      {busy ? (
        <Loader2 className="size-3.5 animate-spin" />
      ) : (
        <Trash2 className="size-3.5 text-rust" />
      )}
    </Button>
  );
}
