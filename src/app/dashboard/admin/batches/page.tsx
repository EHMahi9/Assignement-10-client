"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch, type Batch } from "@/lib/api";

export default function AdminBatchesPage() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [status, setStatus] = useState("all");

  useEffect(() => {
    const qs = status !== "all" ? `?status=${status}` : "";
    apiFetch<{ success: boolean; batches: Batch[] }>(`/api/admin/batches${qs}`, { auth: true })
      .then((res) => setBatches(res.batches || []))
      .catch(() => setBatches([]));
  }, [status]);

  return (
    <DashboardShell allowedRoles={["admin"]}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">All Harvest Batches</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Monitor every operator batch across the platform.</p>
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white">
          <option value="all">All Statuses</option>
          <option value="open">Open</option>
          <option value="dispatched">Dispatched</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Operator / Farm</th>
              <th className="px-4 py-3">Crop</th>
              <th className="px-4 py-3">Harvest Date</th>
              <th className="px-4 py-3">Sold / Total</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {batches.map((b) => (
              <tr key={b._id}>
                <td className="px-4 py-3 font-semibold dark:text-white">{b.title}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{b.farmName}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{b.cropName}</td>
                <td className="px-4 py-3">{new Date(b.harvestDate).toLocaleDateString("en-GB")}</td>
                <td className="px-4 py-3">{b.totalKg - b.availableKg} / {b.totalKg} kg</td>
                <td className="px-4 py-3 capitalize font-semibold">{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
