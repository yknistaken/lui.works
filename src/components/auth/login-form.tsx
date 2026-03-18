"use client";

import { useActionState } from "react";

import { ArrowRight, KeyRound, Mail } from "lucide-react";
import { useFormStatus } from "react-dom";

import { loginAction, type LoginActionState } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialState: LoginActionState = {
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="h-12 w-full rounded-2xl bg-slate-950 text-sm font-medium hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Giriş yapılıyor..." : "Giriş yap"}
      {!pending ? <ArrowRight className="size-4" /> : null}
    </Button>
  );
}

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, initialState);

  return (
    <div className="grid overflow-hidden rounded-[32px] border border-white/70 bg-white shadow-[0_32px_80px_-40px_rgba(15,23,42,0.35)] lg:grid-cols-[1.02fr_0.98fr]">
      <div className="relative hidden min-h-[620px] flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.14),_transparent_34%),linear-gradient(150deg,#0f172a,#111827_48%,#1e293b)] p-10 text-white lg:flex">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent,rgba(255,255,255,0.05)_38%,transparent_62%)]" />
        <div className="relative space-y-8">
          <div className="flex items-center gap-4">
            <div className="flex size-16 items-center justify-center rounded-[20px] border border-white/10 bg-white/10 text-lg font-semibold tracking-[0.18em] uppercase">
              ld
            </div>
            <div className="space-y-1">
              <div className="text-xs font-medium tracking-[0.28em] uppercase text-white/60">Ajans Paneli</div>
              <div className="text-3xl font-semibold">lui dijital</div>
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="max-w-md text-4xl leading-tight font-semibold">
              Dijital operasyonlarınızı tek panelden yönetin.
            </h1>
            <p className="max-w-md text-sm leading-7 text-white/72">
              Marka yönetimi, içerik planlama, müşteri onayı ve operasyon takibini tek akışta birleştiren yönetim alanı.
            </p>
          </div>
        </div>

        <div className="relative rounded-[28px] border border-white/10 bg-white/8 p-6 backdrop-blur-sm">
          <div className="text-xs font-medium tracking-[0.18em] uppercase text-white/60">Tek Panel</div>
          <div className="mt-3 text-2xl font-semibold">Operasyon + Onay + Planlama</div>
          <p className="mt-3 text-sm leading-6 text-white/72">
            Ajans ve müşteri akışlarını tek merkezden, sade ve tutarlı bir deneyimle yönetin.
          </p>
        </div>
      </div>

      <div className="bg-white p-8 sm:p-10">
        <div className="mx-auto flex h-full w-full max-w-md flex-col justify-center">
          <div className="mb-8 space-y-3">
            <span className="inline-flex w-fit items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium tracking-[0.18em] uppercase text-slate-600">
              Güvenli Giriş
            </span>
            <div className="space-y-2">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">Tekrar hoş geldiniz</h2>
              <p className="text-sm leading-6 text-slate-600">
                Hesabınıza giriş yaparak markanıza ait operasyon ve onay süreçlerine devam edin.
              </p>
            </div>
          </div>

          <form action={formAction} className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700" htmlFor="email">
                E-posta adresi
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="ornek@lui.works"
                  className="h-12 rounded-2xl border-slate-200 bg-slate-50 pl-11 text-slate-950"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700" htmlFor="password">
                Şifre
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Şifrenizi girin"
                  className="h-12 rounded-2xl border-slate-200 bg-slate-50 pl-11 text-slate-950"
                />
              </div>
            </div>

            {state.error ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {state.error}
              </div>
            ) : null}

            <SubmitButton />
          </form>
        </div>
      </div>
    </div>
  );
}
