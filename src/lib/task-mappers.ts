import {
  type ActivityItem,
  type MockApproval,
  type MockBrand,
  type MockComment,
  type MockProject,
  type MockRequest,
  type MockTask,
  type MockTaskVersion,
  type TaskDetail,
  type TaskStatus,
} from "@/lib/mock-data";

type DatabaseBrand = {
  id: string;
  name: string;
  slug: string;
  industry: string | null;
  client_company_name: string | null;
  client_contact_email: string | null;
  client_manager_name: string | null;
  client_manager_phone: string | null;
  agency_manager: string | null;
  assigned_team_members: string[] | null;
  active_social_platforms: string[] | null;
  status: "active" | "inactive" | null;
  logo_url: string | null;
  accent: string | null;
  summary: string | null;
};

type DatabaseProject = {
  id: string;
  brand_id: string;
  name: string;
  code: string | null;
  status: "active" | "completed";
  summary: string | null;
};

type DatabaseTask = {
  id: string;
  project_id: string;
  brand_id: string;
  title: string;
  content_type: string | null;
  status: TaskStatus;
  due_date: string | null;
  scheduled_date: string | null;
  scheduled_time: string | null;
  updated_at: string | null;
  assignee: string | null;
  brief: string | null;
  caption: string | null;
  optional_file_name: string | null;
  thumbnail_url: string | null;
  preview_url: string | null;
  original_file_url: string | null;
  media_type: MockTask["mediaType"] | null;
  platform: MockTask["platform"] | null;
  preview_label: string | null;
  preview_type: string | null;
  current_version_id: string | null;
};

type DatabaseTaskVersion = {
  id: string;
  task_id: string;
  version_number: number;
  label: string | null;
  title: string;
  created_at: string | null;
  created_by: string | null;
  change_summary: string | null;
  preview_summary: string | null;
  thumbnail_url: string | null;
  preview_url: string | null;
  original_file_url: string | null;
  media_type: MockTaskVersion["mediaType"] | null;
};

type DatabaseComment = {
  id: string;
  task_id: string;
  task_version_id: string;
  author_name: string | null;
  author_role: "admin" | "team" | "client" | null;
  body: string;
  created_at: string | null;
  is_internal: boolean | null;
};

type DatabaseApproval = {
  id: string;
  task_id: string;
  task_version_id: string;
  actor_name: string | null;
  actor_role: "team" | "client" | null;
  decision: "approved" | "revision_requested";
  note: string | null;
  created_at: string | null;
};

type DatabaseRequest = {
  id: string;
  brand_id: string;
  client_user_id: string | null;
  client_name: string | null;
  title: string;
  description: string | null;
  platform: MockTask["platform"] | null;
  content_type: string | null;
  requested_publish_date: string | null;
  deadline: string | null;
  priority: MockRequest["priority"] | null;
  attachment_name: string | null;
  attachment_url: string | null;
  media_type: MockRequest["mediaType"] | null;
  notes: string | null;
  status: MockRequest["status"] | null;
  requester_name: string | null;
  requester_email: string | null;
  assigned_to: string | null;
  converted_task_id: string | null;
  created_at: string | null;
  updated_at: string | null;
};

export type WorkspaceSnapshot = {
  brands: MockBrand[];
  projects: MockProject[];
  tasks: MockTask[];
  taskVersions: MockTaskVersion[];
  comments: MockComment[];
  approvals: MockApproval[];
};

