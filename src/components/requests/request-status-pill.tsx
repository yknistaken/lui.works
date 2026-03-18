import { Badge } from "@/components/ui/badge";
import { getRequestStatusLabel, type RequestStatus } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const statusClasses: Record<RequestStatus, string> = {
  new_request: "bg-sky-100 text-sky-700",
  in_review: "bg-amber-100 text-amber-700",
  accepted: "bg-emerald-100 text-emerald-700",
  planned: "bg-violet-100 text-violet-700",
  rejected: "bg-rose-100 text-rose-700",
  completed: "bg-slate-200 text-slate-700",
};

export function RequestStatusPill({ status }: { status: RequestStatus }) {
  return (
    <Badge className={cn("rounded-full border-0 px-3 py-1 text-[11px] font-semibold", statusClasses[status])}>
      {getRequestStatusLabel(status)}
    </Badge>
  );
}
