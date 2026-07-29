import type { SelectHTMLAttributes } from "react";

type Option = {
  label: string;
  value: string;
};

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  options: Option[];
};

export function Select({ label, id, options, className = "", ...props }: SelectProps) {
  return (
    <div className="space-y-2">
      {label ? (
        <label htmlFor={id} className="block text-sm font-medium text-[var(--text-primary)]">
          {label}
        </label>
      ) : null}
      <select
        id={id}
        className={`h-11 w-full rounded-[var(--radius-md)] border border-[var(--border-default)] bg-white px-4 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--brand-steel)] ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
