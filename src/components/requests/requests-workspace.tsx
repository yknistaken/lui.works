"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { RequestCard } from "@/components/requests/request-card";
import { PageSection } from "@/components/shared/page-section";
import { Input } from "@/components/ui/input";
import { useTasks } from "@/components/providers/tasks-provider";
import { matchesSearch } from "@/lib/workspace";

type RequestsWorkspaceProps = {
  mode: "agency" | "client";
  brandIds?: string[];
};

export function RequestsWorkspace({ mode, brandIds }: RequestsWorkspaceProps) {
  const router = useRouter();
  const { session, brands, requests, updateRequestStatus, convertRequestToTask } = useTasks();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const visibleRequests = useMemo(() => {
    const byRole =
      mode === "client" && brandIds?.length
        ? requests.filter((request) => brandIds.includes(request.brandId))
        : requests;

    return byRole.filter((request) => {
      if (
        search &&
        ![request.title, request.description, request.requesterName].some((value) =>
          matchesSearch(value, search),
        )
      ) {
        return false;
      }

      if (statusFilter !== "all" && request.status !== statusFilter) {
        return false;
      }

      return true;
    });
  }, [brandIds, mode, requests, search, statusFilter]);

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
        <PageSection
          eyebrow="Talep Modülü"
          title={mode === "agency" ? "Müşteri taleplerini yönetin" : "Yeni taleplerinizi takip edin"}
          description={mode === "agency" ? "Ajans ekibi gelen talepleri kabul eder, reddeder veya göreve dönüştürür." : "Sadece kendi markanıza ait talepler burada görünür."}
        />
      </section>
      <section className="grid gap-3 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-[1.5fr_1fr]">
        <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Talep ara" className="h-11 rounded-2xl border-slate-200 bg-slate-50" />
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="h-11 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none">
          <option value="all">Tüm Durumlar</option>
          <option value="new_request">Yeni Talep</option>
          <option value="in_review">İnceleniyor</option>
          <option value="accepted">Kabul Edildi</option>
          <option value="planned">Planlandı</option>
          <option value="rejected">Reddedildi</option>
          <option value="completed">Tamamlandı</option>
        </select>
      </section>
      <section className="space-y-4">
        {visibleRequests.map((request) => {
          const brand = brands.find((item) => item.id === request.brandId) ?? brands[0];
          return (
            <RequestCard
              key={request.id}
              request={request}
              brand={brand}
              mode={mode}
              onAccept={async () => {
                await updateRequestStatus(request.id, "accepted", session?.name ?? "Ajans Ekibi");
              }}
              onReject={async () => {
                await updateRequestStatus(request.id, "rejected", session?.name ?? "Ajans Ekibi");
              }}
              onConvert={async () => {
                const taskId = await convertRequestToTask(request.id, session?.name ?? "Ajans Ekibi");
                if (taskId) {
                  router.push(`/projects/${taskId}`);
                }
              }}
            />
          );
        })}
      </section>
    </div>
  );
}
