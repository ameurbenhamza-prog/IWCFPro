"use client";

import { useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <AppShell title="Profile" subtitle="Account settings">
        <PageHeader title="Profile" description="Review identity and role information for this account." />
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Card>
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-primary)] text-2xl font-semibold text-white">
              {user?.name?.charAt(0) ?? "U"}
            </div>
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">{user?.name ?? "User"}</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">{user?.email ?? "No email provided"}</p>
            <div className="mt-4">
              <Badge>{user?.roles?.[0] ?? "Operator"}</Badge>
            </div>
          </Card>

          <Card title="Account details">
            <div className="space-y-4 text-sm text-[var(--text-primary)]">
              <div className="rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-muted)] p-4">
                <p className="text-[var(--text-muted)]">Email</p>
                <p className="mt-1 font-medium">{user?.email ?? "—"}</p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-muted)] p-4">
                <p className="text-[var(--text-muted)]">Role</p>
                <p className="mt-1 font-medium">{user?.roles?.join(", ") ?? "Operator"}</p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-muted)] p-4">
                <p className="text-[var(--text-muted)]">Primary role</p>
                <p className="mt-1 font-medium">
                  {user?.roles?.[0] ?? "Operator"}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
