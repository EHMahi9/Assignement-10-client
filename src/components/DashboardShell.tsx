"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  Boxes,
  CreditCard,
  Home,
  Leaf,
  LogOut,
  Menu,
  Package,
  PlusCircle,
  ShoppingBag,
  Sprout,
  User as UserIcon,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  authClient,
  clearStoredToken,
  getDashboardPath,
  syncJwtFromSession,
  type AppUser,
} from "@/lib/auth-client";
import { ThemeToggle } from "./ThemeToggle";

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

export function DashboardShell({
  allowedRoles,
  children,
}: {
  allowedRoles: Array<"user" | "operator" | "admin">;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [user, setUser] = useState<AppUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    let active = true;
    async function verifyAccess() {
      if (isPending) return;
      if (!session?.user) {
        router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
        return;
      }

      const synced = await syncJwtFromSession();
      if (!active) return;

      const resolvedUser: AppUser = synced.user || {
        name: session.user.name,
        email: session.user.email,
        image: session.user.image || undefined,
        role: ((session.user as unknown as AppUser).role || "user") as AppUser["role"],
      };

      if (!allowedRoles.includes(resolvedUser.role)) {
        toast.error("You do not have permission to view that dashboard.");
        router.replace(getDashboardPath(resolvedUser.role));
        return;
      }

      setUser(resolvedUser);
      setChecking(false);
    }
    verifyAccess();
    return () => {
      active = false;
    };
  }, [isPending, session?.user, pathname, router, allowedRoles]);

  async function handleLogout() {
    await authClient.signOut();
    clearStoredToken();
    toast.success("Logged out.");
    router.push("/");
  }

  if (isPending || checking || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-3">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-emerald-700 border-t-transparent" />
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const menuByRole: Record<"user" | "operator" | "admin", NavItem[]> = {
    user: [
      { href: "/dashboard/user", label: "Overview", icon: <BarChart3 className="h-4 w-4" /> },
      { href: "/dashboard/user/orders", label: "My Orders", icon: <ShoppingBag className="h-4 w-4" /> },
      { href: "/dashboard/user/payments", label: "Payment History", icon: <CreditCard className="h-4 w-4" /> },
      { href: "/dashboard/profile", label: "Profile", icon: <UserIcon className="h-4 w-4" /> },
    ],
    operator: [
      { href: "/dashboard/operator", label: "Overview", icon: <BarChart3 className="h-4 w-4" /> },
      { href: "/dashboard/operator/add-batch", label: "Add Batch", icon: <PlusCircle className="h-4 w-4" /> },
      { href: "/dashboard/operator/my-batches", label: "My Batches", icon: <Package className="h-4 w-4" /> },
      { href: "/dashboard/profile", label: "Profile", icon: <UserIcon className="h-4 w-4" /> },
    ],
    admin: [
      { href: "/dashboard/admin", label: "Analytics", icon: <BarChart3 className="h-4 w-4" /> },
      { href: "/dashboard/admin/crops", label: "Manage Crops", icon: <Sprout className="h-4 w-4" /> },
      { href: "/dashboard/admin/users", label: "Manage Users", icon: <Users className="h-4 w-4" /> },
      { href: "/dashboard/admin/batches", label: "All Batches", icon: <Boxes className="h-4 w-4" /> },
      { href: "/dashboard/admin/transactions", label: "Transactions", icon: <CreditCard className="h-4 w-4" /> },
      { href: "/dashboard/profile", label: "Profile", icon: <UserIcon className="h-4 w-4" /> },
    ],
  };

  const navItems = menuByRole[user.role] || menuByRole.user;

  return (
    <div className="flex min-h-screen bg-slate-50 transition-colors dark:bg-slate-950">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-slate-200 bg-white transition-transform dark:border-slate-800 dark:bg-slate-900 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b px-5 dark:border-slate-800">
          <Link href="/" className="flex items-center gap-2 text-lg font-extrabold text-emerald-800 dark:text-emerald-400">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-white">
              <Leaf className="h-4 w-4" />
            </span>
            <span>KrishiHaat</span>
          </Link>
          <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X className="h-5 w-5 text-slate-500 dark:text-slate-400" />
          </button>
        </div>

        <nav className="space-y-1 p-4">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/dashboard/user" && item.href !== "/dashboard/operator" && item.href !== "/dashboard/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-emerald-700 text-white"
                    : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-emerald-400"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="my-3 border-t border-slate-100 pt-3 dark:border-slate-800">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <Home className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </aside>

      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 transition-colors dark:border-slate-800 dark:bg-slate-900 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-semibold capitalize text-slate-500 dark:text-slate-400">
              {user.role} Workspace
            </span>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.name}</p>
              <p className="text-[11px] font-semibold uppercase text-emerald-700 dark:text-emerald-400">{user.role}</p>
            </div>
            <img
              src={
                user.image ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=047857&color=fff`
              }
              alt={user.name}
              className="h-9 w-9 rounded-full border border-emerald-200 object-cover dark:border-slate-700"
            />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
