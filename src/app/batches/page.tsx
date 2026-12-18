"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, RotateCcw, ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import { apiFetch, type Batch } from "@/lib/api";
import { BD_DISTRICTS, CROP_CATEGORIES } from "@/lib/districts";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BatchCard } from "@/components/BatchCard";

interface BatchesResponse {
  success: boolean;
  batches: Batch[];
  total: number;
  page: number;
  totalPages: number;
}

function BatchesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const district = searchParams.get("district") || "";
  const sort = searchParams.get("sort") || "newest";
  const page = parseInt(searchParams.get("page") || "1", 10);

  const [searchInput, setSearchInput] = useState(search);
  const [batchesData, setBatchesData] = useState<BatchesResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams();
    params.set("status", "open");
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (district) params.set("district", district);
    if (sort) params.set("sort", sort);
    params.set("page", page.toString());
    params.set("limit", "9");

    apiFetch<BatchesResponse>(`/api/batches?${params.toString()}`)
      .then((res) => {
        if (active) setBatchesData(res);
      })
      .catch(() => {
        if (active) setBatchesData({ success: false, batches: [], total: 0, page: 1, totalPages: 1 });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [search, category, district, sort, page]);

  const updateFilters = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, val]) => {
      if (val) {
        params.set(key, val);
      } else {
        params.delete(key);
      }
    });
    // Reset to page 1 whenever filters change, unless page is explicitly updated
    if (!newParams.page && newParams.page !== "") {
      params.set("page", "1");
    }
    router.push(`/batches?${params.toString()}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters({ search: searchInput });
  };

  const handleClearFilters = () => {
    setSearchInput("");
    router.push("/batches");
  };

  const batches = batchesData?.batches || [];
  const totalPages = batchesData?.totalPages || 1;

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 dark:bg-slate-950">
      <Navbar />

      <main className="flex-1">
        {/* Header banner */}
        <div className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 py-12 text-white">
          <div className="mx-auto max-w-6xl px-4">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Harvest Batches Marketplace
            </h1>
            <p className="mt-2 max-w-xl text-sm text-emerald-100/90">
              Explore direct pre-order batches from verified farmers across Bangladesh. Filter by crop category, district, or sort by pricing and harvest time.
            </p>
          </div>
        </div>

        {/* Filter controls & Search bar */}
        <div className="mx-auto max-w-6xl px-4 py-8">
          {/* Quick Category Pills */}
          <div className="mb-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => updateFilters({ category: "" })}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                !category
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              All Harvests
            </button>
            {CROP_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => updateFilters({ category: cat })}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  category === cat
                    ? "bg-emerald-700 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-emerald-950/10 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <form onSubmit={handleSearchSubmit} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {/* Search input */}
              <div className="relative lg:col-span-2">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search title or crop name..."
                  className="w-full rounded-xl border border-slate-200 bg-stone-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
                />
              </div>

              {/* Category select */}
              <div>
                <select
                  value={category}
                  onChange={(e) => updateFilters({ category: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-stone-50/50 py-2.5 px-3 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
                >
                  <option value="">All Categories</option>
                  {CROP_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* District select */}
              <div>
                <select
                  value={district}
                  onChange={(e) => updateFilters({ district: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-stone-50/50 py-2.5 px-3 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
                >
                  <option value="">All Districts</option>
                  {BD_DISTRICTS.map((dist) => (
                    <option key={dist} value={dist}>
                      {dist}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort select */}
              <div>
                <select
                  value={sort}
                  onChange={(e) => updateFilters({ sort: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-stone-50/50 py-2.5 px-3 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="harvest-asc">Harvest Date: Soonest</option>
                </select>
              </div>
            </form>

            {/* Active filters / Reset bar */}
            {(search || category || district || sort !== "newest") && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-white">Active Filters:</span>
                  {search && (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      Search: &ldquo;{search}&rdquo;
                    </span>
                  )}
                  {category && (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      Category: {category}
                    </span>
                  )}
                  {district && (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      District: {district}
                    </span>
                  )}
                  {sort !== "newest" && (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      Sort: {sort}
                    </span>
                  )}
                </div>

                <button
                  onClick={handleClearFilters}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Clear Filters
                </button>
              </div>
            )}
          </div>

          {/* Batches Grid / Loading / Empty state */}
          {loading ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, idx) => (
                <div key={idx} className="h-80 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800" />
              ))}
            </div>
          ) : batches.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                <SlidersHorizontal className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">No batches found</h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                We couldn&apos;t find any harvest batches matching your current filter criteria.
              </p>
              <button
                onClick={handleClearFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-800"
              >
                Clear Filters & View All
              </button>
            </div>
          ) : (
            <>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {batches.map((batch, idx) => (
                  <BatchCard key={batch._id} batch={batch} index={idx} />
                ))}
              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-2">
                  <button
                    disabled={page <= 1}
                    onClick={() => updateFilters({ page: (page - 1).toString() })}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm disabled:opacity-40 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </button>

                  <div className="flex items-center gap-1">
                    {[...Array(totalPages)].map((_, idx) => {
                      const pageNum = idx + 1;
                      const active = pageNum === page;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => updateFilters({ page: pageNum.toString() })}
                          className={`h-9 w-9 rounded-xl text-xs font-bold transition-colors ${
                            active
                              ? "bg-emerald-700 text-white shadow-sm"
                              : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    disabled={page >= totalPages}
                    onClick={() => updateFilters({ page: (page + 1).toString() })}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm disabled:opacity-40 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function BatchesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-stone-50 dark:bg-slate-950">
          <Navbar />
          <div className="flex flex-1 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-700 border-t-transparent" />
          </div>
          <Footer />
        </div>
      }
    >
      <BatchesContent />
    </Suspense>
  );
}
