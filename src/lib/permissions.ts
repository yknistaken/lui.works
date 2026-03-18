import type { UserRole } from "@/types/auth";

export function canManageBrands(role: UserRole | null | undefined) {
  return role === "admin";
}

export function canCreateContent(role: UserRole | null | undefined) {
  return role === "admin" || role === "team";
}

export function canReviewOperations(role: UserRole | null | undefined) {
  return role === "admin" || role === "team";
}

export function canAccessClientSurface(role: UserRole | null | undefined) {
  return role === "client";
}
