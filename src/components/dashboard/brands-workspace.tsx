"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";

import { LayoutGrid, List, Plus, Search } from "lucide-react";

import { BrandCard } from "@/components/brands/brand-card";
import { BrandTable } from "@/components/brands/brand-table";
import { useTasks } from "@/components/providers/tasks-provider";
import { PageSection } from "@/components/shared/page-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { MockBrand } from "@/lib/mock-data";
import { canManageBrands } from "@/lib/permissions";
import { matchesSearch } from "@/lib/workspace";

const BrandFormDialog = dynamic(
  () => import("@/components/brands/brand-form-dialog").then((module) => module.BrandFormDialog),
  { ssr: false },
);

type ViewMode = "cards" | "table";

export function BrandsWorkspace() {
  const { session, brands, tasks, createBrand, updateBrand, archiveBrand } = useTasks();
  const [view, setView] = useState<ViewMode>("cards");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<MockBrand | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | MockBrand["status"]>("all");
  const [sectorFilter, setSectorFilter] = useState("all");
  const [managerFilter, setManagerFilter] = useState("all");
  const [platformFilter, setPlatformFilter] = useState("all");
  const canEditBrands = canManageBrands(session?.role);

  const assigneeOptions = useMemo(
    () => Array.from(new Set(tasks.map((task) => task.assignee))).sort(),
    [tasks],
  );

  const rows = useMemo(
    () =>
      brands.map((brand) => ({
        brand,
        totalTasks: tasks.filter((task) => task.brandId === brand.id).length,
        pendingApprovals: tasks.filter(
          (task) => task.brandId === brand.id && task.status === "client_review",
        ).length,
      })),
    [brands, tasks],
  );
  const sectorOptions = useMemo(() => Array.from(new Set(brands.map((brand) => brand.industry))).sort(), [brands]);
  const managerOptions = useMemo(
    () => Array.from(new Set(brands.map((brand) => brand.agencyManager))).sort(),
    [brands],
  );
  const platformOptions = useMemo(
    () => Array.from(new Set(brands.flatMap((brand) => brand.activeSocialPlatforms))).sort(),
    [brands],
  );
  const filteredRows = useMemo(
    () =>
      rows.filter(({ brand }) => {
        if (
          search &&
          ![brand.name, brand.summary, brand.agencyManager, brand.clientManagerName].some((value) =>
            matchesSearch(value, search),
          )
        ) {
          return false;
        }
        if (statusFilter !== "all" && brand.status !== statusFilter) return false;
        if (sectorFilter !== "all" && brand.industry !== sectorFilter) return false;
        if (managerFilter !== "all" && brand.agencyManager !== managerFilter) return false;
        if (platformFilter !== "all" && !brand.activeSocialPlatforms.includes(platformFilter as never))
          return false;
        return true;
      }),
    [managerFilter, platformFilter, rows, search, sectorFilter, statusFilter],
  );

  const handleCreate = async (values: {
    name: string;
    description: string;
    sector: string;
    logoUrl: string | null;
    clientManager: string[];
    clientContacts: MockBrand["clientContacts"];
    agencyManager: string;
    assignedTeamMembers: string[];
    activeSocialPlatforms: MockBrand["activeSocialPlatforms"];
    status: MockBrand["status"];
  }) => {
    if (editingBrand) {
      await updateBrand(editingBrand.id, values);
      setEditingBrand(null);
      return;
    }

    await createBrand(values);
  };

  const openCreate = () => {
    setEditingBrand(null);
    setDialogOpen(true);
  };

  const openEdit = (brand: MockBrand) => {
    setEditingBrand(brand);
    setDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <PageSection
            eyebrow="Marka Yönetimi"
            title="Portföydeki markaları yönetin"
            description="Yeni marka oluşturun, müşteri kişi listesini güncelleyin ve operasyon sahipliğini tek ekrandan yönetin."
          />

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-2xl border border-slate-200 bg-slate-50 p-1">
              <Button
                variant={view === "cards" ? "default" : "ghost"}
                className={view === "cards" ? "rounded-2xl bg-slate-950 hover:bg-slate-800" : "rounded-2xl"}
                onClick={() => setView("cards")}
              >
                <LayoutGrid className="size-4" />
                Kartlar
              </Button>
              <Button
                variant={view === "table" ? "default" : "ghost"}
                className={view === "table" ? "rounded-2xl bg-slate-950 hover:bg-slate-800" : "rounded-2xl"}
                onClick={() => setView("table")}
              >
                <List className="size-4" />
                Tablo
              </Button>
            </div>

            {canEditBrands ? (
              <Button className="h-11 rounded-2xl bg-slate-950 px-4 hover:bg-slate-800" onClick={openCreate}>
                <Plus className="size-4" />
                Marka Ekle
              </Button>
            ) : null}
          </div>
        </div>
      </section>

      <section className="grid gap-3 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[1.5fr_repeat(4,1fr)]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Marka, açıklama veya yönetici ara"
            className="h-11 rounded-2xl border-slate-200 bg-slate-50 pl-11"
          />
        </div>
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as typeof statusFilter)} className="h-11 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none">
          <option value="all">Tüm durumlar</option>
          <option value="active">Aktif</option>
          <option value="inactive">Pasif</option>
        </select>
        <select value={sectorFilter} onChange={(event) => setSectorFilter(event.target.value)} className="h-11 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none">
          <option value="all">Tüm sektörler</option>
          {sectorOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <select value={managerFilter} onChange={(event) => setManagerFilter(event.target.value)} className="h-11 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none">
          <option value="all">Tüm ajans sorumluları</option>
          {managerOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <select value={platformFilter} onChange={(event) => setPlatformFilter(event.target.value)} className="h-11 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none">
          <option value="all">Tüm platformlar</option>
          {platformOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </section>

      {view === "cards" ? (
        <section className="grid gap-4 xl:grid-cols-2">
          {filteredRows.map(({ brand, totalTasks, pendingApprovals }) => (
            <BrandCard
              key={brand.id}
              brand={brand}
              totalTasks={totalTasks}
              pendingApprovals={pendingApprovals}
              canManage={canEditBrands}
              onEdit={() => openEdit(brand)}
              onArchive={() => archiveBrand(brand.id)}
            />
          ))}
        </section>
      ) : (
        <BrandTable rows={filteredRows} canManage={canEditBrands} onEdit={openEdit} onArchive={archiveBrand} />
      )}

      {dialogOpen && canEditBrands ? (
        <BrandFormDialog
          key={editingBrand?.id ?? "new-brand"}
          open={dialogOpen}
          onOpenChange={(open) => {
            setDialogOpen(open);
            if (!open) {
              setEditingBrand(null);
            }
          }}
          brand={editingBrand}
          assigneeOptions={assigneeOptions}
          onSubmit={handleCreate}
        />
      ) : null}
    </div>
  );
}
