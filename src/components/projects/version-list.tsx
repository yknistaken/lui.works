import { CheckCircle2 } from "lucide-react";

import { MediaPreview } from "@/components/shared/media-preview";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type MockTaskVersion } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type VersionListProps = {
  versions: MockTaskVersion[];
  currentVersionId: string;
  onSelect: (versionId: string) => void;
};

export function VersionList({ versions, currentVersionId, onSelect }: VersionListProps) {
  return (
    <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
      <CardHeader className="p-6 pb-2">
        <CardTitle className="text-lg font-semibold text-slate-950">Versiyonlar</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 p-6 pt-2">
        {versions.map((version) => {
          const isCurrent = version.id === currentVersionId;

          return (
            <button
              key={version.id}
              type="button"
              onClick={() => onSelect(version.id)}
              className={cn(
                "w-full rounded-2xl border p-4 text-left transition",
                isCurrent ? "border-slate-900 bg-slate-950 text-white" : "border-slate-200 bg-slate-50",
              )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{version.label}</span>
                    {isCurrent ? <CheckCircle2 className="size-4 text-emerald-300" /> : null}
                  </div>
                  <div className={cn("text-sm", isCurrent ? "text-white/75" : "text-slate-500")}>
                    {version.title}
                  </div>
                </div>
                <div className={cn("text-xs", isCurrent ? "text-white/60" : "text-slate-400")}>
                  {version.createdAt}
                </div>
                </div>
                <MediaPreview
                  thumbnailUrl={version.thumbnailUrl}
                  previewUrl={version.previewUrl}
                  originalFileUrl={version.originalFileUrl}
                  mediaType={version.mediaType}
                  alt={`${version.label} önizlemesi`}
                  className="mt-3"
                  aspectClassName="aspect-[16/10]"
                />
                <p className={cn("mt-3 text-sm leading-6", isCurrent ? "text-white/82" : "text-slate-600")}>
                  {version.changeSummary}
                </p>
              {!isCurrent ? (
                <span className="mt-3 inline-flex h-8 items-center rounded-xl px-0 text-sm text-slate-500">
                  Bu versiyonu gör
                </span>
              ) : null}
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
}
