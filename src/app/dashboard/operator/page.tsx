"use client";

import { useEffect, useState } from "react";
import { AlertCircle } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch } from "@/lib/api";
import { syncJwtFromSession, type AppUser } from "@/lib/auth-client";

interface OperatorStats {
  totalBatches: number;
  openBatches: number;
  totalKgSold: number;
  totalRevenue: number;
}

export default function OperatorOverviewPage() {
  const [user, setUser] = useState<AppUser | null>(null);
  const [stats, setStats] = useState<OperatorStats | null>(null);

  useEffect(() => {
    syncJwtFromSession().then(({ user: u }) => setUser(u));
    apiFetch<{ success: boolean } & OperatorStats>("/api/operator/stats", { auth: true })
      .then((res) => setStats(res))
      .catch(() => setStats({ totalBatches: 0, openBatches: 0, totalKgSold: 0, totalRevenue: 0 }));
  }, []);

  return (
    <DashboardShell allowedRoles={["operator"]}>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Operator Overview</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {user?.farmName ? `${user.farmName} — ` : ""}Manage your seasonal harvest batches and revenue.
      </p>

      {user && !user.isVerified && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <p className="text-sm font-medium">
            Your account is waiting for admin verification. You can create batches after you are verified.
          </p>
        </div>
      )}

      {!stats ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Total Batches</p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">{stats.totalBatches}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Open Batches</p>
            <p className="mt-2 text-3xl font-extrabold text-emerald-700 dark:text-emerald-400">{stats.openBatches}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Total Kg Sold</p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">{stats.totalKgSold} kg</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Total Revenue</p>
            <p className="mt-2 text-3xl font-extrabold text-amber-700 dark:text-amber-400">৳{stats.totalRevenue}</p>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
