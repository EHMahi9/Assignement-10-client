"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch, type PaymentRecord } from "@/lib/api";

export default function UserPaymentsPage() {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ success: boolean; payments: PaymentRecord[] }>("/api/payments/my", { auth: true })
      .then((res) => setPayments(res.payments || []))
      .catch(() => setPayments([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardShell allowedRoles={["user"]}>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Payment History</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">All SSLCommerz and Stripe payment attempts and confirmed receipts.</p>

      {loading ? (
        <div className="mt-6 h-48 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
      ) : payments.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          No payments recorded yet.
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">Crop</th>
                <th className="px-4 py-3">Transaction ID</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {payments.map((p) => (
                <tr key={p._id}>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{p.cropName}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-400">{p.tranId}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{p.cardType || "SSLCommerz"}</td>
                  <td className="px-4 py-3 font-semibold">৳{p.amount}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        p.status === "VALID"
                          ? "bg-emerald-100 text-emerald-800"
                          : p.status === "CANCELLED"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                    {new Date(p.createdAt).toLocaleDateString("en-GB")}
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
