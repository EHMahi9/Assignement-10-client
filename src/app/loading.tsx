import { Sprout } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-4 dark:bg-slate-950">
      <div className="flex h-14 w-14 animate-bounce items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-md">
        <Sprout className="h-7 w-7" />
      </div>
      <p className="mt-4 text-sm font-semibold text-emerald-900 dark:text-emerald-400">Loading fresh harvests...</p>
    </div>
  );
}
