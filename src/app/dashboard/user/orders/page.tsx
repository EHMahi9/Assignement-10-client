"use client";

import { useEffect, useState } from "react";
import { FileDown, Star } from "lucide-react";
import { toast } from "sonner";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch, type Order } from "@/lib/api";
import { downloadOrderInvoice } from "@/lib/invoice";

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
  const [reviewOrder, setReviewOrder] = useState<Order | null>(null);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  async function submitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!reviewOrder) return;
    setSubmittingReview(true);
    try {
      await apiFetch(`/api/orders/${reviewOrder._id}/review`, {
        method: "POST",
        auth: true,
        body: JSON.stringify({ rating, review: reviewText }),
      });
      toast.success("Thank you for reviewing this harvest!");
      setOrders((prev) =>
        prev.map((o) =>
          o._id === reviewOrder._id ? { ...o, rating, review: reviewText } : o
        )
      );
      setReviewOrder(null);
      setReviewText("");
      setRating(5);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not submit review.");
    } finally {
      setSubmittingReview(false);
    }
  }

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
                <th className="px-4 py-3">Actions</th>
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
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {o.paymentStatus === "paid" && (
                        <button
                          type="button"
                          onClick={() => downloadOrderInvoice(o)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          <FileDown className="h-3.5 w-3.5" />
                          Invoice
                        </button>
                      )}
                      {o.status === "delivered" && !o.rating && (
                        <button
                          type="button"
                          onClick={() => {
                            setReviewOrder(o);
                            setRating(5);
                            setReviewText("");
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1 text-xs font-semibold text-white hover:bg-amber-600"
                        >
                          <Star className="h-3.5 w-3.5" />
                          Rate
                        </button>
                      )}
                      {o.rating && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                          <Star className="h-3.5 w-3.5 fill-current" />
                          {o.rating}/5
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {reviewOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={submitReview}
            className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-xl dark:border dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Rate {reviewOrder.batchTitle}
            </h2>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Rating</label>
              <div className="mt-2 flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`rounded-lg border px-3 py-1.5 text-sm font-semibold ${
                      star <= rating
                        ? "border-amber-500 bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400"
                        : "border-slate-200 text-slate-400 dark:border-slate-700"
                    }`}
                  >
                    ★ {star}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Your Review</label>
              <textarea
                rows={3}
                required
                minLength={3}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share how fresh the harvest arrived..."
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReviewOrder(null)}
                className="rounded-xl border px-4 py-2 text-sm dark:border-slate-700 dark:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submittingReview}
                className="rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
              >
                {submittingReview ? "Submitting..." : "Submit Review"}
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardShell>
  );
}
