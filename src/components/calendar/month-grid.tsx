"use client";

import { CalendarRequestCard } from "@/components/calendar/calendar-request-card";
import { CalendarTaskCard } from "@/components/calendar/calendar-task-card";
import type { MockBrand, MockRequest, TaskDetail } from "@/lib/mock-data";

type MonthGridProps = {
  days: Date[];
  currentMonth: Date;
  tasks: TaskDetail[];
  requests: MockRequest[];
  brands: MockBrand[];
};

const weekdayLabels = ["Pzt", "Sal", "Car", "Per", "Cum", "Cmt", "Paz"];

function toKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function MonthGrid({ days, currentMonth, tasks, requests, brands }: MonthGridProps) {
  const currentMonthIndex = currentMonth.getMonth();

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-7 gap-3">
        {weekdayLabels.map((label) => (
          <div key={label} className="px-2 text-xs font-semibold tracking-[0.16em] uppercase text-slate-400">
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-7">
        {days.map((day) => {
          const dayKey = toKey(day);
          const dayTasks = tasks.filter((task) => task.scheduledDate === dayKey);
          const dayRequests = requests.filter((request) => request.requestedPublishDate === dayKey);
          const isCurrentMonth = day.getMonth() === currentMonthIndex;

          return (
            <div
              key={dayKey}
              className={isCurrentMonth ? "min-h-44 rounded-[24px] border border-slate-200 bg-white p-3 shadow-sm" : "min-h-44 rounded-[24px] border border-slate-200 bg-slate-50 p-3 shadow-sm"}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className={isCurrentMonth ? "text-sm font-semibold text-slate-900" : "text-sm font-semibold text-slate-400"}>
                  {day.getDate()}
                </div>
                <div className="text-[11px] text-slate-400">{dayTasks.length + dayRequests.length} plan</div>
              </div>

              <div className="space-y-2">
                {dayTasks.slice(0, 3).map((task) => (
                  <CalendarTaskCard key={task.id} task={task} compact />
                ))}
                {dayRequests.slice(0, Math.max(0, 3 - dayTasks.length)).map((request) => {
                  const brand = brands.find((item) => item.id === request.brandId) ?? brands[0];
                  return <CalendarRequestCard key={request.id} request={request} brand={brand} compact />;
                })}
                {dayTasks.length + dayRequests.length > 3 ? (
                  <div className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-medium text-slate-500">
                    +{dayTasks.length + dayRequests.length - 3} daha fazla
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
