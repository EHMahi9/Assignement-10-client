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
import { useLanguage } from "@/components/LanguageProvider";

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

const CATEGORY_SHOWCASE = [
  { label: "Honey & Dairy", note: "Mustard Honey, Ghee & Patali Gur", category: "Honey & Dairy", image: "/crops/mustard-honey.jpg" },
  { label: "Seasonal Fruits", note: "Himsagar Mango, Lychee & Dates", category: "Fruit", image: "/crops/dinajpur-lychee.jpg" },
  { label: "Spices & Oils", note: "Mustard Oil, Halud & Kalojira", category: "Spice", image: "/crops/turmeric-powder.jpg" },
  { label: "Rice & Grain", note: "Chinigura Rice & Chia Seeds", category: "Rice & Grain", image: "/crops/aromatic-rice.jpg" },
  { label: "River Fish", note: "Padma Hilsa, Rohu & Bagda", category: "Fish", image: "/crops/padma-hilsa.jpg" },
  { label: "Fresh Vegetables", note: "Tomato, Bogura Carrot & Potato", category: "Vegetable", image: "/crops/fresh-tomato.jpg" },
];

const TOP_DISTRICTS = [
  { name: "Rajshahi", specialty: "Himsagar Mango & Honey" },
  { name: "Dinajpur", specialty: "Bombai Lychee & Chinigura Rice" },
  { name: "Satkhira", specialty: "Sundarbans Honey & Tiger Prawn" },
  { name: "Bogura", specialty: "Mustard Oil, Carrot & Red Chilli" },
];

export default function HomePage() {
  const { t } = useLanguage();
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
                {t.heroBadge}
              </span>

              <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                {t.heroTitle}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-emerald-100/90">
                {t.heroSub}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/batches"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-emerald-950 shadow-sm transition-colors hover:bg-amber-300"
                >
                  {t.browseBtn}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-300/40 bg-emerald-800/40 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-800"
                >
                  {t.sellBtn}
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
                  src="/crops/himsagar-mango.jpg"
                  alt="Fresh seasonal mangoes ready for harvest"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Purity & Trust Promise Strip */}
        <section className="border-b border-emerald-950/10 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-6 lg:grid-cols-4">
            {[
              { icon: <ShieldCheck className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />, label: t.trustPure },
              { icon: <MapPin className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />, label: t.trustDirect },
              { icon: <CreditCard className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />, label: t.trustSecure },
              { icon: <Truck className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />, label: t.trustDispatch },
            ].map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-3 rounded-xl border border-emerald-950/10 bg-stone-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-950">
                  {badge.icon}
                </span>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">{badge.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Shop By Harvest Category */}
        <section className="mx-auto max-w-6xl px-4 pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {t.catHeading}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.catSub}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORY_SHOWCASE.map((cat) => (
              <Link
                key={cat.category}
                href={`/batches?category=${encodeURIComponent(cat.category)}`}
                className="group overflow-hidden rounded-2xl border border-emerald-950/10 bg-white p-3 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
              >
                <div className="mx-auto aspect-square w-full overflow-hidden rounded-xl bg-emerald-50 dark:bg-slate-800">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">{cat.label}</h3>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500 dark:text-slate-400">{cat.note}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Open Harvest Batches */}
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {t.openHeading}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                {t.openSub}
              </p>
            </div>
            <Link
              href="/batches"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400"
            >
              {t.viewAll}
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
                {t.howHeading}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {t.howSub}
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="rounded-2xl border border-slate-100 bg-stone-50 p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-950">
                      {item.icon}
                    </span>
                    <span className="text-xs font-extrabold text-emerald-700/50 dark:text-emerald-400/60">{item.step}</span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Top Districts & Why Buy Direct */}
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {t.whyHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {t.whySub}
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
