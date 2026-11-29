"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut, Menu } from "lucide-react";
import { Logo } from "@/components/logo";
import { useAuth } from "@/components/providers/auth-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { DASHBOARD_NAV, type Role } from "@/lib/constants";
import { initials } from "@/lib/format";
import type { SessionUser } from "@/lib/types";
import { cn } from "@/lib/utils";

function NavLinks({
  role,
  onNavigate,
}: {
  role: Role;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-0.5">
      {DASHBOARD_NAV[role].map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "border-l-2 px-3 py-2 text-sm transition-colors",
              active
                ? "border-signal bg-ink/5 font-medium text-ink"
                : "border-transparent text-ink/60 hover:border-border hover:text-ink",
            )}
          >
            {item.label}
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
    <div className="min-h-dvh bg-paper">
      <header className="sticky top-0 z-30 border-b border-border bg-paper">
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
                <SheetContent side="left" className="w-[80vw] max-w-xs bg-paper">
                  <SheetTitle className="sr-only">Dashboard navigation</SheetTitle>
                  <div className="px-4 pt-14">
                    <p className="overline">{user.role} dashboard</p>
                    <div className="mt-4">
                      <NavLinks role={user.role} onNavigate={() => setOpen(false)} />
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
            <Logo />
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] text-steel md:inline">
              / {user.role} dashboard
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/equipment"
              className="hidden font-mono text-[10px] uppercase tracking-[0.1em] text-steel hover:text-ink sm:inline"
            >
              Browse site ↗
            </Link>
            <div className="flex items-center gap-2 border-l border-border pl-3">
              <Avatar className="size-8 border border-border">
                <AvatarImage src={user.image ?? undefined} alt={user.name} />
                <AvatarFallback className="bg-ink font-mono text-[10px] text-paper">
                  {initials(user.name)}
                </AvatarFallback>
              </Avatar>
              <div className="hidden leading-tight sm:block">
                <p className="text-xs font-medium text-ink">{user.name}</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-steel">
                  {user.role}
                </p>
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
        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-60 shrink-0 border-r border-border px-4 py-6 lg:block">
          <p className="overline px-3">{user.role} dashboard</p>
          <div className="mt-4">
            <NavLinks role={user.role} />
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-5 py-8 md:px-8">{children}</main>
      </div>
    </div>
  );
}
