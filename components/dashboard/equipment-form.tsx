"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { apiClient, ApiRequestError } from "@/lib/api";
import {
  CATEGORIES,
  CATEGORY_LABELS,
  RENTAL_TYPES,
  RENTAL_TYPE_LABELS,
} from "@/lib/constants";
import type { Equipment } from "@/lib/types";

const CONDITIONS = ["new", "excellent", "good", "fair"];

export function EquipmentForm({
  initial,
  variant = "owner",
}: {
  initial?: Equipment;
  variant?: "owner" | "admin";
}) {
  const router = useRouter();
  const isAdmin = variant === "admin";
  const listHref = isAdmin
    ? "/dashboard/admin/equipment"
    : "/dashboard/owner/equipment";
  const fileRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [category, setCategory] = useState<string>(initial?.category ?? "construction");
  const [location, setLocation] = useState(initial?.location ?? "");
  const [price, setPrice] = useState(String(initial?.price ?? ""));
  const [rentalType, setRentalType] = useState<string>(initial?.rentalType ?? "daily");
  const [quantity, setQuantity] = useState(String(initial?.quantity ?? 1));
  const [condition, setCondition] = useState(initial?.condition ?? "good");
  const [brand, setBrand] = useState(initial?.brand ?? "");
  const [model, setModel] = useState(initial?.model ?? "");
  const [terms, setTerms] = useState(initial?.terms ?? "");
  const [images, setImages] = useState<string[]>(initial?.images ?? []);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleFile(file: File) {
    if (images.length >= 6) {
      toast.error("Six images is the maximum");
      return;
    }

    setUploading(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("Could not read that file"));
        reader.readAsDataURL(file);
      });

      const { url } = await apiClient<{ url: string }>("/uploads", {
        method: "POST",
        body: { image: dataUrl },
      });
      setImages((current) => [...current, url]);
      toast.success("Image uploaded");
    } catch (error) {
      toast.error(
        error instanceof ApiRequestError
          ? error.message
          : "Upload failed — you can paste an image URL instead",
      );
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (images.length === 0) {
      toast.error("Add at least one image");
      return;
    }

    setSaving(true);
    const body = {
      name: name.trim(),
      description: description.trim(),
      category,
      location: location.trim(),
      price: Number(price),
      rentalType,
      quantity: Number(quantity),
      condition,
      brand: brand.trim(),
      model: model.trim(),
      images,
      terms: terms.trim(),
    };

    try {
      if (initial) {
        await apiClient(`/equipment/${initial.id}`, { method: "PATCH", body });
        toast.success(
          isAdmin
            ? "Listing updated"
            : "Listing updated — it is back in the review queue",
        );
      } else {
        await apiClient("/equipment", { method: "POST", body });
        toast.success("Listing submitted for review");
      }
      router.push(listHref);
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof ApiRequestError ? error.message : "Could not save the listing",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 max-w-2xl space-y-6">
      <fieldset className="space-y-4 border border-border bg-card p-5">
        <legend className="px-1 font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
          Basics
        </legend>

        <div className="space-y-1.5">
          <Label htmlFor="name" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
            Equipment name
          </Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="h-10" required minLength={3} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="description" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
            Description
          </Label>
          <Textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            minLength={20}
            required
            placeholder="What it is, what is included, and anything a renter should know."
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as string)}>
              <SelectTrigger className="h-10 w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>{CATEGORY_LABELS[c]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="location" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
              Location
            </Label>
            <Input id="location" value={location} onChange={(e) => setLocation(e.target.value)} className="h-10" required />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4 border border-border bg-card p-5">
        <legend className="px-1 font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
          Pricing & stock
        </legend>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="price" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
              Price (USD)
            </Label>
            <Input id="price" type="number" min={1} step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} className="h-10" required />
          </div>

          <div className="space-y-1.5">
            <Label className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">Rental type</Label>
            <Select value={rentalType} onValueChange={(v) => setRentalType(v as string)}>
              <SelectTrigger className="h-10 w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                {RENTAL_TYPES.map((t) => (
                  <SelectItem key={t} value={t}>{RENTAL_TYPE_LABELS[t]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="quantity" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
              Available quantity
            </Label>
            <Input id="quantity" type="number" min={1} value={quantity} onChange={(e) => setQuantity(e.target.value)} className="h-10" required />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">Condition</Label>
            <Select value={condition} onValueChange={(v) => setCondition(v as string)}>
              <SelectTrigger className="h-10 w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                {CONDITIONS.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="brand" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">Brand</Label>
            <Input id="brand" value={brand} onChange={(e) => setBrand(e.target.value)} className="h-10" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="model" className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel">Model</Label>
            <Input id="model" value={model} onChange={(e) => setModel(e.target.value)} className="h-10" />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4 border border-border bg-card p-5">
        <legend className="px-1 font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
          Images
        </legend>

        <div className="flex flex-wrap gap-3">
          {images.map((image) => (
            <div key={image} className="relative size-24 border border-border bg-muted">
              <Image src={image} alt="Equipment" fill sizes="96px" className="object-cover" />
              <button
                type="button"
                onClick={() => setImages((current) => current.filter((item) => item !== image))}
                className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full border border-border bg-card text-ink hover:text-rust"
                aria-label="Remove image"
              >
                <X className="size-3" />
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="grid size-24 place-items-center border border-dashed border-border text-steel hover:border-ink hover:text-ink"
          >
            {uploading ? (
              <Loader2 className="size-5 animate-spin" />
            ) : (
              <span className="flex flex-col items-center gap-1">
                <ImagePlus className="size-5" />
                <span className="font-mono text-[9px] uppercase tracking-[0.1em]">Add</span>
              </span>
            )}
          </button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void handleFile(file);
          }}
        />
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-steel">
          Up to 6 images · hosted via imgbb
        </p>
      </fieldset>

      <fieldset className="space-y-4 border border-border bg-card p-5">
        <legend className="px-1 font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
          Terms
        </legend>
        <Textarea
          id="terms"
          value={terms}
          onChange={(e) => setTerms(e.target.value)}
          rows={4}
          placeholder="Deposit, fuel policy, damage liability, pickup hours…"
        />
      </fieldset>

      <div className="flex items-center gap-3">
        <Button
          type="submit"
          size="lg"
          className="h-10 font-mono text-[11px] uppercase tracking-[0.1em]"
          disabled={saving}
        >
          {saving ? "Saving…" : initial ? "Update listing" : "Submit for review"}
        </Button>
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-steel">
          {isAdmin
            ? "Admin edits publish immediately"
            : "New and edited listings are reviewed before going live"}
        </p>
      </div>
    </form>
  );
}
