import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export function Input({ label, error, id, className = "", ...props }: InputProps) {
  return (
    <div className="space-y-2">
      {label ? (
        <label htmlFor={id} className="block text-sm font-medium text-[var(--text-primary)]">
          {label}
        </label>
      ) : null}
      <input
        id={id}
        className={`h-11 w-full rounded-[var(--radius-md)] border bg-white px-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--brand-steel)] ${error ? "border-[var(--status-critical)]" : "border-[var(--border-default)]"} ${className}`}
        {...props}
      />
      {error ? <p className="text-sm text-[var(--status-critical)]">{error}</p> : null}
    </div>
  );
}