function formatDateLabel(value: string | null | undefined) {
  if (!value) {
    return "Bilinmiyor";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatTimeLabel(value: string | null | undefined) {
  if (!value) {
    return "Bilinmiyor";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function mapBrandRow(row: DatabaseBrand): MockBrand {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    industry: row.industry ?? "General",
    sector: row.industry ?? "Genel",
    description: row.summary ?? "Marka açıklaması henüz girilmedi.",
    clientCompanyName: row.client_company_name ?? row.name,
    clientManager: [row.client_manager_name ?? row.client_company_name ?? row.name],
    clientContacts: [
      {
        id: `${row.id}-contact-primary`,
        name: row.client_manager_name ?? row.client_company_name ?? row.name,
        email: row.client_contact_email ?? "",
        phone: row.client_manager_phone ?? "",
        isManager: true,
      },
    ],
    clientContactEmail: row.client_contact_email ?? "",
    clientManagerName: row.client_manager_name ?? row.client_company_name ?? row.name,
    clientManagerPhone: row.client_manager_phone ?? "",
    agencyManager: row.agency_manager ?? "Ajans Ekibi",
    assignedTeamMembers: row.assigned_team_members ?? [],
    activeSocialPlatforms: (row.active_social_platforms as MockBrand["activeSocialPlatforms"] | null) ?? ["Instagram"],
    status: row.status ?? "active",
    logoUrl: row.logo_url ?? null,
    accent: row.accent ?? "from-slate-200 via-slate-100 to-white",
    summary: row.summary ?? "Marka ozet bilgisi henuz girilmedi.",
  };
}

export function mapProjectRow(row: DatabaseProject): MockProject {
  return {
    id: row.id,
    brandId: row.brand_id,
    name: row.name,
    code: row.code ?? "PRJ",
    status: row.status,
    summary: row.summary ?? "Proje ozet bilgisi henuz girilmedi.",
  };
}

export function mapTaskRow(row: DatabaseTask): MockTask {
  const scheduledDateRaw = row.scheduled_date ?? row.due_date ?? new Date().toISOString();
  const scheduledDate = new Date(scheduledDateRaw);

  return {
    id: row.id,
    projectId: row.project_id,
    brandId: row.brand_id,
    title: row.title,
    platform: row.platform ?? "Instagram",
    contentType: row.content_type ?? "Content",
    status: row.status,
    dueDate: formatDateLabel(row.due_date),
    scheduledDate: Number.isNaN(scheduledDate.getTime())
      ? "2026-03-18"
      : scheduledDate.toISOString().slice(0, 10),
    scheduledTime: row.scheduled_time ?? (Number.isNaN(scheduledDate.getTime())
      ? "10:00"
      : `${String(scheduledDate.getHours()).padStart(2, "0")}:${String(scheduledDate.getMinutes()).padStart(2, "0")}`),
    updatedAt: formatTimeLabel(row.updated_at),
    assignee: row.assignee ?? "Atanmadi",
    brief: row.brief ?? "Supabase task kaydindan gelen icerik brieffi.",
    caption: row.caption ?? "Caption henuz tanimlanmadi.",
    optionalFileName: row.optional_file_name ?? null,
    thumbnailUrl: row.thumbnail_url ?? null,
    previewUrl: row.preview_url ?? null,
    originalFileUrl: row.original_file_url ?? null,
    mediaType: row.media_type ?? null,
    previewLabel: row.preview_label ?? "Preview notu henuz girilmedi",
    previewType: row.preview_type ?? "Icerik onizlemesi",
    currentVersionId: row.current_version_id ?? "",
  };
}

export function mapTaskVersionRow(row: DatabaseTaskVersion): MockTaskVersion {
  return {
    id: row.id,
    taskId: row.task_id,
    versionNumber: row.version_number,
    label: row.label ?? `V${row.version_number}`,
    title: row.title,
    createdAt: formatDateLabel(row.created_at),
    createdBy: row.created_by ?? "Ajans",
    changeSummary: row.change_summary ?? "Versiyon guncellemesi kaydedildi.",
    previewSummary: row.preview_summary ?? "Preview summary kaydi bulunmuyor.",
    thumbnailUrl: row.thumbnail_url ?? null,
    previewUrl: row.preview_url ?? null,
    originalFileUrl: row.original_file_url ?? null,
    mediaType: row.media_type ?? null,
  };
}

export function mapCommentRow(row: DatabaseComment): MockComment {
  return {
    id: row.id,
    taskId: row.task_id,
    taskVersionId: row.task_version_id,
    authorName: row.author_name ?? "Kullanici",
    authorRole: row.author_role ?? "team",
    body: row.body,
    createdAt: formatTimeLabel(row.created_at),
    isInternal: Boolean(row.is_internal),
  };
}

export function mapApprovalRow(row: DatabaseApproval): MockApproval {
  return {
    id: row.id,
    taskId: row.task_id,
    taskVersionId: row.task_version_id,
    actorName: row.actor_name ?? "Kullanici",
    actorRole: row.actor_role ?? "client",
    decision: row.decision,
    note: row.note ?? "",
    createdAt: formatTimeLabel(row.created_at),
  };
}

export function mapRequestRow(row: DatabaseRequest): MockRequest {
  return {
    id: row.id,
    brandId: row.brand_id,
    clientUserId: row.client_user_id ?? row.requester_email ?? "",
    clientName: row.client_name ?? row.requester_name ?? "Müşteri",
    title: row.title,
    description: row.description ?? "",
    platform: row.platform ?? "Instagram",
    contentType: row.content_type ?? "Post",
    requestedPublishDate: row.requested_publish_date
      ? row.requested_publish_date.slice(0, 10)
      : "2026-03-18",
    dueDate: row.deadline ? row.deadline.slice(0, 10) : "2026-03-18",
    priority: row.priority ?? "orta",
    attachmentName: row.attachment_name,
    attachmentUrl: row.attachment_url ?? null,
    mediaType: row.media_type ?? null,
    note: row.notes ?? "",
    status: row.status ?? "new_request",
    requesterName: row.requester_name ?? row.client_name ?? "Müşteri",
    requesterEmail: row.requester_email ?? row.client_user_id ?? "",
    assignedTo: row.assigned_to,
    createdAt: formatTimeLabel(row.created_at),
    updatedAt: formatTimeLabel(row.updated_at),
    convertedTaskId: row.converted_task_id,
  };
}

export function toTaskDetails(snapshot: WorkspaceSnapshot): TaskDetail[] {
  return snapshot.tasks.map((task) => {
    const brand = snapshot.brands.find((item) => item.id === task.brandId)!;
    const project = snapshot.projects.find((item) => item.id === task.projectId)!;
    const versions = snapshot.taskVersions
      .filter((item) => item.taskId === task.id)
      .sort((a, b) => b.versionNumber - a.versionNumber);
    const currentVersion = versions.find((item) => item.id === task.currentVersionId) ?? versions[0];
    const taskComments = snapshot.comments.filter((item) => item.taskId === task.id);
    const taskApprovals = snapshot.approvals.filter((item) => item.taskId === task.id);

    return {
      ...task,
      brand,
      project,
      currentVersion,
      versions,
      comments: taskComments,
      publicComments: taskComments.filter((item) => !item.isInternal),
      approvals: taskApprovals,
      versionCount: versions.length,
    };
  });
}

export function toTaskActivity(task: TaskDetail): ActivityItem[] {
  return [
    ...task.versions.map((item) => ({
      id: item.id,
      kind: "version" as const,
      title: `${item.label} yuklendi`,
      detail: `${item.createdBy} | ${item.changeSummary}`,
      createdAt: item.createdAt,
    })),
    ...task.comments.map((item) => ({
      id: item.id,
      kind: "comment" as const,
      title: `${item.authorName} yorum birakti`,
      detail: item.body,
      createdAt: item.createdAt,
    })),
    ...task.approvals.map((item) => ({
      id: item.id,
      kind: "approval" as const,
      title: item.decision === "approved" ? "Onay verildi" : "Revize istendi",
      detail: `${item.actorName} | ${item.note}`,
      createdAt: item.createdAt,
    })),
  ];
}
