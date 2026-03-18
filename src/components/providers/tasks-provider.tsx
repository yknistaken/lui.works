"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  archiveBrandRecord,
  createBrandRecord,
  createCalendarTaskRecord,
  createRequestRecord,
  createProjectRecord,
  fetchRequests,
  fetchWorkspaceSnapshot,
  insertComment as persistComment,
  insertApprovalAndUpdateTask,
  createTaskVersionAndUpdateTask,
  insertSystemComment,
  updateRequestRecord,
  updateBrandRecord,
  updateTaskStatus,
} from "@/lib/tasks-repository";
import { toTaskActivity, toTaskDetails, type WorkspaceSnapshot } from "@/lib/task-mappers";
import {
  approvals as fallbackApprovals,
  brands as fallbackBrands,
  comments as fallbackComments,
  projects as fallbackProjects,
  requests as fallbackRequests,
  taskVersions as fallbackTaskVersions,
  tasks as fallbackTasks,
  type ActivityItem,
  type ClientContact,
  type MockApproval,
  type MockBrand,
  type MockComment,
  type MockProject,
  type MockRequest,
  type MockTask,
  type MockTaskVersion,
  type RequestPriority,
  type RequestStatus,
  type SocialPlatform,
  type TaskDetail,
} from "@/lib/mock-data";
import type { MockSession } from "@/types/auth";

type ToastState = {
  id: number;
  tone: "success" | "info" | "error";
  message: string;
} | null;

type AddCommentInput = {
  taskId: string;
  body: string;
  authorName: string;
  authorRole: "admin" | "team" | "client";
  isInternal?: boolean;
};

type RevisionInput = {
  taskId: string;
  note: string;
  actorName: string;
};

type CreateCalendarTaskInput = {
  brandId: string;
  platform: MockTask["platform"];
  contentType: string;
  title: string;
  brief: string;
  caption: string;
  scheduledDate: string;
  scheduledTime: string;
  assignedUser: string;
  optionalFileName: string | null;
  thumbnailUrl: string | null;
  previewUrl: string | null;
  originalFileUrl: string | null;
  mediaType: MockTask["mediaType"];
  submitMode: "draft" | "client_review";
};

type BrandFormInput = {
  name: string;
  description: string;
  sector: string;
  logoUrl: string | null;
  clientManager: string[];
  clientContacts: ClientContact[];
  agencyManager: string;
  assignedTeamMembers: string[];
  activeSocialPlatforms: SocialPlatform[];
  status: MockBrand["status"];
};

type CreateRequestInput = {
  brandId: string;
  clientUserId?: string;
  clientName?: string;
  title: string;
  description: string;
  platform: SocialPlatform;
  contentType: string;
  requestedPublishDate: string;
  dueDate: string;
  priority: RequestPriority;
  attachmentName: string | null;
  attachmentUrl?: string | null;
  mediaType?: MockRequest["mediaType"];
  note: string;
  requesterName: string;
  requesterEmail: string;
};

type TasksContextValue = {
  session: MockSession | null;
  brands: MockBrand[];
  tasks: TaskDetail[];
  requests: MockRequest[];
  toast: ToastState;
  isLoading: boolean;
  getBrandById: (brandId: string) => MockBrand | null;
  getTaskById: (taskId: string) => TaskDetail | null;
  getRequestById: (requestId: string) => MockRequest | null;
  getTaskActivity: (taskId: string) => ActivityItem[];
  createBrand: (input: BrandFormInput) => Promise<string>;
  updateBrand: (brandId: string, input: BrandFormInput) => Promise<void>;
  archiveBrand: (brandId: string) => Promise<void>;
  createRequest: (input: CreateRequestInput) => Promise<void>;
  updateRequestStatus: (
    requestId: string,
    status: RequestStatus,
    assignedTo?: string | null,
  ) => Promise<void>;
  convertRequestToTask: (requestId: string, actorName: string) => Promise<string | null>;
  addComment: (input: AddCommentInput) => Promise<void>;
  selectVersion: (taskId: string, versionId: string) => void;
  approveTask: (taskId: string, actorName: string) => Promise<void>;
  requestRevision: (input: RevisionInput) => Promise<void>;
  createUpdatedVersion: (taskId: string, actorName: string) => Promise<void>;
  createVersion: (taskId: string, actorName: string) => Promise<void>;
  createCalendarTask: (input: CreateCalendarTaskInput) => Promise<string>;
  sendUpdatedToClient: (taskId: string, actorName: string) => Promise<void>;
  notify: (message: string, tone?: "success" | "info" | "error") => void;
  dismissToast: () => void;
};

