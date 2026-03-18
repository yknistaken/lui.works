"use client";

import { CalendarDays, Flag } from "lucide-react";

import { RequestStatusPill } from "@/components/requests/request-status-pill";
import { Card, CardContent } from "@/components/ui/card";
import type { MockBrand, MockRequest } from "@/lib/mock-data";

type CalendarRequestCardProps = {
  request: MockRequest;
  brand: MockBrand;
  compact?: boolean;
};

export function CalendarRequestCard({ request, brand, compact = false }: CalendarRequestCardProps) {
  return (
    <Card className="rounded-[22px] border-rose-200 bg-rose-50 shadow-sm">
      <CardContent className={compact ? "space-y-2 p-3" : "space-y-3 p-4"}>
        <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-rose-500">Talep | {brand.name}</div>
        <div className={compact ? "text-sm font-semibold text-slate-950" : "text-base font-semibold text-slate-950"}>
          {request.title}
        </div>
        {!compact ? <p className="text-sm leading-6 text-slate-600">{request.description}</p> : null}
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <div className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5" />{request.requestedPublishDate}</div>
          <div className="inline-flex items-center gap-1.5"><Flag className="size-3.5" />{request.priority}</div>
        </div>
        <RequestStatusPill status={request.status} />
      </CardContent>
    </Card>
  );
}
