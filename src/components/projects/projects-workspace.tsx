"use client";

import { useMemo, useState } from "react";

import { Search } from "lucide-react";

import { TasksTable } from "@/components/projects/tasks-table";
import { PageSection } from "@/components/shared/page-section";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useTasks } from "@/components/providers/tasks-provider";
import { matchesSearch } from "@/lib/workspace";

export function ProjectsWorkspace() {
  const { tasks } = useTasks();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");

  const projectSummaries = useMemo(() => {
    const grouped = new Map<string, (typeof tasks)[number][]>();

    tasks.forEach((task) => {
      const list = grouped.get(task.projectId) ?? [];
      list.push(task);
      grouped.set(task.projectId, list);
    });

    return Array.from(grouped.values()).map((projectTasks) => {
      const sample = projectTasks[0];
      return {
        id: sample.projectId,
        name: sample.project.name,
        code: sample.project.code,
        summary: sample.project.summary,
        brandAccent: sample.brand.accent,
        taskCount: projectTasks.length,
        waitingApproval: projectTasks.filter((item) => item.status === "client_review").length,
      };
    });
  }, [tasks]);
  const assignees = useMemo(() => Array.from(new Set(tasks.map((task) => task.assignee))).sort(), [tasks]);
  const platforms = useMemo(() => Array.from(new Set(tasks.map((task) => task.platform))).sort(), [tasks]);
  const filteredTasks = useMemo(
    () =>
      tasks.filter((task) => {
        if (
          search &&
          ![task.title, task.brand.name, task.project.name, task.contentType].some((value) =>
            matchesSearch(value, search),
          )
        ) {
          return false;
        }
        if (statusFilter !== "all" && task.status !== statusFilter) return false;
        if (platformFilter !== "all" && task.platform !== platformFilter) return false;
        if (assigneeFilter !== "all" && task.assignee !== assigneeFilter) return false;
        return true;
      }),
    [assigneeFilter, platformFilter, search, statusFilter, tasks],
  );

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
        <PageSection
          eyebrow="Projects / Jobs"
          title="Tum is akisi tek listede"
          description="Bu sayfa provider state'i uzerinden calisir. Bir task onaylandiginda veya revize istendiginde tablo satirlari aninda guncellenir."
        />
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {projectSummaries.map((project) => (
          <Card key={project.id} className="rounded-[28px] border-slate-200 bg-white shadow-sm">
            <CardContent className="space-y-4 p-6">
              <div className={`rounded-[22px] bg-gradient-to-br ${project.brandAccent} p-4`}>
                <div className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-500">
                  {project.code}
                </div>
                <div className="mt-2 text-lg font-semibold text-slate-950">{project.name}</div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{project.summary}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="text-slate-400">Toplam is</div>
                  <div className="mt-1 text-xl font-semibold text-slate-950">{project.taskCount}</div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="text-slate-400">Onay bekleyen</div>
                  <div className="mt-1 text-xl font-semibold text-slate-950">{project.waitingApproval}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-3 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[1.8fr_repeat(3,1fr)]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Task, marka, proje veya content type ara"
            className="h-11 rounded-2xl border-slate-200 bg-slate-50 pl-11"
          />
        </div>
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="h-11 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none">
          <option value="all">Tum statusler</option>
          {Array.from(new Set(tasks.map((task) => task.status))).map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <select value={platformFilter} onChange={(event) => setPlatformFilter(event.target.value)} className="h-11 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none">
          <option value="all">Tum platformlar</option>
          {platforms.map((platform) => (
            <option key={platform} value={platform}>
              {platform}
            </option>
          ))}
        </select>
        <select value={assigneeFilter} onChange={(event) => setAssigneeFilter(event.target.value)} className="h-11 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none">
          <option value="all">Tum sorumlular</option>
          {assignees.map((assignee) => (
            <option key={assignee} value={assignee}>
              {assignee}
            </option>
          ))}
        </select>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-950">Is listesi</h3>
          <p className="mt-1 text-sm text-slate-500">
            Durum, versiyon ve yorum aksiyonlari ayni state kaynagindan beslendigi icin detay ekraninda yapilan degisiklikler burada da gorunur.
          </p>
        </div>
        <TasksTable tasks={filteredTasks} />
      </section>
    </div>
  );
}
