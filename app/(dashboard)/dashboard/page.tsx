import { redirect } from "next/navigation";
import { apiServerSafe } from "@/lib/api";
import { DASHBOARD_HOME } from "@/lib/constants";
import type { SessionUser } from "@/lib/types";

export default async function DashboardIndexPage() {
  const data = await apiServerSafe<{ user: SessionUser }>("/session/me");
  if (!data) redirect("/login?redirect=/dashboard&expired=1");
  redirect(DASHBOARD_HOME[data.user.role]);
}
