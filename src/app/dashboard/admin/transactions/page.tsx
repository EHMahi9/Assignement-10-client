"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch, type PaymentRecord } from "@/lib/api";

export default function AdminTransactionsPage() {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [totalValidRevenue, setTotalValidRevenue] = useState(0);
  const [status, setStatus] = useState("all");

  useEffect(() => {
    const qs = status !== "all" ? `?status=${status}` : "";
    apiFetch<{ success: boolean; payments: PaymentRecord[]; totalValidRevenue: number }>(
      `/api/admin/payments${qs}`,
      { auth: true }
    )
      .then((res) => {
        setPayments(res.payments || []);
        setTotalValidRevenue(res.totalValidRevenue || 0);
      })
      .catch(() => setPayments([]));
  }, [status]);

  return (
    <DashboardShell allowedRoles={["admin"]}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Transactions</h1>
          <p className="mt-1 text-sm text-emerald-700 font-semibold dark:text-emerald-400">
            Total Valid Revenue: ৳{totalValidRevenue}
          </p>
        </div>

        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white">
          <option value="all">All Statuses</option>
          <option value="VALID">VALID</option>
          <option value="FAILED">FAILED</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3">Transaction ID</th>
              <th className="px-4 py-3">Buyer</th>
              <th className="px-4 py-3">Operator</th>
              <th className="px-4 py-3">Crop</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Method</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {payments.map((p) => (
              <tr key={p._id}>
                <td className="px-4 py-3 font-mono text-xs">{p.tranId}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{p.buyerEmail}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{p.operatorEmail}</td>
                <td className="px-4 py-3 font-semibold dark:text-white">{p.cropName}</td>
                <td className="px-4 py-3 font-semibold">৳{p.amount}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{p.cardType || "SSLCommerz"}</td>
                <td className="px-4 py-3 font-semibold">{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
