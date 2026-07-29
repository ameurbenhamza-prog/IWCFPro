import { AppShell } from "@/components/layout/AppShell";
import { Alert } from "@/components/ui/Alert";
import { Card } from "@/components/ui/Card";
import { ChartCard } from "@/components/ui/ChartCard";
import { KpiCard } from "@/components/ui/KpiCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";

const stats = [
  { label: "Active wells", value: "24", detail: "+3 this week" },
  { label: "Compliance", value: "96%", detail: "On target" },
  { label: "Open actions", value: "7", detail: "2 overdue" },
];

const recentActivities = [
  "SCP review completed for Well A-17",
  "MAASP threshold updated for Well C-02",
  "Inspection scheduled for Well D-10",
];

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard" subtitle="Operations overview">
      <div className="space-y-6">
        <PageHeader
          eyebrow="Well Integrity Control"
          title="Everything you need to manage integrity performance"
          description="Operational KPIs, activity and access distribution in one enterprise view."
          actions={<StatusBadge status="Healthy" />}
        />

        <Alert
          variant="warning"
          title="Attention required"
          message="12 critical checks are due this week."
        />

        <section className="grid gap-4 md:grid-cols-3">
          {stats.map((item) => (
            <KpiCard key={item.label} label={item.label} value={item.value} trend={item.detail} />
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <ChartCard
            title="Recent activity"
            description="Updated 5 min ago"
            footer={<p className="text-xs text-[var(--text-muted)]">Live feed connected to integrity workflows.</p>}
          >
            <div className="space-y-3">
              {recentActivities.map((activity) => (
                <div key={activity} className="rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-muted)] p-4 text-sm text-[var(--text-primary)]">
                  {activity}
                </div>
              ))}
            </div>
          </ChartCard>

          <Card title="Access control" description="Current user role distribution">
            <div className="space-y-4">
              <div className="rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-muted)] p-4">
                <p className="text-sm text-[var(--text-muted)]">Admin role</p>
                <p className="mt-1 text-lg font-semibold text-[var(--text-primary)]">4 users</p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-muted)] p-4">
                <p className="text-sm text-[var(--text-muted)]">Operator role</p>
                <p className="mt-1 text-lg font-semibold text-[var(--text-primary)]">9 users</p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-muted)] p-4">
                <p className="text-sm text-[var(--text-muted)]">Viewer role</p>
                <p className="mt-1 text-lg font-semibold text-[var(--text-primary)]">11 users</p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </AppShell>
  );
}
