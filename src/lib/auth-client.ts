import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: typeof window !== "undefined" ? window.location.origin : "http://localhost:3000",
});

export interface AppUser {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  image?: string;
  role: "user" | "operator" | "admin";
  phone?: string;
  district?: string;
  address?: string;
  farmName?: string;
  isVerified?: boolean;
}

const TOKEN_KEY = "krishihaat_jwt";

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

export function clearStoredToken() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export async function syncJwtFromSession(): Promise<{ token: string | null; user: AppUser | null }> {
  try {
    const res = await fetch("/api/session/token", { credentials: "include" });
    if (!res.ok) return { token: null, user: null };
    const data = await res.json();
    if (data?.token) {
      setStoredToken(data.token);
    }
    return { token: data.token || null, user: data.user || null };
  } catch {
    return { token: null, user: null };
  }
}

export function getDashboardPath(role?: string) {
  if (role === "admin") return "/dashboard/admin";
  if (role === "operator") return "/dashboard/operator";
  return "/dashboard/user";
}
