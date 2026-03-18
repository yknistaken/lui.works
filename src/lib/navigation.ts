import {
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  FolderKanban,
  LayoutDashboard,
  MessagesSquare,
  RotateCcw,
  Settings,
} from "lucide-react";

import type { UserRole } from "@/types/auth";

export type NavigationItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
};

export const dashboardNavigation: NavigationItem[] = [
  {
    href: "/dashboard",
    label: "Kontrol Paneli",
    icon: LayoutDashboard,
    description: "Genel bakış",
  },
  {
    href: "/brands",
    label: "Markalar",
    icon: Building2,
    description: "Marka portföyü",
  },
  {
    href: "/projects",
    label: "Projeler",
    icon: FolderKanban,
    description: "Aktif iş akışları",
  },
  {
    href: "/calendar",
    label: "Takvim",
    icon: CalendarDays,
    description: "İçerik planlama",
  },
  {
    href: "/requests",
    label: "Talepler",
    icon: MessagesSquare,
    description: "Müşteri talepleri",
  },
  {
    href: "/approvals",
    label: "Onaylar",
    icon: BadgeCheck,
    description: "Bekleyen kararlar",
  },
  {
    href: "/revisions",
    label: "Revizeler",
    icon: RotateCcw,
    description: "Geri dönüşler",
  },
  {
    href: "/settings",
    label: "Ayarlar",
    icon: Settings,
    description: "Panel ayarları",
  },
];

export const clientNavigation: NavigationItem[] = [
  {
    href: "/client/dashboard",
    label: "Kontrol Paneli",
    icon: LayoutDashboard,
    description: "Müşteri özet paneli",
  },
  {
    href: "/client/brands",
    label: "Markam",
    icon: Building2,
    description: "Marka bilgileri",
  },
  {
    href: "/client/approvals",
    label: "Onaylar",
    icon: BadgeCheck,
    description: "Onay süreçleri",
  },
  {
    href: "/client/requests",
    label: "Talepler",
    icon: MessagesSquare,
    description: "Talep takibi",
  },
  {
    href: "/client/calendar",
    label: "Takvim",
    icon: CalendarDays,
    description: "Yayın planı",
  },
  {
    href: "/client/settings",
    label: "Ayarlar",
    icon: Settings,
    description: "Hesap tercihleri",
  },
];

export function getNavigationForRole(role: UserRole) {
  return role === "client" ? clientNavigation : dashboardNavigation;
}

export function getRoleTheme(role: UserRole) {
  if (role === "admin") {
    return "Yönetim";
  }

  if (role === "team") {
    return "Operasyon";
  }

  return "Müşteri";
}

export const appBrand = {
  icon: BriefcaseBusiness,
  name: "lui dijital",
  subtitle: "Operasyon Merkezi",
};
