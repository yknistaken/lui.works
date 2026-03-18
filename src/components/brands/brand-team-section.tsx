import { Mail, Phone, UserRound, UsersRound } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import type { MockBrand } from "@/lib/mock-data";

type BrandTeamSectionProps = {
  brand: MockBrand;
};

export function BrandTeamSection({ brand }: BrandTeamSectionProps) {
  return (
    <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
      <CardContent className="space-y-5 p-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">Yöneticiler ve ekip</h2>
          <p className="mt-1 text-sm text-slate-500">Müşteri kişilerini ve ajans ekibini tek yerde görüntüleyin.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[24px] bg-slate-50 p-5">
            <div className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-400">Müşteri kişileri</div>
            <div className="mt-3 space-y-3 text-sm text-slate-600">
              {brand.clientContacts.map((contact) => (
                <div key={contact.id} className="rounded-2xl bg-white px-4 py-3">
                  <div className="inline-flex items-center gap-2 font-medium text-slate-900">
                    <UserRound className="size-4" />
                    {contact.name}
                    {contact.isManager ? (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                        Sorumlu
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-2 inline-flex items-center gap-2">
                    <Mail className="size-4" />
                    {contact.email}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-2">
                    <Phone className="size-4" />
                    {contact.phone}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] bg-slate-50 p-5">
            <div className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-400">Ajans sorumlusu</div>
            <div className="mt-3 space-y-3 text-sm text-slate-600">
              <div className="inline-flex items-center gap-2">
                <UserRound className="size-4" />
                {brand.agencyManager}
              </div>
              <div className="inline-flex items-center gap-2">
                <UsersRound className="size-4" />
                {brand.assignedTeamMembers.join(", ") || "Ekip ataması yok"}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
