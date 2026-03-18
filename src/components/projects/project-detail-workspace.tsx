"use client";

import { useState } from "react";

import Link from "next/link";

import { ActivityTimeline } from "@/components/projects/activity-timeline";
import { CommentsList } from "@/components/projects/comments-list";
import { ProjectHeroCard } from "@/components/projects/project-hero-card";
import { VersionList } from "@/components/projects/version-list";
import { useTask, useTasks } from "@/components/providers/tasks-provider";
import { PageSection } from "@/components/shared/page-section";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusPill } from "@/components/shared/status-pill";

type ProjectDetailWorkspaceProps = {
  taskId: string;
};

export function ProjectDetailWorkspace({ taskId }: ProjectDetailWorkspaceProps) {
  const task = useTask(taskId);
  const {
    addComment,
    selectVersion,
    getTaskActivity,
    createUpdatedVersion,
    sendUpdatedToClient,
  } = useTasks();
  const [commentBody, setCommentBody] = useState("");
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [isPreparingVersion, setIsPreparingVersion] = useState(false);
  const [isSendingVersion, setIsSendingVersion] = useState(false);

  if (!task) {
    return (
      <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
        <CardContent className="p-8">
          <h2 className="text-xl font-semibold text-slate-950">İş bulunamadı</h2>
          <p className="mt-2 text-sm text-slate-500">
            Seçilen kayıt mevcut çalışma alanında yer almıyor.
          </p>
        </CardContent>
      </Card>
    );
  }

  const activity = getTaskActivity(task.id);

  const handleCommentSubmit = async () => {
    const trimmed = commentBody.trim();

    if (!trimmed) {
      return;
    }

    setIsSubmittingComment(true);
    await addComment({
      taskId: task.id,
      body: trimmed,
      authorName: "Ajans Ekibi",
      authorRole: "team",
    });
    setCommentBody("");
    setIsSubmittingComment(false);
  };

  const handlePrepareUpdatedVersion = async () => {
    setIsPreparingVersion(true);
    await createUpdatedVersion(task.id, "Ajans Ekibi");
    setIsPreparingVersion(false);
  };

  const handleSendUpdatedVersion = async () => {
    setIsSendingVersion(true);
    await sendUpdatedToClient(task.id, "Ajans Ekibi");
    setIsSendingVersion(false);
  };

  return (
    <div className="space-y-6">
      <section className="flex items-center justify-between gap-4">
        <PageSection
          eyebrow="İş Detayı"
          title="Versiyon, yorum ve aktivite akışı"
          description="Bu ekranda yeni yorum eklenebilir, versiyon seçilebilir, revize istekleri için yeni versiyon hazırlanıp tekrar onaya gönderilebilir."
        />
        <Link
          href="/projects"
          className={buttonVariants({
            variant: "outline",
            className: "rounded-2xl border-slate-200 bg-white",
          })}
        >
          Listeye dön
        </Link>
      </section>

      <ProjectHeroCard task={task} activeVersion={task.currentVersion} />

      <section className="grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
        <VersionList
          versions={task.versions}
          currentVersionId={task.currentVersion.id}
          onSelect={(versionId) => selectVersion(task.id, versionId)}
        />

        <div className="space-y-6">
          <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
            <CardHeader className="p-6 pb-2">
              <CardTitle className="flex items-center justify-between gap-3 text-lg font-semibold text-slate-950">
                <span>Yorum ekle</span>
                <StatusPill status={task.status} />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-6 pt-2">
              <textarea
                value={commentBody}
                onChange={(event) => setCommentBody(event.target.value)}
                placeholder="Görev üzerine yeni bir not bırakın..."
                className="min-h-28 w-full rounded-[22px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
              />
              <div className="flex flex-wrap gap-3">
                <Button
                  disabled={isSubmittingComment || !commentBody.trim()}
                  className="rounded-2xl bg-slate-950 hover:bg-slate-800"
                  onClick={handleCommentSubmit}
                >
                  {isSubmittingComment ? "Ekleniyor..." : "Yorumu ekle"}
                </Button>

                {task.status === "revision_requested" ? (
                  <Button
                    disabled={isPreparingVersion}
                    variant="outline"
                    className="rounded-2xl border-slate-200 bg-white"
                    onClick={handlePrepareUpdatedVersion}
                  >
                    {isPreparingVersion ? "Hazırlanıyor..." : "Yeni versiyon hazırla"}
                  </Button>
                ) : null}

                {task.status === "updated" ? (
                  <Button
                    disabled={isSendingVersion}
                    variant="outline"
                    className="rounded-2xl border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100"
                    onClick={handleSendUpdatedVersion}
                  >
                    {isSendingVersion ? "Gönderiliyor..." : "Müşteri onayına gönder"}
                  </Button>
                ) : null}
              </div>
            </CardContent>
          </Card>

          <CommentsList comments={task.publicComments} />
        </div>
      </section>

      <ActivityTimeline items={activity} />
    </div>
  );
}
