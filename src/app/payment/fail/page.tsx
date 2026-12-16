import Link from "next/link";
import { XCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PaymentFailPage() {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 dark:bg-slate-950">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm dark:border-rose-900/50 dark:bg-slate-900">
          <XCircle className="mx-auto h-12 w-12 text-rose-600 dark:text-rose-400" />
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-white">Payment Failed</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Nothing was charged for this attempt. You can return to the harvest batches and try again.
          </p>
          <Link
            href="/batches"
            className="mt-6 inline-block rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Back to Batches
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
