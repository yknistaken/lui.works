import { BrandLogo } from "@/components/brands/brand-logo";
import { BrandStatusPill } from "@/components/brands/brand-status-pill";
import { Badge } from "@/components/ui/badge";
import type { MockBrand } from "@/lib/mock-data";

type BrandDetailHeaderProps = {
  brand: MockBrand;
  totalTasks: number;
  pendingApprovals: number;
};

export function BrandDetailHeader({ brand, totalTasks, pendingApprovals }: BrandDetailHeaderProps) {
  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-5">
          <BrandLogo brand={brand} className="size-16" />
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-semibold tracking-tight text-slate-950">{brand.name}</h1>
              <BrandStatusPill status={brand.status} />
            </div>
            <p className="max-w-3xl text-sm leading-6 text-slate-500">{brand.summary}</p>
            <div className="flex flex-wrap gap-4 text-sm text-slate-500">
              <span>Sektör: {brand.sector}</span>
              <span>Ajans sorumlusu: {brand.agencyManager}</span>
              <span>Müşteri sorumlusu: {brand.clientManager.join(", ")}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {brand.activeSocialPlatforms.map((platform) => (
                <Badge key={platform} className="rounded-full border-0 bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700">
                  {platform}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:w-[320px]">
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-sm text-slate-400">Toplam görev</div>
            <div className="mt-1 text-2xl font-semibold text-slate-950">{totalTasks}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-sm text-slate-400">Bekleyen onay</div>
            <div className="mt-1 text-2xl font-semibold text-slate-950">{pendingApprovals}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
