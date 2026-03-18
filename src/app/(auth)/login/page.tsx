import { redirect } from "next/navigation";

import { LoginForm } from "@/components/auth/login-form";
import { getDefaultRoute } from "@/lib/auth-config";
import { getCurrentSession } from "@/lib/auth";

export default async function LoginPage() {
  const session = await getCurrentSession();

  if (session) {
    redirect(getDefaultRoute(session.role));
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#bfdbfe,transparent_28%),linear-gradient(180deg,#e2e8f0_0%,#f8fafc_38%,#eff6ff_100%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center">
        <LoginForm />
      </div>
    </main>
  );
}
