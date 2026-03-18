import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type EmptyStateCardProps = {
  title: string;
  description: string;
  actionLabel: string;
};

export function EmptyStateCard({
  title,
  description,
  actionLabel,
}: EmptyStateCardProps) {
  return (
    <Card className="rounded-[28px] border-dashed border-slate-300 bg-white/70 shadow-sm backdrop-blur-sm">
      <CardContent className="flex min-h-72 flex-col justify-between p-8">
        <div className="space-y-3">
          <div className="inline-flex w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold tracking-[0.18em] uppercase text-slate-500">
            Placeholder
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold tracking-tight text-slate-950">{title}</h3>
            <p className="max-w-xl text-sm leading-6 text-slate-500">{description}</p>
          </div>
        </div>

        <Button
          variant="outline"
          className="mt-8 w-fit rounded-2xl border-slate-200 bg-white px-5 text-slate-700 hover:bg-slate-50"
        >
          {actionLabel}
          <ArrowRight className="size-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
