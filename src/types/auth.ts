export type UserRole = "admin" | "team" | "client";

export type MockSession = {
  role: UserRole;
  email: string;
  name: string;
  brandIds?: string[];
};
