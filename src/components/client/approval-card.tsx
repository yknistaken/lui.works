"use client";

import { useState } from "react";

import { CheckCheck, MessageSquareMore, SendHorizonal } from "lucide-react";

import { useTasks } from "@/components/providers/tasks-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { type TaskDetail } from "@/lib/mock-data";

import { StatusPill } from "../shared/status-pill";

type ApprovalCardProps = {
  task: TaskDetail;
  actorName: string;
};

export function ApprovalCard({ task, actorName }: ApprovalCardProps) {
  const { approveTask, requestRevision } = useTasks();
  const [note, setNote] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [feedbackTone, setFeedbackTone] = useState<"success" | "error">("success");
  const [isApproving, setIsApproving] = useState(false);
  const [isRequestingRevision, setIsRequestingRevision] = useState(false);

  const handleApprove = async () => {
    setIsApproving(true);
    await approveTask(task.id, actorName);
    setFeedbackTone("success");
    setFeedback(`${task.currentVersion.label} onaylandi ve status approved olarak guncellendi.`);
    setIsApproving(false);
  };

  const handleRevision = async () => {
    if (!note.trim()) {
      setFeedbackTone("error");
      setFeedback("Revize istegi icin yorum zorunludur. Lutfen neyin degismesini istediginizi yazin.");
      return;
    }

    setIsRequestingRevision(true);
    await requestRevision({
      taskId: task.id,
      note,
      actorName,
    });
    setFeedbackTone("success");
    setFeedback(`Revize istendi ve status revision_requested olarak guncellendi.`);
    setNote("");
    setIsRequestingRevision(false);
  };

  return (
    <Card className="overflow-hidden rounded-[30px] border-slate-200 bg-white shadow-sm">
      <CardContent className="grid gap-6 p-6 lg:grid-cols-[1fr_0.95fr]">
        <div className="rounded-[28px] bg-[linear-gradient(145deg,#0f172a,#1d4ed8_58%,#60a5fa)] p-5 text-white">
          <div className="flex h-full min-h-72 flex-col justify-between rounded-[24px] border border-white/10 bg-white/8 p-5">
            <div className="space-y-3">
              <div className="inline-flex w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-[0.18em] uppercase text-white/70">
                {task.brand.name}
              </div>
              <h3 className="text-2xl font-semibold">{task.title}</h3>
              <p className="max-w-md text-sm leading-6 text-white/76">{task.currentVersion.previewSummary}</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {["Onizleme", task.currentVersion.label, task.previewType].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/10 px-3 py-6 text-center text-xs font-semibold tracking-[0.14em] uppercase text-white/70"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <StatusPill status={task.status} />
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {task.currentVersion.label}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {task.platform}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {task.contentType}
              </span>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-950">{task.currentVersion.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{task.currentVersion.changeSummary}</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-400">Planlama</div>
              <div className="mt-2 text-sm font-medium text-slate-900">
                {task.scheduledDate} {task.scheduledTime}
              </div>
            </div>
            <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-400">Sorumlu</div>
              <div className="mt-2 text-sm font-medium text-slate-900">{task.assignee}</div>
            </div>
          </div>

          <div className="rounded-[24px] border border-amber-200 bg-amber-50/70 p-4">
            <div className="text-sm font-semibold text-amber-800">Revize isterken yorum zorunludur</div>
            <p className="mt-2 text-sm leading-6 text-amber-700">
              Ajansin tam olarak hangi degisikligi yapmasi gerektigini yazin. Bu not revize akisinin temel girdisi olacak.
            </p>
          </div>

          <div className="space-y-3">
            <label htmlFor={`revision-note-${task.id}`} className="text-sm font-medium text-slate-700">
              Musteri notu
            </label>
            <textarea
              id={`revision-note-${task.id}`}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Ornek: Son frame'de fiyat alanini sadelestirip logo boyutunu %15 buyutebilir misiniz?"
              className="min-h-32 w-full rounded-[22px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              className="h-12 flex-1 rounded-2xl bg-slate-950 hover:bg-slate-800"
              onClick={handleApprove}
              disabled={isApproving || isRequestingRevision}
            >
              {!isApproving ? <CheckCheck className="size-4" /> : null}
              {isApproving ? "Onaylaniyor..." : "Onayla"}
            </Button>
            <Button
              variant="outline"
              className="h-12 flex-1 rounded-2xl border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
              onClick={handleRevision}
              disabled={isRequestingRevision || isApproving}
            >
              {!isRequestingRevision ? <MessageSquareMore className="size-4" /> : null}
              {isRequestingRevision ? "Gonderiliyor..." : "Revize iste"}
            </Button>
          </div>

          {feedback ? (
            <div
              className={
                feedbackTone === "success"
                  ? "rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
                  : "rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
              }
            >
              <div className="flex items-start gap-2">
                <SendHorizonal className="mt-0.5 size-4" />
                <span>{feedback}</span>
              </div>
            </div>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
