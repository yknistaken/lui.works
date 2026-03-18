"use client";

import Link from "next/link";

import { Clock3, UserRound } from "lucide-react";

import { MediaPreview } from "@/components/shared/media-preview";
import { StatusPill } from "@/components/shared/status-pill";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { TaskDetail } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const platformClasses: Record<TaskDetail["platform"], string> = {
  Instagram: "bg-pink-100 text-pink-700",
  Facebook: "bg-blue-100 text-blue-700",
  TikTok: "bg-slate-900 text-white",
  LinkedIn: "bg-sky-100 text-sky-700",
  YouTube: "bg-rose-100 text-rose-700",
};

type CalendarTaskCardProps = {
  task: TaskDetail;
  compact?: boolean;
};

export function CalendarTaskCard({ task, compact = false }: CalendarTaskCardProps) {
  return (
    <Link href={`/projects/${task.id}`} className="block">
      <Card className="rounded-[22px] border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
        <CardContent className={cn("space-y-3 p-4", compact && "p-3")}>
          <MediaPreview
            thumbnailUrl={task.thumbnailUrl}
            previewUrl={task.previewUrl}
            originalFileUrl={task.originalFileUrl}
            mediaType={task.mediaType}
            alt={`${task.title} önizlemesi`}
            aspectClassName={compact ? "aspect-[16/10]" : "aspect-[4/3]"}
          />

          <div className="flex flex-wrap items-center gap-2">
            <Badge className={cn("rounded-full border-0 px-2.5 py-1 text-[11px] font-semibold", platformClasses[task.platform])}>
              {task.platform}
            </Badge>
            <Badge className="rounded-full border-0 bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
              {task.contentType}
            </Badge>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-medium tracking-[0.16em] uppercase text-slate-400">
              {task.brand.name}
            </div>
            <h3 className={cn("font-semibold text-slate-950", compact ? "text-sm" : "text-base")}>
              {task.title}
            </h3>
          </div>

          {!compact ? <p className="text-sm leading-6 text-slate-500">{task.brief}</p> : null}

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <Clock3 className="size-3.5" />
              {task.scheduledTime}
            </div>
            <div className="flex items-center gap-1.5">
              <UserRound className="size-3.5" />
              {task.assignee}
            </div>
          </div>

          <StatusPill status={task.status} />
        </CardContent>
      </Card>
    </Link>
  );
}
