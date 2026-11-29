"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiClient } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { DASHBOARD_HOME } from "@/lib/constants";
import type { SessionUser } from "@/lib/types";

interface Rule {
  label: string;
  passes: boolean;
}

function passwordRules(password: string): Rule[] {
  return [
    { label: "At least 6 characters", passes: password.length >= 6 },
    { label: "One uppercase letter", passes: /[A-Z]/.test(password) },
    { label: "One lowercase letter", passes: /[a-z]/.test(password) },
  ];
}

export function RegisterForm({ redirectTo }: { redirectTo?: string }) {
  const router = useRouter();
  const { refresh } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photo, setPhoto] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState(false);

  const rules = useMemo(() => passwordRules(password), [password]);
  const passwordValid = rules.every((rule) => rule.passes);
  const matches = password.length > 0 && password === confirm;
  const canSubmit =
    name.trim().length >= 2 &&
    email.includes("@") &&
    passwordValid &&
    matches &&
    !loading;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(true);

    if (!passwordValid) {
      toast.error("Password needs an uppercase letter, a lowercase letter, and 6+ characters");
      return;
    }
    if (!matches) {
      toast.error("The two passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        ...(photo.trim() ? { image: photo.trim() } : {}),
      });

      if (error) {
        toast.error(error.message ?? "Could not create that account");
        return;
      }

      const { user } = await apiClient<{ user: SessionUser }>("/session/token", {
        method: "POST",
      });

      await refresh();
      toast.success(`Account created — welcome, ${user.name.split(" ")[0]}`);
      router.replace(redirectTo ?? DASHBOARD_HOME[user.role]);
      router.refresh();
    } catch {
      toast.error("Could not reach the server. Is the API running?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <p className="overline">Create account</p>
      <h1 className="heading-display mt-2">Start renting in minutes</h1>
      <p className="mt-2 text-sm text-steel">
        Already registered?{" "}
        <Link
          href={redirectTo ? `/login?redirect=${encodeURIComponent(redirectTo)}` : "/login"}
          className="font-medium text-ink underline decoration-signal decoration-2 underline-offset-4"
        >
          Sign in
        </Link>
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
        <div className="space-y-1.5">
          <Label htmlFor="name" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
            Full name
          </Label>
          <Input
            id="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ayesha Rahman"
            className="h-10"
          />
        </div>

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
          <Label htmlFor="photo" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
            Photo URL <span className="normal-case tracking-normal text-steel/70">(optional)</span>
          </Label>
          <Input
            id="photo"
            type="url"
            value={photo}
            onChange={(event) => setPhoto(event.target.value)}
            placeholder="https://i.ibb.co/…"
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
            autoComplete="new-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            className="h-10"
          />
          <ul className="mt-2 space-y-1">
            {rules.map((rule) => (
              <li
                key={rule.label}
                className={`flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] ${
                  rule.passes ? "text-moss" : "text-steel"
                }`}
              >
                <span aria-hidden>{rule.passes ? "✓" : "·"}</span>
                {rule.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="confirm" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
            Confirm password
          </Label>
          <Input
            id="confirm"
            type="password"
            autoComplete="new-password"
            required
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            placeholder="••••••••"
            className="h-10"
          />
          {touched && confirm.length > 0 && !matches ? (
            <p className="text-[11px] text-rust">Passwords do not match</p>
          ) : null}
        </div>

        <Button
          type="submit"
          size="lg"
          className="h-10 w-full font-mono text-[11px] uppercase tracking-[0.1em]"
          disabled={!canSubmit}
        >
          {loading ? "Creating account…" : "Create account"}
        </Button>
      </form>

      <p className="mt-6 text-[11px] leading-relaxed text-steel">
        New accounts start as a <span className="font-medium text-ink">Customer</span>.
        Ask an admin to upgrade you to an Owner account before listing equipment.
      </p>
    </div>
  );
}
