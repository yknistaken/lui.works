"use client";

import { ChevronLeft, ChevronRight, LayoutGrid, List, Rows3 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { TaskDetail } from "@/lib/mock-data";

type CalendarView = "month" | "week" | "list";

type CalendarToolbarProps = {
  view: CalendarView;
  title: string;
  search: string;
  brandFilter: string;
  platformFilter: string;
  statusFilter: string;
  assigneeFilter: string;
  brandOptions: string[];
  platformOptions: TaskDetail["platform"][];
  assigneeOptions: string[];
  onViewChange: (view: CalendarView) => void;
  onSearchChange: (value: string) => void;
  onBrandFilterChange: (value: string) => void;
  onPlatformFilterChange: (value: string) => void;
  onStatusFilterChange: (value: string) => void;
  onAssigneeFilterChange: (value: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onCreate?: () => void;
  showCreateButton?: boolean;
  viewOptions?: readonly {
    value: CalendarView;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
};

const viewOptions = [
  { value: "month", label: "Ay", icon: LayoutGrid },
  { value: "week", label: "Hafta", icon: Rows3 },
  { value: "list", label: "Liste", icon: List },
] as const;

export function CalendarToolbar({
  view,
  title,
  search,
  brandFilter,
  platformFilter,
  statusFilter,
  assigneeFilter,
  brandOptions,
  platformOptions,
  assigneeOptions,
  onViewChange,
  onSearchChange,
  onBrandFilterChange,
  onPlatformFilterChange,
  onStatusFilterChange,
  onAssigneeFilterChange,
  onPrev,
  onNext,
  onToday,
  onCreate,
  showCreateButton = true,
  viewOptions: incomingViewOptions,
}: CalendarToolbarProps) {
  const activeViewOptions = incomingViewOptions ?? viewOptions;

  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="space-y-2">
            <div className="text-xs font-medium tracking-[0.2em] uppercase text-slate-400">
              İçerik Takvimi
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">{title}</h2>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 p-1">
              {activeViewOptions.map((option) => {
                const Icon = option.icon;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => onViewChange(option.value)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition",
                      view === option.value ? "bg-white text-slate-950 shadow-sm" : "text-slate-500 hover:text-slate-950",
                    )}
                  >
                    <Icon className="size-4" />
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" className="rounded-2xl border-slate-200 bg-white" onClick={onToday}>
                Bugün
              </Button>
              <Button variant="outline" size="icon" className="rounded-2xl border-slate-200 bg-white" onClick={onPrev}>
                <ChevronLeft className="size-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-2xl border-slate-200 bg-white" onClick={onNext}>
                <ChevronRight className="size-4" />
              </Button>
              {showCreateButton && onCreate ? (
                <Button className="rounded-2xl bg-slate-950 hover:bg-slate-800" onClick={onCreate}>
                  İçerik Ekle
                </Button>
              ) : null}
            </div>
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <Input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Marka, başlık veya içerik türü ara"
            className="h-11 rounded-2xl border-slate-200 bg-slate-50"
          />
          <select value={brandFilter} onChange={(event) => onBrandFilterChange(event.target.value)} className="h-11 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none">
            <option value="all">Tüm markalar</option>
            {brandOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <select value={platformFilter} onChange={(event) => onPlatformFilterChange(event.target.value)} className="h-11 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none">
            <option value="all">Tüm platformlar</option>
            {platformOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <select value={statusFilter} onChange={(event) => onStatusFilterChange(event.target.value)} className="h-11 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none">
            <option value="all">Tüm durumlar</option>
            <option value="draft">Taslak</option>
            <option value="client_review">Müşteri Onayında</option>
            <option value="revision_requested">Revize İstendi</option>
            <option value="approved">Onaylandı</option>
            <option value="ready_to_publish">Yayına Hazır</option>
            <option value="new_request">Yeni Talep</option>
            <option value="in_review">İnceleniyor</option>
            <option value="accepted">Kabul Edildi</option>
            <option value="planned">Planlandı</option>
          </select>
          <select value={assigneeFilter} onChange={(event) => onAssigneeFilterChange(event.target.value)} className="h-11 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none">
            <option value="all">Tüm sorumlular</option>
            {assigneeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
