"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MapPin, Sprout, Star, Store } from "lucide-react";
import type { Batch } from "@/lib/api";

export function BatchCard({ batch, index = 0 }: { batch: Batch; index?: number }) {
  const soldOut = batch.availableKg <= 0;
  const harvestLabel = new Date(batch.harvestDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
      whileHover={{ y: -4 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-950/10 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-50 dark:bg-slate-800">
        <img
          src={batch.image || "https://images.unsplash.com/photo-1553279768-865429fa0078?w=800&q=80"}
          alt={batch.title}
          className="h-full w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-emerald-800 shadow-sm dark:bg-slate-900/90 dark:text-emerald-300">
          {batch.category}
        </span>
        {soldOut ? (
          <span className="absolute right-3 top-3 rounded-full bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            Sold Out
          </span>
        ) : (
          <span className="absolute right-3 top-3 rounded-full bg-emerald-700 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            {batch.availableKg} kg left
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <Sprout className="h-3.5 w-3.5" />
            <span>{batch.cropName}</span>
          </div>
          {(batch.reviewCount || 0) > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
              <Star className="h-3 w-3 fill-current" />
              {batch.averageRating} ({batch.reviewCount})
            </span>
          )}
        </div>

        <h3 className="mt-1.5 line-clamp-2 text-lg font-bold leading-snug text-slate-900 dark:text-white">
          {batch.title}
        </h3>

        <div className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
          <p className="flex items-center gap-1.5">
            <Store className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <span className="truncate">{batch.farmName}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <span>{batch.district}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <span>Harvest: {harvestLabel}</span>
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
          <div>
            <span className="text-lg font-extrabold text-emerald-800 dark:text-emerald-400">৳{batch.pricePerKg}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400"> / kg</span>
          </div>
          <Link
            href={`/batches/${batch._id}`}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              soldOut
                ? "bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400"
                : "bg-emerald-700 text-white hover:bg-emerald-800"
            }`}
          >
            {soldOut ? "Sold Out" : "View Details"}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
