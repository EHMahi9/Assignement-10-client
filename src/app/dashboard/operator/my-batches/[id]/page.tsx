"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch, type Order } from "@/lib/api";

interface BatchOrdersResponse {
  success: boolean;
  orders: Order[];
  summary: {
    totalOrders: number;
    totalKgSold: number;
    availableKg: number;
    revenue: number;
  };
}

export default function OperatorBatchOrdersPage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<BatchOrdersResponse | null>(null);

  useEffect(() => {
    if (!id) return;
    apiFetch<BatchOrdersResponse>(`/api/batches/${id}/orders`, { auth: true })
      .then(setData)
      .catch(() => setData({ success: false, orders: [], summary: { totalOrders: 0, totalKgSold: 0, availableKg: 0, revenue: 0 } }));
  }, [id]);

  return (
    <DashboardShell allowedRoles={["operator"]}>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Batch Buyer List</h1>
        <Link href="/dashboard/operator/my-batches" className="text-sm font-semibold text-emerald-700 underline dark:text-emerald-400">
          Back to My Batches
        </Link>
      </div>

      {data && (
        <>
          <div className="mt-5 grid gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><p className="text-xs text-slate-500 dark:text-slate-400">Orders</p><p className="mt-1 text-2xl font-bold dark:text-white">{data.summary.totalOrders}</p></div>
            <div className="rounded-2xl border bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><p className="text-xs text-slate-500 dark:text-slate-400">Kg Sold</p><p className="mt-1 text-2xl font-bold dark:text-white">{data.summary.totalKgSold} kg</p></div>
            <div className="rounded-2xl border bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><p className="text-xs text-slate-500 dark:text-slate-400">Kg Left</p><p className="mt-1 text-2xl font-bold dark:text-white">{data.summary.availableKg} kg</p></div>
            <div className="rounded-2xl border bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><p className="text-xs text-slate-500 dark:text-slate-400">Revenue</p><p className="mt-1 text-2xl font-bold text-emerald-700 dark:text-emerald-400">৳{data.summary.revenue}</p></div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-3">Buyer</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Delivery</th>
                  <th className="px-4 py-3">Kg</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {data.orders.map((o) => (
                  <tr key={o._id}>
                    <td className="px-4 py-3 font-semibold dark:text-white">{o.buyerName}</td>
                    <td className="px-4 py-3">{o.buyerPhone}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{o.deliveryDistrict} — {o.deliveryAddress}</td>
                    <td className="px-4 py-3">{o.quantityKg} kg</td>
                    <td className="px-4 py-3 font-semibold">৳{o.totalAmount}</td>
                    <td className="px-4 py-3 capitalize">{o.status}</td>
                    <td className="px-4 py-3 uppercase text-xs font-semibold">{o.paymentStatus.replace("_", " ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </DashboardShell>
  );
}
