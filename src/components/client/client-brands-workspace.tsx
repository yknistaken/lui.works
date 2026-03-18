"use client";

import { PageSection } from "@/components/shared/page-section";
import { Card, CardContent } from "@/components/ui/card";
import { useTasks } from "@/components/providers/tasks-provider";

type ClientBrandsWorkspaceProps = {
  brandIds: string[];
};

export function ClientBrandsWorkspace({ brandIds }: ClientBrandsWorkspaceProps) {
  const { tasks, brands } = useTasks();
  const visibleBrands = brands.filter((brand) => brandIds.includes(brand.id));
  const visibleTasks = tasks.filter((task) => brandIds.includes(task.brandId));

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
        <PageSection
          eyebrow="Markalarım"
          title="Müşteri panelinde görünen markalar"
          description="Bu sayfa role bazlı filtrelenmiş markaları ve bu markalara ait görev yoğunluğunu gösterir."
        />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {visibleBrands.map((brand) => {
          const brandTasks = visibleTasks.filter((task) => task.brandId === brand.id);

          return (
            <Card key={brand.id} className="rounded-[28px] border-slate-200 bg-white shadow-sm">
              <CardContent className="space-y-4 p-6">
                <div className={`rounded-[24px] bg-gradient-to-br ${brand.accent} p-5`}>
                  <div className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-500">
                    {brand.clientCompanyName}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-slate-950">{brand.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{brand.summary}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="text-sm text-slate-400">Görünen iş</div>
                    <div className="mt-1 text-2xl font-semibold text-slate-950">{brandTasks.length}</div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="text-sm text-slate-400">Onay bekleyen</div>
                    <div className="mt-1 text-2xl font-semibold text-slate-950">
                      {brandTasks.filter((task) => task.status === "client_review").length}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
