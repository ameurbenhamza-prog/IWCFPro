import type { HTMLAttributes, ReactNode } from "react";
import { Badge } from "./Badge";

type AlertVariant = "success" | "warning" | "critical" | "info";

type AlertProps = HTMLAttributes<HTMLDivElement> & {
  variant?: AlertVariant;
  title: string;
  message: string;
  action?: ReactNode;
};

const alertStyles: Record<AlertVariant, string> = {
  success: "border-[color-mix(in_srgb,var(--status-success),white_60%)] bg-[color-mix(in_srgb,var(--status-success),white_92%)]",
  warning: "border-[color-mix(in_srgb,var(--status-warning),white_55%)] bg-[color-mix(in_srgb,var(--status-warning),white_91%)]",
  critical: "border-[color-mix(in_srgb,var(--status-critical),white_65%)] bg-[color-mix(in_srgb,var(--status-critical),white_93%)]",
  info: "border-[color-mix(in_srgb,var(--status-information),white_65%)] bg-[color-mix(in_srgb,var(--status-information),white_93%)]",
};

export function Alert({ variant = "info", title, message, action, className = "", ...props }: AlertProps) {
  return (
    <div className={`rounded-[var(--radius-md)] border p-4 ${alertStyles[variant]} ${className}`} {...props}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <h4 className="text-sm font-semibold text-[var(--text-primary)]">{title}</h4>
        <Badge variant={variant}>{variant}</Badge>
      </div>
      <p className="text-sm text-[var(--text-muted)]">{message}</p>
      {action ? <div className="mt-3">{action}</div> : null}
    </div>
  );
}
