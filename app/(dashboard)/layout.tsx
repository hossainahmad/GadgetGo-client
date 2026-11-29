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
    redirect("/login?redirect=/dashboard");
  }

  return <DashboardShell user={data.user}>{children}</DashboardShell>;
}
