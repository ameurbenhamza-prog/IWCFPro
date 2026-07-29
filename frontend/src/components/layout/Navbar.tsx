import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

type NavbarProps = {
  title: string;
  subtitle?: string;
};

export function Navbar({ title, subtitle }: NavbarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border-default)] bg-white/95 backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--brand-steel)]">
            {subtitle ?? "Operations Center"}
          </p>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">{title}</h1>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="success" className="hidden sm:inline-flex">
            System healthy
          </Badge>
          <Link
            href="/login"
            className="rounded-[var(--radius-md)] border border-[var(--border-default)] bg-white px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--surface-muted)]"
          >
            Sign out
          </Link>
        </div>
      </div>
    </header>
  );
}
