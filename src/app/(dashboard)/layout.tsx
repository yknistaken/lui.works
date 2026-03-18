import { AppShell } from "@/components/layout/app-shell";
import { requireDashboardAccess } from "@/lib/auth";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await requireDashboardAccess();

  return <AppShell session={session}>{children}</AppShell>;
}
