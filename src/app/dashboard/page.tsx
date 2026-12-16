'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

interface Stats {
  totalRevenue: number;
  totalBookings: number;
  totalSeats: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<{ success: boolean; data: Stats }>('/api/bookings/stats')
      .then((res) => setStats(res.data))
      .catch((err) => setError(err instanceof Error ? err.message : 'Admin access required'));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <Link href="/" className="text-sm font-medium text-emerald-700 underline">
            Back to Home
          </Link>
        </div>

        {error ? (
          <p className="rounded-md bg-amber-50 p-3 text-sm text-amber-800">{error}</p>
        ) : !stats ? (
          <p className="text-sm text-slate-500">Loading analytics...</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border bg-white p-5 shadow-sm">
              <p className="text-xs uppercase text-slate-500">Total Revenue</p>
              <p className="mt-1 text-2xl font-bold text-emerald-700">৳{stats.totalRevenue}</p>
            </div>
            <div className="rounded-xl border bg-white p-5 shadow-sm">
              <p className="text-xs uppercase text-slate-500">Paid Bookings</p>
              <p className="mt-1 text-2xl font-bold">{stats.totalBookings}</p>
            </div>
            <div className="rounded-xl border bg-white p-5 shadow-sm">
              <p className="text-xs uppercase text-slate-500">Seats Sold</p>
              <p className="mt-1 text-2xl font-bold">{stats.totalSeats}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
