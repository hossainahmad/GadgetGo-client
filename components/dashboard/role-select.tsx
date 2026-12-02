"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { apiClient, ApiRequestError } from "@/lib/api";
import { ROLES, type Role } from "@/lib/constants";
import type { SessionUser } from "@/lib/types";

export function RoleSelect({ user }: { user: SessionUser }) {
  const router = useRouter();
  const [role, setRole] = useState<Role>(user.role);
  const [busy, setBusy] = useState(false);

  async function change(next: string | null) {
    if (!next || next === role) return;
    setBusy(true);
    try {
      await apiClient(`/users/${user.id}/role`, {
        method: "PATCH",
        body: { role: next },
      });
      setRole(next as Role);
      toast.success(`${user.name} is now a ${next}`);
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof ApiRequestError ? error.message : "Could not change the role",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      {busy ? <Loader2 className="size-3.5 animate-spin text-steel" /> : null}
      <Select value={role} onValueChange={change} disabled={busy}>
        <SelectTrigger className="h-9 w-[150px] text-sm font-medium">
          <SelectValue>
            {(value) => (
              <span className="capitalize">{String(value)}</span>
            )}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {ROLES.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
