"use client";

import { useApprovals } from "@/hooks/use-approvals";
import { PageSection } from "@/components/shared/page-section";
import { TasksTable } from "@/components/projects/tasks-table";

export function ApprovalsWorkspace() {
  const { pendingApprovals } = useApprovals();

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
        <PageSection
          eyebrow="Onay Merkezi"
          title="Müşteri kararı bekleyen tüm işler"
          description="Bu ekran, müşteri onayı bekleyen görevleri listeler. Onay aksiyonları sonrasında liste anında güncellenir."
        />
      </section>
      <TasksTable tasks={pendingApprovals} />
    </div>
  );
}
