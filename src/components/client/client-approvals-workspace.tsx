"use client";

import { ApprovalCard } from "@/components/client/approval-card";
import { useApprovals } from "@/hooks/use-approvals";
import { EmptyStateCard } from "@/components/shared/empty-state-card";
import { PageSection } from "@/components/shared/page-section";

type ClientApprovalsWorkspaceProps = {
  brandIds: string[];
  actorName: string;
};

export function ClientApprovalsWorkspace({
  brandIds,
  actorName,
}: ClientApprovalsWorkspaceProps) {
  const { pendingApprovals } = useApprovals();
  const visibleTasks = pendingApprovals.filter((task) => brandIds.includes(task.brandId));

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
        <PageSection
          eyebrow="Onay Alanı"
          title="Müşteri karar paneli"
          description="Onayla ve revize iste aksiyonları gerçek ürün deneyimi gibi çalışır. Revize notu zorunludur ve aksiyon sonrası liste anında güncellenir."
        />
      </section>

      <section className="space-y-6">
        {visibleTasks.length ? (
          visibleTasks.map((task) => (
            <ApprovalCard key={task.id} task={task} actorName={actorName} />
          ))
        ) : (
          <EmptyStateCard
            title="Bekleyen onay kalmadı"
            description="Tüm müşteri onayı görevleri sonuçlandığı için bu liste şu an boş görünüyor."
            actionLabel="Yeni onaylar geldikçe burada görünecek"
          />
        )}
      </section>
    </div>
  );
}
