"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="tr">
      <body className="min-h-screen bg-[radial-gradient(circle_at_top,#dbeafe,transparent_24%),linear-gradient(180deg,#f8fafc_0%,#eef2ff_100%)] p-6">
        <main className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-2xl items-center justify-center">
          <div className="w-full rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
            <div className="space-y-3">
              <div className="text-xs font-medium tracking-[0.2em] uppercase text-slate-400">
                Application Error
              </div>
              <h1 className="text-2xl font-semibold text-slate-950">Beklenmeyen bir hata olustu</h1>
              <p className="text-sm leading-6 text-slate-500">
                Uygulama kontrollu sekilde durduruldu. Tekrar deneyebilir veya giris ekranina donebilirsiniz.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-2xl bg-slate-950 hover:bg-slate-800" onClick={reset}>
                Tekrar dene
              </Button>
              <a
                href="/login"
                className="inline-flex h-8 items-center justify-center rounded-2xl border border-slate-200 px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Login sayfasina don
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
