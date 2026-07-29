import { Card } from "./Card";

type KpiCardProps = {
  label: string;
  value: string;
  trend?: string;
};

export function KpiCard({ label, value, trend }: KpiCardProps) {
  return (
    <Card className="p-5">
      <p className="text-sm text-[var(--text-muted)]">{label}</p>
      <p className="mt-2 font-mono text-3xl font-semibold text-[var(--text-primary)]">{value}</p>
      {trend ? <p className="mt-1 text-sm text-[var(--text-muted)]">{trend}</p> : null}
    </Card>
  );
}
