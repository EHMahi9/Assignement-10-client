"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Leaf, LogOut, Menu, LayoutDashboard, User as UserIcon, X } from "lucide-react";
import { toast } from "sonner";
import {
  authClient,
  clearStoredToken,
  getDashboardPath,
  syncJwtFromSession,
  type AppUser,
} from "@/lib/auth-client";
import { useLanguage } from "./LanguageProvider";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar({ onOpenAi }: { onOpenAi?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, toggleLang, t } = useLanguage();
  const { data: session, isPending } = authClient.useSession();
  const [dbUser, setDbUser] = useState<AppUser | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    if (!session?.user) return;
    let active = true;
    syncJwtFromSession().then((res) => {
      if (active && res.user) setDbUser(res.user);
    });
    return () => {
      active = false;
    };
  }, [session?.user]);

  const activeUser: AppUser | null = session?.user
    ? dbUser || {
        name: session.user.name,
        email: session.user.email,
        image: session.user.image || undefined,
        role: ((session.user as unknown as AppUser).role || "user") as AppUser["role"],
      }
    : null;

  async function handleLogout() {
    await authClient.signOut();
    clearStoredToken();
    setDbUser(null);
    setDropdownOpen(false);
    toast.success("Logged out successfully.");
    router.push("/");
  }

  const navLinks = [
    { href: "/", label: t.navHome },
    { href: "/batches", label: t.navBatches },
    { href: "/about", label: t.navAbout },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-950/10 bg-white/95 backdrop-blur transition-colors dark:border-slate-800 dark:bg-slate-900/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-emerald-800 dark:text-emerald-400">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-white">
            <Leaf className="h-5 w-5" />
          </span>
          <span>KrishiHaat</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                pathname === item.href
                  ? "font-semibold text-emerald-700 dark:text-emerald-400"
                  : "text-slate-600 hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-400"
              }`}
            >
              {item.label}
            </Link>
          ))}
          {onOpenAi && (
            <button
              type="button"
              onClick={onOpenAi}
              className="text-sm font-medium text-amber-700 hover:text-amber-800 dark:text-amber-400"
            >
              AI Assistant
            </button>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle Language"
            className="rounded-xl border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200/70 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {lang === "en" ? "বাং" : "EN"}
          </button>
          <ThemeToggle />

          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
          ) : activeUser ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full border border-emerald-950/10 bg-emerald-50/60 py-1 pl-1.5 pr-3 text-sm font-medium text-slate-800 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <img
                  src={
                    activeUser.image ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(activeUser.name)}&background=047857&color=fff`
                  }
                  alt={activeUser.name}
                  className="h-7 w-7 rounded-full object-cover"
                />
                <span className="max-w-[120px] truncate">{activeUser.name}</span>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                  <div className="border-b border-slate-100 px-3 py-2 dark:border-slate-800">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{activeUser.name}</p>
                    <span className="mt-1 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold uppercase text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300">
                      {activeUser.role}
                    </span>
                  </div>
                  <Link
                    href={getDashboardPath(activeUser.role)}
                    onClick={() => setDropdownOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <LayoutDashboard className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    Dashboard
                  </Link>
                  <Link
                    href="/dashboard/profile"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <UserIcon className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                    Profile
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {t.navLogin}
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                {t.navRegister}
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLang}
            className="rounded-xl border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {lang === "en" ? "বাং" : "EN"}
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  pathname === item.href
                    ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                    : "text-slate-700 dark:text-slate-200"
                }`}
              >
                {item.label}
              </Link>
            ))}
            {activeUser ? (
              <>
                <Link
                  href={getDashboardPath(activeUser.role)}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-emerald-800 dark:text-emerald-400"
                >
                  Dashboard ({activeUser.role})
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium text-rose-600 dark:text-rose-400"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="mt-1 flex gap-2">
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 rounded-lg border px-3 py-2 text-center text-sm font-semibold dark:border-slate-700 dark:text-slate-200"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 rounded-lg bg-emerald-700 px-3 py-2 text-center text-sm font-semibold text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
