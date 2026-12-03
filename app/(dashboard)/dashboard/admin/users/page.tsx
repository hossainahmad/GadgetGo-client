import type { Metadata } from "next";
import { Users } from "lucide-react";
import { RoleSelect } from "@/components/dashboard/role-select";
import { SummaryPills } from "@/components/dashboard/summary-pills";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { apiServerSafe } from "@/lib/api";
import { formatDate, initials } from "@/lib/format";
import type { SessionUser } from "@/lib/types";

export const metadata: Metadata = { title: "All users" };

export default async function AdminUsersPage() {
  const data = await apiServerSafe<{ items: SessionUser[] }>("/users");
  const items = data?.items ?? [];

  const owners = items.filter((user) => user.role === "owner").length;
  const admins = items.filter((user) => user.role === "admin").length;
  const customers = items.filter((user) => user.role === "customer").length;

  return (
    <div>
      <header className="pb-3">
        <p className="overline">Admin dashboard</p>
        <h1 className="heading-display mt-2">All users</h1>
        <p className="mt-2 max-w-xl text-base text-steel">
          Change a user&apos;s role to give them an owner or admin dashboard. Role
          changes apply the next time they sign in.
        </p>
      </header>

      <SummaryPills
        className="mt-6"
        items={[
          { label: "All users", value: items.length },
          { label: "Customers", value: customers },
          { label: "Owners", value: owners, tone: "moss" },
          { label: "Admins", value: admins, tone: "amber" },
        ]}
      />

      <div className="mt-4 overflow-x-auto rounded-2xl card-gg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Registered</TableHead>
              <TableHead className="text-right">Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="py-14 text-center">
                  <span className="mx-auto grid size-12 place-items-center rounded-full bg-accent text-signal">
                    <Users className="size-5" />
                  </span>
                  <p className="mt-4 text-base font-semibold text-ink">
                    No users yet
                  </p>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-steel">
                    Registered accounts will appear here.
                  </p>
                </TableCell>
              </TableRow>
            ) : (
              items.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="size-9 border border-border">
                        <AvatarImage src={user.image ?? undefined} alt={user.name} />
                        <AvatarFallback className="bg-ink text-xs font-semibold text-white">
                          {initials(user.name)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-ink">{user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-steel">{user.email}</TableCell>
                  <TableCell className="whitespace-nowrap text-sm text-steel">
                    {formatDate(user.createdAt ?? new Date())}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end">
                      <RoleSelect user={user} />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
