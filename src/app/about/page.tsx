import Link from "next/link";
import { Leaf, ShieldCheck, Sprout, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      <Navbar />

      <main className="mx-auto flex-1 max-w-5xl px-4 py-14">
        <div className="rounded-3xl border border-emerald-950/10 bg-white p-8 shadow-sm sm:p-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            <Leaf className="h-3.5 w-3.5" />
            About KrishiHaat
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Connecting Bangladeshi Farmers Directly With City Kitchens
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            In Bangladesh, seasonal fruits, aromatic rice, honey, and fresh river fish often travel through 3 to 4 middlemen before reaching urban homes. KrishiHaat replaces opaque wholesale chains with transparent harvest pre-orders.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-stone-50 p-5">
              <Users className="h-6 w-6 text-emerald-700" />
              <h2 className="mt-3 font-bold text-slate-900">1. Buyers Pre-order</h2>
              <p className="mt-1.5 text-sm text-slate-600">
                City buyers inspect upcoming harvest batches, pick their quantity in kg, and pay via SSLCommerz.
              </p>
            </div>
            <div className="rounded-2xl bg-stone-50 p-5">
              <ShieldCheck className="h-6 w-6 text-emerald-700" />
              <h2 className="mt-3 font-bold text-slate-900">2. Verified Farmers</h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Every operator cooperative is verified by KrishiHaat admins before listing any harvest batch.
              </p>
            </div>
            <div className="rounded-2xl bg-stone-50 p-5">
              <Sprout className="h-6 w-6 text-emerald-700" />
              <h2 className="mt-3 font-bold text-slate-900">3. Harvest & Deliver</h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Farmers harvest knowing exact demand and update batches from Open to Dispatched and Delivered.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/batches"
              className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Explore Open Batches
            </Link>
            <Link
              href="/register"
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Join as Buyer or Operator
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
