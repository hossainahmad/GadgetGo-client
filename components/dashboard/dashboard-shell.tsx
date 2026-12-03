"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Heart,
  LayoutDashboard,
  ListPlus,
  LogOut,
  Menu,
  Package,
  ReceiptText,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { useAuth } from "@/components/providers/auth-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { DASHBOARD_NAV, type Role } from "@/lib/constants";
import { initials } from "@/lib/format";
import type { SessionUser } from "@/lib/types";
import { cn } from "@/lib/utils";

const NAV_ICONS: Record<string, LucideIcon> = {
  "My Rentals": ReceiptText,
  Favorites: Heart,
  Profile: UserRound,
  Overview: LayoutDashboard,
  "Add Equipment": ListPlus,
  "My Equipment": Package,
  "My Equipment Rental": CalendarDays,
  "My Profile": UserRound,
  "All Users": Users,
  "All Equipment": Package,
  "All Rentals": CalendarDays,
};

function NavLinks({
  role,
  onNavigate,
}: {
  role: Role;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const rootHref = `/dashboard/${role}`;

  return (
    <nav className="flex flex-col gap-1">
      {DASHBOARD_NAV[role].map((item) => {
        const Icon = NAV_ICONS[item.label] ?? LayoutDashboard;
        const active =
          pathname === item.href ||
          (item.href !== rootHref && pathname.startsWith(`${item.href}/`));

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.95rem] transition-all",
              active
                ? "bg-white font-semibold text-ink shadow-[0_1px_2px_rgba(21,24,29,0.06)] ring-1 ring-border"
                : "font-medium text-ink/60 hover:bg-white/70 hover:text-ink",
            )}
          >
            <Icon
              className={cn(
                "size-[1.15rem] shrink-0 transition-colors",
                active
                  ? "text-signal"
                  : "text-steel group-hover:text-ink",
              )}
            />
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function DashboardShell({
  user,
  children,
}: {
  user: SessionUser;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { logout } = useAuth();
  const [open, setOpen] = useState(false);

  async function handleLogout() {
    await logout();
    router.push("/");
    router.refresh();
  }

  return (
    <div className="min-h-dvh bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-white/90 backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between gap-4 px-5 md:px-8">
          <div className="flex items-center gap-4">
            <div className="lg:hidden">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger
                  render={
                    <Button variant="ghost" size="icon-lg" aria-label="Open dashboard menu" />
                  }
                >
                  <Menu className="size-5" />
                </SheetTrigger>
                <SheetContent side="left" className="w-[80vw] max-w-xs bg-white">
                  <SheetTitle className="sr-only">Dashboard navigation</SheetTitle>
                  <div className="px-4 pt-14">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-steel">
                      {user.role} workspace
                    </p>
                    <div className="mt-3">
                      <NavLinks role={user.role} onNavigate={() => setOpen(false)} />
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
            <Logo />
            <span className="hidden items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1 text-xs font-semibold capitalize text-ink/70 md:inline-flex">
              <span className="size-1.5 rounded-full bg-signal" />
              {user.role} workspace
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/equipment"
              className="hidden text-sm font-medium text-steel transition-colors hover:text-ink sm:inline"
            >
              Browse site ↗
            </Link>
            <div className="flex items-center gap-2.5 border-l border-border pl-3">
              <Avatar className="size-9 border border-border">
                <AvatarImage src={user.image ?? undefined} alt={user.name} />
                <AvatarFallback className="bg-ink text-xs font-semibold text-white">
                  {initials(user.name)}
                </AvatarFallback>
              </Avatar>
              <div className="hidden leading-tight sm:block">
                <p className="text-sm font-semibold text-ink">{user.name}</p>
                <p className="text-xs capitalize text-steel">{user.role}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon-lg"
              onClick={handleLogout}
              aria-label="Log out"
            >
              <LogOut className="size-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-72 shrink-0 flex-col border-r border-border bg-white/70 px-4 py-6 lg:flex">
          <p className="px-3 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-steel">
            {user.role} workspace
          </p>
          <div className="mt-3">
            <NavLinks role={user.role} />
          </div>

          <div className="mt-auto space-y-4 pt-6">
            <Link
              href="/equipment"
              className="group flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-steel transition-colors hover:bg-muted hover:text-ink"
            >
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              Browse marketplace
            </Link>
            <div className="rounded-2xl border border-border bg-white p-3 shadow-[0_1px_2px_rgba(21,24,29,0.04)]">
              <div className="flex items-center gap-3">
                <Avatar className="size-10 border border-border">
                  <AvatarImage src={user.image ?? undefined} alt={user.name} />
                  <AvatarFallback className="bg-ink text-xs font-semibold text-white">
                    {initials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">
                    {user.name}
                  </p>
                  <p className="truncate text-xs capitalize text-steel">
                    {user.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-5 py-8 md:px-8 lg:px-10 lg:py-10">
          <div className="mx-auto w-full max-w-[1280px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
