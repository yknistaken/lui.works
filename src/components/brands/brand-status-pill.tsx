import { Badge } from "@/components/ui/badge";
import type { BrandStatus } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const statusClasses: Record<BrandStatus, string> = {
  active: "bg-emerald-100 text-emerald-700",
  inactive: "bg-slate-200 text-slate-700",
};

const statusLabels: Record<BrandStatus, string> = {
  active: "Aktif",
  inactive: "Pasif",
};

type BrandStatusPillProps = {
  status: BrandStatus;
};

export function BrandStatusPill({ status }: BrandStatusPillProps) {
  return (
    <Badge className={cn("rounded-full border-0 px-3 py-1 text-[11px] font-semibold", statusClasses[status])}>
      {statusLabels[status]}
    </Badge>
  );
}
