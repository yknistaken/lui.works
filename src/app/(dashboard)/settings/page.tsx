import { EmptyStateCard } from "@/components/shared/empty-state-card";
import { PageSection } from "@/components/shared/page-section";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
        <PageSection
          eyebrow="Ayarlar"
          title="Rol, bildirim ve panel tercihleri bu bolumde toplanacak"
          description="Ilk iskelette yalnizca modern bir ayarlar kabugu olusturuldu. Sistem ayarlari sonraki fazda gelecek."
        />
      </section>
      <EmptyStateCard
        title="Ayarlar iskeleti"
        description="Bildirim tercihleri, ekip rolleri ve organizasyon ayarlari burada konumlanacak."
        actionLabel="Ayar panelleri sonraki adimda"
      />
    </div>
  );
}
