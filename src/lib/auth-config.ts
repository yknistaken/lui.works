import type { UserRole } from "@/types/auth";

export const SESSION_COOKIE = "lui-session";

export const roleLabels: Record<UserRole, string> = {
  admin: "Admin",
  team: "Ajans Ekibi",
  client: "Müşteri",
};

export function getDefaultRoute(role: UserRole) {
  return role === "client" ? "/client/dashboard" : "/dashboard";
}
