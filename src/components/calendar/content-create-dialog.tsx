"use client";

import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";

import { useTasks } from "@/components/providers/tasks-provider";
import { MediaPreview } from "@/components/shared/media-preview";
import { SheetFormLayout } from "@/components/shared/sheet-form-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { SocialPlatform } from "@/lib/mock-data";
import { uploadFile } from "@/lib/storage";

type ContentCreateDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const platforms = ["Instagram", "Facebook", "TikTok", "LinkedIn", "YouTube"] as const;
const contentTypes = ["Post", "Reels", "Story", "Video", "Banner"] as const;

export function ContentCreateDialog({ open, onOpenChange }: ContentCreateDialogProps) {
  const router = useRouter();
  const { tasks, brands, createCalendarTask, notify } = useTasks();
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    brandId: brands[0]?.id ?? "",
    platform: "Instagram" as SocialPlatform,
    contentType: "Post" as (typeof contentTypes)[number],
    title: "",
    brief: "",
    caption: "",
    scheduledDate: "2026-03-25",
    scheduledTime: "10:00",
    assignedUser: "Ajans Ekibi",
    optionalFileName: "",
    thumbnailUrl: null as string | null,
    previewUrl: null as string | null,
    originalFileUrl: null as string | null,
    mediaType: null as "image" | "video" | "document" | "other" | null,
  });

  useEffect(() => {
    if (!open) {
      setErrorMessage(null);
      setFieldErrors({});
    }
  }, [open]);

  const assigneeOptions = useMemo(
    () => Array.from(new Set(tasks.map((task) => task.assignee))).sort(),
    [tasks],
  );
  const selectedBrandId = brands.some((brand) => brand.id === form.brandId)
    ? form.brandId
    : brands[0]?.id ?? "";
  const selectedBrand = brands.find((brand) => brand.id === selectedBrandId) ?? null;

  const updateField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => {
      if (!current[key]) {
        return current;
      }

      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const requiredFields = {
    brandId: selectedBrandId,
    platform: form.platform,
    contentType: form.contentType.trim(),
    assignedUser: form.assignedUser.trim(),
    title: form.title.trim(),
    scheduledDate: form.scheduledDate.trim(),
    scheduledTime: form.scheduledTime.trim(),
  } as const;

  const hasMissingRequiredFields = Object.values(requiredFields).some((value) => !value);

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};

    if (!selectedBrandId) {
      nextErrors.brandId = "Marka zorunludur";
    }

    if (!form.platform) {
      nextErrors.platform = "Platform zorunludur";
    }

    if (!form.contentType.trim()) {
      nextErrors.contentType = "İçerik türü zorunludur";
    }

    if (!form.assignedUser.trim()) {
      nextErrors.assignedUser = "Atanan kişi zorunludur";
    }

    if (!form.title.trim()) {
      nextErrors.title = "Başlık zorunludur";
    }

    if (!form.scheduledDate.trim()) {
      nextErrors.scheduledDate = "Yayın tarihi zorunludur";
    }

    if (!form.scheduledTime.trim()) {
      nextErrors.scheduledTime = "Yayın saati zorunludur";
    }

    setFieldErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      setErrorMessage("Lütfen zorunlu alanları doldurun");
      return false;
    }

    return true;
  };

  const handleSubmit = async (submitMode: "draft" | "client_review") => {
    if (selectedBrand?.status === "inactive") {
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsSaving(true);
    setErrorMessage(null);

    try {
      const taskId = await createCalendarTask({
        ...form,
        brandId: selectedBrandId,
        brief: form.brief || "Takvim üzerinden oluşturulan içerik brifi.",
        caption: form.caption || "Açıklama metni henüz eklenmedi.",
        optionalFileName: form.optionalFileName || null,
        thumbnailUrl: form.thumbnailUrl,
        previewUrl: form.previewUrl,
        originalFileUrl: form.originalFileUrl,
        mediaType: form.mediaType,
        submitMode,
      });

      onOpenChange(false);
      setForm({
        brandId: brands[0]?.id ?? "",
        platform: "Instagram",
        contentType: "Post",
        title: "",
        brief: "",
        caption: "",
        scheduledDate: "2026-03-25",
        scheduledTime: "10:00",
        assignedUser: "Ajans Ekibi",
        optionalFileName: "",
        thumbnailUrl: null,
        previewUrl: null,
        originalFileUrl: null,
        mediaType: null,
      });
      router.push(`/projects/${taskId}`);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? `İçerik oluşturulamadı: ${error.message}` : "İçerik oluşturulamadı.",
      );
    } finally {
      setIsSaving(false);
    }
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
        optionalFileName: uploaded.fileName,
        thumbnailUrl: uploaded.mediaType === "image" ? uploaded.publicUrl : null,
        previewUrl: uploaded.publicUrl,
        originalFileUrl: uploaded.publicUrl,
        mediaType: uploaded.mediaType,
      }));
      setErrorMessage(null);
      notify("Dosya seçildi.");
    } catch {
      notify("Dosya yüklenemedi", "error");
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  const isActionDisabled =
    isSaving || isUploading || hasMissingRequiredFields || selectedBrand?.status === "inactive";

  return (
    <SheetFormLayout
      open={open}
      onOpenChange={onOpenChange}
      title="Yeni İçerik Ekle"
      description="Takvim üzerinden yeni bir içerik kartı oluşturun ve ister taslak kaydedin ister doğrudan müşteri onayına gönderin."
      bodyClassName="pb-5"
      footer={
        <>
          {hasMissingRequiredFields && !isSaving && !isUploading ? (
            <p className="mb-3 text-xs text-slate-500">Göndermek için zorunlu alanları doldurun</p>
          ) : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              disabled={isActionDisabled}
              variant="outline"
              className="h-12 flex-1 rounded-2xl border-slate-200 bg-white"
              onClick={() => handleSubmit("draft")}
            >
              {isSaving ? "Kaydediliyor..." : "Taslak olarak kaydet"}
            </Button>
            <Button
              disabled={isActionDisabled}
              className="h-12 flex-1 rounded-2xl bg-slate-950 hover:bg-slate-800"
              onClick={() => handleSubmit("client_review")}
            >
              {isSaving ? "Gönderiliyor..." : "Müşteri onayına gönder"}
            </Button>
          </div>
        </>
      }
    >
      <div className="space-y-5 pb-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Marka</span>
              <select
                value={selectedBrandId}
                onChange={(event) => updateField("brandId", event.target.value)}
                className={`h-12 w-full rounded-2xl border bg-white px-4 text-sm text-slate-700 outline-none focus:border-slate-400 ${
                  fieldErrors.brandId ? "border-rose-300 bg-rose-50" : "border-slate-200"
                }`}
              >
                {brands.map((brand) => (
                  <option key={brand.id} value={brand.id} disabled={brand.status === "inactive"}>
                    {brand.name} {brand.status === "inactive" ? "(pasif)" : ""}
                  </option>
                ))}
              </select>
              {fieldErrors.brandId ? (
                <p className="text-xs text-rose-600">{fieldErrors.brandId}</p>
              ) : null}
            </label>

            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Platform</span>
              <select
                value={form.platform}
                onChange={(event) => updateField("platform", event.target.value as (typeof platforms)[number])}
                className={`h-12 w-full rounded-2xl border bg-white px-4 text-sm text-slate-700 outline-none focus:border-slate-400 ${
                  fieldErrors.platform ? "border-rose-300 bg-rose-50" : "border-slate-200"
                }`}
              >
                {platforms.map((platform) => (
                  <option key={platform} value={platform}>
                    {platform}
                  </option>
                ))}
              </select>
              {fieldErrors.platform ? (
                <p className="text-xs text-rose-600">{fieldErrors.platform}</p>
              ) : null}
            </label>
          </div>

          {selectedBrand?.status === "inactive" ? (
            <div className="rounded-[22px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
              Pasif markalar için yeni içerik oluşturma varsayılan olarak kapalıdır. Markayı önce aktif duruma getirin.
            </div>
          ) : null}

          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>İçerik Türü</span>
              <select
                value={form.contentType}
                onChange={(event) => updateField("contentType", event.target.value as (typeof contentTypes)[number])}
                className={`h-12 w-full rounded-2xl border bg-white px-4 text-sm text-slate-700 outline-none focus:border-slate-400 ${
                  fieldErrors.contentType ? "border-rose-300 bg-rose-50" : "border-slate-200"
                }`}
              >
                {contentTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {fieldErrors.contentType ? (
                <p className="text-xs text-rose-600">{fieldErrors.contentType}</p>
              ) : null}
            </label>

            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Atanan Kişi</span>
              <select
                value={form.assignedUser}
                onChange={(event) => updateField("assignedUser", event.target.value)}
                className={`h-12 w-full rounded-2xl border bg-white px-4 text-sm text-slate-700 outline-none focus:border-slate-400 ${
                  fieldErrors.assignedUser ? "border-rose-300 bg-rose-50" : "border-slate-200"
                }`}
              >
                {assigneeOptions.map((assignee) => (
                  <option key={assignee} value={assignee}>
                    {assignee}
                  </option>
                ))}
              </select>
              {fieldErrors.assignedUser ? (
                <p className="text-xs text-rose-600">{fieldErrors.assignedUser}</p>
              ) : null}
            </label>
          </div>

          <label className="space-y-2 text-sm font-medium text-slate-700">
            <span>Başlık</span>
            <Input
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              className={`h-12 rounded-2xl bg-white ${fieldErrors.title ? "border-rose-300 bg-rose-50" : "border-slate-200"}`}
              placeholder="Örnek: Nisan lansman reels postu"
            />
            {fieldErrors.title ? (
              <p className="text-xs text-rose-600">{fieldErrors.title}</p>
            ) : null}
          </label>

          <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Brif</span>
            <textarea
              value={form.brief}
              onChange={(event) => updateField("brief", event.target.value)}
              className="min-h-24 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-slate-400"
              placeholder="İçeriğin temel amacı, ton ve mesaj notları"
            />
          </label>

          <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Açıklama Metni</span>
            <textarea
              value={form.caption}
              onChange={(event) => updateField("caption", event.target.value)}
              className="min-h-24 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-slate-400"
              placeholder="Sosyal medya caption taslagi"
            />
          </label>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Yayın Tarihi</span>
              <Input
                type="date"
                value={form.scheduledDate}
                onChange={(event) => updateField("scheduledDate", event.target.value)}
                className={`h-12 rounded-2xl bg-white ${fieldErrors.scheduledDate ? "border-rose-300 bg-rose-50" : "border-slate-200"}`}
              />
              {fieldErrors.scheduledDate ? (
                <p className="text-xs text-rose-600">{fieldErrors.scheduledDate}</p>
              ) : null}
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Yayın Saati</span>
              <Input
                type="time"
                value={form.scheduledTime}
                onChange={(event) => updateField("scheduledTime", event.target.value)}
                className={`h-12 rounded-2xl bg-white ${fieldErrors.scheduledTime ? "border-rose-300 bg-rose-50" : "border-slate-200"}`}
              />
              {fieldErrors.scheduledTime ? (
                <p className="text-xs text-rose-600">{fieldErrors.scheduledTime}</p>
              ) : null}
            </label>
          </div>

          <label className="space-y-2 text-sm font-medium text-slate-700">
            <span>Ek Dosya</span>
            {form.previewUrl || form.thumbnailUrl || form.originalFileUrl ? (
              <div className="max-h-64 overflow-y-auto">
                <MediaPreview
                  thumbnailUrl={form.thumbnailUrl}
                  previewUrl={form.previewUrl}
                  originalFileUrl={form.originalFileUrl}
                  mediaType={form.mediaType}
                  alt="İçerik önizlemesi"
                  className="mb-3"
                  aspectClassName="aspect-[4/3]"
                />
              </div>
            ) : null}
            <Input
              type="file"
              onChange={handleFileChange}
              className="h-12 rounded-2xl border-slate-200 bg-white"
            />
            <p className="text-xs text-slate-500">
              {isUploading
                ? "Dosya yükleniyor..."
                : form.optionalFileName
                  ? `${form.optionalFileName} yüklendi`
                  : "Görsel veya video yükleyebilirsiniz."}
            </p>
          </label>

          {errorMessage ? (
            <div className="rounded-[22px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {errorMessage}
            </div>
          ) : null}
      </div>
    </SheetFormLayout>
  );
}
