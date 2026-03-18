"use client";

import type { ReactNode } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type SheetFormLayoutProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  maxWidthClassName?: string;
  bodyClassName?: string;
  footer?: ReactNode;
  children: ReactNode;
};

export function SheetFormLayout({
  open,
  onOpenChange,
  title,
  description,
  maxWidthClassName = "sm:max-w-[640px]",
  bodyClassName,
  footer,
  children,
}: SheetFormLayoutProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className={cn(
          "h-dvh max-h-[100dvh] w-full border-slate-200 bg-slate-50 p-0 sm:max-h-[100dvh]",
          maxWidthClassName,
        )}
      >
        <SheetHeader className="shrink-0 border-b border-slate-200 bg-white p-6 text-left">
          <SheetTitle>{title}</SheetTitle>
          {description ? <SheetDescription>{description}</SheetDescription> : null}
        </SheetHeader>

        <div className={cn("min-h-0 flex-1 overflow-y-auto px-6 py-5", bodyClassName)}>
          {children}
        </div>

        {footer ? (
          <div className="shrink-0 border-t border-slate-200 bg-white/95 px-6 py-4 backdrop-blur">
            {footer}
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
