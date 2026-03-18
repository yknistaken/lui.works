import Link from "next/link";

import { ChevronRight, Layers3 } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { type TaskDetail } from "@/lib/mock-data";

import { StatusPill } from "../shared/status-pill";

type TasksTableProps = {
  tasks: TaskDetail[];
};

export function TasksTable({ tasks }: TasksTableProps) {
  return (
    <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
      <CardContent className="p-0">
        <div className="hidden grid-cols-[1.8fr_1fr_0.9fr_0.9fr_0.8fr_40px] gap-4 border-b border-slate-200 px-6 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-slate-400 md:grid">
          <div>Is</div>
          <div>Marka</div>
          <div>Durum</div>
          <div>Son guncelleme</div>
          <div>Versiyon</div>
          <div />
        </div>

        {tasks.length ? (
          <div className="divide-y divide-slate-200">
            {tasks.map((task) => (
              <Link
                key={task.id}
                href={`/projects/${task.id}`}
                className="grid gap-4 px-6 py-5 transition hover:bg-slate-50 md:grid-cols-[1.8fr_1fr_0.9fr_0.9fr_0.8fr_40px] md:items-center"
              >
                <div className="space-y-2">
                  <div className="font-semibold text-slate-950">{task.title}</div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <span>{task.project.name}</span>
                    <span className="text-slate-300">|</span>
                    <span>{task.contentType}</span>
                  </div>
                </div>

                <div className="text-sm text-slate-600">{task.brand.name}</div>
                <div>
                  <StatusPill status={task.status} />
                </div>
                <div className="text-sm text-slate-600">{task.updatedAt}</div>
                <div className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Layers3 className="size-4 text-slate-400" />
                  {task.versionCount} versiyon
                </div>
                <div className="flex justify-end">
                  <ChevronRight className="size-4 text-slate-400" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="px-6 py-12 text-center text-sm text-slate-500">
            Secili filtrelere uyan task bulunamadi.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
