"use client";

import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch } from "@/lib/api";

interface AdminStats {
  totalUsers: number;
  totalOperators: number;
  pendingOperators: number;
  totalBatches: number;
  totalRevenue: number;
  revenueByCategory: Array<{ category: string; revenue: number }>;
}

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);

  useEffect(() => {
    apiFetch<{ success: boolean } & AdminStats>("/api/admin/stats", { auth: true })
      .then((res) => setStats(res))
      .catch(() =>
        setStats({
          totalUsers: 0,
          totalOperators: 0,
          pendingOperators: 0,
          totalBatches: 0,
          totalRevenue: 0,
          revenueByCategory: [],
        })
      );
  }, []);

  return (
    <DashboardShell allowedRoles={["admin"]}>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Platform Analytics</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Live platform metrics powered by MongoDB aggregation.</p>

      {!stats ? (
        <div className="mt-6 h-48 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
      ) : (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Total Users</p>
              <p className="mt-2 text-3xl font-extrabold dark:text-white">{stats.totalUsers}</p>
            </div>
            <div className="rounded-2xl border bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Operators</p>
              <p className="mt-2 text-3xl font-extrabold dark:text-white">{stats.totalOperators}</p>
              <p className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-400">
                {stats.pendingOperators} awaiting verification
              </p>
            </div>
            <div className="rounded-2xl border bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Total Batches</p>
              <p className="mt-2 text-3xl font-extrabold dark:text-white">{stats.totalBatches}</p>
            </div>
            <div className="rounded-2xl border bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Total Revenue</p>
              <p className="mt-2 text-3xl font-extrabold text-emerald-700 dark:text-emerald-400">৳{stats.totalRevenue}</p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Revenue by Crop / Produce</h2>
            <div className="mt-4 h-72 w-full">
              {stats.revenueByCategory.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">No validated payments yet.</p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.revenueByCategory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#64748b" strokeOpacity={0.25} />
                    <XAxis dataKey="category" fontSize={12} stroke="#94a3b8" />
                    <YAxis fontSize={12} stroke="#94a3b8" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        borderColor: "#334155",
                        color: "#f8fafc",
                        borderRadius: "12px",
                      }}
                    />
                    <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </>
      )}
    </DashboardShell>
  );
}
