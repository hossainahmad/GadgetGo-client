import type { Metadata } from "next";
import { RoleSelect } from "@/components/dashboard/role-select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { apiServerSafe } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { SessionUser } from "@/lib/types";

export const metadata: Metadata = { title: "All users" };

export default async function AdminUsersPage() {
  const data = await apiServerSafe<{ items: SessionUser[] }>("/users");
  const items = data?.items ?? [];

  return (
    <div>
      <header className="border-b border-border pb-5">
        <p className="overline">Admin dashboard</p>
        <h1 className="heading-display mt-2">All users</h1>
        <p className="mt-2 max-w-xl text-sm text-steel">
          Change a user&apos;s role to give them an owner or admin dashboard. Role
          changes apply the next time they sign in.
        </p>
      </header>

      <div className="mt-6 overflow-x-auto border border-border bg-card">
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
            {items.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium text-ink">{user.name}</TableCell>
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
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
