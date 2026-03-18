"use client";

import Link from "next/link";
import { useState } from "react";

import { BrandDetailHeader } from "@/components/brands/brand-detail-header";
import { BrandPlatformSection } from "@/components/brands/brand-platform-section";
import { BrandTeamSection } from "@/components/brands/brand-team-section";
import { CalendarTaskCard } from "@/components/calendar/calendar-task-card";
import { useTasks } from "@/components/providers/tasks-provider";
import { StatusPill } from "@/components/shared/status-pill";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { canCreateContent, canManageBrands } from "@/lib/permissions";
import { cn } from "@/lib/utils";

type BrandDetailTab = "overview" | "tasks" | "calendar" | "activity";

type BrandDetailWorkspaceProps = {
  brandId: string;
};

export function BrandDetailWorkspace({ brandId }: BrandDetailWorkspaceProps) {
  const { session, getBrandById, tasks, getTaskActivity, archiveBrand } = useTasks();
  const [activeTab, setActiveTab] = useState<BrandDetailTab>("overview");
  const brand = getBrandById(brandId);

  if (!brand) {
    return (
      <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
        <CardContent className="p-8 text-sm text-slate-500">
          Marka bulunamadı veya arşivlenmiş olabilir.
        </CardContent>
      </Card>
    );
  }

  const brandTasks = tasks.filter((task) => task.brandId === brand.id);
  const pendingApprovals = brandTasks.filter((task) => task.status === "client_review").length;
  const canManage = canManageBrands(session?.role);
  const canAddContent = canCreateContent(session?.role) && brand.status === "active";
  const recentApprovalActivity = brandTasks
    .flatMap((task) =>
      getTaskActivity(task.id)
        .filter((activity) => activity.kind === "approval")
        .map((activity) => ({ ...activity, taskTitle: task.title })),
    )
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <BrandDetailHeader
        brand={brand}
        totalTasks={brandTasks.length}
        pendingApprovals={pendingApprovals}
      />

      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="inline-flex flex-wrap rounded-2xl border border-slate-200 bg-slate-50 p-1">
            {[
              { value: "overview", label: "Genel Bakış" },
              { value: "tasks", label: "Görevler" },
              { value: "calendar", label: "Takvim" },
              { value: "activity", label: "Aktivite" },
            ].map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value as BrandDetailTab)}
                className={cn(
                  "rounded-2xl px-4 py-2 text-sm font-medium transition",
                  activeTab === tab.value ? "bg-white text-slate-950 shadow-sm" : "text-slate-500 hover:text-slate-950",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/brands"
              className={cn(buttonVariants({ variant: "outline" }), "rounded-2xl border-slate-200 bg-white")}
            >
              Markayı düzenle
            </Link>
            <Link
              href="/calendar"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "rounded-2xl border-slate-200 bg-white",
                !canAddContent && "pointer-events-none opacity-50",
              )}
            >
              İçerik ekle
            </Link>
            <Link
              href="/calendar"
              className={cn(buttonVariants({ variant: "outline" }), "rounded-2xl border-slate-200 bg-white")}
            >
              Takvimi gör
            </Link>
            {canManage ? (
              <Button
                variant="ghost"
                className="rounded-2xl text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                onClick={async () => {
                  if (!window.confirm("Bu markayı pasife almak istediğinize emin misiniz?")) {
                    return;
                  }

                  await archiveBrand(brand.id);
                }}
              >
                Markayı arşivle
              </Button>
            ) : null}
          </div>
        </div>
      </section>

      {activeTab === "overview" ? (
        <>
          <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <BrandTeamSection brand={brand} />
            <BrandPlatformSection brand={brand} />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="text-sm text-slate-400">Sektör</div>
                <div className="mt-2 text-lg font-semibold text-slate-950">{brand.sector}</div>
              </CardContent>
            </Card>
            <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="text-sm text-slate-400">Ajans sorumlusu</div>
                <div className="mt-2 text-lg font-semibold text-slate-950">{brand.agencyManager}</div>
              </CardContent>
            </Card>
            <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="text-sm text-slate-400">Aktif platform</div>
                <div className="mt-2 text-lg font-semibold text-slate-950">{brand.activeSocialPlatforms.length}</div>
              </CardContent>
            </Card>
          </div>
        </>
      ) : null}

      {activeTab === "tasks" ? (
        <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
          <CardContent className="space-y-5 p-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">Markaya ait görev listesi</h2>
              <p className="mt-1 text-sm text-slate-500">Bu marka için tüm operasyon ve onay kalemleri.</p>
            </div>

            <div className="space-y-3">
              {brandTasks.map((task) => (
                <Link key={task.id} href={`/projects/${task.id}`} className="block rounded-[24px] border border-slate-200 bg-slate-50 p-4 transition hover:border-slate-300 hover:bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-slate-950">{task.title}</div>
                      <div className="mt-1 text-sm text-slate-500">
                        {task.platform} | {task.contentType} | {task.scheduledDate} {task.scheduledTime} | {task.assignee}
                      </div>
                    </div>
                    <StatusPill status={task.status} />
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : null}

      {activeTab === "calendar" ? (
        <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
          <CardContent className="space-y-5 p-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">Takvim öğeleri</h2>
              <p className="mt-1 text-sm text-slate-500">Planlanan içeriklerin takvim kartları.</p>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              {brandTasks.map((task) => (
                <CalendarTaskCard key={task.id} task={task} compact />
              ))}
            </div>
          </CardContent>
        </Card>
      ) : null}

      {activeTab === "activity" ? (
        <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
          <CardContent className="space-y-5 p-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">Aktivite</h2>
              <p className="mt-1 text-sm text-slate-500">Onay kararları, revize talepleri ve yorum hareketleri.</p>
            </div>

            <div className="space-y-3">
              {recentApprovalActivity.length ? (
                recentApprovalActivity.map((activity) => (
                  <div key={activity.id} className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                    <div className="font-medium text-slate-950">{activity.title}</div>
                    <div className="mt-1 text-sm text-slate-500">{activity.taskTitle}</div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{activity.detail}</p>
                    <div className="mt-2 text-xs tracking-[0.16em] uppercase text-slate-400">{activity.createdAt}</div>
                  </div>
                ))
              ) : (
                <div className="rounded-[22px] border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
                  Henüz onay hareketi yok.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
