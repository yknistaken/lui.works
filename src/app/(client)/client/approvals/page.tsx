import { ClientApprovalsWorkspace } from "@/components/client/client-approvals-workspace";
import { requireClientAccess } from "@/lib/auth";
import { getClientBrandIds } from "@/lib/mock-data";

export default async function ClientApprovalsPage() {
  const session = await requireClientAccess();
  return (
    <ClientApprovalsWorkspace
      brandIds={getClientBrandIds(session)}
      actorName={session.name}
    />
  );
}
