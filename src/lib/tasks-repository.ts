import { getSupabaseClient } from "@/lib/supabase";
import {
  approvals as fallbackApprovals,
  brands as fallbackBrands,
  comments as fallbackComments,
  getClientBrandIds,
  projects as fallbackProjects,
  requests as fallbackRequests,
  tasks as fallbackTasks,
  taskVersions as fallbackTaskVersions,
  type MockBrand,
  type MockProject,
  type MockRequest,
  type TaskDetail,
  type MockTaskVersion,
  type MockTask,
  type TaskStatus,
  type RequestStatus,
} from "@/lib/mock-data";
import {
  mapApprovalRow,
  mapBrandRow,
  mapCommentRow,
  mapProjectRow,
  mapRequestRow,
  mapTaskRow,
  mapTaskVersionRow,
  type WorkspaceSnapshot,
} from "@/lib/task-mappers";
import type { MockSession } from "@/types/auth";

type RepositoryResult<T> = {
  data: T;
  source: "supabase" | "fallback";
};

function createFallbackId(prefix: string) {
  return `${prefix}-${Date.now()}`;
}

function getFallbackCreatedAt() {
  return "Simdi";
}

const FALLBACK_STORAGE_KEYS = {
  requests: "lui-fallback-requests",
  tasks: "lui-fallback-tasks",
  taskVersions: "lui-fallback-task-versions",
} as const;

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readFallbackCollection<T>(key: string, fallback: T[]): T[] {
  if (!canUseStorage()) {
    return fallback;
  }

  const raw = window.localStorage.getItem(key);

  if (!raw) {
    return fallback;
  }

  try {
    const parsed = JSON.parse(raw) as T[];
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeFallbackCollection<T>(key: string, value: T[]) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

function mergeById<T extends { id: string }>(base: T[], extra: T[]) {
  const map = new Map<string, T>();

  [...base, ...extra].forEach((item) => {
    map.set(item.id, item);
  });

  return Array.from(map.values());
}

function getFallbackSnapshot(session: MockSession | null): WorkspaceSnapshot {
  const persistedTasks = readFallbackCollection<MockTask>(FALLBACK_STORAGE_KEYS.tasks, []);
  const persistedTaskVersions = readFallbackCollection<MockTaskVersion>(
    FALLBACK_STORAGE_KEYS.taskVersions,
    [],
  );
  const mergedTasks = mergeById(fallbackTasks, persistedTasks);
  const mergedTaskVersions = mergeById(fallbackTaskVersions, persistedTaskVersions);
  const brandIds = session ? getClientBrandIds(session) : fallbackBrands.map((item) => item.id);
  const visibleBrands =
    session?.role === "client"
      ? fallbackBrands.filter((item) => brandIds.includes(item.id))
      : fallbackBrands;
  const visibleProjects =
    session?.role === "client"
      ? fallbackProjects.filter((item) => brandIds.includes(item.brandId))
      : fallbackProjects;
  const visibleTasks =
    session?.role === "client"
      ? mergedTasks.filter((item) => brandIds.includes(item.brandId))
      : mergedTasks;
  const taskIds = new Set(visibleTasks.map((item) => item.id));
  const versionIds = new Set(
    mergedTaskVersions.filter((item) => taskIds.has(item.taskId)).map((item) => item.id),
  );

  return {
    brands: visibleBrands,
    projects: visibleProjects,
    tasks: visibleTasks,
    taskVersions: mergedTaskVersions.filter((item) => taskIds.has(item.taskId)),
    comments: fallbackComments.filter((item) => taskIds.has(item.taskId) && versionIds.has(item.taskVersionId)),
    approvals: fallbackApprovals.filter((item) => taskIds.has(item.taskId) && versionIds.has(item.taskVersionId)),
  };
}

function getFallbackRequests(session: MockSession | null) {
  const persistedRequests = readFallbackCollection<MockRequest>(FALLBACK_STORAGE_KEYS.requests, []);
  const mergedRequests = mergeById(fallbackRequests, persistedRequests);

  if (session?.role === "client") {
    const brandIds = getClientBrandIds(session);
    return mergedRequests.filter(
      (item) =>
        brandIds.includes(item.brandId) &&
        (item.clientUserId === session.email || item.requesterEmail === session.email),
    );
  }

  return mergedRequests;
}

export async function fetchWorkspaceSnapshot(
  session: MockSession | null,
): Promise<RepositoryResult<WorkspaceSnapshot>> {
  const client = getSupabaseClient();

  if (!client) {
    return {
      data: getFallbackSnapshot(session),
      source: "fallback",
    };
  }

  const brandIdsFilter = session?.role === "client" ? getClientBrandIds(session) : null;

  const brandsQuery =
    session?.role === "client"
      ? client.from("brands").select("*").in("id", brandIdsFilter ?? [])
      : client.from("brands").select("*");

  const { data: brandRows, error: brandsError } = await brandsQuery;

  if (brandsError) {
    throw brandsError;
  }

  const allowedBrandIds = new Set(fallbackBrands.map((item) => item.id));
  const brands = (brandRows ?? [])
    .map(mapBrandRow)
    .filter((brand) => allowedBrandIds.has(brand.id));
  const visibleBrandIds = brands.map((item) => item.id);

  const [projectsResult, tasksResult, versionsResult, commentsResult, approvalsResult] = await Promise.all([
    client.from("projects").select("*").in("brand_id", visibleBrandIds),
    client.from("tasks").select("*").in("brand_id", visibleBrandIds),
    client.from("task_versions").select("*"),
    client.from("comments").select("*"),
    client.from("approvals").select("*"),
  ]);

  if (projectsResult.error) throw projectsResult.error;
  if (tasksResult.error) throw tasksResult.error;
  if (versionsResult.error) throw versionsResult.error;
  if (commentsResult.error) throw commentsResult.error;
  if (approvalsResult.error) throw approvalsResult.error;

  const tasks = (tasksResult.data ?? []).map(mapTaskRow);
  const taskIds = new Set(tasks.map((item) => item.id));
  const taskVersions = (versionsResult.data ?? [])
    .map(mapTaskVersionRow)
    .filter((item) => taskIds.has(item.taskId));
  const versionIds = new Set(taskVersions.map((item) => item.id));
  const comments = (commentsResult.data ?? [])
    .map(mapCommentRow)
    .filter((item) => taskIds.has(item.taskId) && versionIds.has(item.taskVersionId));
  const approvals = (approvalsResult.data ?? [])
    .map(mapApprovalRow)
    .filter((item) => taskIds.has(item.taskId) && versionIds.has(item.taskVersionId));

  return {
    data: {
      brands,
      projects: (projectsResult.data ?? []).map(mapProjectRow),
      tasks,
      taskVersions,
      comments,
      approvals,
    },
    source: "supabase",
  };
}

export async function fetchRequests(
  session: MockSession | null,
): Promise<RepositoryResult<MockRequest[]>> {
  const client = getSupabaseClient();

  if (!client) {
    return {
      data: getFallbackRequests(session),
      source: "fallback",
    };
  }

  let query = client.from("requests").select("*").order("created_at", { ascending: false });

  if (session?.role === "client") {
    const brandIds = getClientBrandIds(session);
    query = query.in("brand_id", brandIds).eq("client_user_id", session.email);
  }

  const { data, error } = await query;

  if (error) {
    throw error;
  }

  return {
    data: (data ?? []).map(mapRequestRow),
    source: "supabase",
  };
}

export async function insertComment(input: {
  taskId: string;
  taskVersionId: string;
  authorName: string;
  authorRole: "admin" | "team" | "client";
  body: string;
  isInternal: boolean;
}) {
  const client = getSupabaseClient();

  if (!client) {
    return {
      id: createFallbackId("comment"),
      taskId: input.taskId,
      taskVersionId: input.taskVersionId,
      authorName: input.authorName,
      authorRole: input.authorRole,
      body: input.body,
      createdAt: getFallbackCreatedAt(),
      isInternal: input.isInternal,
    };
  }

  const { data, error } = await client
    .from("comments")
    .insert(
      {
        task_id: input.taskId,
        task_version_id: input.taskVersionId,
        author_name: input.authorName,
        author_role: input.authorRole,
        body: input.body,
        is_internal: input.isInternal,
      } as never,
    )
    .select("*")
    .single();

  if (error) {
    throw error;
  }

  return mapCommentRow(data as Parameters<typeof mapCommentRow>[0]);
}

export async function insertApprovalAndUpdateTask(input: {
  taskId: string;
  taskVersionId: string;
  actorName: string;
  actorRole: "team" | "client";
  decision: "approved" | "revision_requested";
  note: string;
  nextStatus: TaskStatus;
}) {
  const client = getSupabaseClient();

  if (!client) {
    return {
      id: createFallbackId("approval"),
      taskId: input.taskId,
      taskVersionId: input.taskVersionId,
      actorName: input.actorName,
      actorRole: input.actorRole,
      decision: input.decision,
      note: input.note,
      createdAt: getFallbackCreatedAt(),
    };
  }

  const { data: approvalRow, error: approvalError } = await client
    .from("approvals")
    .insert(
      {
        task_id: input.taskId,
        task_version_id: input.taskVersionId,
        actor_name: input.actorName,
        actor_role: input.actorRole,
        decision: input.decision,
        note: input.note,
      } as never,
    )
    .select("*")
    .single();

  if (approvalError) {
    throw approvalError;
  }

  const approvalData = approvalRow as Parameters<typeof mapApprovalRow>[0];

  const { error: taskError } = await client
    .from("tasks")
    .update(
      {
        status: input.nextStatus,
        updated_at: new Date().toISOString(),
      } as never,
    )
    .eq("id", input.taskId);

  if (taskError) {
    throw taskError;
  }

  return mapApprovalRow(approvalData);
}

export async function createTaskVersionAndUpdateTask(input: {
  taskId: string;
  actorName: string;
  versionNumber: number;
  label: string;
  title: string;
  changeSummary: string;
  previewSummary: string;
  thumbnailUrl: string | null;
  previewUrl: string | null;
  originalFileUrl: string | null;
  mediaType: MockTaskVersion["mediaType"];
  nextStatus: TaskStatus;
}) {
  const client = getSupabaseClient();

  if (!client) {
    return {
      id: createFallbackId("version"),
      taskId: input.taskId,
      versionNumber: input.versionNumber,
      label: input.label,
      title: input.title,
      createdAt: getFallbackCreatedAt(),
      createdBy: input.actorName,
      changeSummary: input.changeSummary,
      previewSummary: input.previewSummary,
      thumbnailUrl: input.thumbnailUrl,
      previewUrl: input.previewUrl,
      originalFileUrl: input.originalFileUrl,
      mediaType: input.mediaType,
    };
  }

  const { data: versionRow, error: versionError } = await client
    .from("task_versions")
    .insert(
      {
        task_id: input.taskId,
        version_number: input.versionNumber,
        label: input.label,
        title: input.title,
        created_by: input.actorName,
        change_summary: input.changeSummary,
        preview_summary: input.previewSummary,
        thumbnail_url: input.thumbnailUrl,
        preview_url: input.previewUrl,
        original_file_url: input.originalFileUrl,
        media_type: input.mediaType,
      } as never,
    )
    .select("*")
    .single();

  if (versionError) {
    throw versionError;
  }

  const versionData = versionRow as Parameters<typeof mapTaskVersionRow>[0];

  const { error: taskError } = await client
    .from("tasks")
    .update(
      {
        current_version_id: versionData.id,
        status: input.nextStatus,
        updated_at: new Date().toISOString(),
      } as never,
    )
    .eq("id", input.taskId);

  if (taskError) {
    throw taskError;
  }

  return mapTaskVersionRow(versionData);
}

export async function updateTaskStatus(taskId: string, nextStatus: TaskStatus) {
  const client = getSupabaseClient();

  if (!client) {
    return;
  }

  const { error } = await client
    .from("tasks")
    .update(
      {
        status: nextStatus,
        updated_at: new Date().toISOString(),
      } as never,
    )
    .eq("id", taskId);

  if (error) {
    throw error;
  }
}

export async function insertSystemComment(input: {
  taskId: string;
  taskVersionId: string;
  authorName: string;
  body: string;
}) {
  return insertComment({
    taskId: input.taskId,
    taskVersionId: input.taskVersionId,
    authorName: input.authorName,
    authorRole: "team",
    body: input.body,
    isInternal: false,
  });
}

export async function createBrandRecord(brand: MockBrand) {
  const client = getSupabaseClient();

  if (!client) {
    return;
  }

  const { error } = await client.from("brands").insert(
    {
      id: brand.id,
      name: brand.name,
      slug: brand.slug,
      industry: brand.industry,
      client_company_name: brand.clientCompanyName,
      client_contact_email: brand.clientContactEmail,
      client_manager_name: brand.clientManagerName,
      client_manager_phone: brand.clientManagerPhone,
      agency_manager: brand.agencyManager,
      assigned_team_members: brand.assignedTeamMembers,
      active_social_platforms: brand.activeSocialPlatforms,
      status: brand.status,
      logo_url: brand.logoUrl,
      accent: brand.accent,
      summary: brand.summary,
    } as never,
  );

  if (error) {
    throw error;
  }
}

export async function updateBrandRecord(brand: MockBrand) {
  const client = getSupabaseClient();

  if (!client) {
    return;
  }

  const { error } = await client
    .from("brands")
    .update(
      {
        name: brand.name,
        slug: brand.slug,
        industry: brand.industry,
        client_company_name: brand.clientCompanyName,
        client_contact_email: brand.clientContactEmail,
        client_manager_name: brand.clientManagerName,
        client_manager_phone: brand.clientManagerPhone,
        agency_manager: brand.agencyManager,
        assigned_team_members: brand.assignedTeamMembers,
        active_social_platforms: brand.activeSocialPlatforms,
        status: brand.status,
        logo_url: brand.logoUrl,
        accent: brand.accent,
        summary: brand.summary,
      } as never,
    )
    .eq("id", brand.id);

  if (error) {
    throw error;
  }
}

export async function archiveBrandRecord(brandId: string) {
  const client = getSupabaseClient();

  if (!client) {
    return;
  }

  const { error } = await client
    .from("brands")
    .update(
      {
        status: "inactive",
      } as never,
    )
    .eq("id", brandId);

  if (error) {
    throw error;
  }
}

export async function createProjectRecord(project: MockProject) {
  const client = getSupabaseClient();

  if (!client) {
    return;
  }

  const { error } = await client.from("projects").insert(
    {
      id: project.id,
      brand_id: project.brandId,
      name: project.name,
      code: project.code,
      status: project.status,
      summary: project.summary,
    } as never,
  );

  if (error) {
    throw error;
  }
}

export async function createCalendarTaskRecord(input: {
  task: TaskDetail;
  version: MockTaskVersion;
}) {
  const client = getSupabaseClient();

  if (!client) {
    const currentTasks = readFallbackCollection<MockTask>(FALLBACK_STORAGE_KEYS.tasks, []);
    const currentVersions = readFallbackCollection<MockTaskVersion>(FALLBACK_STORAGE_KEYS.taskVersions, []);
    writeFallbackCollection(
      FALLBACK_STORAGE_KEYS.tasks,
      mergeById(currentTasks, [
        {
          id: input.task.id,
          projectId: input.task.projectId,
          brandId: input.task.brandId,
          title: input.task.title,
          platform: input.task.platform,
          contentType: input.task.contentType,
          status: input.task.status,
          dueDate: input.task.dueDate,
          scheduledDate: input.task.scheduledDate,
          scheduledTime: input.task.scheduledTime,
          updatedAt: input.task.updatedAt,
          assignee: input.task.assignee,
          brief: input.task.brief,
          caption: input.task.caption,
          optionalFileName: input.task.optionalFileName,
          thumbnailUrl: input.task.thumbnailUrl,
          previewUrl: input.task.previewUrl,
          originalFileUrl: input.task.originalFileUrl,
          mediaType: input.task.mediaType,
          previewLabel: input.task.previewLabel,
          previewType: input.task.previewType,
          currentVersionId: input.task.currentVersionId,
        },
      ]),
    );
    writeFallbackCollection(
      FALLBACK_STORAGE_KEYS.taskVersions,
      mergeById(currentVersions, [input.version]),
    );
    return;
  }

  const { error: taskError } = await client.from("tasks").insert(
    {
      id: input.task.id,
      project_id: input.task.projectId,
      brand_id: input.task.brandId,
      title: input.task.title,
      content_type: input.task.contentType,
      status: input.task.status,
      due_date: input.task.scheduledDate,
      scheduled_date: input.task.scheduledDate,
      scheduled_time: input.task.scheduledTime,
      updated_at: new Date().toISOString(),
      assignee: input.task.assignee,
      brief: input.task.brief,
      caption: input.task.caption,
      optional_file_name: input.task.optionalFileName,
      thumbnail_url: input.task.thumbnailUrl,
      preview_url: input.task.previewUrl,
      original_file_url: input.task.originalFileUrl,
      media_type: input.task.mediaType,
      platform: input.task.platform,
      preview_label: input.task.previewLabel,
      preview_type: input.task.previewType,
      current_version_id: null,
    } as never,
  );

  if (taskError) {
    throw taskError;
  }

  const { error: versionError } = await client.from("task_versions").insert(
    {
      id: input.version.id,
      task_id: input.task.id,
      version_number: input.version.versionNumber,
      label: input.version.label,
      title: input.version.title,
      created_by: input.version.createdBy,
      change_summary: input.version.changeSummary,
      preview_summary: input.version.previewSummary,
      thumbnail_url: input.version.thumbnailUrl,
      preview_url: input.version.previewUrl,
      original_file_url: input.version.originalFileUrl,
      media_type: input.version.mediaType,
    } as never,
  );

  if (versionError) {
    throw versionError;
  }

  const { error: updateTaskError } = await client
    .from("tasks")
    .update(
      {
        current_version_id: input.version.id,
      } as never,
    )
    .eq("id", input.task.id);

  if (updateTaskError) {
    throw updateTaskError;
  }
}

export async function createRequestRecord(request: MockRequest) {
  const client = getSupabaseClient();

  if (!client) {
    const current = readFallbackCollection<MockRequest>(FALLBACK_STORAGE_KEYS.requests, []);
    writeFallbackCollection(FALLBACK_STORAGE_KEYS.requests, mergeById(current, [request]));
    return request;
  }

  const { data, error } = await client
    .from("requests")
    .insert(
      {
        id: request.id,
        brand_id: request.brandId,
        client_user_id: request.clientUserId,
        client_name: request.clientName,
        title: request.title,
        description: request.description,
        platform: request.platform,
        content_type: request.contentType,
        requested_publish_date: request.requestedPublishDate,
        deadline: request.dueDate,
        priority: request.priority,
        attachment_name: request.attachmentName,
        attachment_url: request.attachmentUrl,
        media_type: request.mediaType,
        notes: request.note,
        status: request.status,
        requester_name: request.requesterName,
        requester_email: request.requesterEmail,
        assigned_to: request.assignedTo,
        converted_task_id: request.convertedTaskId,
      } as never,
    )
    .select("*")
    .single();

  if (error) {
    throw error;
  }

  return mapRequestRow(data as Parameters<typeof mapRequestRow>[0]);
}

export async function updateRequestRecord(input: {
  requestId: string;
  status: RequestStatus;
  assignedTo?: string | null;
  convertedTaskId?: string | null;
}) {
  const client = getSupabaseClient();

  if (!client) {
    const current = readFallbackCollection<MockRequest>(FALLBACK_STORAGE_KEYS.requests, []);
    writeFallbackCollection(
      FALLBACK_STORAGE_KEYS.requests,
      current.map((request) =>
        request.id === input.requestId
          ? {
              ...request,
              status: input.status,
              assignedTo: input.assignedTo === undefined ? request.assignedTo : input.assignedTo,
              convertedTaskId:
                input.convertedTaskId === undefined ? request.convertedTaskId : input.convertedTaskId,
              updatedAt: getFallbackCreatedAt(),
            }
          : request,
      ),
    );
    return;
  }

  const { error } = await client
    .from("requests")
    .update(
      {
        status: input.status,
        assigned_to: input.assignedTo,
        converted_task_id: input.convertedTaskId,
        updated_at: new Date().toISOString(),
      } as never,
    )
    .eq("id", input.requestId);

  if (error) {
    throw error;
  }
}
