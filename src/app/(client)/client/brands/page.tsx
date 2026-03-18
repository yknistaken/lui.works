import { ClientBrandsWorkspace } from "@/components/client/client-brands-workspace";
import { requireClientAccess } from "@/lib/auth";
import { getClientBrandIds } from "@/lib/mock-data";

export default async function ClientBrandsPage() {
  const session = await requireClientAccess();
  return <ClientBrandsWorkspace brandIds={getClientBrandIds(session)} />;
}
