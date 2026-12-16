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
      <h1 className="text-2xl font-bold text-slate-900">Admin Platform Analytics</h1>
      <p className="mt-1 text-sm text-slate-500">Live platform metrics powered by MongoDB aggregation.</p>

      {!stats ? (
        <div className="mt-6 h-48 animate-pulse rounded-2xl bg-slate-200" />
      ) : (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase text-slate-500">Total Users</p>
              <p className="mt-2 text-3xl font-extrabold">{stats.totalUsers}</p>
            </div>
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase text-slate-500">Operators</p>
              <p className="mt-2 text-3xl font-extrabold">{stats.totalOperators}</p>
              <p className="mt-1 text-xs font-medium text-amber-700">
                {stats.pendingOperators} awaiting verification
              </p>
            </div>
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase text-slate-500">Total Batches</p>
              <p className="mt-2 text-3xl font-extrabold">{stats.totalBatches}</p>
            </div>
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase text-slate-500">Total Revenue</p>
              <p className="mt-2 text-3xl font-extrabold text-emerald-700">৳{stats.totalRevenue}</p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900">Revenue by Crop / Produce</h2>
            <div className="mt-4 h-72 w-full">
              {stats.revenueByCategory.length === 0 ? (
                <p className="text-sm text-slate-500">No validated payments yet.</p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.revenueByCategory}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#047857" radius={[6, 6, 0, 0]} />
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
