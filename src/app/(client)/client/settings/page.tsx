import { EmptyStateCard } from "@/components/shared/empty-state-card";
import { PageSection } from "@/components/shared/page-section";

export default function ClientSettingsPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
        <PageSection
          eyebrow="Hesap Ayarlari"
          title="Profil ve bildirim tercihleri burada yer alacak"
          description="Mock surumde bu alan yalnizca layout ve erisim akisini gostermek icin hazirlandi."
        />
      </section>
      <EmptyStateCard
        title="Musteri ayarlari kabugu"
        description="Bildirim secenekleri, sifre islemleri ve ekip iletisim bilgileri sonra eklenecek."
        actionLabel="Tercih ekranlari sonraki adimda"
      />
    </div>
  );
}
