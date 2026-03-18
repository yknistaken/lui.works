import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { MockBrand } from "@/lib/mock-data";

type BrandPlatformSectionProps = {
  brand: MockBrand;
};

export function BrandPlatformSection({ brand }: BrandPlatformSectionProps) {
  return (
    <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
      <CardContent className="space-y-5 p-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">Aktif platformlar</h2>
          <p className="mt-1 text-sm text-slate-500">Bu marka icin aktif operasyon yurutulen kanallar.</p>
        </div>

        <div className="flex flex-wrap gap-3">
          {brand.activeSocialPlatforms.map((platform) => (
            <Badge key={platform} className="rounded-full border-0 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
              {platform}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
