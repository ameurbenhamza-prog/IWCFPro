import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  title?: string;
  description?: string;
  actions?: ReactNode;
};

export function Card({ title, description, actions, className = "", children, ...props }: CardProps) {
  return (
    <section
      className={`rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-content)] p-6 shadow-[var(--shadow-soft)] ${className}`}
      {...props}
    >
      {(title || description || actions) && (
        <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title ? <h3 className="text-lg font-semibold text-[var(--text-primary)]">{title}</h3> : null}
            {description ? <p className="mt-1 text-sm text-[var(--text-muted)]">{description}</p> : null}
          </div>
          {actions}
        </header>
      )}
      {children}
    </section>
  );
}
