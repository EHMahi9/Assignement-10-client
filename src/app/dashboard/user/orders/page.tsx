"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch, type Order } from "@/lib/api";

const STATUS_BADGES: Record<string, string> = {
  pending: "bg-slate-100 text-slate-700",
  confirmed: "bg-emerald-100 text-emerald-800",
  dispatched: "bg-sky-100 text-sky-800",
  delivered: "bg-teal-100 text-teal-800",
  failed: "bg-rose-100 text-rose-800",
  cancelled: "bg-amber-100 text-amber-800",
};

const PAY_BADGES: Record<string, string> = {
  unpaid: "bg-slate-100 text-slate-600",
  paid: "bg-emerald-100 text-emerald-800",
  refund_pending: "bg-amber-100 text-amber-800",
};

export default function UserOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const qs = filter !== "all" ? `?status=${filter}` : "";
    apiFetch<{ success: boolean; orders: Order[] }>(`/api/orders/my${qs}`, { auth: true })
      .then((res) => {
        if (active) setOrders(res.orders || []);
      })
      .catch(() => {
        if (active) setOrders([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [filter]);

  return (
    <DashboardShell allowedRoles={["user"]}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Orders</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Track status updates from harvest to delivery.</p>
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        >
          <option value="all">All Statuses</option>
          <option value="confirmed">Confirmed</option>
          <option value="dispatched">Dispatched</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      {loading ? (
        <div className="mt-6 h-48 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
      ) : orders.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          No orders found for this filter.
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">Batch</th>
                <th className="px-4 py-3">Farm</th>
                <th className="px-4 py-3">Kg</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Harvest Date</th>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {orders.map((o) => (
                <tr key={o._id}>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                    <div className="flex items-center gap-3">
                      <img src={o.image} alt={o.batchTitle} className="h-10 w-10 rounded-lg object-cover" />
                      <span>{o.batchTitle}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{o.farmName}</td>
                  <td className="px-4 py-3">{o.quantityKg} kg</td>
                  <td className="px-4 py-3 font-semibold">৳{o.totalAmount}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                    {new Date(o.harvestDate).toLocaleDateString("en-GB")}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${STATUS_BADGES[o.status] || ""}`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase ${PAY_BADGES[o.paymentStatus] || ""}`}>
                      {o.paymentStatus.replace("_", " ")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardShell>
  );
}
