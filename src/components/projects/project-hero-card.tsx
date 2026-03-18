import { CalendarDays, FolderKanban, MonitorPlay, UserRound } from "lucide-react";

import { MediaPreview } from "@/components/shared/media-preview";
import { Card, CardContent } from "@/components/ui/card";
import { type MockTaskVersion, type TaskDetail } from "@/lib/mock-data";

import { StatusPill } from "../shared/status-pill";

type ProjectHeroCardProps = {
  task: TaskDetail;
  activeVersion: MockTaskVersion;
};

export function ProjectHeroCard({ task, activeVersion }: ProjectHeroCardProps) {
  return (
    <Card className="overflow-hidden rounded-[30px] border-slate-200 bg-white shadow-sm">
      <CardContent className="grid gap-6 p-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <div className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold tracking-[0.18em] uppercase text-slate-500">
            {task.brand.name}
          </div>
          <div className="space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">{task.title}</h2>
            <p className="max-w-2xl text-sm leading-6 text-slate-500">
              {activeVersion.previewSummary}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <StatusPill status={task.status} />
            <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {task.platform}
            </div>
            <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {task.contentType}
            </div>
            <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {activeVersion.label}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="mb-2 text-xs font-medium tracking-[0.18em] uppercase text-slate-400">
                Proje
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                <FolderKanban className="size-4 text-slate-400" />
                {task.project.name}
              </div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="mb-2 text-xs font-medium tracking-[0.18em] uppercase text-slate-400">
                Sorumlu
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                <UserRound className="size-4 text-slate-400" />
                {task.assignee}
              </div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="mb-2 text-xs font-medium tracking-[0.18em] uppercase text-slate-400">
                Planlama
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                <CalendarDays className="size-4 text-slate-400" />
                {task.scheduledDate} {task.scheduledTime}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[28px] bg-[linear-gradient(145deg,#0f172a,#1e3a8a_58%,#38bdf8)] p-5 text-white shadow-inner">
          <div className="flex h-full min-h-72 flex-col justify-between rounded-[24px] border border-white/10 bg-white/6 p-5">
            <div className="space-y-2">
              <div className="text-xs font-medium tracking-[0.2em] uppercase text-white/60">
                İçerik Önizleme
              </div>
              <div className="text-2xl font-semibold">{task.previewType}</div>
              <div className="text-sm text-white/72">{task.previewLabel}</div>
            </div>

            <div className="grid gap-4">
              <MediaPreview
                thumbnailUrl={activeVersion.thumbnailUrl ?? task.thumbnailUrl}
                previewUrl={activeVersion.previewUrl ?? task.previewUrl}
                originalFileUrl={activeVersion.originalFileUrl ?? task.originalFileUrl}
                mediaType={activeVersion.mediaType ?? task.mediaType}
                alt={`${task.title} medya önizlemesi`}
                className="border-white/10 bg-white/8"
                aspectClassName="aspect-[16/10]"
              />
              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                <div className="text-sm text-white/72">Güncel versiyon notu</div>
                <div className="mt-2 text-base font-medium">{activeVersion.title}</div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[task.previewLabel, task.previewType, "Caption"].map((item, index) => (
                  <div
                    key={`${item}-${index}`}
                    className="rounded-2xl border border-white/10 bg-white/10 px-3 py-5 text-center text-xs font-medium tracking-[0.14em] uppercase text-white/68"
                  >
                    {item}
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-sm text-white/72">
                  <MonitorPlay className="size-4" />
                  Caption / brief
                </div>
                <div className="mt-2 text-sm leading-6 text-white/84">{task.caption}</div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
