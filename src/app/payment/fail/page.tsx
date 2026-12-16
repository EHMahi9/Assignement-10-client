import Link from 'next/link';

export default function PaymentFailPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md rounded-xl border bg-white p-6 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-red-600">Payment Failed</h1>
        <p className="mt-2 text-sm text-slate-600">
          Your payment could not be completed. Please try booking again.
        </p>
        <Link href="/" className="mt-5 inline-block rounded-md border px-4 py-2 text-sm">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
