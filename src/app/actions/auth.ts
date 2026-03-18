"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { getDefaultRoute, SESSION_COOKIE } from "@/lib/auth-config";
import { validateDemoCredentials } from "@/lib/auth";

export type LoginActionState = {
  error: string | null;
};

export async function loginAction(
  _previousState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  const session = validateDemoCredentials(email, password);

  if (!session) {
    return {
      error: "E-posta veya sifre hatali. Demo kullanicilardan biriyle tekrar deneyin.",
    };
  }

  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, JSON.stringify(session), {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  redirect(getDefaultRoute(session.role));
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  redirect("/login");
}

export const logoutAction = logout;
