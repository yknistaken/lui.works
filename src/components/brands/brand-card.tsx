import Link from "next/link";

import { Clock3, PencilLine, ShieldBan, UsersRound } from "lucide-react";

import { BrandLogo } from "@/components/brands/brand-logo";
import { BrandStatusPill } from "@/components/brands/brand-status-pill";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { MockBrand } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type BrandCardProps = {
  brand: MockBrand;
  totalTasks: number;
  pendingApprovals: number;
  canManage: boolean;
  onEdit: () => void;
  onArchive: () => void;
};

export function BrandCard({
  brand,
  totalTasks,
  pendingApprovals,
  canManage,
  onEdit,
  onArchive,
}: BrandCardProps) {
  return (
    <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
      <CardContent className="space-y-5 p-6">
        <div className={`rounded-[24px] bg-gradient-to-br ${brand.accent} p-5`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <BrandLogo brand={brand} />
              <div className="space-y-1">
                <div className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-500">
                  {brand.industry}
                </div>
                <h3 className="text-xl font-semibold text-slate-950">{brand.name}</h3>
              </div>
            </div>
            <BrandStatusPill status={brand.status} />
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">{brand.summary}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-sm text-slate-400">Ajans yoneticisi</div>
            <div className="mt-1 font-semibold text-slate-950">{brand.agencyManager}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-sm text-slate-400">Aktif platform</div>
            <div className="mt-1 font-semibold text-slate-950">{brand.activeSocialPlatforms.length}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-sm text-slate-400">Toplam gorev</div>
            <div className="mt-1 font-semibold text-slate-950">{totalTasks}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-sm text-slate-400">Bekleyen onay</div>
            <div className="mt-1 font-semibold text-slate-950">{pendingApprovals}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
          <div className="inline-flex items-center gap-2">
            <UsersRound className="size-4" />
            {brand.assignedTeamMembers.length} ekip üyesi
          </div>
          <div className="inline-flex items-center gap-2">
            <Clock3 className="size-4" />
            {brand.clientManager.join(", ")}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={`/brands/${brand.id}`}
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-10 rounded-2xl bg-slate-950 px-4 hover:bg-slate-800",
            )}
          >
            Marka detayı
          </Link>
          {canManage ? (
            <Button variant="outline" className="h-10 rounded-2xl border-slate-200 px-4" onClick={onEdit}>
              <PencilLine className="size-4" />
              Düzenle
            </Button>
          ) : null}
          {canManage ? (
            <Button
              variant="ghost"
              className="h-10 rounded-2xl px-4 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
              onClick={onArchive}
            >
              <ShieldBan className="size-4" />
              Pasife al
            </Button>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
