"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch, type Batch } from "@/lib/api";

export default function OperatorMyBatchesPage() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Batch | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editTotalKg, setEditTotalKg] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [confirmModal, setConfirmModal] = useState<{
    type: "delete" | "cancel";
    batch: Batch;
  } | null>(null);

  async function loadBatches() {
    try {
      const res = await apiFetch<{ success: boolean; batches: Batch[] }>("/api/batches/my", {
        auth: true,
      });
      setBatches(res.batches || []);
    } catch {
      setBatches([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    apiFetch<{ success: boolean; batches: Batch[] }>("/api/batches/my", { auth: true })
      .then((res) => setBatches(res.batches || []))
      .catch(() => setBatches([]))
      .finally(() => setLoading(false));
  }, []);

  async function handleStatusChange(batch: Batch, nextStatus: "dispatched" | "delivered" | "cancelled") {
    try {
      await apiFetch(`/api/batches/${batch._id}/status`, {
        method: "PATCH",
        auth: true,
        body: JSON.stringify({ status: nextStatus }),
      });
      toast.success(`Batch marked as ${nextStatus}.`);
      setConfirmModal(null);
      loadBatches();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Status update failed.");
    }
  }

  async function handleDelete(batch: Batch) {
    try {
      await apiFetch(`/api/batches/${batch._id}`, {
        method: "DELETE",
        auth: true,
      });
      toast.success("Batch deleted.");
      setConfirmModal(null);
      loadBatches();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Cannot delete batch.");
    }
  }

  async function handleEditSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    try {
      await apiFetch(`/api/batches/${editing._id}`, {
        method: "PATCH",
        auth: true,
        body: JSON.stringify({
          title: editTitle,
          totalKg: Number(editTotalKg),
          pricePerKg: Number(editPrice),
        }),
      });
      toast.success("Batch updated.");
      setEditing(null);
      loadBatches();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    }
  }

  return (
    <DashboardShell allowedRoles={["operator"]}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Batches</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage open batches, dispatch harvests, or inspect buyers.</p>
        </div>
        <Link
          href="/dashboard/operator/add-batch"
          className="rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
        >
          + Add Batch
        </Link>
      </div>

      {loading ? (
        <div className="mt-6 h-48 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
      ) : batches.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          You have not posted any harvest batches yet.
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">Batch</th>
                <th className="px-4 py-3">Crop</th>
                <th className="px-4 py-3">Harvest Date</th>
                <th className="px-4 py-3">Sold / Total</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {batches.map((b) => {
                const soldKg = b.totalKg - b.availableKg;
                return (
                  <tr key={b._id}>
                    <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{b.title}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{b.cropName}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                      {new Date(b.harvestDate).toLocaleDateString("en-GB")}
                    </td>
                    <td className="px-4 py-3">{soldKg} / {b.totalKg} kg</td>
                    <td className="px-4 py-3 font-semibold">৳{b.pricePerKg}/kg</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold capitalize dark:bg-slate-800 dark:text-slate-200">
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <Link
                          href={`/dashboard/operator/my-batches/${b._id}`}
                          className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                        >
                          View Orders
                        </Link>
                        {b.status === "open" && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                setEditing(b);
                                setEditTitle(b.title);
                                setEditTotalKg(String(b.totalKg));
                                setEditPrice(String(b.pricePerKg));
                              }}
                              className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleStatusChange(b, "dispatched")}
                              className="rounded-lg bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700"
                            >
                              Mark Dispatched
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmModal({ type: "cancel", batch: b })}
                              className="rounded-lg bg-amber-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-amber-700"
                            >
                              Cancel Batch
                            </button>
                            {soldKg === 0 && (
                              <button
                                type="button"
                                onClick={() => setConfirmModal({ type: "delete", batch: b })}
                                className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-700"
                              >
                                Delete
                              </button>
                            )}
                          </>
                        )}
                        {b.status === "dispatched" && (
                          <button
                            type="button"
                            onClick={() => handleStatusChange(b, "delivered")}
                            className="rounded-lg bg-emerald-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-800"
                          >
                            Mark Delivered
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form onSubmit={handleEditSave} className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-xl dark:border dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold dark:text-white">Edit Open Batch</h2>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Title</label>
              <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} required className="mt-1 w-full rounded-xl border px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Total Kg</label>
                <input type="number" min={1} value={editTotalKg} onChange={(e) => setEditTotalKg(e.target.value)} required className="mt-1 w-full rounded-xl border px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Price / Kg</label>
                <input type="number" min={1} value={editPrice} onChange={(e) => setEditPrice(e.target.value)} required className="mt-1 w-full rounded-xl border px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="rounded-xl border px-4 py-2 text-sm dark:border-slate-700 dark:text-slate-200">Cancel</button>
              <button type="submit" className="rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white">Save</button>
            </div>
          </form>
        </div>
      )}

      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:border dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {confirmModal.type === "cancel" ? "Cancel Harvest Batch?" : "Delete Batch?"}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {confirmModal.type === "cancel"
                ? "All confirmed paid orders on this batch will automatically move to Refund Pending. This cannot be undone."
                : "Are you sure you want to permanently remove this batch?"}
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setConfirmModal(null)} className="rounded-xl border px-4 py-2 text-sm dark:border-slate-700 dark:text-slate-200">
                Keep Batch
              </button>
              <button
                type="button"
                onClick={() =>
                  confirmModal.type === "cancel"
                    ? handleStatusChange(confirmModal.batch, "cancelled")
                    : handleDelete(confirmModal.batch)
                }
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
