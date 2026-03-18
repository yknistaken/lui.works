import { Badge } from "@/components/ui/badge";
import { getStatusLabel, type TaskStatus } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const statusClasses: Record<TaskStatus, string> = {
  draft: "bg-slate-100 text-slate-700",
  internal_review: "bg-violet-100 text-violet-700",
  client_review: "bg-amber-100 text-amber-700",
  revision_requested: "bg-rose-100 text-rose-700",
  updated: "bg-cyan-100 text-cyan-700",
  approved: "bg-emerald-100 text-emerald-700",
  ready_to_publish: "bg-sky-100 text-sky-700",
  completed: "bg-slate-200 text-slate-700",
};

type StatusPillProps = {
  status: TaskStatus;
};

export function StatusPill({ status }: StatusPillProps) {
  return (
    <Badge
      className={cn("rounded-full border-0 px-3 py-1 text-[11px] font-semibold", statusClasses[status])}
    >
      {getStatusLabel(status)}
    </Badge>
  );
}
