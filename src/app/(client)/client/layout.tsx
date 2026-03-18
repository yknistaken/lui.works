import { AppShell } from "@/components/layout/app-shell";
import { requireClientAccess } from "@/lib/auth";

export default async function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await requireClientAccess();

  return <AppShell session={session}>{children}</AppShell>;
}