const TasksContext = createContext<TasksContextValue | null>(null);

function createFallbackSnapshot(): WorkspaceSnapshot {
  return {
    brands: fallbackBrands,
    projects: fallbackProjects,
    tasks: fallbackTasks,
    taskVersions: fallbackTaskVersions,
    comments: fallbackComments,
    approvals: fallbackApprovals,
  };
}

function withDerived(task: TaskDetail): TaskDetail {
  const currentVersion =
    task.versions.find((item) => item.id === task.currentVersionId) ?? task.versions[0];

  return {
    ...task,
    currentVersion,
    comments: [...task.comments],
    publicComments: task.comments.filter((item) => !item.isInternal),
    approvals: [...task.approvals],
    versions: [...task.versions].sort((a, b) => b.versionNumber - a.versionNumber),
    versionCount: task.versions.length,
  };
}

function updateTask(
  items: TaskDetail[],
  taskId: string,
  updater: (task: TaskDetail) => TaskDetail,
) {
  return items.map((task) => (task.id === taskId ? withDerived(updater(task)) : task));
}

export function TasksProvider({
  children,
  session,
}: {
  children: ReactNode;
  session: MockSession | null;
}) {
  const [brands, setBrands] = useState<MockBrand[]>(() => fallbackBrands);
  const [projects, setProjects] = useState<MockProject[]>(() => fallbackProjects);
  const [tasks, setTasks] = useState<TaskDetail[]>(() => toTaskDetails(createFallbackSnapshot()));
  const [requests, setRequests] = useState<MockRequest[]>(() => fallbackRequests);
  const [toast, setToast] = useState<ToastState>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function hydrate() {
      try {
        const result = await fetchWorkspaceSnapshot(session);

        if (!isMounted) {
          return;
        }

        setBrands(result.data.brands);
        setProjects(result.data.projects);
        setTasks(toTaskDetails(result.data));
        const requestsResult = await fetchRequests(session);
        setRequests(requestsResult.data);

        if (result.source === "fallback") {
          setToast({
            id: Date.now(),
            tone: "info",
            message: "Supabase baglantisi bulunamadi. Mock verilerle devam ediliyor.",
          });
        }
      } catch (error) {
        if (!isMounted) {
          return;
        }

        const fallbackSnapshot = createFallbackSnapshot();
        setBrands(fallbackSnapshot.brands);
        setProjects(fallbackSnapshot.projects);
        setTasks(toTaskDetails(fallbackSnapshot));
        setRequests(await fetchRequests(session).then((result) => result.data).catch(() => fallbackRequests));
        setToast({
          id: Date.now(),
          tone: "error",
          message:
            error instanceof Error
              ? `Supabase verileri alinamadi: ${error.message}`
              : "Supabase verileri alinamadi.",
        });
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void hydrate();

    return () => {
      isMounted = false;
    };
  }, [session]);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setToast(null);
    }, 3200);

    return () => window.clearTimeout(timeout);
  }, [toast]);

  const pushToast = useCallback((message: string, tone: "success" | "info" | "error" = "success") => {
    setToast({
      id: Date.now(),
      message,
      tone,
    });
  }, []);

  const getTaskById = useCallback(
    (taskId: string) => tasks.find((task) => task.id === taskId) ?? null,
    [tasks],
  );

  const getBrandById = useCallback(
    (brandId: string) => brands.find((brand) => brand.id === brandId) ?? null,
    [brands],
  );

  const getRequestById = useCallback(
    (requestId: string) => requests.find((request) => request.id === requestId) ?? null,
    [requests],
  );

  const getTaskActivity = useCallback(
    (taskId: string) => {
      const task = tasks.find((item) => item.id === taskId);
      return task ? toTaskActivity(task) : [];
    },
    [tasks],
  );

  const createRequest = useCallback(
    async (input: CreateRequestInput) => {
      const previousRequests = requests;
      const optimisticRequest: MockRequest = {
        id: `request-${Date.now()}`,
        brandId: input.brandId,
        clientUserId: input.clientUserId ?? session?.email ?? input.requesterEmail,
        clientName: input.clientName ?? session?.name ?? input.requesterName,
        title: input.title.trim(),
        description: input.description.trim(),
        platform: input.platform,
        contentType: input.contentType.trim(),
        requestedPublishDate: input.requestedPublishDate,
        dueDate: input.dueDate,
        priority: input.priority,
        attachmentName: input.attachmentName,
        attachmentUrl: input.attachmentUrl ?? null,
        mediaType: input.mediaType ?? null,
        note: input.note.trim(),
        status: "new_request",
        requesterName: input.requesterName,
        requesterEmail: input.requesterEmail,
        assignedTo: null,
        createdAt: "Simdi",
        updatedAt: "Simdi",
        convertedTaskId: null,
      };

      setRequests((current) => [optimisticRequest, ...current]);

      try {
        const savedRequest = await createRequestRecord(optimisticRequest);
        setRequests((current) => [
          savedRequest,
          ...current.filter((item) => item.id !== optimisticRequest.id),
        ]);
        pushToast("Talep gönderildi.");
      } catch (error) {
        setRequests(previousRequests);
        pushToast(
          error instanceof Error ? `Talep kaydedilemedi: ${error.message}` : "Talep kaydedilemedi.",
          "error",
        );
      }
    },
    [pushToast, requests, session?.email, session?.name],
  );

  const updateRequestStatus = useCallback(
    async (requestId: string, status: RequestStatus, assignedTo?: string | null) => {
      const previousRequests = requests;
      setRequests((current) =>
        current.map((request) =>
          request.id === requestId
            ? {
                ...request,
                status,
                assignedTo: assignedTo === undefined ? request.assignedTo : assignedTo,
                updatedAt: "Simdi",
              }
            : request,
        ),
      );

      try {
        await updateRequestRecord({
          requestId,
          status,
          assignedTo: assignedTo === undefined ? null : assignedTo,
        });
        pushToast("Talep güncellendi.");
      } catch (error) {
        setRequests(previousRequests);
        pushToast(
          error instanceof Error ? `Talep güncellenemedi: ${error.message}` : "Talep güncellenemedi.",
          "error",
        );
      }
    },
    [pushToast, requests],
  );

  const createBrand = useCallback(
    async (input: BrandFormInput) => {
      const slugBase = input.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      const brandId = `brand-${slugBase || `new-${Date.now()}`}`;
      const projectId = `project-${slugBase || `new-${Date.now()}`}`;
      const accentOptions = [
        "from-amber-200 via-orange-100 to-white",
        "from-sky-200 via-cyan-100 to-white",
        "from-emerald-200 via-teal-100 to-white",
        "from-fuchsia-200 via-rose-100 to-white",
      ];
      const nextBrand: MockBrand = {
        id: brandId,
        slug: slugBase || brandId,
        name: input.name.trim(),
        industry: input.sector.trim() || "Genel",
        sector: input.sector.trim() || "Genel",
        description: input.description.trim(),
        clientCompanyName: input.name.trim(),
        clientManager: input.clientManager,
        clientContacts: input.clientContacts,
        clientContactEmail: input.clientContacts.find((item) => item.isManager)?.email ?? input.clientContacts[0]?.email ?? "",
        clientManagerName: input.clientManager[0] ?? input.clientContacts[0]?.name ?? "",
        clientManagerPhone: input.clientContacts.find((item) => item.isManager)?.phone ?? input.clientContacts[0]?.phone ?? "",
        agencyManager: input.agencyManager.trim(),
        assignedTeamMembers: input.assignedTeamMembers,
        activeSocialPlatforms: input.activeSocialPlatforms,
        status: input.status,
        logoUrl: input.logoUrl,
        accent: accentOptions[brands.length % accentOptions.length],
        summary: input.description.trim(),
      };

      const nextProject: MockProject = {
        id: projectId,
        brandId,
        name: `${nextBrand.name} Main Workspace`,
        code: `${nextBrand.name.slice(0, 3).toUpperCase()}-26-NEW`,
        status: "active",
        summary: "Brand management modulu uzerinden otomatik olusturulan varsayilan proje.",
      };

      const previousBrands = brands;
      const previousProjects = projects;
      setBrands((current) => [nextBrand, ...current]);
      setProjects((current) => [nextProject, ...current]);

      try {
        await createBrandRecord(nextBrand);
        await createProjectRecord(nextProject);
        pushToast("Yeni marka eklendi.");
      } catch (error) {
        setBrands(previousBrands);
        setProjects(previousProjects);
        pushToast(
          error instanceof Error ? `Marka kaydedilemedi: ${error.message}` : "Marka kaydedilemedi.",
          "error",
        );
        throw error;
      }

      return brandId;
    },
    [brands, projects, pushToast],
  );

  const updateBrand = useCallback(
    async (brandId: string, input: BrandFormInput) => {
      const previousBrands = brands;
      const previousTasks = tasks;
      let updatedBrand: MockBrand | null = null;

      setBrands((current) =>
        current.map((brand) => {
          if (brand.id !== brandId) {
            return brand;
          }

          updatedBrand = {
            ...brand,
            name: input.name.trim(),
            slug:
              input.name
                .trim()
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "") || brand.slug,
            industry: input.sector.trim() || brand.industry,
            sector: input.sector.trim() || brand.sector,
            description: input.description.trim(),
            clientCompanyName: input.name.trim() || brand.clientCompanyName,
            clientManager: input.clientManager,
            clientContacts: input.clientContacts,
            clientContactEmail:
              input.clientContacts.find((item) => item.isManager)?.email ?? input.clientContacts[0]?.email ?? brand.clientContactEmail,
            clientManagerName: input.clientManager[0] ?? input.clientContacts[0]?.name ?? brand.clientManagerName,
            clientManagerPhone:
              input.clientContacts.find((item) => item.isManager)?.phone ?? input.clientContacts[0]?.phone ?? brand.clientManagerPhone,
            agencyManager: input.agencyManager.trim(),
            assignedTeamMembers: input.assignedTeamMembers,
            activeSocialPlatforms: input.activeSocialPlatforms,
            status: input.status,
            logoUrl: input.logoUrl,
            summary: input.description.trim(),
          };

          return updatedBrand;
        }),
      );

      setTasks((current) =>
        updatedBrand
          ? current.map((task) =>
              task.brandId === brandId ? withDerived({ ...task, brand: updatedBrand as MockBrand }) : task,
            )
          : current,
      );

      try {
        if (!updatedBrand) {
          throw new Error("Marka bulunamadi.");
        }

        await updateBrandRecord(updatedBrand);
        pushToast("Marka bilgileri guncellendi.");
      } catch (error) {
        setBrands(previousBrands);
        setTasks(previousTasks);
        pushToast(
          error instanceof Error
            ? `Marka guncellenemedi: ${error.message}`
            : "Marka guncellenemedi.",
          "error",
        );
      }
    },
    [brands, pushToast, tasks],
  );

  const archiveBrand = useCallback(
    async (brandId: string) => {
      const previousBrands = brands;
      const previousTasks = tasks;
      let archivedBrand: MockBrand | null = null;

      setBrands((current) =>
        current.map((brand) => {
          if (brand.id !== brandId) {
            return brand;
          }

          archivedBrand = { ...brand, status: "inactive" };
          return archivedBrand;
        }),
      );

      setTasks((current) =>
        archivedBrand
          ? current.map((task) =>
              task.brandId === brandId ? withDerived({ ...task, brand: archivedBrand as MockBrand }) : task,
            )
          : current,
      );
      try {
        if (!archivedBrand) {
          throw new Error("Marka bulunamadi.");
        }

        await archiveBrandRecord(brandId);
        pushToast("Marka arsivlendi ve pasife alindi.");
      } catch (error) {
        setBrands(previousBrands);
        setTasks(previousTasks);
        pushToast(
          error instanceof Error ? `Marka arsivlenemedi: ${error.message}` : "Marka arsivlenemedi.",
          "error",
        );
      }
    },
    [brands, pushToast, tasks],
  );

  const addComment = useCallback(
    async ({ taskId, body, authorName, authorRole, isInternal = false }: AddCommentInput) => {
      const trimmed = body.trim();

      if (!trimmed) {
        return;
      }

      const previous = tasks;
      const optimisticComment: MockComment = {
        id: `comment-${Date.now()}`,
        taskId,
        taskVersionId: getTaskById(taskId)?.currentVersionId ?? "",
        authorName,
        authorRole,
        body: trimmed,
        createdAt: "Simdi",
        isInternal,
      };

      setTasks((current) =>
        updateTask(current, taskId, (task) => ({
          ...task,
          comments: [optimisticComment, ...task.comments],
        })),
      );

      try {
        const task = getTaskById(taskId);

        if (!task) {
          throw new Error("Task bulunamadi.");
        }

        const savedComment = await persistComment({
          taskId,
          taskVersionId: task.currentVersionId,
          authorName,
          authorRole,
          body: trimmed,
          isInternal,
        });

        setTasks((current) =>
          updateTask(current, taskId, (currentTask) => ({
            ...currentTask,
            comments: [
              savedComment,
              ...currentTask.comments.filter((item) => item.id !== optimisticComment.id),
            ],
          })),
        );

        pushToast("Yorum eklendi.");
      } catch (error) {
        setTasks(previous);
        pushToast(
          error instanceof Error ? `Yorum kaydedilemedi: ${error.message}` : "Yorum kaydedilemedi.",
          "error",
        );
      }
    },
    [getTaskById, pushToast, tasks],
  );

  const selectVersion = useCallback((taskId: string, versionId: string) => {
    setTasks((current) =>
      updateTask(current, taskId, (task) => ({
        ...task,
        currentVersionId: versionId,
      })),
    );
  }, []);

  const approveTask = useCallback(
    async (taskId: string, actorName: string) => {
      const previous = tasks;
      const task = getTaskById(taskId);

      if (!task) {
        pushToast("Task bulunamadi.", "error");
        return;
      }

      const optimisticApproval: MockApproval = {
        id: `approval-${Date.now()}`,
        taskId,
        taskVersionId: task.currentVersionId,
        actorName,
        actorRole: "client",
        decision: "approved",
        note: `${task.currentVersion.label} onaylandi.`,
        createdAt: "Simdi",
      };

      setTasks((current) =>
        updateTask(current, taskId, (currentTask) => ({
          ...currentTask,
          status: "approved",
          approvals: [optimisticApproval, ...currentTask.approvals],
          updatedAt: "Simdi",
        })),
      );

      try {
        const savedApproval = await insertApprovalAndUpdateTask({
          taskId,
          taskVersionId: task.currentVersionId,
          actorName,
          actorRole: "client",
          decision: "approved",
          note: optimisticApproval.note,
          nextStatus: "approved",
        });

        setTasks((current) =>
          updateTask(current, taskId, (currentTask) => ({
            ...currentTask,
            approvals: [
              savedApproval,
              ...currentTask.approvals.filter((item) => item.id !== optimisticApproval.id),
            ],
          })),
        );

        pushToast("Is onaylandi.");
      } catch (error) {
        setTasks(previous);
        pushToast(
          error instanceof Error ? `Onay kaydedilemedi: ${error.message}` : "Onay kaydedilemedi.",
          "error",
        );
      }
    },
    [getTaskById, pushToast, tasks],
  );

  const requestRevision = useCallback(
    async ({ taskId, note, actorName }: RevisionInput) => {
      const trimmed = note.trim();

      if (!trimmed) {
        return;
      }

      const previous = tasks;
      const task = getTaskById(taskId);

      if (!task) {
        pushToast("Task bulunamadi.", "error");
        return;
      }

      const optimisticApproval: MockApproval = {
        id: `approval-${Date.now()}`,
        taskId,
        taskVersionId: task.currentVersionId,
        actorName,
        actorRole: "client",
        decision: "revision_requested",
        note: trimmed,
        createdAt: "Simdi",
      };
      const optimisticComment: MockComment = {
        id: `comment-${Date.now() + 1}`,
        taskId,
        taskVersionId: task.currentVersionId,
        authorName: actorName,
        authorRole: "client",
        body: trimmed,
        createdAt: "Simdi",
        isInternal: false,
      };

      setTasks((current) =>
        updateTask(current, taskId, (currentTask) => ({
          ...currentTask,
          status: "revision_requested",
          approvals: [optimisticApproval, ...currentTask.approvals],
          comments: [optimisticComment, ...currentTask.comments],
          updatedAt: "Simdi",
        })),
      );

      try {
        const [savedApproval, savedComment] = await Promise.all([
          insertApprovalAndUpdateTask({
            taskId,
            taskVersionId: task.currentVersionId,
            actorName,
            actorRole: "client",
            decision: "revision_requested",
            note: trimmed,
            nextStatus: "revision_requested",
          }),
          persistComment({
            taskId,
            taskVersionId: task.currentVersionId,
            authorName: actorName,
            authorRole: "client",
            body: trimmed,
            isInternal: false,
          }),
        ]);

        setTasks((current) =>
          updateTask(current, taskId, (currentTask) => ({
            ...currentTask,
            approvals: [
              savedApproval,
              ...currentTask.approvals.filter((item) => item.id !== optimisticApproval.id),
            ],
            comments: [
              savedComment,
              ...currentTask.comments.filter((item) => item.id !== optimisticComment.id),
            ],
          })),
        );

        pushToast("Revize talebi gonderildi.");
      } catch (error) {
        setTasks(previous);
        pushToast(
          error instanceof Error
            ? `Revize talebi kaydedilemedi: ${error.message}`
            : "Revize talebi kaydedilemedi.",
          "error",
        );
      }
    },
    [getTaskById, pushToast, tasks],
  );

  const createUpdatedVersion = useCallback(
    async (taskId: string, actorName: string) => {
      const previous = tasks;
      const task = getTaskById(taskId);

      if (!task) {
        pushToast("Task bulunamadi.", "error");
        return;
      }

      const nextVersionNumber = Math.max(...task.versions.map((item) => item.versionNumber)) + 1;
      const optimisticVersion: MockTaskVersion = {
        id: `version-${taskId}-${nextVersionNumber}`,
        taskId,
        versionNumber: nextVersionNumber,
        label: `V${nextVersionNumber}`,
        title: "Revizeye gore guncellenen versiyon",
        createdAt: "Simdi",
        createdBy: actorName,
        changeSummary: "Musteri notlarina gore yeni versiyon hazirlandi.",
        previewSummary: "Guncel versiyon musteriden gelen son yorumlara gore yenilendi.",
        thumbnailUrl: task.currentVersion.thumbnailUrl ?? task.thumbnailUrl,
        previewUrl: task.currentVersion.previewUrl ?? task.previewUrl,
        originalFileUrl: task.currentVersion.originalFileUrl ?? task.originalFileUrl,
        mediaType: task.currentVersion.mediaType ?? task.mediaType,
      };
      const optimisticComment: MockComment = {
        id: `comment-${Date.now() + 2}`,
        taskId,
        taskVersionId: optimisticVersion.id,
        authorName: actorName,
        authorRole: "team",
        body: `${optimisticVersion.label} olusturuldu ve revize notlari uygulandi.`,
        createdAt: "Simdi",
        isInternal: false,
      };

      setTasks((current) =>
        updateTask(current, taskId, (currentTask) => ({
          ...currentTask,
          status: "updated",
          currentVersionId: optimisticVersion.id,
          updatedAt: "Simdi",
          versions: [optimisticVersion, ...currentTask.versions],
          comments: [optimisticComment, ...currentTask.comments],
        })),
      );

      try {
        const savedVersion = await createTaskVersionAndUpdateTask({
          taskId,
          actorName,
          versionNumber: nextVersionNumber,
          label: optimisticVersion.label,
          title: optimisticVersion.title,
          changeSummary: optimisticVersion.changeSummary,
          previewSummary: optimisticVersion.previewSummary,
          thumbnailUrl: optimisticVersion.thumbnailUrl,
          previewUrl: optimisticVersion.previewUrl,
          originalFileUrl: optimisticVersion.originalFileUrl,
          mediaType: optimisticVersion.mediaType,
          nextStatus: "updated",
        });
        const savedComment = await insertSystemComment({
          taskId,
          taskVersionId: savedVersion.id,
          authorName: actorName,
          body: `${savedVersion.label} olusturuldu ve revize notlari uygulandi.`,
        });

        setTasks((current) =>
          updateTask(current, taskId, (currentTask) => ({
            ...currentTask,
            currentVersionId: savedVersion.id,
            versions: [
              savedVersion,
              ...currentTask.versions.filter((item) => item.id !== optimisticVersion.id),
            ],
            comments: [
              savedComment,
              ...currentTask.comments.filter((item) => item.id !== optimisticComment.id),
            ],
          })),
        );

        pushToast("Yeni versiyon hazirlandi.");
      } catch (error) {
        setTasks(previous);
        pushToast(
          error instanceof Error
            ? `Yeni versiyon kaydedilemedi: ${error.message}`
            : "Yeni versiyon kaydedilemedi.",
          "error",
        );
      }
    },
    [getTaskById, pushToast, tasks],
  );

  const createCalendarTask = useCallback(
    async (input: CreateCalendarTaskInput) => {
      const relatedProject = projects.find((project) => project.brandId === input.brandId) ?? projects[0];
      const nextTaskId = `task-calendar-${Date.now()}`;
      const nextVersionId = `version-${nextTaskId}-1`;
      const createdVersion: MockTaskVersion = {
        id: nextVersionId,
        taskId: nextTaskId,
        versionNumber: 1,
        label: "V1",
        title: input.title,
        createdAt: "Simdi",
        createdBy: input.assignedUser,
        changeSummary: "Takvim uzerinden ilk icerik versiyonu olusturuldu.",
        previewSummary: input.brief || "Takvim uzerinden yeni icerik olusturuldu.",
        thumbnailUrl: input.thumbnailUrl,
        previewUrl: input.previewUrl,
        originalFileUrl: input.originalFileUrl,
        mediaType: input.mediaType,
      };
      const newTask: TaskDetail = {
        id: nextTaskId,
        projectId: relatedProject.id,
        brandId: input.brandId,
        title: input.title,
        platform: input.platform,
        contentType: input.contentType,
        status: input.submitMode,
        dueDate: input.scheduledDate,
        scheduledDate: input.scheduledDate,
        scheduledTime: input.scheduledTime,
        updatedAt: "Simdi",
        assignee: input.assignedUser,
        brief: input.brief,
        caption: input.caption,
        optionalFileName: input.optionalFileName,
        thumbnailUrl: input.thumbnailUrl,
        previewUrl: input.previewUrl,
        originalFileUrl: input.originalFileUrl,
        mediaType: input.mediaType,
        previewLabel: input.optionalFileName ?? "Taslak icerik",
        previewType: `${input.platform} ${input.contentType}`,
        currentVersionId: nextVersionId,
        brand: brands.find((brand) => brand.id === input.brandId) ?? brands[0],
        project: relatedProject,
        currentVersion: createdVersion,
        versions: [createdVersion],
        comments: [],
        publicComments: [],
        approvals: [],
        versionCount: 1,
      };

      const previousTasks = tasks;

      setTasks((current) => [newTask, ...current]);

      try {
        await createCalendarTaskRecord({
          task: newTask,
          version: createdVersion,
        });
        pushToast(
          input.submitMode === "client_review"
            ? "İçerik müşteri onayına gönderildi"
            : "İçerik taslak olarak kaydedildi",
        );
      } catch (error) {
        setTasks(previousTasks);
        pushToast(
          error instanceof Error ? `Icerik kaydedilemedi: ${error.message}` : "Icerik kaydedilemedi.",
          "error",
        );
        throw error;
      }

      return nextTaskId;
    },
    [brands, projects, pushToast, tasks],
  );

  const convertRequestToTask = useCallback(
    async (requestId: string, actorName: string) => {
      const request = getRequestById(requestId);
      const previousTasks = tasks;
      const previousRequests = requests;

      if (!request) {
        pushToast("Talep bulunamadi.", "error");
        return null;
      }

      const relatedProject = projects.find((project) => project.brandId === request.brandId) ?? projects[0];
      const nextTaskId = `task-request-${Date.now()}`;
      const nextVersionId = `version-${nextTaskId}-1`;
      const createdVersion: MockTaskVersion = {
        id: nextVersionId,
        taskId: nextTaskId,
        versionNumber: 1,
        label: "V1",
        title: request.title,
        createdAt: "Simdi",
        createdBy: actorName,
        changeSummary: "Musteri talebi operasyon task'ina donusturuldu.",
        previewSummary: request.description,
        thumbnailUrl: request.mediaType === "image" ? request.attachmentUrl : null,
        previewUrl: request.attachmentUrl,
        originalFileUrl: request.attachmentUrl,
        mediaType: request.mediaType,
      };
      const brand = brands.find((item) => item.id === request.brandId) ?? brands[0];
      const newTask: TaskDetail = {
        id: nextTaskId,
        projectId: relatedProject.id,
        brandId: request.brandId,
        title: request.title,
        platform: request.platform,
        contentType: request.contentType,
        status: "draft",
        dueDate: request.dueDate,
        scheduledDate: request.requestedPublishDate,
        scheduledTime: "10:00",
        updatedAt: "Simdi",
        assignee: request.assignedTo ?? actorName,
        brief: request.description,
        caption: request.note || "Talepten olusan yeni icerik task'i.",
        optionalFileName: request.attachmentName,
        thumbnailUrl: request.mediaType === "image" ? request.attachmentUrl : null,
        previewUrl: request.attachmentUrl,
        originalFileUrl: request.attachmentUrl,
        mediaType: request.mediaType,
        previewLabel: request.attachmentName ?? "Talepten olusan taslak",
        previewType: `${request.platform} ${request.contentType}`,
        currentVersionId: nextVersionId,
        brand,
        project: relatedProject,
        currentVersion: createdVersion,
        versions: [createdVersion],
        comments: [],
        publicComments: [],
        approvals: [],
        versionCount: 1,
      };

      setTasks((current) => [newTask, ...current]);
      setRequests((current) =>
        current.map((item) =>
          item.id === requestId
            ? {
                ...item,
                status: "planned",
                convertedTaskId: nextTaskId,
                assignedTo: request.assignedTo ?? actorName,
                updatedAt: "Simdi",
              }
            : item,
        ),
      );

      try {
        await createCalendarTaskRecord({
          task: newTask,
          version: createdVersion,
        });
        await updateRequestRecord({
          requestId,
          status: "planned",
          assignedTo: request.assignedTo ?? actorName,
          convertedTaskId: nextTaskId,
        });
        pushToast("Talep göreve dönüştürüldü.");
      } catch (error) {
        setTasks(previousTasks);
        setRequests(previousRequests);
        pushToast(
          error instanceof Error
            ? `Talep göreve dönüştürülemedi: ${error.message}`
            : "Talep göreve dönüştürülemedi.",
          "error",
        );
        return null;
      }

      return nextTaskId;
    },
    [brands, getRequestById, projects, pushToast, requests, tasks],
  );

  const sendUpdatedToClient = useCallback(
    async (taskId: string, actorName: string) => {
      const previous = tasks;
      const task = getTaskById(taskId);

      if (!task) {
        pushToast("Task bulunamadi.", "error");
        return;
      }

      const optimisticComment: MockComment = {
        id: `comment-${Date.now() + 3}`,
        taskId,
        taskVersionId: task.currentVersionId,
        authorName: actorName,
        authorRole: "team",
        body: `${task.currentVersion.label} yeniden musteri onayina gonderildi.`,
        createdAt: "Simdi",
        isInternal: false,
      };

      setTasks((current) =>
        updateTask(current, taskId, (currentTask) => ({
          ...currentTask,
          status: "client_review",
          updatedAt: "Simdi",
          comments: [optimisticComment, ...currentTask.comments],
        })),
      );

      try {
        await Promise.all([
          updateTaskStatus(taskId, "client_review"),
          insertSystemComment({
            taskId,
            taskVersionId: task.currentVersionId,
            authorName: actorName,
            body: `${task.currentVersion.label} yeniden musteri onayina gonderildi.`,
          }),
        ]);

        pushToast("Guncel versiyon tekrar onaya gonderildi.");
      } catch (error) {
        setTasks(previous);
        pushToast(
          error instanceof Error
            ? `Onaya gonderme basarisiz: ${error.message}`
            : "Onaya gonderme basarisiz.",
          "error",
        );
      }
    },
    [getTaskById, pushToast, tasks],
  );

  const value = useMemo<TasksContextValue>(
    () => ({
      session,
      brands,
      tasks,
      requests,
      toast,
      isLoading,
      getBrandById,
      getTaskById,
      getRequestById,
      getTaskActivity,
      createBrand,
      updateBrand,
      archiveBrand,
      createRequest,
      updateRequestStatus,
      convertRequestToTask,
      addComment,
      selectVersion,
      approveTask,
      requestRevision,
      createUpdatedVersion,
      createVersion: createUpdatedVersion,
      createCalendarTask,
      sendUpdatedToClient,
      notify: pushToast,
      dismissToast: () => setToast(null),
    }),
    [
      session,
      brands,
      tasks,
      requests,
      toast,
      isLoading,
      getBrandById,
      getTaskById,
      getRequestById,
      getTaskActivity,
      createBrand,
      updateBrand,
      archiveBrand,
      createRequest,
      updateRequestStatus,
      convertRequestToTask,
      addComment,
      selectVersion,
      approveTask,
      requestRevision,
      createUpdatedVersion,
      createCalendarTask,
      sendUpdatedToClient,
      pushToast,
    ],
  );

  return (
    <TasksContext.Provider value={value}>
      {children}
      {toast ? (
        <div className="pointer-events-none fixed right-4 bottom-4 z-50">
          <div
            className={
              toast.tone === "success"
                ? "rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 shadow-lg"
                : toast.tone === "error"
                  ? "rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 shadow-lg"
                  : "rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-700 shadow-lg"
            }
          >
            {toast.message}
          </div>
        </div>
      ) : null}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);

  if (!context) {
    throw new Error("useTasks must be used within TasksProvider");
  }

  return context;
}

export function useTask(taskId: string) {
  const { getTaskById } = useTasks();
  return getTaskById(taskId);
}
