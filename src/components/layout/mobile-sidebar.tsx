"use client";

import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Sidebar } from "./sidebar";

type MobileSidebarProps = React.ComponentProps<typeof Sidebar>;

export function MobileSidebar(props: MobileSidebarProps) {
  return (
    <Sheet>
      <SheetTrigger className="inline-flex size-11 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:bg-slate-50 lg:hidden">
        <Menu className="size-5" />
        <span className="sr-only">Menuyu Ac</span>
      </SheetTrigger>
      <SheetContent side="left" className="w-[320px] border-slate-200 bg-slate-50 p-3">
        <SheetHeader className="sr-only">
          <SheetTitle>Navigasyon</SheetTitle>
          <SheetDescription>Panel sayfalari arasinda gezin.</SheetDescription>
        </SheetHeader>
        <Sidebar {...props} />
      </SheetContent>
    </Sheet>
  );
}
