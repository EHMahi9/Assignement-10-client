"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch, type Crop } from "@/lib/api";
import { syncJwtFromSession, type AppUser } from "@/lib/auth-client";
import { BD_DISTRICTS } from "@/lib/districts";

export default function AddBatchPage() {
  const router = useRouter();
  const [user, setUser] = useState<AppUser | null>(null);
  const [crops, setCrops] = useState<Crop[]>([]);
  const [cropId, setCropId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [district, setDistrict] = useState("Rajshahi");
  const [harvestDate, setHarvestDate] = useState("");
  const [totalKg, setTotalKg] = useState("500");
  const [pricePerKg, setPricePerKg] = useState("120");
  const [minOrderKg, setMinOrderKg] = useState("5");
  const [deliveryCharge, setDeliveryCharge] = useState("80");
  const [submitting, setSubmitting] = useState(false);
  const [aiWriting, setAiWriting] = useState(false);
  const [aiPricing, setAiPricing] = useState(false);
  const [priceHint, setPriceHint] = useState<string | null>(null);

  useEffect(() => {
    syncJwtFromSession().then(({ user: u }) => setUser(u));
    apiFetch<{ success: boolean; crops: Crop[] }>("/api/crops?activeOnly=true")
      .then((res) => {
        setCrops(res.crops || []);
        if (res.crops?.length) setCropId(res.crops[0]._id);
      })
      .catch(() => setCrops([]));
  }, []);

  async function handleAiDraft() {
    const selectedCrop = crops.find((c) => c._id === cropId);
    if (!selectedCrop) return;
    setAiWriting(true);
    try {
      const res = await apiFetch<{ success: boolean; reply: string }>("/api/ai/assist", {
        method: "POST",
        auth: true,
        body: JSON.stringify({
          message: `Write a short, honest 2-sentence harvest batch description for ${selectedCrop.name} from ${district}, grown by ${user?.farmName || "our farm"}. Mention packing and freshness.`,
        }),
      });
      setDescription(res.reply);
      toast.success("AI description generated!");
    } catch {
      toast.error("Could not generate AI description right now.");
    } finally {
      setAiWriting(false);
    }
  }

  async function handleAiPrice() {
    const selectedCrop = crops.find((c) => c._id === cropId);
    if (!selectedCrop) return;
    setAiPricing(true);
    try {
      const res = await apiFetch<{ success: boolean; reply: string }>("/api/ai/assist", {
        method: "POST",
        auth: true,
        body: JSON.stringify({
          message: `Suggest a fair price per kg in BDT for ${selectedCrop.name} (${selectedCrop.season}) from ${district} based on current batches.`,
        }),
      });
      setPriceHint(res.reply);
      toast.success("AI price suggestion ready!");
    } catch {
      toast.error("Could not fetch price suggestion.");
    } finally {
      setAiPricing(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiFetch("/api/batches", {
        method: "POST",
        auth: true,
        body: JSON.stringify({
          cropId,
          title,
          description,
          image,
          district,
          harvestDate,
          totalKg: Number(totalKg),
          pricePerKg: Number(pricePerKg),
          minOrderKg: Number(minOrderKg),
          deliveryCharge: Number(deliveryCharge),
        }),
      });
      toast.success("Harvest batch created!");
      router.push("/dashboard/operator/my-batches");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to create batch.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <DashboardShell allowedRoles={["operator"]}>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Add Harvest Batch</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">List an upcoming harvest from an active crop.</p>

      {user && !user.isVerified ? (
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <h2 className="font-bold">Verification Required</h2>
            <p className="mt-1 text-sm">
              Your account is waiting for admin verification. You can create batches after you are verified.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 max-w-2xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Operator (read-only)</label>
              <input
                type="text"
                value={user?.name || ""}
                disabled
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Farm Name (read-only)</label>
              <input
                type="text"
                value={user?.farmName || ""}
                disabled
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Crop</label>
              <select
                value={cropId}
                onChange={(e) => setCropId(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {crops.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name} ({c.category})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">District</label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {BD_DISTRICTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Batch Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Rajshahi Himsagar Mango, Early June Harvest"
              required
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Description</label>
              <button
                type="button"
                onClick={handleAiDraft}
                disabled={aiWriting}
                className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-400"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {aiWriting ? "Writing..." : "AI Write Description"}
              </button>
            </div>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe farm practice, ripeness, and crate packing..."
              required
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Image URL</label>
              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                required
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Harvest Date (future)</label>
              <input
                type="date"
                value={harvestDate}
                onChange={(e) => setHarvestDate(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Total Kg</label>
              <input type="number" min={1} value={totalKg} onChange={(e) => setTotalKg(e.target.value)} required className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
            </div>
            <div>
              <div className="flex items-center justify-between gap-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Price / Kg (৳)</label>
                <button
                  type="button"
                  onClick={handleAiPrice}
                  disabled={aiPricing}
                  className="text-[11px] font-semibold text-amber-700 hover:underline dark:text-amber-400"
                >
                  {aiPricing ? "..." : "AI Suggest"}
                </button>
              </div>
              <input type="number" min={1} value={pricePerKg} onChange={(e) => setPricePerKg(e.target.value)} required className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Min Order (kg)</label>
              <input type="number" min={1} value={minOrderKg} onChange={(e) => setMinOrderKg(e.target.value)} required className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Delivery (৳)</label>
              <input type="number" min={0} value={deliveryCharge} onChange={(e) => setDeliveryCharge(e.target.value)} required className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
            </div>
          </div>

          {priceHint && (
            <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
              <span className="font-semibold">AI Price Insight:</span> {priceHint}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
          >
            {submitting ? "Publishing..." : "Publish Harvest Batch"}
          </button>
        </form>
      )}
    </DashboardShell>
  );
}
