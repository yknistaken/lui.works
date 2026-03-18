import { Clock3 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type ActivityItem } from "@/lib/mock-data";

type ActivityTimelineProps = {
  items: ActivityItem[];
};

export function ActivityTimeline({ items }: ActivityTimelineProps) {
  return (
    <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
      <CardHeader className="p-6 pb-2">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold text-slate-950">
          <Clock3 className="size-5 text-slate-400" />
          Aktivite gecmisi
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 p-6 pt-2">
        {items.length ? (
          items.map((item) => (
            <div key={item.id} className="relative pl-6">
              <div className="absolute top-1.5 left-0 size-2.5 rounded-full bg-slate-900" />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-medium text-slate-950">{item.title}</h4>
                  <span className="text-xs text-slate-400">{item.createdAt}</span>
                </div>
                <p className="text-sm leading-6 text-slate-500">{item.detail}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
            Henuz aktivite kaydi bulunmuyor.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
