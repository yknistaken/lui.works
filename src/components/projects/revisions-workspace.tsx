"use client";

import { useApprovals } from "@/hooks/use-approvals";
import { PageSection } from "@/components/shared/page-section";
import { TasksTable } from "@/components/projects/tasks-table";

export function RevisionsWorkspace() {
  const { revisionRequests } = useApprovals();

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
        <PageSection
          eyebrow="Revizeler"
          title="Revize istenen işler"
          description="Müşteri onayından revizeye düşen görevler burada toplanır. Yeni versiyon hazırlandığında detay ekranından tekrar müşteri onayına gönderilir."
        />
      </section>
      <TasksTable tasks={revisionRequests} />
    </div>
  );
}
