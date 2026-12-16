"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch } from "@/lib/api";

interface AdminUserRow {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: string;
  district?: string;
  farmName?: string;
  isVerified?: boolean;
  createdAt?: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [roleFilter, setRoleFilter] = useState("all");

  async function loadUsers(role = roleFilter) {
    const qs = role !== "all" ? `?role=${role}` : "";
    const res = await apiFetch<{ success: boolean; users: AdminUserRow[] }>(`/api/admin/users${qs}`, {
      auth: true,
    });
    setUsers(res.users || []);
  }

  useEffect(() => {
    const qs = roleFilter !== "all" ? `?role=${roleFilter}` : "";
    apiFetch<{ success: boolean; users: AdminUserRow[] }>(`/api/admin/users${qs}`, { auth: true })
      .then((res) => setUsers(res.users || []))
      .catch(() => setUsers([]));
  }, [roleFilter]);

  async function toggleVerify(u: AdminUserRow) {
    try {
      await apiFetch(`/api/admin/users/${u._id}/verify`, {
        method: "PATCH",
        auth: true,
        body: JSON.stringify({ isVerified: !u.isVerified }),
      });
      toast.success(u.isVerified ? "Operator unverified." : "Operator verified!");
      loadUsers(roleFilter);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update verification.");
    }
  }

  return (
    <DashboardShell allowedRoles={["admin"]}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Manage Users & Operators</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Verify farmer groups before they publish harvest batches.</p>
        </div>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="rounded-xl border bg-white px-3.5 py-2 text-sm font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        >
          <option value="all">All Roles</option>
          <option value="user">Buyers</option>
          <option value="operator">Operators</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">District</th>
              <th className="px-4 py-3">Farm / Verification</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {users.map((u) => (
              <tr key={u._id}>
                <td className="px-4 py-3">
                  <p className="font-semibold text-slate-900 dark:text-white">{u.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{u.email}</p>
                </td>
                <td className="px-4 py-3 uppercase text-xs font-semibold dark:text-slate-200">{u.role}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{u.district || "—"}</td>
                <td className="px-4 py-3">
                  {u.role === "operator" ? (
                    <div>
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{u.farmName || "Unnamed Farm"}</p>
                      <span
                        className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          u.isVerified ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                        }`}
                      >
                        {u.isVerified ? "Verified" : "Pending Verification"}
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">N/A</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {u.role === "operator" && (
                    <button
                      type="button"
                      onClick={() => toggleVerify(u)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold text-white ${
                        u.isVerified ? "bg-slate-600 hover:bg-slate-700" : "bg-emerald-700 hover:bg-emerald-800"
                      }`}
                    >
                      {u.isVerified ? "Unverify" : "Verify Operator"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
