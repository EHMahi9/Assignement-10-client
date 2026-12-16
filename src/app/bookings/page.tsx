'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

interface Booking {
  _id: string;
  tranId: string;
  trainName: string;
  from: string;
  to: string;
  journeyDate: string;
  seatClass: string;
  seats: string[];
  totalAmount: number;
  status: string;
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<{ success: boolean; data: Booking[] }>('/api/bookings/my')
      .then((res) => setBookings(res.data || []))
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load bookings'));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">My Bookings</h1>
          <Link href="/" className="text-sm font-medium text-emerald-700 underline">
            Back to Search
          </Link>
        </div>

        {error ? (
          <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>
        ) : bookings.length === 0 ? (
          <p className="text-sm text-slate-500">No bookings found.</p>
        ) : (
          <div className="space-y-3">
            {bookings.map((b) => (
              <div key={b._id} className="rounded-xl border bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">
                    {b.trainName} ({b.from} → {b.to})
                  </p>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium uppercase">
                    {b.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  Date: {b.journeyDate} • Class: {b.seatClass} • Seats: {b.seats.join(', ')} • ৳{b.totalAmount}
                </p>
                <p className="mt-1 text-xs text-slate-400">Tran ID: {b.tranId}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
