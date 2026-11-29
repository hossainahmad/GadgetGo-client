"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/components/providers/auth-provider";
import { apiClient } from "@/lib/api";
import { DASHBOARD_HOME } from "@/lib/constants";
import type { SessionUser } from "@/lib/types";

/**
 * Landing point after a Google redirect. BetterAuth has already created the
 * session cookie; this exchanges it for the JWT the API expects.
 */
export function AuthCallback({ redirectTo }: { redirectTo?: string }) {
  const router = useRouter();
  const { refresh } = useAuth();
  const [failed, setFailed] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function exchange() {
      try {
        const { user } = await apiClient<{ user: SessionUser }>("/session/token", {
          method: "POST",
        });
        if (cancelled) return;

        await refresh();
        toast.success(`Signed in as ${user.name.split(" ")[0]}`);
        router.replace(redirectTo ?? DASHBOARD_HOME[user.role]);
        router.refresh();
      } catch {
        if (cancelled) return;
        setFailed("We could not complete the sign-in. Please try again.");
      }
    }

    void exchange();
    return () => {
      cancelled = true;
    };
  }, [refresh, redirectTo, router]);

  return (
    <div className="grid min-h-dvh place-items-center bg-paper px-6">
      <div className="flex flex-col items-center gap-4 text-center">
        {failed ? (
          <>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-rust">
              Sign-in failed
            </p>
            <p className="max-w-sm text-sm text-steel">{failed}</p>
            <a
              href="/login"
              className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink underline decoration-signal decoration-2 underline-offset-4"
            >
              Back to login
            </a>
          </>
        ) : (
          <>
            <Loader2 className="size-5 animate-spin text-signal" />
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
              Completing sign-in…
            </p>
          </>
        )}
      </div>
    </div>
  );
}
