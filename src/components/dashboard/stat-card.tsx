import { ArrowUpRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

type StatCardProps = {
  label: string;
  value: string;
  change: string;
};

export function StatCard({ label, value, change }: StatCardProps) {
  return (
    <Card className="rounded-[26px] border-slate-200 bg-white shadow-sm">
      <CardContent className="space-y-4 p-6">
        <div className="text-sm font-medium text-slate-500">{label}</div>
        <div className="flex items-end justify-between gap-4">
          <div className="text-3xl font-semibold tracking-tight text-slate-950">{value}</div>
          <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            <ArrowUpRight className="size-3.5" />
            {change}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
