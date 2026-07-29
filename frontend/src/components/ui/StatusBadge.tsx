import type { StatusTone } from "@/lib/theme";
import { Badge } from "./Badge";

type BadgeVariant = "default" | "success" | "warning" | "critical" | "info";

type StatusBadgeProps = {
  status: string;
  tone?: StatusTone;
};

const statusToneMap: Record<string, StatusTone> = {
  healthy: "success",
  monitoring: "warning",
  inspection: "critical",
  low: "success",
  medium: "warning",
  high: "critical",
};

export function StatusBadge({ status, tone }: StatusBadgeProps) {
  const resolvedTone = tone ?? statusToneMap[status.toLowerCase()] ?? "information";

  const badgeVariantMap: Record<StatusTone, BadgeVariant> = {
    success: "success",
    warning: "warning",
    critical: "critical",
    information: "info",
    neutral: "default",
  };

  return <Badge variant={badgeVariantMap[resolvedTone]}>{status}</Badge>;
}
