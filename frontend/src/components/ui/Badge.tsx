import type { HTMLAttributes } from "react";

type BadgeVariant = "default" | "success" | "warning" | "critical" | "info";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-[var(--surface-muted)] text-[var(--text-primary)] border-[var(--border-default)]",
  success: "bg-[color-mix(in_srgb,var(--status-success),white_85%)] text-[var(--status-success)] border-[color-mix(in_srgb,var(--status-success),white_65%)]",
  warning: "bg-[color-mix(in_srgb,var(--status-warning),white_85%)] text-[color-mix(in_srgb,var(--status-warning),black_35%)] border-[color-mix(in_srgb,var(--status-warning),white_55%)]",
  critical: "bg-[color-mix(in_srgb,var(--status-critical),white_88%)] text-[var(--status-critical)] border-[color-mix(in_srgb,var(--status-critical),white_65%)]",
  info: "bg-[color-mix(in_srgb,var(--status-information),white_88%)] text-[var(--status-information)] border-[color-mix(in_srgb,var(--status-information),white_65%)]",
};

export function Badge({ variant = "default", className = "", children, ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
