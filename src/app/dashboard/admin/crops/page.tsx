"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch, type Crop } from "@/lib/api";
import { CROP_CATEGORIES } from "@/lib/districts";

export default function AdminCropsPage() {
  const [crops, setCrops] = useState<Crop[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Crop | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<string>(CROP_CATEGORIES[0]);
  const [season, setSeason] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Crop | null>(null);

  async function loadCrops() {
    const res = await apiFetch<{ success: boolean; crops: Crop[] }>("/api/crops");
    setCrops(res.crops || []);
  }

  useEffect(() => {
    apiFetch<{ success: boolean; crops: Crop[] }>("/api/crops")
      .then((res) => setCrops(res.crops || []))
      .catch(() => setCrops([]));
  }, []);

  function openNew() {
    setEditing(null);
    setName("");
    setCategory(CROP_CATEGORIES[0]);
    setSeason("");
    setImage("");
    setDescription("");
    setModalOpen(true);
  }

  function openEdit(c: Crop) {
    setEditing(c);
    setName(c.name);
    setCategory(c.category);
    setSeason(c.season);
    setImage(c.image);
    setDescription(c.description);
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    try {
      if (editing) {
        await apiFetch(`/api/crops/${editing._id}`, {
          method: "PATCH",
          auth: true,
          body: JSON.stringify({ name, category, season, image, description }),
        });
        toast.success("Crop updated.");
      } else {
        await apiFetch("/api/crops", {
          method: "POST",
          auth: true,
          body: JSON.stringify({ name, category, season, image, description }),
        });
        toast.success("Crop created.");
      }
      setModalOpen(false);
      loadCrops();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save crop.");
    }
  }

  async function toggleActive(c: Crop) {
    try {
      await apiFetch(`/api/crops/${c._id}`, {
        method: "PATCH",
        auth: true,
        body: JSON.stringify({ isActive: !c.isActive }),
      });
      toast.success(c.isActive ? "Crop deactivated." : "Crop activated.");
      loadCrops();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await apiFetch(`/api/crops/${deleteTarget._id}`, { method: "DELETE", auth: true });
      toast.success("Crop deleted.");
      setDeleteTarget(null);
      loadCrops();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Cannot delete crop.");
      setDeleteTarget(null);
    }
  }

  return (
    <DashboardShell allowedRoles={["admin"]}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Manage Crops</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Master catalog of crops available for harvest batches.</p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
        >
          + Add Crop
        </button>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3">Crop</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Season</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {crops.map((c) => (
              <tr key={c._id}>
                <td className="px-4 py-3 font-semibold dark:text-white">
                  <div className="flex items-center gap-3">
                    <img src={c.image} alt={c.name} className="h-9 w-9 rounded-lg object-cover" />
                    <span>{c.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{c.category}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{c.season}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      c.isActive ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                    }`}
                  >
                    {c.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button type="button" onClick={() => openEdit(c)} className="rounded-lg border px-2.5 py-1 text-xs font-semibold dark:border-slate-700 dark:text-slate-200">
                      Edit
                    </button>
                    <button type="button" onClick={() => toggleActive(c)} className="rounded-lg border px-2.5 py-1 text-xs font-semibold dark:border-slate-700 dark:text-slate-200">
                      {c.isActive ? "Deactivate" : "Activate"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(c)}
                      className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form onSubmit={handleSave} className="w-full max-w-md space-y-3 rounded-2xl bg-white p-6 shadow-xl dark:border dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold dark:text-white">{editing ? "Edit Crop" : "Add New Crop"}</h2>
            <input type="text" placeholder="Crop Name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full rounded-xl border px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-xl border bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white">
              {CROP_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <input type="text" placeholder="Season (e.g. May to July)" value={season} onChange={(e) => setSeason(e.target.value)} required className="w-full rounded-xl border px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
            <input type="url" placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} required className="w-full rounded-xl border px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
            <textarea rows={2} placeholder="Short description" value={description} onChange={(e) => setDescription(e.target.value)} required className="w-full rounded-xl border px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border px-4 py-2 text-sm dark:border-slate-700 dark:text-slate-200">Cancel</button>
              <button type="submit" className="rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white">Save</button>
            </div>
          </form>
        </div>
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl dark:border dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold dark:text-white">Delete {deleteTarget.name}?</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Crops used by any batch cannot be deleted.</p>
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setDeleteTarget(null)} className="rounded-xl border px-4 py-2 text-sm dark:border-slate-700 dark:text-slate-200">Cancel</button>
              <button type="button" onClick={confirmDelete} className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white">Delete</button>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
