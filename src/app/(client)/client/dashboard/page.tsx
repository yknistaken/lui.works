import { ClientDashboardWorkspace } from "@/components/client/client-dashboard-workspace";
import { requireClientAccess } from "@/lib/auth";
import { getClientBrandIds } from "@/lib/mock-data";

export default async function ClientDashboardPage() {
  const session = await requireClientAccess();
  return <ClientDashboardWorkspace brandIds={getClientBrandIds(session)} />;
}
