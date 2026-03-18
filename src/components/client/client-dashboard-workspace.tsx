"use client";

import { QueueCard } from "@/components/dashboard/queue-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { PageSection } from "@/components/shared/page-section";
import { useTasks } from "@/components/providers/tasks-provider";
import { getRecentActivities, getTodayScheduledTasks } from "@/lib/workspace";

type ClientDashboardWorkspaceProps = {
  brandIds: string[];
};

export function ClientDashboardWorkspace({ brandIds }: ClientDashboardWorkspaceProps) {
  const { tasks, getTaskActivity } = useTasks();
  const visibleTasks = tasks.filter((task) => brandIds.includes(task.brandId));
  const pendingApprovals = visibleTasks.filter((item) => item.status === "client_review");
  const revisions = visibleTasks.filter((item) => item.status === "revision_requested");
  const approved = visibleTasks.filter((item) => item.status === "approved" || item.status === "ready_to_publish");
  const todayScheduled = getTodayScheduledTasks(visibleTasks);
  const recentDecisions = getRecentActivities(visibleTasks, getTaskActivity).filter(
    (item) => item.kind === "approval",
  );

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
        <PageSection
          eyebrow="Müşteri Paneli"
          title="Size açık olan işler ve onay akışları"
          description="Sadece markanıza ait işler, planlar ve karar geçmişi burada görünür."
        />
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <StatCard label="Markaya Ait İşler" value={String(visibleTasks.length)} change="Görünen kayıt" />
        <StatCard label="Bekleyen Onay" value={String(pendingApprovals.length)} change="Sizden aksiyon" />
        <StatCard label="Yaklaşan Yayınlar" value={String(todayScheduled.length)} change="Bugün planlı" />
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <QueueCard
          title="Onay bekleyen işler"
          items={pendingApprovals.map((task) => ({
            title: task.title,
            meta: `${task.project.name} | ${task.currentVersion.label}`,
            status: task.updatedAt,
          }))}
        />
        <QueueCard
          title="Revize geçmişi"
          items={revisions.map((task) => ({
            title: task.title,
            meta: `${task.brand.name} | ${task.currentVersion.changeSummary}`,
            status: "Revize",
          }))}
        />
        <QueueCard
          title="Son kararlar"
          items={recentDecisions.map((item) => ({
            title: item.title,
            meta: `${item.brandName} | ${item.taskTitle}`,
            status: item.createdAt,
          }))}
        />
        <QueueCard
          title="Yaklaşan yayınlar"
          items={approved.map((task) => ({
            title: task.title,
            meta: `${task.platform} | ${task.scheduledDate} ${task.scheduledTime}`,
            status: task.currentVersion.label,
          }))}
        />
      </section>
    </div>
  );
}
