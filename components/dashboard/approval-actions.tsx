"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { apiClient, ApiRequestError } from "@/lib/api";
import type { Equipment } from "@/lib/types";

export function ApprovalActions({ equipment }: { equipment: Equipment }) {
  const router = useRouter();
  const [busy, setBusy] = useState<"approve" | "reject" | null>(null);

  async function decide(status: "approved" | "rejected") {
    let rejectionReason: string | undefined;

    if (status === "rejected") {
      const input = window.prompt(
        `Why is “${equipment.name}” being rejected?`,
        "Photos do not clearly show the equipment",
      );
      if (input === null) return;
      rejectionReason = input.trim() || "Did not meet listing guidelines";
    }

    setBusy(status === "approved" ? "approve" : "reject");
    try {
      await apiClient(`/equipment/${equipment.id}/status`, {
        method: "PATCH",
        body: { status, ...(rejectionReason ? { rejectionReason } : {}) },
      });
      toast.success(
        status === "approved" ? "Listing approved and published" : "Listing rejected",
      );
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof ApiRequestError ? error.message : "Could not update the listing",
      );
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="flex items-center justify-end gap-2">
      <Button
        size="sm"
        className="h-7 font-mono text-[10px] uppercase tracking-[0.1em]"
        onClick={() => decide("approved")}
        disabled={busy !== null || equipment.status === "approved"}
      >
        {busy === "approve" ? <Loader2 className="size-3 animate-spin" /> : "Approve"}
      </Button>
      <Button
        variant="outline"
        size="sm"
        className="h-7 font-mono text-[10px] uppercase tracking-[0.1em]"
        onClick={() => decide("rejected")}
        disabled={busy !== null || equipment.status === "rejected"}
      >
        {busy === "reject" ? <Loader2 className="size-3 animate-spin" /> : "Reject"}
      </Button>
    </div>
  );
}
