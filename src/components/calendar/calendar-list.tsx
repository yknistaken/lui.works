"use client";

import { CalendarRequestCard } from "@/components/calendar/calendar-request-card";
import { CalendarTaskCard } from "@/components/calendar/calendar-task-card";
import type { MockBrand, MockRequest, TaskDetail } from "@/lib/mock-data";

type CalendarListProps = {
  tasks: TaskDetail[];
  requests: MockRequest[];
  brands: MockBrand[];
};

export function CalendarList({ tasks, requests, brands }: CalendarListProps) {
  const sorted = [
    ...tasks.map((task) => ({
      kind: "task" as const,
      date: `${task.scheduledDate}T${task.scheduledTime}`,
      key: task.id,
      task,
    })),
    ...requests.map((request) => ({
      kind: "request" as const,
      date: `${request.requestedPublishDate}T10:00`,
      key: request.id,
      request,
    })),
  ].sort((a, b) => {
    const first = a.date;
    const second = b.date;
    return first.localeCompare(second);
  });

  return (
    <div className="space-y-4">
      {sorted.map((item) => (
        <div key={item.key} className="grid gap-4 rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm xl:grid-cols-[220px_1fr]">
          <div className="rounded-[22px] bg-slate-50 p-4">
            <div className="text-xs font-medium tracking-[0.16em] uppercase text-slate-400">Plan</div>
            <div className="mt-2 text-lg font-semibold text-slate-950">
              {new Date(`${item.kind === "task" ? item.task.scheduledDate : item.request.requestedPublishDate}T00:00:00`).toLocaleDateString("tr-TR", {
                day: "2-digit",
                month: "long",
              })}
            </div>
            <div className="mt-1 text-sm text-slate-500">{item.kind === "task" ? item.task.scheduledTime : "Talep"}</div>
          </div>
          {item.kind === "task" ? (
            <CalendarTaskCard task={item.task} />
          ) : (
            <CalendarRequestCard
              request={item.request}
              brand={brands.find((brand) => brand.id === item.request.brandId) ?? brands[0]}
            />
          )}
        </div>
      ))}
    </div>
  );
}
