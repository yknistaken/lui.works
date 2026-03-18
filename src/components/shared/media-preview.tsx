"use client";

import Image from "next/image";

import { FileImage, FileVideo, ImageOff } from "lucide-react";

import { cn } from "@/lib/utils";

type MediaPreviewProps = {
  thumbnailUrl?: string | null;
  previewUrl?: string | null;
  originalFileUrl?: string | null;
  mediaType?: "image" | "video" | "document" | "other" | null;
  alt: string;
  className?: string;
  aspectClassName?: string;
};

export function MediaPreview({
  thumbnailUrl,
  previewUrl,
  originalFileUrl,
  mediaType,
  alt,
  className,
  aspectClassName = "aspect-[4/3]",
}: MediaPreviewProps) {
  const source = thumbnailUrl ?? previewUrl ?? originalFileUrl ?? null;

  if (!source) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-[20px] border border-dashed border-slate-200 bg-slate-100 text-sm text-slate-500",
          aspectClassName,
          className,
        )}
      >
        <div className="flex items-center gap-2">
          <ImageOff className="size-4" />
          Görsel yok
        </div>
      </div>
    );
  }

  if (mediaType === "video") {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-[20px] border border-slate-200 bg-slate-100",
          aspectClassName,
          className,
        )}
      >
        <Image
          src={source}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-slate-950/5 to-transparent" />
        <div className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white/88 px-3 py-1 text-xs font-medium text-slate-700 backdrop-blur">
          <FileVideo className="size-3.5" />
          Video
        </div>
      </div>
    );
  }

  if (mediaType === "document" || mediaType === "other") {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-[20px] border border-slate-200 bg-slate-100 text-sm text-slate-600",
          aspectClassName,
          className,
        )}
      >
        <div className="flex items-center gap-2">
          <FileImage className="size-4" />
          Önizleme yok
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[20px] border border-slate-200 bg-slate-100",
        aspectClassName,
        className,
      )}
    >
      <Image
        src={source}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 33vw"
        unoptimized
      />
    </div>
  );
}
