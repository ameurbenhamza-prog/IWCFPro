type SpinnerSize = "sm" | "md" | "lg";

type SpinnerProps = {
  size?: SpinnerSize;
  label?: string;
};

const sizeMap: Record<SpinnerSize, string> = {
  sm: "h-4 w-4 border-2",
  md: "h-6 w-6 border-2",
  lg: "h-10 w-10 border-3",
};

export function Spinner({ size = "md", label }: SpinnerProps) {
  return (
    <div className="inline-flex items-center gap-3 text-sm text-[var(--text-muted)]" role="status" aria-live="polite">
      <span
        className={`${sizeMap[size]} animate-spin rounded-full border-[var(--border-default)] border-t-[var(--brand-primary)]`}
      />
      {label ? <span>{label}</span> : null}
    </div>
  );
}
