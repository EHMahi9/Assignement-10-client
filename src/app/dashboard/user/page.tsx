"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch, type Order } from "@/lib/api";

export default function UserOverviewPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ success: boolean; orders: Order[] }>("/api/orders/my", { auth: true })
      .then((res) => setOrders(res.orders || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  const totalOrders = orders.length;
  const activeOrders = orders.filter((o) => o.status === "confirmed" || o.status === "dispatched").length;
  const totalKg = orders
    .filter((o) => o.paymentStatus === "paid")
    .reduce((sum, o) => sum + o.quantityKg, 0);
  const totalSpent = orders
    .filter((o) => o.paymentStatus === "paid")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <DashboardShell allowedRoles={["user"]}>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Buyer Overview</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Track your harvest pre-orders and seasonal spending.</p>

      {loading ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Total Orders</p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">{totalOrders}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Active Orders</p>
            <p className="mt-2 text-3xl font-extrabold text-emerald-700 dark:text-emerald-400">{activeOrders}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Total Kg Purchased</p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">{totalKg} kg</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">Total Spent</p>
            <p className="mt-2 text-3xl font-extrabold text-amber-700 dark:text-amber-400">৳{totalSpent}</p>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
