import { ClientRequestsWorkspace } from "@/components/requests/client-requests-workspace";
import { requireClientAccess } from "@/lib/auth";
import { getClientBrandIds } from "@/lib/mock-data";

export default async function ClientRequestsPage() {
  const session = await requireClientAccess();

  return <ClientRequestsWorkspace brandIds={getClientBrandIds(session)} />;
}
