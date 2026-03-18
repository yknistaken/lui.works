"use client";

import { Search, Sparkles } from "lucide-react";

import { logout } from "@/app/actions/auth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { roleLabels } from "@/lib/auth-config";
import type { MockSession } from "@/types/auth";

import { MobileSidebar } from "./mobile-sidebar";
import { Sidebar } from "./sidebar";

type TopbarProps = {
  session: MockSession;
  sidebarProps: React.ComponentProps<typeof Sidebar>;
};

export function Topbar({ session, sidebarProps }: TopbarProps) {
  const initials = session.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <MobileSidebar {...sidebarProps} />
          <div className="hidden rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm sm:flex sm:items-center sm:gap-3">
            <Sparkles className="size-4 text-sky-500" />
            <div className="text-sm text-slate-500">
              Süreçler tek panelde, kararlar tek akışta.
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden w-72 lg:block">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400" />
            <Input
              readOnly
              placeholder="Marka, proje veya iş ara..."
              className="h-11 rounded-2xl border-slate-200 bg-white pl-11 text-slate-500 shadow-sm"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex h-auto items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm transition hover:bg-slate-50">
              <Avatar className="size-9 rounded-xl">
                <AvatarFallback className="rounded-xl bg-slate-950 text-sm text-white">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="hidden text-left sm:block">
                <div className="text-sm font-medium text-slate-950">{session.name}</div>
                <div className="text-xs text-slate-500">{session.email}</div>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 rounded-2xl">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="space-y-1">
                  <div className="font-medium">{session.name}</div>
                  <div className="text-xs font-normal text-slate-500">{session.email}</div>
                </DropdownMenuLabel>
                <DropdownMenuItem className="justify-between">
                  Rol
                  <Badge variant="secondary" className="rounded-full">
                    {roleLabels[session.role]}
                  </Badge>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <form action={logout}>
                <button
                  type="submit"
                  className="w-full rounded-xl px-2 py-2 text-left text-sm text-rose-600 transition hover:bg-rose-50"
                >
                  Çıkış Yap
                </button>
              </form>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="rounded-[28px] border border-slate-200 bg-white px-6 py-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <Badge className="w-fit rounded-full border-0 bg-slate-100 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] uppercase text-slate-600">
              {roleLabels[session.role]}
            </Badge>
            <p className="max-w-2xl text-sm leading-6 text-slate-500">
              Marka, proje, onay ve revize ekranları için modern bir operasyon kabuğu hazır.
            </p>
          </div>

          <div className="grid gap-3 rounded-2xl bg-slate-50 px-4 py-3 sm:min-w-64">
            <div className="text-xs font-medium tracking-[0.18em] uppercase text-slate-400">
              Bugun
            </div>
            <div className="text-sm leading-6 text-slate-600">
              Bekleyen onaylar, açık revizeler ve son aktiviteler tek bakışta bu panelde toplanır.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
