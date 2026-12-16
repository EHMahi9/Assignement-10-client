'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch, getAuthToken, clearAuthToken } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { SupportChat } from '@/components/SupportChat';

interface TrainClass {
  type: string;
  fare: number;
  totalSeats: number;
}

interface Train {
  _id: string;
  name: string;
  trainNumber: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  classes: TrainClass[];
}

export default function HomePage() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [journeyDate, setJourneyDate] = useState('');
  const [trains, setTrains] = useState<Train[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookingStatus, setBookingStatus] = useState<string | null>(null);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setJourneyDate(new Date().toISOString().split('T')[0]);
    setLoggedIn(Boolean(getAuthToken()));
    fetchTrains();
  }, []);

  async function fetchTrains(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (from) params.set('from', from);
      if (to) params.set('to', to);
      const res = await apiFetch<{ success: boolean; data: Train[] }>(`/api/trains?${params.toString()}`);
      setTrains(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleBook(train: Train, seatClass: string) {
    if (!getAuthToken()) {
      setBookingStatus('Please login first to book a ticket.');
      return;
    }
    setBookingStatus('Initializing SSLCommerz payment...');
    try {
      const seatCode = `${seatClass.slice(0, 2)}-${Math.floor(1 + Math.random() * 40)}`;
      const res = await apiFetch<{ success: boolean; gatewayUrl: string }>('/api/payments/init', {
        method: 'POST',
        body: JSON.stringify({
          trainId: train._id,
          seatClass,
          seats: [seatCode],
          journeyDate,
        }),
      });
      if (res.gatewayUrl) {
        window.location.href = res.gatewayUrl;
      }
    } catch (err) {
      setBookingStatus(err instanceof Error ? err.message : 'Booking failed');
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold tracking-tight text-emerald-700">
            RailSheba Blueprint
          </Link>
          <nav className="flex items-center gap-3">
            <Link href="/bookings" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              My Bookings
            </Link>
            {loggedIn ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  clearAuthToken();
                  setLoggedIn(false);
                }}
              >
                Logout
              </Button>
            ) : (
              <Link href="/login">
                <Button size="sm">Login</Button>
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold">Search Trains</h1>
          <p className="mt-1 text-sm text-slate-500">
            Find routes, select a seat class, and pay securely via SSLCommerz.
          </p>

          <form onSubmit={fetchTrains} className="mt-4 grid gap-3 sm:grid-cols-4">
            <input
              type="text"
              placeholder="From (e.g. Dhaka)"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="rounded-md border px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="To (e.g. Chattogram)"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="rounded-md border px-3 py-2 text-sm"
            />
            <input
              type="date"
              value={journeyDate}
              onChange={(e) => setJourneyDate(e.target.value)}
              className="rounded-md border px-3 py-2 text-sm"
            />
            <Button type="submit">Search Trains</Button>
          </form>

          {bookingStatus && (
            <p className="mt-3 rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
              {bookingStatus}
            </p>
          )}
        </section>

        <section className="mt-6 space-y-4">
          {loading ? (
            <p className="text-sm text-slate-500">Loading trains...</p>
          ) : trains.length === 0 ? (
            <p className="text-sm text-slate-500">No trains found for this route.</p>
          ) : (
            trains.map((train) => (
              <div key={train._id} className="rounded-xl border bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-semibold">
                      {train.name} <span className="text-sm font-normal text-slate-500">#{train.trainNumber}</span>
                    </h2>
                    <p className="text-sm text-slate-600">
                      {train.from} ({train.departureTime}) → {train.to} ({train.arrivalTime}) • {train.duration}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {train.classes.map((cls) => (
                    <div key={cls.type} className="flex items-center justify-between rounded-lg border p-3">
                      <div>
                        <p className="text-sm font-semibold">{cls.type}</p>
                        <p className="text-xs text-slate-500">৳{cls.fare} • {cls.totalSeats} seats</p>
                      </div>
                      <Button size="sm" onClick={() => handleBook(train, cls.type)}>
                        Book
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </section>
      </main>
      <SupportChat />
    </div>
  );
}
