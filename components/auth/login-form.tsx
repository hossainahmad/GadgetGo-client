"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiClient } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { DASHBOARD_HOME } from "@/lib/constants";
import type { SessionUser } from "@/lib/types";

function GoogleButton({ onClick, loading }: { onClick: () => void; loading: boolean }) {
  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="h-10 w-full gap-2 text-sm"
      onClick={onClick}
      disabled={loading}
    >
      <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
        <path
          fill="#4285F4"
          d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.96-1.08 7.95-2.91l-3.88-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A12 12 0 0 0 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.27 14.28a7.2 7.2 0 0 1 0-4.56V6.63H1.29a12 12 0 0 0 0 10.74l3.98-3.09Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.95 1.18 15.24 0 12 0A12 12 0 0 0 1.29 6.63l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
        />
      </svg>
      Continue with Google
    </Button>
  );
}

export function LoginForm({ redirectTo }: { redirectTo?: string }) {
  const router = useRouter();
  const { refresh } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    try {
      const { error } = await authClient.signIn.email({ email, password });
      if (error) {
        toast.error(error.message ?? "Those credentials did not work");
        return;
      }

      const { user } = await apiClient<{ user: SessionUser }>("/session/token", {
        method: "POST",
      });

      await refresh();
      toast.success(`Welcome back, ${user.name.split(" ")[0]}`);
      router.replace(redirectTo ?? DASHBOARD_HOME[user.role]);
      router.refresh();
    } catch {
      toast.error("Could not reach the server. Is the API running?");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setGoogleLoading(true);
    const callback = new URL(`${window.location.origin}/auth/callback`);
    if (redirectTo) callback.searchParams.set("redirect", redirectTo);

    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: callback.toString(),
    });

    if (error) {
      toast.error(error.message ?? "Google sign-in is unavailable");
      setGoogleLoading(false);
    }
  }

  return (
    <div>
      <p className="overline">Welcome back</p>
      <h1 className="heading-display mt-2">Sign in to GadgetGo</h1>
      <p className="mt-2 text-sm text-steel">
        New here?{" "}
        <Link
          href={redirectTo ? `/register?redirect=${encodeURIComponent(redirectTo)}` : "/register"}
          className="font-medium text-ink underline decoration-signal decoration-2 underline-offset-4"
        >
          Create an account
        </Link>
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
        <div className="space-y-1.5">
          <Label htmlFor="email" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="h-10"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
            Password
          </Label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            className="h-10"
          />
        </div>

        <Button
          type="submit"
          size="lg"
          className="h-10 w-full font-mono text-[11px] uppercase tracking-[0.1em]"
          disabled={loading}
        >
          {loading ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
          or
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <GoogleButton onClick={handleGoogle} loading={googleLoading} />
    </div>
  );
}
