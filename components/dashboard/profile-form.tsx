"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { apiClient, ApiRequestError } from "@/lib/api";
import type { SessionUser } from "@/lib/types";

export function ProfileForm({ user }: { user: SessionUser }) {
  const router = useRouter();
  const { refresh } = useAuth();

  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone ?? "");
  const [address, setAddress] = useState(user.address ?? "");
  const [image, setImage] = useState(user.image ?? "");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);

    try {
      await apiClient("/users/me", {
        method: "PATCH",
        body: {
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
          ...(image.trim() ? { image: image.trim() } : {}),
        },
      });
      await refresh();
      toast.success("Profile updated");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof ApiRequestError ? error.message : "Could not save your profile",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 max-w-xl space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="name" className="text-sm font-medium text-ink">
          Full name
        </Label>
        <Input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email" className="text-sm font-medium text-ink">
          Email
        </Label>
        <Input id="email" value={user.email} disabled className="bg-muted" />
        <p className="text-sm text-steel">Email cannot be changed</p>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="image" className="text-sm font-medium text-ink">
          Profile image URL
        </Label>
        <Input
          id="image"
          type="url"
          value={image}
          onChange={(event) => setImage(event.target.value)}
          placeholder="https://i.ibb.co/…"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="phone" className="text-sm font-medium text-ink">
          Phone number
        </Label>
        <Input
          id="phone"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="+880 1XXX XXXXXX"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="address" className="text-sm font-medium text-ink">
          Address
        </Label>
        <Textarea
          id="address"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          placeholder="House, road, area, city"
          rows={3}
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="h-11 text-base"
        disabled={saving}
      >
        {saving ? "Saving…" : "Save changes"}
      </Button>
    </form>
  );
}
