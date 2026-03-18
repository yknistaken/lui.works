import { CalendarDays, Flag, Paperclip, UserRound } from "lucide-react";

import { MediaPreview } from "@/components/shared/media-preview";
import { RequestStatusPill } from "@/components/requests/request-status-pill";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { MockBrand, MockRequest } from "@/lib/mock-data";

type RequestCardProps = {
  request: MockRequest;
  brand: MockBrand;
  mode: "agency" | "client";
  onAccept?: () => Promise<void>;
  onReject?: () => Promise<void>;
  onConvert?: () => Promise<void>;
};

export function RequestCard({ request, brand, mode, onAccept, onReject, onConvert }: RequestCardProps) {
  return (
    <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
      <CardContent className="space-y-5 p-6">
        <MediaPreview
          thumbnailUrl={request.mediaType === "image" ? request.attachmentUrl : null}
          previewUrl={request.attachmentUrl}
          originalFileUrl={request.attachmentUrl}
          mediaType={request.mediaType}
          alt={`${request.title} eki`}
          aspectClassName="aspect-[16/9]"
        />
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-400">{brand.name}</div>
            <h3 className="mt-2 text-xl font-semibold text-slate-950">{request.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">{request.description}</p>
          </div>
          <RequestStatusPill status={request.status} />
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            <div className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-400">Yayın</div>
            <div className="mt-2 inline-flex items-center gap-2"><CalendarDays className="size-4" />{request.requestedPublishDate}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            <div className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-400">Öncelik</div>
            <div className="mt-2 inline-flex items-center gap-2"><Flag className="size-4" />{request.priority}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            <div className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-400">Talep Sahibi</div>
            <div className="mt-2 inline-flex items-center gap-2"><UserRound className="size-4" />{request.requesterName}</div>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-slate-500">
          <span>{request.platform}</span>
          <span>|</span>
          <span>{request.contentType}</span>
          {request.attachmentName ? (
            <>
              <span>|</span>
              <span className="inline-flex items-center gap-1.5"><Paperclip className="size-4" />{request.attachmentName}</span>
            </>
          ) : null}
        </div>
        {mode === "agency" ? (
          <div className="flex flex-wrap gap-3">
            {request.status === "new_request" || request.status === "in_review" ? (
              <Button variant="outline" className="rounded-2xl border-slate-200 bg-white" onClick={() => void onAccept?.()}>
                Kabul Et
              </Button>
            ) : null}
            {request.status !== "rejected" && request.status !== "completed" ? (
              <Button variant="outline" className="rounded-2xl border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100" onClick={() => void onReject?.()}>
                Reddet
              </Button>
            ) : null}
            {request.status === "accepted" || request.status === "planned" ? (
              <Button className="rounded-2xl bg-slate-950 hover:bg-slate-800" onClick={() => void onConvert?.()}>
                Göreve Dönüştür
              </Button>
            ) : null}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
