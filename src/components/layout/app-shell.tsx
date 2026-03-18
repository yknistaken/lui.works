"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

import { getNavigationForRole, getRoleTheme } from "@/lib/navigation";
import type { MockSession } from "@/types/auth";

import { Sidebar } from "./sidebar";

const Topbar = dynamic(
  () => import("./topbar").then((module) => module.Topbar),
  {
    ssr: false,
    loading: () => (
      <div className="h-[180px] animate-pulse rounded-[28px] border border-slate-200 bg-white shadow-sm" />
    ),
  },
);

type AppShellProps = {
  session: MockSession;
  children: React.ReactNode;
};

export function AppShell({ session, children }: AppShellProps) {
  const pathname = usePathname();
  const items = getNavigationForRole(session.role);
  const panelLabel = getRoleTheme(session.role);
  const sidebarProps = {
    items,
    pathname,
    panelLabel,
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#dbeafe,transparent_24%),linear-gradient(180deg,#f8fafc_0%,#eef2ff_100%)]">
      <div className="mx-auto flex w-full max-w-[1600px] gap-6 px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
        <div className="hidden shrink-0 lg:block">
          <Sidebar {...sidebarProps} />
        </div>

        <main className="flex min-w-0 flex-1 flex-col gap-6">
          <Topbar session={session} sidebarProps={sidebarProps} />
          <div className="flex-1">{children}</div>
        </main>
      </div>
    </div>
  );
}
