import Link from "next/link";

import { ChevronRight, PencilLine, ShieldBan } from "lucide-react";

import { BrandLogo } from "@/components/brands/brand-logo";
import { BrandStatusPill } from "@/components/brands/brand-status-pill";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { MockBrand } from "@/lib/mock-data";

type BrandTableRow = {
  brand: MockBrand;
  totalTasks: number;
  pendingApprovals: number;
};

type BrandTableProps = {
  rows: BrandTableRow[];
  canManage: boolean;
  onEdit: (brand: MockBrand) => void;
  onArchive: (brandId: string) => void;
};

export function BrandTable({ rows, canManage, onEdit, onArchive }: BrandTableProps) {
  return (
    <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
      <CardContent className="p-0">
        <div className="hidden grid-cols-[2fr_1fr_1fr_0.9fr_0.9fr_0.8fr_150px] gap-4 border-b border-slate-200 px-6 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-slate-400 lg:grid">
          <div>Marka</div>
          <div>Sektör</div>
          <div>Yönetici</div>
          <div>Platform</div>
          <div>Toplam görev</div>
          <div>Durum</div>
          <div />
        </div>

        <div className="divide-y divide-slate-200">
          {rows.map(({ brand, totalTasks, pendingApprovals }) => (
            <div
              key={brand.id}
              className="grid gap-4 px-6 py-5 transition hover:bg-slate-50 lg:grid-cols-[2fr_1fr_1fr_0.9fr_0.9fr_0.8fr_150px] lg:items-center"
            >
              <Link href={`/brands/${brand.id}`} className="flex items-center gap-4">
                <BrandLogo brand={brand} className="size-12" />
                <div className="space-y-1">
                  <div className="font-semibold text-slate-950">{brand.name}</div>
                  <div className="text-sm text-slate-500">
                    {pendingApprovals} bekleyen onay | {brand.clientManager.join(", ")}
                  </div>
                </div>
              </Link>
              <div className="text-sm text-slate-600">{brand.industry}</div>
              <div className="text-sm text-slate-600">{brand.agencyManager}</div>
              <div className="text-sm text-slate-600">{brand.activeSocialPlatforms.length}</div>
              <div className="text-sm text-slate-600">{totalTasks}</div>
              <div>
                <BrandStatusPill status={brand.status} />
              </div>
              <div className="flex items-center justify-end gap-2">
                {canManage ? (
                  <Button variant="ghost" size="icon-sm" onClick={() => onEdit(brand)}>
                    <PencilLine className="size-4" />
                  </Button>
                ) : null}
                {canManage ? (
                  <Button variant="ghost" size="icon-sm" onClick={() => onArchive(brand.id)}>
                    <ShieldBan className="size-4 text-rose-600" />
                  </Button>
                ) : null}
                <Link href={`/brands/${brand.id}`} className="inline-flex items-center justify-center rounded-xl p-2 text-slate-400">
                  <ChevronRight className="size-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
