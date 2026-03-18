"use client";

import Link from "next/link";
import { useMemo } from "react";

import { ArrowUpRight, CalendarDays, Clock3, Layers3, Plus, RotateCcw, ShieldPlus } from "lucide-react";

import { useApprovals } from "@/hooks/use-approvals";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageSection } from "@/components/shared/page-section";
import { QueueCard } from "@/components/dashboard/queue-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { StatusPill } from "@/components/shared/status-pill";
import { canManageBrands } from "@/lib/permissions";
import { getOperationalMetrics, getRecentActivities, getTodayScheduledTasks } from "@/lib/workspace";

export function DashboardWorkspace() {
  const { session, tasks, brands, pendingApprovals, revisionRequests, getTaskActivity } = useApprovals();
  const stats = useMemo(() => getOperationalMetrics(tasks, brands), [tasks, brands]);
  const activities = useMemo(() => getRecentActivities(tasks, getTaskActivity), [tasks, getTaskActivity]);
  const todayScheduled = useMemo(() => getTodayScheduledTasks(tasks), [tasks]);

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
        <PageSection
          eyebrow="Kontrol Paneli"
          title="Operasyon ve müşteri onay paneli"
          description="Görev listesi, içerik planı ve onay bekleyen işler tek ekranda toplanır. Durum değişimleri panele anında yansır."
        />
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Toplam Marka" value={String(stats.totalBrands)} change="Portföy genelinde" />
        <StatCard label="Aktif İş" value={String(stats.activeTasks)} change="Açık operasyon" />
        <StatCard label="Onay Bekleyen" value={String(stats.waitingApproval)} change="Müşteri sırasında" />
        <StatCard label="Bugün Planlanan" value={String(stats.todayScheduled)} change="Günlük takvim" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
            <CardContent className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-4">
              <Link
                href="/calendar"
                className="rounded-[24px] border border-slate-200 bg-slate-50 p-5 transition hover:border-slate-300 hover:bg-white"
              >
                <CalendarDays className="size-5 text-slate-900" />
                <div className="mt-4 text-base font-semibold text-slate-950">Takvime git</div>
                <div className="mt-1 text-sm leading-6 text-slate-500">Planlanan içerikleri ay, hafta ve liste bazında yönetin.</div>
              </Link>
              <Link
                href="/approvals"
                className="rounded-[24px] border border-slate-200 bg-slate-50 p-5 transition hover:border-slate-300 hover:bg-white"
              >
                <ShieldPlus className="size-5 text-slate-900" />
                <div className="mt-4 text-base font-semibold text-slate-950">Onayları gör</div>
                <div className="mt-1 text-sm leading-6 text-slate-500">Müşteri kararı bekleyen tüm içerikleri tek listede inceleyin.</div>
              </Link>
              <Link
                href="/calendar"
                className="rounded-[24px] border border-slate-200 bg-slate-50 p-5 transition hover:border-slate-300 hover:bg-white"
              >
                <Plus className="size-5 text-slate-900" />
                <div className="mt-4 text-base font-semibold text-slate-950">İçerik ekle</div>
                <div className="mt-1 text-sm leading-6 text-slate-500">Takvim üzerinden yeni görev oluşturup onaya gönderebilirsiniz.</div>
              </Link>
              {canManageBrands(session?.role) ? (
                <Link
                  href="/brands"
                  className="rounded-[24px] border border-slate-200 bg-slate-50 p-5 transition hover:border-slate-300 hover:bg-white"
                >
                  <ArrowUpRight className="size-5 text-slate-900" />
                  <div className="mt-4 text-base font-semibold text-slate-950">Marka ekle</div>
                  <div className="mt-1 text-sm leading-6 text-slate-500">Marka yönetimi ekranından yeni müşteri hesabını oluşturun.</div>
                </Link>
              ) : null}
            </CardContent>
          </Card>

          <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
            <CardContent className="space-y-5 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-950">Onay bekleyen işler</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Müşteri aksiyonu bekleyen görevler durum değiştikçe burada anında güncellenir.
                  </p>
                </div>
                <Link
                  href="/approvals"
                  className={buttonVariants({
                    variant: "outline",
                    className: "rounded-2xl border-slate-200 bg-white",
                  })}
                >
                  Tüm onaylar
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>

              <div className="space-y-3">
                {pendingApprovals.map((task) => (
                  <Link
                    key={task.id}
                    href={`/projects/${task.id}`}
                    className="flex flex-col gap-4 rounded-[24px] border border-slate-200 bg-slate-50 p-5 transition hover:border-slate-300 hover:bg-white"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h4 className="font-semibold text-slate-950">{task.title}</h4>
                        <p className="mt-1 text-sm text-slate-500">
                          {task.brand.name} | {task.project.name}
                        </p>
                      </div>
                      <StatusPill status={task.status} />
                    </div>
                    <div className="grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
                      <div className="flex items-center gap-2">
                        <Layers3 className="size-4 text-slate-400" />
                        {task.currentVersion.label}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock3 className="size-4 text-slate-400" />
                        {task.updatedAt}
                      </div>
                      <div className="truncate">{task.currentVersion.changeSummary}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          <QueueCard
            title="Revize kuyruğu"
            items={revisionRequests.map((task) => ({
              title: task.title,
              meta: `${task.brand.name} | ${task.updatedAt}`,
              status: task.currentVersion.label,
            }))}
          />

          <QueueCard
            title="Bugün planlanan içerikler"
            items={todayScheduled.map((task) => ({
              title: task.title,
              meta: `${task.brand.name} | ${task.scheduledTime} | ${task.assignee}`,
              status: task.platform,
            }))}
          />
        </div>

        <QueueCard
          title="Son aktiviteler"
          items={activities.map((activity) => ({
            title: activity.title,
            meta: `${activity.brandName} | ${activity.taskTitle} | ${activity.createdAt}`,
            status:
              activity.kind === "approval"
                ? "Karar"
                : activity.kind === "comment"
                  ? "Yorum"
                  : "Versiyon",
          }))}
        />
      </section>

      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white">
            <RotateCcw className="size-5" />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-slate-950">Bu panel ne yapıyor?</h3>
            <p className="text-sm leading-6 text-slate-500">
              Operasyon, yayın planı ve müşteri kararlarını tek bakışta izleyebilmeniz için önemli akışları bir araya getirir.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
