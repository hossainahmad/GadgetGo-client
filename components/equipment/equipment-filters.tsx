"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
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
import {
  CATEGORIES,
  CATEGORY_LABELS,
  RENTAL_TYPES,
  RENTAL_TYPE_LABELS,
  SORT_OPTIONS,
  type Category,
  type RentalType,
  type SortOption,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface FilterState {
  search: string;
  category: string;
  rentalType: string;
  minPrice: string;
  maxPrice: string;
  available: string;
  sort: string;
}

const ALL = "all";

export function EquipmentFilters({ initial }: { initial: FilterState }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [state, setState] = useState<FilterState>(initial);

  function apply(next: Partial<FilterState>) {
    const merged = { ...state, ...next };
    setState(merged);

    const params = new URLSearchParams();
    if (merged.search) params.set("search", merged.search);
    if (merged.category && merged.category !== ALL)
      params.set("category", merged.category);
    if (merged.rentalType && merged.rentalType !== ALL)
      params.set("rentalType", merged.rentalType);
    if (merged.minPrice) params.set("minPrice", merged.minPrice);
    if (merged.maxPrice) params.set("maxPrice", merged.maxPrice);
    if (merged.available && merged.available !== ALL)
      params.set("available", merged.available);
    if (merged.sort && merged.sort !== "newest") params.set("sort", merged.sort);

    startTransition(() => {
      router.push(`/equipment${params.toString() ? `?${params}` : ""}`, {
        scroll: false,
      });
    });
  }

  function reset() {
    setState({
      search: "",
      category: ALL,
      rentalType: ALL,
      minPrice: "",
      maxPrice: "",
      available: ALL,
      sort: "newest",
    });
    startTransition(() => router.push("/equipment"));
  }

  const activeCount = [
    state.search,
    state.category !== ALL ? state.category : "",
    state.rentalType !== ALL ? state.rentalType : "",
    state.minPrice,
    state.maxPrice,
    state.available !== ALL ? state.available : "",
  ].filter(Boolean).length;

  return (
    <aside className={cn("lg:sticky lg:top-24", pending && "opacity-70")}>
      <div className="card-gg p-5">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-ink">
            <SlidersHorizontal className="size-4" />
            Filters
          </p>
          {activeCount > 0 ? (
            <button
              type="button"
              onClick={reset}
              className="flex items-center gap-1 text-xs font-semibold text-steel transition-colors hover:text-signal"
            >
              <X className="size-3" />
              Clear ({activeCount})
            </button>
          ) : null}
        </div>

        <form
          className="mt-5 space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            apply({ search: state.search });
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="search" className="text-sm font-medium text-ink">
              Search
            </Label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-steel" />
              <Input
                id="search"
                value={state.search}
                onChange={(event) => setState({ ...state, search: event.target.value })}
                placeholder="Name, brand, or location"
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-ink">Category</Label>
            <Select
              value={state.category}
              onValueChange={(value) => apply({ category: value as string })}
            >
              <SelectTrigger className="w-full">
                <SelectValue>
                  {(value) =>
                    value === ALL
                      ? "All categories"
                      : CATEGORY_LABELS[value as Category]
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All categories</SelectItem>
                {CATEGORIES.map((category: Category) => (
                  <SelectItem key={category} value={category}>
                    {CATEGORY_LABELS[category]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-ink">Rental type</Label>
            <Select
              value={state.rentalType}
              onValueChange={(value) => apply({ rentalType: value as string })}
            >
              <SelectTrigger className="w-full">
                <SelectValue>
                  {(value) =>
                    value === ALL
                      ? "Any period"
                      : RENTAL_TYPE_LABELS[value as RentalType]
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>Any period</SelectItem>
                {RENTAL_TYPES.map((type: RentalType) => (
                  <SelectItem key={type} value={type}>
                    {RENTAL_TYPE_LABELS[type]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-ink">
              Price range (USD)
            </Label>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min={0}
                inputMode="numeric"
                placeholder="Min"
                value={state.minPrice}
                onChange={(event) =>
                  setState({ ...state, minPrice: event.target.value })
                }
                onBlur={() => apply({ minPrice: state.minPrice })}
              />
              <span className="text-steel">–</span>
              <Input
                type="number"
                min={0}
                inputMode="numeric"
                placeholder="Max"
                value={state.maxPrice}
                onChange={(event) =>
                  setState({ ...state, maxPrice: event.target.value })
                }
                onBlur={() => apply({ maxPrice: state.maxPrice })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-ink">Availability</Label>
            <Select
              value={state.available}
              onValueChange={(value) => apply({ available: value as string })}
            >
              <SelectTrigger className="w-full">
                <SelectValue>
                  {(value) =>
                    value === ALL
                      ? "Any"
                      : value === "true"
                        ? "In stock only"
                        : "Fully booked"
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>Any</SelectItem>
                <SelectItem value="true">In stock only</SelectItem>
                <SelectItem value="false">Fully booked</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" size="lg" className="w-full">
            Apply search
          </Button>
        </form>

        <div className="mt-6 space-y-2 border-t border-border pt-5">
          <Label className="text-sm font-medium text-ink">Sort by</Label>
          <Select
            value={state.sort}
            onValueChange={(value) => apply({ sort: value as SortOption })}
          >
            <SelectTrigger className="w-full">
              <SelectValue>
                {(value) =>
                  SORT_OPTIONS.find((option) => option.value === value)?.label ??
                  "Recently added"
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </aside>
  );
}
