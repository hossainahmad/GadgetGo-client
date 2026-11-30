import type { Metadata } from "next";
import Link from "next/link";
import { EquipmentCard } from "@/components/equipment-card";
import {
  EquipmentFilters,
  type FilterState,
} from "@/components/equipment/equipment-filters";
import { buttonVariants } from "@/components/ui/button";
import { apiServerSafe } from "@/lib/api";
import type { Equipment, Paginated } from "@/lib/types";

export const metadata: Metadata = {
  title: "All equipment",
  description:
    "Browse every approved listing on GadgetGo. Search by name or location, filter by category, rental type, price, and availability.",
};

const ALL = "all";

function readParam(value: string | string[] | undefined): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && typeof value[0] === "string") return value[0];
  return "";
}

export default async function EquipmentPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;

  const filters: FilterState = {
    search: readParam(params.search),
    category: readParam(params.category) || ALL,
    rentalType: readParam(params.rentalType) || ALL,
    minPrice: readParam(params.minPrice),
    maxPrice: readParam(params.maxPrice),
    available: readParam(params.available) || ALL,
    sort: readParam(params.sort) || "newest",
  };

  const page = Math.max(1, Number(readParam(params.page)) || 1);

  const query = new URLSearchParams();
  if (filters.search) query.set("search", filters.search);
  if (filters.category !== ALL) query.set("category", filters.category);
  if (filters.rentalType !== ALL) query.set("rentalType", filters.rentalType);
  if (filters.minPrice) query.set("minPrice", filters.minPrice);
  if (filters.maxPrice) query.set("maxPrice", filters.maxPrice);
  if (filters.available !== ALL) query.set("available", filters.available);
  if (filters.sort !== "newest") query.set("sort", filters.sort);
  query.set("page", String(page));
  query.set("limit", "12");

  const data = await apiServerSafe<Paginated<Equipment>>(
    `/equipment?${query.toString()}`,
  );

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 1;

  const buildPageHref = (target: number) => {
    const next = new URLSearchParams(query);
    next.set("page", String(target));
    return `/equipment?${next.toString()}`;
  };

  return (
    <div className="container-gg py-12 md:py-16">
      <header className="border-b border-border pb-8">
        <p className="overline">Equipment catalogue</p>
        <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="heading-display">All equipment</h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-steel">
              Every listing here has been reviewed and approved. Availability is
              checked against real overlapping bookings, not just stock counts.
            </p>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-steel">
            {total} result{total === 1 ? "" : "s"}
            {totalPages > 1 ? ` · page ${page} of ${totalPages}` : ""}
          </p>
        </div>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[260px_1fr]">
        <EquipmentFilters key={query.toString()} initial={filters} />

        <div>
          {items.length > 0 ? (
            <>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((equipment) => (
                  <EquipmentCard key={equipment.id} equipment={equipment} />
                ))}
              </div>

              {totalPages > 1 ? (
                <nav
                  aria-label="Pagination"
                  className="mt-10 flex items-center justify-between border-t border-border pt-6"
                >
                  {page > 1 ? (
                    <Link
                      href={buildPageHref(page - 1)}
                      className={buttonVariants({ variant: "outline", size: "lg" })}
                    >
                      ← Previous
                    </Link>
                  ) : (
                    <span />
                  )}
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-steel">
                    {page} / {totalPages}
                  </p>
                  {page < totalPages ? (
                    <Link
                      href={buildPageHref(page + 1)}
                      className={buttonVariants({ variant: "outline", size: "lg" })}
                    >
                      Next →
                    </Link>
                  ) : (
                    <span />
                  )}
                </nav>
              ) : null}
            </>
          ) : (
            <div className="border border-dashed border-border bg-card px-6 py-20 text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
                No equipment matched
              </p>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-steel">
                Try widening the price range, clearing the category filter, or
                searching for a different location.
              </p>
              <Link
                href="/equipment"
                className={`${buttonVariants({ size: "lg" })} mt-6`}
              >
                Reset filters
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
