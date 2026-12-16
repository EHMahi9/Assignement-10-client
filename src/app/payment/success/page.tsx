import { Suspense } from 'react';
import Link from 'next/link';

async function SuccessContent({
  searchParams,
}: {
  searchParams: Promise<{ tranId?: string }>;
}) {
  const { tranId } = await searchParams;
  return (
    <p className="mt-2 text-sm text-slate-600">
      Your railway ticket has been confirmed.{tranId ? ` Transaction ID: ${tranId}` : ''}
    </p>
  );
}

export default function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ tranId?: string }>;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md rounded-xl border bg-white p-6 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-emerald-700">Payment Successful</h1>
        <Suspense fallback={<p className="mt-2 text-sm text-slate-500">Loading details...</p>}>
          <SuccessContent searchParams={searchParams} />
        </Suspense>
        <div className="mt-5 flex justify-center gap-3">
          <Link href="/bookings" className="rounded-md bg-emerald-700 px-4 py-2 text-sm text-white">
            View My Bookings
          </Link>
          <Link href="/" className="rounded-md border px-4 py-2 text-sm">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
