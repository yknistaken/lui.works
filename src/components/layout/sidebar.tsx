"use client";

import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { appBrand, type NavigationItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type SidebarProps = {
  items: NavigationItem[];
  pathname: string;
  panelLabel: string;
};

export function Sidebar({ items, pathname, panelLabel }: SidebarProps) {
  const BrandIcon = appBrand.icon;

  return (
    <aside className="flex h-full w-full max-w-[280px] flex-col rounded-[28px] border border-slate-200 bg-[linear-gradient(180deg,#ffffff,#f8fafc)] p-4 shadow-[0_24px_60px_-38px_rgba(15,23,42,0.45)]">
      <div className="flex items-center gap-3 rounded-2xl bg-slate-950 px-4 py-4 text-white">
        <div className="flex size-12 items-center justify-center rounded-2xl bg-white/12">
          <BrandIcon className="size-6" />
        </div>
        <div className="space-y-1">
          <div className="text-sm font-semibold tracking-[0.24em] uppercase text-white/70">
            {appBrand.name}
          </div>
          <div className="text-lg font-semibold">{appBrand.subtitle}</div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between px-2">
        <div className="text-xs font-medium tracking-[0.18em] uppercase text-slate-400">
          Panel
        </div>
        <Badge className="rounded-full border-0 bg-sky-100 px-2.5 py-1 text-[11px] font-semibold text-sky-700">
          {panelLabel}
        </Badge>
      </div>

      <nav className="mt-4 flex flex-1 flex-col gap-2">
        {items.map((item) => {
          const isActive =
            pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group rounded-2xl border px-4 py-3 transition",
                isActive
                  ? "border-slate-900 bg-slate-950 text-white shadow-lg shadow-slate-900/10"
                  : "border-transparent bg-transparent text-slate-600 hover:border-slate-200 hover:bg-white hover:text-slate-950",
              )}
            >
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "mt-0.5 flex size-10 items-center justify-center rounded-xl transition",
                    isActive
                      ? "bg-white/10 text-white"
                      : "bg-slate-100 text-slate-700 group-hover:bg-slate-900 group-hover:text-white",
                  )}
                >
                  <Icon className="size-4" />
                </div>
                <div className="space-y-1">
                  <div className="font-medium">{item.label}</div>
                  <div
                    className={cn(
                      "text-sm",
                      isActive ? "text-white/72" : "text-slate-500 group-hover:text-slate-600",
                    )}
                  >
                    {item.description}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm font-medium text-slate-900">Faz 1 UI Iskeleti</p>
        <p className="mt-1 text-sm leading-6 text-slate-500">
          Supabase ve business logic sonraki adimda eklenecek.
        </p>
      </div>
    </aside>
  );
}
