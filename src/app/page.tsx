"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Sprout,
  Truck,
} from "lucide-react";
import { apiFetch, type Batch } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BatchCard } from "@/components/BatchCard";

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose a Harvest",
    desc: "Browse upcoming harvest batches posted by verified farmer groups across Bangladesh.",
    icon: <Sprout className="h-5 w-5 text-emerald-700" />,
  },
  {
    step: "02",
    title: "Pre-order in kg",
    desc: "Pick the exact kilograms you want above the minimum order limit before picking day.",
    icon: <PackageCheck className="h-5 w-5 text-emerald-700" />,
  },
  {
    step: "03",
    title: "Pay Securely",
    desc: "Complete your BDT payment online via SSLCommerz using bKash, Nagad, or cards.",
    icon: <CreditCard className="h-5 w-5 text-emerald-700" />,
  },
  {
    step: "04",
    title: "Get It Delivered",
    desc: "Once harvested and dispatched, track your fresh batch straight to your doorstep.",
    icon: <Truck className="h-5 w-5 text-emerald-700" />,
  },
];

const TOP_DISTRICTS = [
  { name: "Rajshahi", specialty: "Himsagar & Langra Mango" },
  { name: "Dinajpur", specialty: "Bombai Lychee & Chinigura Rice" },
  { name: "Satkhira", specialty: "Sundarbans Raw Honey" },
  { name: "Sylhet", specialty: "Haor Fresh Fish & Citrus" },
];

export default function HomePage() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ success: boolean; batches: Batch[] }>("/api/batches?status=open&availableOnly=true&limit=6")
      .then((res) => {
        setBatches((res.batches || []).slice(0, 6));
      })
      .catch(() => setBatches([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 transition-colors dark:bg-slate-950">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 py-20 text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-800/80 px-3.5 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/30">
                <ShieldCheck className="h-3.5 w-3.5 text-amber-300" />
                Zero Middlemen • Verified Bangladeshi Farms
              </span>

              <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Pre-order This Season&apos;s Harvest, Straight From the Farmer
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-emerald-100/90">
                Reserve traceable Rajshahi mangoes, Dinajpur lychees, aromatic Chinigura rice, and Sundarbans honey before harvest day—at a fair price for both grower and buyer.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/batches"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-emerald-950 shadow-sm transition-colors hover:bg-amber-300"
                >
                  Browse Harvests
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-300/40 bg-emerald-800/40 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-800"
                >
                  Sell Your Harvest
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative hidden lg:block"
            >
              <div className="overflow-hidden rounded-3xl border border-emerald-400/20 bg-emerald-900/40 p-2 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1553279768-865429fa0078?w=900&q=80"
                  alt="Fresh seasonal mangoes ready for harvest"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Open Harvest Batches */}
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Open Harvest Batches
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Latest upcoming harvests ready for direct pre-order.
              </p>
            </div>
            <Link
              href="/batches"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400"
            >
              View all batches
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, idx) => (
                <div key={idx} className="h-80 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800" />
              ))}
            </div>
          ) : batches.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                No open harvest batches are available right now. Check back soon!
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {batches.map((batch, idx) => (
                <BatchCard key={batch._id} batch={batch} index={idx} />
              ))}
            </div>
          )}
        </section>

        {/* How KrishiHaat Works */}
        <section className="border-y border-emerald-950/10 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                How KrishiHaat Works
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Four transparent steps from the orchard to your kitchen.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS.map((item) => (
                <div key={item.step} className="rounded-2xl border border-slate-100 bg-stone-50 p-6 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-950">
                      {item.icon}
                    </span>
                    <span className="text-xs font-extrabold text-emerald-700/50 dark:text-emerald-400/60">{item.step}</span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Top Districts & Why Buy Direct */}
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Why Buy Direct From Verified Farmers?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Traditional supply chains pass seasonal produce through multiple middlemen, delaying delivery and raising prices. KrishiHaat lets you trace every kilogram back to an admin-verified cooperative.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                  <span>100% admin-verified farmer cooperatives & origin districts</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                  <span>Real-time batch capacity protection so orders never oversell</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                  <span>Automatic Refund Pending protection if weather disrupts a harvest</span>
                </li>
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {TOP_DISTRICTS.map((d) => (
                <Link
                  key={d.name}
                  href={`/batches?district=${encodeURIComponent(d.name)}`}
                  className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm transition-colors hover:border-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
                >
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                    <MapPin className="h-4 w-4" />
                    <h3 className="font-bold text-slate-900 dark:text-white">{d.name}</h3>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">{d.specialty}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
