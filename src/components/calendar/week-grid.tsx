"use client";

import { CalendarRequestCard } from "@/components/calendar/calendar-request-card";
import { CalendarTaskCard } from "@/components/calendar/calendar-task-card";
import type { MockBrand, MockRequest, TaskDetail } from "@/lib/mock-data";

type WeekGridProps = {
  days: Date[];
  tasks: TaskDetail[];
  requests: MockRequest[];
  brands: MockBrand[];
};

function toKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function WeekGrid({ days, tasks, requests, brands }: WeekGridProps) {
  return (
    <div className="grid gap-4 xl:grid-cols-7">
      {days.map((day) => {
        const key = toKey(day);
        const dayTasks = tasks.filter((task) => task.scheduledDate === key);
        const dayRequests = requests.filter((request) => request.requestedPublishDate === key);

        return (
          <div key={key} className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-4 space-y-1">
              <div className="text-xs font-medium tracking-[0.16em] uppercase text-slate-400">
                {day.toLocaleDateString("tr-TR", { weekday: "short" })}
              </div>
              <div className="text-lg font-semibold text-slate-950">
                {day.toLocaleDateString("tr-TR", { day: "2-digit", month: "short" })}
              </div>
            </div>
            <div className="space-y-3">
              {dayTasks.length || dayRequests.length ? (
                <>
                  {dayTasks.map((task) => <CalendarTaskCard key={task.id} task={task} compact />)}
                  {dayRequests.map((request) => {
                    const brand = brands.find((item) => item.id === request.brandId) ?? brands[0];
                    return <CalendarRequestCard key={request.id} request={request} brand={brand} compact />;
                  })}
                </>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-400">
                  Planli icerik veya talep yok
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
