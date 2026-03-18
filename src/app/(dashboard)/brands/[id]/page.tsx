import { BrandDetailWorkspace } from "@/components/brands/brand-detail-workspace";

export default async function BrandDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <BrandDetailWorkspace brandId={id} />;
}
