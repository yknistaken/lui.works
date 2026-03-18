import { redirect } from "next/navigation";

import { getDefaultRoute } from "@/lib/auth-config";
import { getCurrentSession } from "@/lib/auth";

export default async function HomePage() {
  const session = await getCurrentSession();

  if (!session) {
    redirect("/login");
  }

  redirect(getDefaultRoute(session.role));
}
