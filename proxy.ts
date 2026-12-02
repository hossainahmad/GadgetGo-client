import { NextResponse, type NextRequest } from "next/server";
import { DASHBOARD_HOME, type Role } from "@/lib/constants";

/**
 * Next.js 16 renamed `middleware.ts` to `proxy.ts`.
 *
 * This performs an *optimistic* check only: it looks for the presence of the
 * auth cookie and decodes the role from the JWT payload without verifying the
 * signature (the secret never ships to the Edge). Every Express route
 * independently verifies the token, so a forged cookie gains nothing.
 */

const AUTH_COOKIE = "gg_token";

const GUEST_ONLY = ["/login", "/register"];

interface JwtPayload {
  sub?: string;
  role?: Role;
  exp?: number;
}

function decodePayload(token: string): JwtPayload | null {
  try {
    const segment = token.split(".")[1];
    if (!segment) return null;
    const normalized = segment.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(
      normalized.length + ((4 - (normalized.length % 4)) % 4),
      "=",
    );
    const json =
      typeof atob === "function"
        ? atob(padded)
        : Buffer.from(padded, "base64").toString("binary");
    return JSON.parse(json) as JwtPayload;
  } catch {
    return null;
  }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(AUTH_COOKIE)?.value;
  const payload = token ? decodePayload(token) : null;
  const isExpired =
    payload?.exp !== undefined && payload.exp * 1000 < Date.now();
  const session = payload && !isExpired ? payload : null;

  // A logged-in user should never land on login/register — unless the JWT is
  // stale (the account was removed or the database changed). In that case the
  // dashboard layout sends `expired=1`, and redirecting back would loop.
  const isStale = request.nextUrl.searchParams.has("expired");
  if (GUEST_ONLY.some((p) => pathname.startsWith(p)) && session && !isStale) {
    const target = DASHBOARD_HOME[session.role ?? "customer"] ?? "/";
    return NextResponse.redirect(new URL(target, request.url));
  }

  const isEquipmentDetail = /^\/equipment\/[^/]+$/.test(pathname);
  const needsAuth =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/payment/success") ||
    pathname.startsWith("/invoice") ||
    isEquipmentDetail;

  if (needsAuth && !session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Keep each role inside its own dashboard subtree.
  const dashboardMatch = pathname.match(/^\/dashboard\/(customer|owner|admin)/);
  if (dashboardMatch && session) {
    const segment = dashboardMatch[1] as Role;
    if (session.role && segment !== session.role) {
      const target = DASHBOARD_HOME[session.role] ?? "/";
      return NextResponse.redirect(new URL(target, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/login",
    "/register",
    "/equipment/:path*",
    "/payment/:path*",
    "/invoice/:path*",
  ],
};
