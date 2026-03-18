"use client";

import Image from "next/image";
import { Building2 } from "lucide-react";

import type { MockBrand } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  brand: MockBrand;
  className?: string;
};

export function BrandLogo({ brand, className }: BrandLogoProps) {
  if (brand.logoUrl) {
    return (
      <Image
        src={brand.logoUrl}
        alt={`${brand.name} logo`}
        width={56}
        height={56}
        unoptimized
        className={cn("size-14 rounded-2xl object-contain ring-1 ring-slate-200", className)}
      />
    );
  }

  const initials = brand.name
    .split(" ")
    .slice(0, 2)
    .map((item) => item[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={cn(
        "flex size-14 items-center justify-center rounded-2xl bg-slate-950 text-sm font-semibold tracking-[0.16em] text-white",
        className,
      )}
    >
      {initials || <Building2 className="size-5" />}
    </div>
  );
}
