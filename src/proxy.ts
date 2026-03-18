import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { SESSION_COOKIE } from "@/lib/auth-config";

function getRoleFromCookie(request: NextRequest) {
  const raw = request.cookies.get(SESSION_COOKIE)?.value;

  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as { role?: string };
    return parsed.role ?? null;
  } catch {
    return null;
  }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const role = getRoleFromCookie(request);
  const isLoggedIn = Boolean(role);
  const isAuthPage = pathname === "/login";
  const isClientRoute = pathname.startsWith("/client");
  const isProtectedRoute =
    pathname === "/" ||
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/brands") ||
    pathname.startsWith("/projects") ||
    pathname.startsWith("/calendar") ||
    pathname.startsWith("/requests") ||
    pathname.startsWith("/approvals") ||
    pathname.startsWith("/revisions") ||
    pathname.startsWith("/settings") ||
    isClientRoute;

  if (isAuthPage && isLoggedIn) {
    const url = request.nextUrl.clone();
    url.pathname = role === "client" ? "/client/dashboard" : "/dashboard";
    return NextResponse.redirect(url);
  }

  if (isProtectedRoute && !isLoggedIn) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (isClientRoute && role && role !== "client") {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  if (!isClientRoute && role === "client" && pathname !== "/" && pathname !== "/login") {
    const url = request.nextUrl.clone();
    url.pathname = "/client/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
