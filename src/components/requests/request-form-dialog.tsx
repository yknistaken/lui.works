"use client";

import { useState, type ChangeEvent } from "react";

import { MediaPreview } from "@/components/shared/media-preview";
import { useTasks } from "@/components/providers/tasks-provider";
import { SheetFormLayout } from "@/components/shared/sheet-form-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { MockBrand, RequestPriority, SocialPlatform } from "@/lib/mock-data";
import { uploadFile } from "@/lib/storage";

const priorities: RequestPriority[] = ["dusuk", "orta", "yuksek", "acil"];
const platforms: SocialPlatform[] = ["Instagram", "Facebook", "TikTok", "LinkedIn", "YouTube"];

type RequestFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  brands: MockBrand[];
  requesterName: string;
  requesterEmail: string;
  brandIds?: string[];
  onSubmit: (input: {
    brandId: string;
    title: string;
    description: string;
    platform: SocialPlatform;
    contentType: string;
    requestedPublishDate: string;
    dueDate: string;
    priority: RequestPriority;
    attachmentName: string | null;
    attachmentUrl?: string | null;
    mediaType?: "image" | "video" | "document" | "other" | null;
    note: string;
    requesterName: string;
    requesterEmail: string;
  }) => Promise<void>;
};

export function RequestFormDialog({
  open,
  onOpenChange,
  brands,
  requesterName,
  requesterEmail,
  brandIds,
  onSubmit,
}: RequestFormDialogProps) {
  const { notify } = useTasks();
  const selectableBrands = brandIds?.length
    ? brands.filter((brand) => brandIds.includes(brand.id))
    : brands;
  const [form, setForm] = useState({
    brandId: selectableBrands[0]?.id ?? "",
    title: "",
    description: "",
    platform: "Instagram" as SocialPlatform,
    contentType: "Post",
    requestedPublishDate: "2026-03-25",
    dueDate: "2026-03-22",
    priority: "orta" as RequestPriority,
    attachmentName: "",
    attachmentUrl: null as string | null,
    mediaType: null as "image" | "video" | "document" | "other" | null,
    note: "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const updateField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = async () => {
    setIsSaving(true);
    await onSubmit({
      ...form,
      attachmentName: form.attachmentName || null,
      attachmentUrl: form.attachmentUrl,
      mediaType: form.mediaType,
      requesterName,
      requesterEmail,
    });
    setIsSaving(false);
    onOpenChange(false);
    setForm({
      brandId: selectableBrands[0]?.id ?? "",
      title: "",
      description: "",
      platform: "Instagram",
      contentType: "Post",
      requestedPublishDate: "2026-03-25",
      dueDate: "2026-03-22",
      priority: "orta",
      attachmentName: "",
      attachmentUrl: null,
      mediaType: null,
      note: "",
    });
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setIsUploading(true);

    try {
      const uploaded = await uploadFile(file);
      setForm((current) => ({
        ...current,
        attachmentName: uploaded.fileName,
        attachmentUrl: uploaded.publicUrl,
        mediaType: uploaded.mediaType,
      }));
      notify("Dosya başarıyla yüklendi.");
    } catch {
      notify("Dosya yüklenemedi", "error");
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  return (
    <SheetFormLayout
      open={open}
      onOpenChange={onOpenChange}
      title="Yeni Talep Oluştur"
      description="Müşteri talebinizi ajans ekibine iletin."
      maxWidthClassName="sm:max-w-[720px]"
      footer={
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 flex-1 rounded-2xl border-slate-200 bg-white" onClick={() => onOpenChange(false)}>
            İptal
          </Button>
          <Button disabled={isSaving || isUploading || !form.title.trim() || !form.description.trim()} className="h-12 flex-1 rounded-2xl bg-slate-950 hover:bg-slate-800" onClick={handleSubmit}>
            {isSaving ? "Kaydediliyor..." : "Talep Oluştur"}
          </Button>
        </div>
      }
    >
      <div className="space-y-5 pb-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Marka</span>
              <select value={form.brandId} onChange={(event) => updateField("brandId", event.target.value)} className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none">
                {selectableBrands.map((brand) => (
                  <option key={brand.id} value={brand.id}>
                    {brand.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Platform</span>
              <select value={form.platform} onChange={(event) => updateField("platform", event.target.value as SocialPlatform)} className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none">
                {platforms.map((platform) => (
                  <option key={platform} value={platform}>
                    {platform}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            <span>Talep Başlığı</span>
            <Input value={form.title} onChange={(event) => updateField("title", event.target.value)} className="h-12 rounded-2xl border-slate-200 bg-white" />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            <span>Açıklama</span>
            <textarea value={form.description} onChange={(event) => updateField("description", event.target.value)} className="min-h-24 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none" />
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>İçerik Türü</span>
              <Input value={form.contentType} onChange={(event) => updateField("contentType", event.target.value)} className="h-12 rounded-2xl border-slate-200 bg-white" />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Öncelik</span>
              <select value={form.priority} onChange={(event) => updateField("priority", event.target.value as RequestPriority)} className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none">
                {priorities.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>İstenen Yayın Tarihi</span>
              <Input type="date" value={form.requestedPublishDate} onChange={(event) => updateField("requestedPublishDate", event.target.value)} className="h-12 rounded-2xl border-slate-200 bg-white" />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Son Teslim Tarihi</span>
              <Input type="date" value={form.dueDate} onChange={(event) => updateField("dueDate", event.target.value)} className="h-12 rounded-2xl border-slate-200 bg-white" />
            </label>
          </div>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            <span>Ek Dosya</span>
            {form.attachmentUrl ? (
              <div className="max-h-64 overflow-y-auto">
                <MediaPreview
                  thumbnailUrl={form.mediaType === "image" ? form.attachmentUrl : null}
                  previewUrl={form.attachmentUrl}
                  originalFileUrl={form.attachmentUrl}
                  mediaType={form.mediaType}
                  alt="Talep eki önizlemesi"
                  className="mb-3"
                  aspectClassName="aspect-[4/3]"
                />
              </div>
            ) : null}
            <Input type="file" onChange={handleFileChange} className="h-12 rounded-2xl border-slate-200 bg-white" />
            <p className="text-xs text-slate-500">
              {isUploading
                ? "Dosya yükleniyor..."
                : form.attachmentName
                  ? `${form.attachmentName} yüklendi`
                  : "Talebiniz için görsel, video veya doküman yükleyebilirsiniz."}
            </p>
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            <span>Not</span>
            <textarea value={form.note} onChange={(event) => updateField("note", event.target.value)} className="min-h-24 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none" />
          </label>
      </div>
    </SheetFormLayout>
  );
}
