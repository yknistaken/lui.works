"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { useTasks } from "@/components/providers/tasks-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { SocialPlatform } from "@/lib/mock-data";

type ContentCreateDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const platforms = ["Instagram", "Facebook", "TikTok", "LinkedIn", "YouTube"] as const;
const contentTypes = ["Post", "Reels", "Story", "Video", "Banner"] as const;

export function ContentCreateDialog({ open, onOpenChange }: ContentCreateDialogProps) {
  const router = useRouter();
  const { tasks, brands, createCalendarTask } = useTasks();
  const [isSaving, setIsSaving] = useState(false);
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
  });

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
  };

  const handleSubmit = async (submitMode: "draft" | "client_review") => {
    if (selectedBrand?.status === "inactive") {
      return;
    }

    setIsSaving(true);
    const taskId = await createCalendarTask({
      ...form,
      brandId: selectedBrandId,
      brief: form.brief || "Takvim üzerinden oluşturulan içerik brifi.",
      caption: form.caption || "Açıklama metni henüz eklenmedi.",
      optionalFileName: form.optionalFileName || null,
      submitMode,
    });
    setIsSaving(false);
    onOpenChange(false);
    router.push(`/projects/${taskId}`);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full border-slate-200 bg-slate-50 p-0 sm:max-w-[640px]">
        <SheetHeader className="border-b border-slate-200 bg-white p-6 text-left">
          <SheetTitle>Yeni İçerik Ekle</SheetTitle>
          <SheetDescription>
            Takvim üzerinden yeni bir içerik kartı oluşturun ve ister taslak kaydedin ister doğrudan müşteri onayına gönderin.
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-5 p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Marka</span>
              <select
                value={selectedBrandId}
                onChange={(event) => updateField("brandId", event.target.value)}
                className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-slate-400"
              >
                {brands.map((brand) => (
                  <option key={brand.id} value={brand.id} disabled={brand.status === "inactive"}>
                    {brand.name} {brand.status === "inactive" ? "(pasif)" : ""}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Platform</span>
              <select
                value={form.platform}
                onChange={(event) => updateField("platform", event.target.value as (typeof platforms)[number])}
                className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-slate-400"
              >
                {platforms.map((platform) => (
                  <option key={platform} value={platform}>
                    {platform}
                  </option>
                ))}
              </select>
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
                className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-slate-400"
              >
                {contentTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Atanan Kişi</span>
              <select
                value={form.assignedUser}
                onChange={(event) => updateField("assignedUser", event.target.value)}
                className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-slate-400"
              >
                {assigneeOptions.map((assignee) => (
                  <option key={assignee} value={assignee}>
                    {assignee}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Başlık</span>
            <Input value={form.title} onChange={(event) => updateField("title", event.target.value)} className="h-12 rounded-2xl border-slate-200 bg-white" placeholder="Örnek: Nisan lansman reels postu" />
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
              <Input type="date" value={form.scheduledDate} onChange={(event) => updateField("scheduledDate", event.target.value)} className="h-12 rounded-2xl border-slate-200 bg-white" />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Yayın Saati</span>
              <Input type="time" value={form.scheduledTime} onChange={(event) => updateField("scheduledTime", event.target.value)} className="h-12 rounded-2xl border-slate-200 bg-white" />
            </label>
          </div>

          <label className="space-y-2 text-sm font-medium text-slate-700">
            <span>Ek Dosya</span>
            <Input
              type="file"
              onChange={(event) => updateField("optionalFileName", event.target.files?.[0]?.name ?? "")}
              className="h-12 rounded-2xl border-slate-200 bg-white"
            />
          </label>

          <div className="flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row">
            <Button
              disabled={isSaving || !form.title.trim() || selectedBrand?.status === "inactive"}
              variant="outline"
              className="h-12 flex-1 rounded-2xl border-slate-200 bg-white"
              onClick={() => handleSubmit("draft")}
            >
              {isSaving ? "Kaydediliyor..." : "Taslak olarak kaydet"}
            </Button>
            <Button
              disabled={isSaving || !form.title.trim() || selectedBrand?.status === "inactive"}
              className="h-12 flex-1 rounded-2xl bg-slate-950 hover:bg-slate-800"
              onClick={() => handleSubmit("client_review")}
            >
              {isSaving ? "Gönderiliyor..." : "Müşteri onayına gönder"}
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
