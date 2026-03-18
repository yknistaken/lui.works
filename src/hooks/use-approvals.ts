"use client";

import { useMemo } from "react";

import { useTasks } from "@/components/providers/tasks-provider";

export function useApprovals() {
  const tasksApi = useTasks();

  const pendingApprovals = useMemo(
    () => tasksApi.tasks.filter((task) => task.status === "client_review"),
    [tasksApi.tasks],
  );

  const revisionRequests = useMemo(
    () => tasksApi.tasks.filter((task) => task.status === "revision_requested"),
    [tasksApi.tasks],
  );

  return {
    ...tasksApi,
    pendingApprovals,
    revisionRequests,
  };
}
