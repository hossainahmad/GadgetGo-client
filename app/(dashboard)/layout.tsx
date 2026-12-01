import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { apiServerSafe } from "@/lib/api";
import type { SessionUser } from "@/lib/types";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const data = await apiServerSafe<{ user: SessionUser }>("/session/me");

  if (!data) {
    // `expired` stops the proxy from bouncing a stale-but-unexpired cookie
    // straight back to the dashboard, which would loop forever.
    redirect("/login?redirect=/dashboard&expired=1");
  }

  return <DashboardShell user={data.user}>{children}</DashboardShell>;
}
