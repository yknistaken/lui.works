"use client";

import { useEffect, useMemo, useState } from "react";

import Image from "next/image";
import { Plus, Upload, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { ClientContact, MockBrand, SocialPlatform } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const platforms: SocialPlatform[] = ["Instagram", "Facebook", "TikTok", "LinkedIn", "YouTube"];

type BrandFormValues = {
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

type BrandFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  brand: MockBrand | null;
  assigneeOptions: string[];
  onSubmit: (values: BrandFormValues) => Promise<void>;
};

const emptyValues: BrandFormValues = {
  name: "",
  description: "",
  sector: "",
  logoUrl: null,
  clientManager: [],
  clientContacts: [
    {
      id: "contact-1",
      name: "",
      email: "",
      phone: "",
      isManager: true,
    },
  ],
  agencyManager: "",
  assignedTeamMembers: [],
  activeSocialPlatforms: ["Instagram"],
  status: "active",
};

function getInitialValues(brand: MockBrand | null): BrandFormValues {
  if (!brand) {
    return emptyValues;
  }

  return {
    name: brand.name,
    description: brand.description || brand.summary,
    sector: brand.sector || brand.industry,
    logoUrl: brand.logoUrl,
    clientManager: brand.clientManager,
    clientContacts: brand.clientContacts,
    agencyManager: brand.agencyManager,
    assignedTeamMembers: brand.assignedTeamMembers,
    activeSocialPlatforms: brand.activeSocialPlatforms,
    status: brand.status,
  };
}

export function BrandFormDialog({
  open,
  onOpenChange,
  brand,
  assigneeOptions,
  onSubmit,
}: BrandFormDialogProps) {
  const [values, setValues] = useState<BrandFormValues>(() => getInitialValues(brand));
  const [isSaving, setIsSaving] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(brand?.logoUrl ?? null);

  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const managerOptions = useMemo(() => {
    const optionSet = new Set([...assigneeOptions, values.agencyManager].filter(Boolean));
    return Array.from(optionSet).sort();
  }, [assigneeOptions, values.agencyManager]);

  const updateField = <K extends keyof BrandFormValues>(key: K, value: BrandFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const updateContact = <K extends keyof ClientContact>(
    contactId: string,
    key: K,
    value: ClientContact[K],
  ) => {
    setValues((current) => {
      const nextContacts = current.clientContacts.map((contact) =>
        contact.id === contactId ? { ...contact, [key]: value } : contact,
      );
      const nextManagers = nextContacts.filter((contact) => contact.isManager).map((contact) => contact.name).filter(Boolean);

      return {
        ...current,
        clientContacts: nextContacts,
        clientManager: nextManagers,
      };
    });
  };

  const toggleContactManager = (contactId: string) => {
    setValues((current) => {
      const managerCount = current.clientContacts.filter((contact) => contact.isManager).length;

      const nextContacts = current.clientContacts.map((contact) => {
        if (contact.id !== contactId) {
          return contact;
        }

        if (!contact.isManager && managerCount >= 5) {
          return contact;
        }

        return {
          ...contact,
          isManager: !contact.isManager,
        };
      });

      return {
        ...current,
        clientContacts: nextContacts,
        clientManager: nextContacts.filter((contact) => contact.isManager).map((contact) => contact.name).filter(Boolean),
      };
    });
  };

  const addContact = () => {
    setValues((current) => ({
      ...current,
      clientContacts: [
        ...current.clientContacts,
        {
          id: `contact-${Date.now()}`,
          name: "",
          email: "",
          phone: "",
          isManager: false,
        },
      ],
    }));
  };

  const removeContact = (contactId: string) => {
    setValues((current) => {
      const nextContacts = current.clientContacts.filter((contact) => contact.id !== contactId);
      return {
        ...current,
        clientContacts: nextContacts.length
          ? nextContacts
          : [
              {
                id: "contact-1",
                name: "",
                email: "",
                phone: "",
                isManager: true,
              },
            ],
        clientManager: nextContacts.filter((contact) => contact.isManager).map((contact) => contact.name).filter(Boolean),
      };
    });
  };

  const toggleTeamMember = (member: string) => {
    setValues((current) => ({
      ...current,
      assignedTeamMembers: current.assignedTeamMembers.includes(member)
        ? current.assignedTeamMembers.filter((item) => item !== member)
        : [...current.assignedTeamMembers, member],
    }));
  };

  const togglePlatform = (platform: SocialPlatform) => {
    setValues((current) => ({
      ...current,
      activeSocialPlatforms: current.activeSocialPlatforms.includes(platform)
        ? current.activeSocialPlatforms.filter((item) => item !== platform)
        : [...current.activeSocialPlatforms, platform],
    }));
  };

  const handleLogoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (previewUrl?.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }

    const nextUrl = URL.createObjectURL(file);
    setPreviewUrl(nextUrl);
    updateField("logoUrl", nextUrl);
  };

  const handleSubmit = async () => {
    setIsSaving(true);
    await onSubmit({
      ...values,
      clientManager: values.clientContacts.filter((contact) => contact.isManager).map((contact) => contact.name).filter(Boolean),
    });
    setIsSaving(false);
    onOpenChange(false);
  };

  const selectedManagerCount = values.clientContacts.filter((contact) => contact.isManager).length;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full border-slate-200 bg-slate-50 p-0 sm:max-w-[760px]">
        <SheetHeader className="border-b border-slate-200 bg-white p-6 text-left">
          <SheetTitle>{brand ? "Markayı Düzenle" : "Marka Ekle"}</SheetTitle>
          <SheetDescription>
            Müşteri sorumlusu, ajans ekibi ve aktif platformları tek ekrandan yönetin.
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-5 p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Marka adı</span>
              <Input value={values.name} onChange={(event) => updateField("name", event.target.value)} className="h-12 rounded-2xl border-slate-200 bg-white" />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              <span>Sektör</span>
              <Input value={values.sector} onChange={(event) => updateField("sector", event.target.value)} className="h-12 rounded-2xl border-slate-200 bg-white" />
            </label>
          </div>

          <label className="space-y-2 text-sm font-medium text-slate-700">
            <span>Açıklama</span>
            <textarea
              value={values.description}
              onChange={(event) => updateField("description", event.target.value)}
              className="min-h-24 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-slate-400"
            />
          </label>

          <div className="space-y-2 text-sm font-medium text-slate-700">
            <span>Logo yükle</span>
            <div className="rounded-[24px] border border-dashed border-slate-300 bg-white p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex size-16 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  {previewUrl ? (
                    <Image
                      src={previewUrl}
                      alt="Logo önizleme"
                      width={64}
                      height={64}
                      unoptimized
                      className="size-16 object-contain"
                    />
                  ) : (
                    <span className="text-xs font-medium text-slate-400">Logo yok</span>
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 text-sm text-slate-500">
                    <Upload className="size-4" />
                    Logo seçildiğinde yerel önizleme kullanılır.
                  </div>
                  <Input
                    type="file"
                    className="mt-3 h-12 rounded-2xl border-slate-200 bg-white"
                    onChange={handleLogoChange}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 rounded-[24px] border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-slate-900">Müşteri kişileri</div>
                <div className="mt-1 text-sm text-slate-500">
                  En fazla 5 kişi müşteri sorumlusu seçilebilir. Diğer kişiler listede görünmeye devam eder.
                </div>
              </div>
              <Button variant="outline" className="rounded-2xl border-slate-200 bg-white" onClick={addContact}>
                <Plus className="size-4" />
                Kişi ekle
              </Button>
            </div>

            <div className="space-y-4">
              {values.clientContacts.map((contact, index) => {
                const managerLimitReached = !contact.isManager && selectedManagerCount >= 5;

                return (
                  <div key={contact.id} className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div className="text-sm font-semibold text-slate-900">Kişi {index + 1}</div>
                      {values.clientContacts.length > 1 ? (
                        <button
                          type="button"
                          onClick={() => removeContact(contact.id)}
                          className="inline-flex size-8 items-center justify-center rounded-xl text-slate-400 transition hover:bg-white hover:text-slate-700"
                        >
                          <X className="size-4" />
                        </button>
                      ) : null}
                    </div>

                    <div className="grid gap-3 md:grid-cols-3">
                      <Input
                        value={contact.name}
                        onChange={(event) => updateContact(contact.id, "name", event.target.value)}
                        placeholder="Müşteri sorumlusu adı"
                        className="h-11 rounded-2xl border-slate-200 bg-white"
                      />
                      <Input
                        value={contact.email}
                        onChange={(event) => updateContact(contact.id, "email", event.target.value)}
                        placeholder="Müşteri sorumlusu e-posta"
                        className="h-11 rounded-2xl border-slate-200 bg-white"
                      />
                      <Input
                        value={contact.phone}
                        onChange={(event) => updateContact(contact.id, "phone", event.target.value)}
                        placeholder="Müşteri sorumlusu telefonu"
                        className="h-11 rounded-2xl border-slate-200 bg-white"
                      />
                    </div>

                    <label
                      className={cn(
                        "mt-3 flex items-start gap-3 rounded-2xl bg-white px-4 py-3 text-sm text-slate-700",
                        managerLimitReached && "opacity-60",
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={contact.isManager}
                        disabled={managerLimitReached}
                        onChange={() => toggleContactManager(contact.id)}
                        className="mt-0.5 size-4 shrink-0"
                      />
                      <span>
                        <span className="block font-medium text-slate-900">Müşteri sorumlusu olarak işaretle</span>
                        <span className="mt-1 block text-slate-500">
                          Bu kişi marka kartı ve onay akışında öncelikli sorumlu olarak görünür.
                        </span>
                      </span>
                    </label>
                  </div>
                );
              })}
            </div>
          </div>

          <label className="space-y-2 text-sm font-medium text-slate-700">
            <span>Ajans sorumlusu</span>
            <select
              value={values.agencyManager}
              onChange={(event) => updateField("agencyManager", event.target.value)}
              className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-slate-400"
            >
              <option value="">Seçiniz</option>
              {managerOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-3 rounded-[24px] border border-slate-200 bg-white p-4">
              <div className="text-sm font-semibold text-slate-900">Atanan ekip üyeleri</div>
              <div className="grid gap-2 sm:grid-cols-2">
                {assigneeOptions.map((member) => (
                  <label key={member} className="flex items-start gap-3 rounded-2xl bg-slate-50 px-3 py-3 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={values.assignedTeamMembers.includes(member)}
                      onChange={() => toggleTeamMember(member)}
                      className="mt-0.5 size-4 shrink-0"
                    />
                    <span>{member}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-[24px] border border-slate-200 bg-white p-4">
              <div className="text-sm font-semibold text-slate-900">Aktif sosyal medya platformları</div>
              <div className="grid gap-2 sm:grid-cols-2">
                {platforms.map((platform) => (
                  <label key={platform} className="flex items-start gap-3 rounded-2xl bg-slate-50 px-3 py-3 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={values.activeSocialPlatforms.includes(platform)}
                      onChange={() => togglePlatform(platform)}
                      className="mt-0.5 size-4 shrink-0"
                    />
                    <span>{platform}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <label className="space-y-2 text-sm font-medium text-slate-700">
            <span>Durum</span>
            <select
              value={values.status}
              onChange={(event) => updateField("status", event.target.value as MockBrand["status"])}
              className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-slate-400"
            >
              <option value="active">Aktif</option>
              <option value="inactive">Pasif</option>
            </select>
          </label>

          <div className="flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row">
            <Button
              variant="outline"
              className="h-12 flex-1 rounded-2xl border-slate-200 bg-white"
              onClick={() => onOpenChange(false)}
            >
              İptal
            </Button>
            <Button
              disabled={
                isSaving ||
                !values.name.trim() ||
                !values.sector.trim() ||
                !values.clientContacts.some((contact) => contact.name.trim() && contact.email.trim())
              }
              className="h-12 flex-1 rounded-2xl bg-slate-950 hover:bg-slate-800"
              onClick={handleSubmit}
            >
              {isSaving ? "Kaydediliyor..." : "Kaydet"}
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
