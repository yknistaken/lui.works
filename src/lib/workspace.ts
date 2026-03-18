import type { ActivityItem, MockBrand, TaskDetail } from "@/lib/mock-data";

export const DEMO_TODAY = "2026-03-18";

export function getTodayScheduledTasks(tasks: TaskDetail[]) {
  return tasks.filter((task) => task.scheduledDate === DEMO_TODAY);
}

export function getOperationalMetrics(tasks: TaskDetail[], brands: MockBrand[]) {
  return {
    totalBrands: brands.length,
    activeTasks: tasks.filter((task) => task.status !== "completed").length,
    waitingApproval: tasks.filter((task) => task.status === "client_review").length,
    revisionLoop: tasks.filter((task) => task.status === "revision_requested").length,
    approved: tasks.filter((task) => task.status === "approved" || task.status === "ready_to_publish").length,
    todayScheduled: getTodayScheduledTasks(tasks).length,
  };
}

export function getRecentActivities(
  tasks: TaskDetail[],
  getTaskActivity: (taskId: string) => ActivityItem[],
  limit = 6,
) {
  return tasks
    .flatMap((task) =>
      getTaskActivity(task.id).slice(0, 3).map((activity) => ({
        ...activity,
        taskTitle: task.title,
        brandName: task.brand.name,
      })),
    )
    .slice(0, limit);
}

export function matchesSearch(value: string, search: string) {
  return value.toLocaleLowerCase("tr-TR").includes(search.trim().toLocaleLowerCase("tr-TR"));
}
