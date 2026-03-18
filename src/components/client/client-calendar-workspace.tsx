"use client";

import { useMemo, useState } from "react";

import { LayoutGrid, List } from "lucide-react";

import { CalendarList } from "@/components/calendar/calendar-list";
import { CalendarToolbar } from "@/components/calendar/calendar-toolbar";
import { MonthGrid } from "@/components/calendar/month-grid";
import { useTasks } from "@/components/providers/tasks-provider";
import { PageSection } from "@/components/shared/page-section";
import { getTodayScheduledTasks, matchesSearch } from "@/lib/workspace";

type ClientCalendarWorkspaceProps = {
  brandIds: string[];
};

type ClientCalendarView = "month" | "list";

function startOfWeek(date: Date) {
  const copy = new Date(date);
  const day = copy.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  copy.setDate(copy.getDate() + diff);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function buildMonthDays(referenceDate: Date) {
  const firstDay = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), 1);
  const monthStart = startOfWeek(firstDay);
  return Array.from({ length: 35 }, (_, index) => {
    const date = new Date(monthStart);
    date.setDate(monthStart.getDate() + index);
    return date;
  });
}

const clientViewOptions = [
  { value: "month", label: "Ay", icon: LayoutGrid },
  { value: "list", label: "Liste", icon: List },
] as const;

export function ClientCalendarWorkspace({ brandIds }: ClientCalendarWorkspaceProps) {
  const { tasks, brands, isLoading } = useTasks();
  const [view, setView] = useState<ClientCalendarView>("month");
  const [referenceDate, setReferenceDate] = useState(new Date("2026-03-18T09:00:00"));
  const [search, setSearch] = useState("");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const visibleBrands = useMemo(
    () => brands.filter((brand) => brandIds.includes(brand.id)),
    [brandIds, brands],
  );
  const visibleTasks = useMemo(
    () =>
      tasks.filter((task) => {
        if (!brandIds.includes(task.brandId)) {
          return false;
        }
        if (
          search &&
          ![task.title, task.platform, task.contentType, task.brief].some((value) =>
            matchesSearch(value, search),
          )
        ) {
          return false;
        }
        if (platformFilter !== "all" && task.platform !== platformFilter) {
          return false;
        }
        if (statusFilter !== "all" && task.status !== statusFilter) {
          return false;
        }
        return true;
      }),
    [brandIds, platformFilter, search, statusFilter, tasks],
  );

  const monthDays = useMemo(() => buildMonthDays(referenceDate), [referenceDate]);
  const monthTasks = useMemo(
    () =>
      visibleTasks.filter((task) => {
        const date = new Date(`${task.scheduledDate}T00:00:00`);
        return (
          date.getMonth() === referenceDate.getMonth() &&
          date.getFullYear() === referenceDate.getFullYear()
        );
      }),
    [referenceDate, visibleTasks],
  );
  const upcomingTasks = useMemo(
    () =>
      [...visibleTasks]
        .sort((a, b) =>
          `${a.scheduledDate}T${a.scheduledTime}`.localeCompare(`${b.scheduledDate}T${b.scheduledTime}`),
        )
        .slice(0, 5),
    [visibleTasks],
  );

  const title =
    view === "month"
      ? referenceDate.toLocaleDateString("tr-TR", { month: "long", year: "numeric" })
      : "Planlı içerik listesi";

  const moveRange = (direction: "prev" | "next") => {
    const next = new Date(referenceDate);
    next.setMonth(referenceDate.getMonth() + (direction === "next" ? 1 : -1));
    setReferenceDate(next);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
        <PageSection
          eyebrow="Takvim"
          title="Markanıza ait yayın planı"
          description="Hangi gün hangi içeriğin paylaşılacağını ay ve liste görünümünde takip edin."
        />
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <CalendarToolbar
          view={view}
          title={title}
          search={search}
          brandFilter="all"
          platformFilter={platformFilter}
          statusFilter={statusFilter}
          assigneeFilter="all"
          brandOptions={visibleBrands.map((brand) => brand.name)}
          platformOptions={Array.from(new Set(visibleTasks.map((task) => task.platform))).sort()}
          assigneeOptions={[]}
          viewOptions={clientViewOptions}
          showCreateButton={false}
          onViewChange={(nextView) => setView(nextView as ClientCalendarView)}
          onSearchChange={setSearch}
          onBrandFilterChange={() => undefined}
          onPlatformFilterChange={setPlatformFilter}
          onStatusFilterChange={setStatusFilter}
          onAssigneeFilterChange={() => undefined}
          onPrev={() => moveRange("prev")}
          onNext={() => moveRange("next")}
          onToday={() => setReferenceDate(new Date("2026-03-18T09:00:00"))}
        />

        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-950">Yaklaşan yayınlar</h3>
          <p className="mt-1 text-sm text-slate-500">
            Bu hafta ve yakın tarihte planlanan içerikler burada özetlenir.
          </p>
          <div className="mt-5 space-y-3">
            {upcomingTasks.length ? (
              upcomingTasks.map((task) => (
                <div key={task.id} className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <div className="font-medium text-slate-950">{task.title}</div>
                  <div className="mt-1 text-sm text-slate-500">
                    {task.platform} | {task.contentType}
                  </div>
                  <div className="mt-2 text-sm text-slate-600">
                    {task.scheduledDate} {task.scheduledTime}
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-[22px] border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
                Yaklaşan planlı içerik bulunmuyor.
              </div>
            )}
            <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              Bugün planlanan içerik sayısı: {getTodayScheduledTasks(visibleTasks).length}
            </div>
          </div>
        </div>
      </section>

      {isLoading ? (
        <div className="h-96 animate-pulse rounded-[28px] bg-white/70 shadow-sm" />
      ) : view === "month" ? (
        <MonthGrid days={monthDays} currentMonth={referenceDate} tasks={monthTasks} requests={[]} brands={visibleBrands} />
      ) : (
        <CalendarList tasks={visibleTasks} requests={[]} brands={visibleBrands} />
      )}
    </div>
  );
}
