import type { Metadata } from "next";
import { FavoritesTable } from "@/components/dashboard/favorites-table";

export const metadata: Metadata = { title: "Favorites" };

export default function FavoritesPage() {
  return (
    <div>
      <header className="border-b border-border pb-5">
        <p className="overline">Customer dashboard</p>
        <h1 className="heading-display mt-2">Favourites</h1>
        <p className="mt-2 max-w-xl text-sm text-steel">
          Equipment you saved for later. Saved items are stored against your account.
        </p>
      </header>
      <FavoritesTable />
    </div>
  );
}
