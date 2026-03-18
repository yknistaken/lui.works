"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import type { MockBrand, RequestPriority, SocialPlatform } from "@/lib/mock-data";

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
    note: "",
  });
  const [isSaving, setIsSaving] = useState(false);

  const updateField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = async () => {
    setIsSaving(true);
    await onSubmit({
      ...form,
      attachmentName: form.attachmentName || null,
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
      note: "",
    });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full border-slate-200 bg-slate-50 p-0 sm:max-w-[720px]">
        <SheetHeader className="border-b border-slate-200 bg-white p-6 text-left">
          <SheetTitle>Yeni Talep Oluştur</SheetTitle>
          <SheetDescription>Müşteri talebinizi ajans ekibine iletin.</SheetDescription>
        </SheetHeader>
        <div className="space-y-5 p-6">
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
            <Input type="file" onChange={(event) => updateField("attachmentName", event.target.files?.[0]?.name ?? "")} className="h-12 rounded-2xl border-slate-200 bg-white" />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            <span>Not</span>
            <textarea value={form.note} onChange={(event) => updateField("note", event.target.value)} className="min-h-24 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none" />
          </label>
          <div className="flex gap-3 border-t border-slate-200 pt-4">
            <Button variant="outline" className="h-12 flex-1 rounded-2xl border-slate-200 bg-white" onClick={() => onOpenChange(false)}>
              İptal
            </Button>
            <Button disabled={isSaving || !form.title.trim() || !form.description.trim()} className="h-12 flex-1 rounded-2xl bg-slate-950 hover:bg-slate-800" onClick={handleSubmit}>
              {isSaving ? "Kaydediliyor..." : "Talep Oluştur"}
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
