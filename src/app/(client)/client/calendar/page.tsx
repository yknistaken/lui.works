import { ClientCalendarWorkspace } from "@/components/client/client-calendar-workspace";
import { requireClientAccess } from "@/lib/auth";
import { getClientBrandIds } from "@/lib/mock-data";

export default async function ClientCalendarPage() {
  const session = await requireClientAccess();

  return <ClientCalendarWorkspace brandIds={getClientBrandIds(session)} />;
}
