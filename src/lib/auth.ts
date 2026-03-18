import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { getDefaultRoute, SESSION_COOKIE } from "@/lib/auth-config";
import { demoUsers } from "@/lib/users";
import type { MockSession } from "@/types/auth";

export function validateDemoCredentials(email: string, password: string): MockSession | null {
  const normalizedEmail = email.trim().toLowerCase();
  const user = demoUsers.find(
    (item) => item.email.toLowerCase() === normalizedEmail && item.password === password,
  );

  if (!user) {
    return null;
  }

  return {
    email: user.email,
    name: user.name,
    role: user.role,
    brandIds: user.brandIds,
  };
}

export async function getCurrentSession(): Promise<MockSession | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE)?.value;

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as MockSession;
  } catch {
    return null;
  }
}

export async function requireSession() {
  const session = await getCurrentSession();

  if (!session) {
    redirect("/login");
  }

  return session;
}

export async function requireDashboardAccess() {
  const session = await requireSession();

  if (session.role === "client") {
    redirect(getDefaultRoute(session.role));
  }

  return session;
}

export async function requireClientAccess() {
  const session = await requireSession();

  if (session.role !== "client") {
    redirect(getDefaultRoute(session.role));
  }

  return session;
}
