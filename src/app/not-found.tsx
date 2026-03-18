export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#dbeafe,transparent_24%),linear-gradient(180deg,#f8fafc_0%,#eef2ff_100%)] p-6">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-2xl items-center justify-center">
        <div className="w-full rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="text-xs font-medium tracking-[0.2em] uppercase text-slate-400">404</div>
          <h1 className="mt-3 text-2xl font-semibold text-slate-950">Aradiginiz sayfa bulunamadi</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Bu kayit silinmis, tasinmis ya da size acik olmayan bir panel olabilir.
          </p>
        </div>
      </div>
    </main>
  );
}
