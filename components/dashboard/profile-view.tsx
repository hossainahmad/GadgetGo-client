import { ProfileForm } from "@/components/dashboard/profile-form";
import { StatusBadge } from "@/components/status-badge";
import { apiServerSafe } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { SessionUser } from "@/lib/types";

export async function ProfileView({ heading }: { heading?: string }) {
  const data = await apiServerSafe<{ user: SessionUser }>("/users/me");

  if (!data) {
    return (
      <p className="mt-6 text-sm text-steel">
        Your profile could not be loaded. Try refreshing the page.
      </p>
    );
  }

  return (
    <div>
      <header className="pb-3">
        <p className="overline">Account</p>
        <h1 className="heading-display mt-2">{heading ?? "Profile"}</h1>
        <p className="mt-2 max-w-xl text-base text-steel">
          Your details are pre-filled into the booking form and shared with an
          owner once they confirm a rental.
        </p>
      </header>

      <div className="mt-6 flex flex-wrap items-center gap-4 card-gg p-5">
        <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-full bg-ink font-display text-base font-bold text-white">
          {data.user.name.slice(0, 2).toUpperCase()}
        </span>
        <div className="min-w-0">
          <p className="font-display text-lg font-semibold tracking-[-0.01em] text-ink">
            {data.user.name}
          </p>
          <p className="text-sm text-steel">{data.user.email}</p>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <StatusBadge value="approved" label={data.user.role} />
          <span className="text-sm font-medium text-ink">
            Joined {formatDate(data.user.createdAt ?? new Date())}
          </span>
        </div>
      </div>

      <ProfileForm
        key={[
          data.user.id,
          data.user.name,
          data.user.phone ?? "",
          data.user.address ?? "",
          data.user.image ?? "",
        ].join("|")}
        user={data.user}
      />
    </div>
  );
}
