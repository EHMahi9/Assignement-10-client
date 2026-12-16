"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { authClient, getDashboardPath, syncJwtFromSession } from "@/lib/auth-client";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");
  const { data: session, isPending } = authClient.useSession();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isPending && session?.user) {
      syncJwtFromSession().then(({ user }) => {
        router.replace(redirect || getDashboardPath(user?.role));
      });
    }
  }, [isPending, session?.user, redirect, router]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error("Please enter both email and password.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await authClient.signIn.email({
        email: email.trim(),
        password,
      });

      if (result.error) {
        toast.error(result.error.message || "Invalid email or password.");
        return;
      }

      const { user } = await syncJwtFromSession();
      toast.success("Welcome back to KrishiHaat!");
      router.push(redirect || getDashboardPath(user?.role));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogleLogin() {
    try {
      const res = await authClient.signIn.social({
        provider: "google",
        callbackURL: redirect || "/dashboard/user",
      });
      if (res?.error) {
        toast.error(res.error.message || "Google sign-in failed.");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not connect to Google sign-in.");
    }
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-emerald-950/10 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Sign In to KrishiHaat</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Access your orders, batches, or platform controls.
      </p>

      <form onSubmit={handleLogin} className="mt-6 space-y-4">
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="mahi@krishihaat.com"
            required
            className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-emerald-700 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
        >
          {submitting ? "Signing in..." : "Login"}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        <span>OR</span>
        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
      </div>

      <button
        type="button"
        onClick={handleGoogleLogin}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
      >
        Continue with Google
      </button>

      <p className="mt-5 text-center text-sm text-slate-600 dark:text-slate-400">
        New to KrishiHaat?{" "}
        <Link href="/register" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 dark:bg-slate-950">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <Suspense fallback={<div className="h-96 w-full max-w-md animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />}>
          <LoginForm />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
