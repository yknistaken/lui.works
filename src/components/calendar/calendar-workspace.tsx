"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";

import { CalendarList } from "@/components/calendar/calendar-list";
import { CalendarToolbar } from "@/components/calendar/calendar-toolbar";
import { MonthGrid } from "@/components/calendar/month-grid";
import { WeekGrid } from "@/components/calendar/week-grid";
import { useTasks } from "@/components/providers/tasks-provider";
import { PageSection } from "@/components/shared/page-section";
import { matchesSearch } from "@/lib/workspace";

const ContentCreateDialog = dynamic(
  () => import("@/components/calendar/content-create-dialog").then((module) => module.ContentCreateDialog),
  { ssr: false },
);

type CalendarView = "month" | "week" | "list";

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

function buildWeekDays(referenceDate: Date) {
  const start = startOfWeek(referenceDate);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date;
  });
}

export function CalendarWorkspace() {
  const { tasks, brands, requests, isLoading } = useTasks();
  const [view, setView] = useState<CalendarView>("month");
  const [referenceDate, setReferenceDate] = useState(new Date("2026-03-18T09:00:00"));
  const [dialogOpen, setDialogOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("all");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");

  const monthDays = useMemo(() => buildMonthDays(referenceDate), [referenceDate]);
  const weekDays = useMemo(() => buildWeekDays(referenceDate), [referenceDate]);
  const filteredTasks = useMemo(
    () =>
      tasks.filter((task) => {
        if (
          search &&
          ![task.title, task.brand.name, task.contentType].some((value) => matchesSearch(value, search))
        ) {
          return false;
        }
        if (brandFilter !== "all" && task.brand.name !== brandFilter) return false;
        if (platformFilter !== "all" && task.platform !== platformFilter) return false;
        if (statusFilter !== "all" && task.status !== statusFilter) return false;
        if (assigneeFilter !== "all" && task.assignee !== assigneeFilter) return false;
        return true;
      }),
    [assigneeFilter, brandFilter, platformFilter, search, statusFilter, tasks],
  );
  const filteredRequests = useMemo(
    () =>
      requests.filter((request) => {
        if (
          search &&
          ![request.title, brands.find((brand) => brand.id === request.brandId)?.name ?? "", request.contentType].some((value) =>
            matchesSearch(value, search),
          )
        ) {
          return false;
        }
        if (brandFilter !== "all" && brands.find((brand) => brand.id === request.brandId)?.name !== brandFilter)
          return false;
        if (platformFilter !== "all" && request.platform !== platformFilter) return false;
        if (statusFilter !== "all" && request.status !== statusFilter) return false;
        if (assigneeFilter !== "all" && request.assignedTo !== assigneeFilter) return false;
        return true;
      }),
    [assigneeFilter, brandFilter, brands, platformFilter, requests, search, statusFilter],
  );
  const visibleMonthTasks = useMemo(
    () =>
      filteredTasks.filter((task) => {
        const date = new Date(`${task.scheduledDate}T00:00:00`);
        return (
          date.getMonth() === referenceDate.getMonth() &&
          date.getFullYear() === referenceDate.getFullYear()
        );
      }),
    [filteredTasks, referenceDate],
  );
  const visibleMonthRequests = useMemo(
    () =>
      filteredRequests.filter((request) => {
        const date = new Date(`${request.requestedPublishDate}T00:00:00`);
        return (
          date.getMonth() === referenceDate.getMonth() &&
          date.getFullYear() === referenceDate.getFullYear()
        );
      }),
    [filteredRequests, referenceDate],
  );

  const title =
    view === "month"
      ? referenceDate.toLocaleDateString("tr-TR", { month: "long", year: "numeric" })
      : view === "week"
        ? `${weekDays[0]?.toLocaleDateString("tr-TR", { day: "2-digit", month: "short" })} - ${weekDays[6]?.toLocaleDateString("tr-TR", { day: "2-digit", month: "short" })}`
        : "Planlanan Icerikler";

  const moveRange = (direction: "prev" | "next") => {
    const next = new Date(referenceDate);

    if (view === "month" || view === "list") {
      next.setMonth(referenceDate.getMonth() + (direction === "next" ? 1 : -1));
    } else {
      next.setDate(referenceDate.getDate() + (direction === "next" ? 7 : -7));
    }

    setReferenceDate(next);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
        <PageSection
          eyebrow="Takvim Modulu"
          title="Markalar icin icerik planlama merkezi"
          description="Aylik, haftalik ve liste gorunumu ile task ve talepleri tek takvimde yonetin."
        />
      </section>

      <CalendarToolbar
        view={view}
        title={title}
        search={search}
        brandFilter={brandFilter}
        platformFilter={platformFilter}
        statusFilter={statusFilter}
        assigneeFilter={assigneeFilter}
        brandOptions={brands.map((brand) => brand.name)}
        platformOptions={Array.from(new Set(tasks.map((task) => task.platform))).sort()}
        assigneeOptions={Array.from(new Set(tasks.map((task) => task.assignee))).sort()}
        onViewChange={setView}
        onSearchChange={setSearch}
        onBrandFilterChange={setBrandFilter}
        onPlatformFilterChange={setPlatformFilter}
        onStatusFilterChange={setStatusFilter}
        onAssigneeFilterChange={setAssigneeFilter}
        onPrev={() => moveRange("prev")}
        onNext={() => moveRange("next")}
        onToday={() => setReferenceDate(new Date("2026-03-18T09:00:00"))}
        onCreate={() => setDialogOpen(true)}
      />

      {isLoading ? (
        <div className="h-96 animate-pulse rounded-[28px] bg-white/70 shadow-sm" />
      ) : view === "month" ? (
        <MonthGrid days={monthDays} currentMonth={referenceDate} tasks={visibleMonthTasks} requests={visibleMonthRequests} brands={brands} />
      ) : view === "week" ? (
        <WeekGrid days={weekDays} tasks={filteredTasks} requests={filteredRequests} brands={brands} />
      ) : (
        <CalendarList tasks={visibleMonthTasks} requests={visibleMonthRequests} brands={brands} />
      )}

      <ContentCreateDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
