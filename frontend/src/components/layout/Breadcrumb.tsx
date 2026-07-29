"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type BreadcrumbItem = {
  label: string;
  href: string;
};

type BreadcrumbProps = {
  items?: BreadcrumbItem[];
};

function formatSegment(segment: string) {
  return segment
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  const pathname = usePathname();

  const resolvedItems =
    items ??
    pathname
      .split("/")
      .filter(Boolean)
      .map((segment, index, all) => ({
        label: formatSegment(segment),
        href: `/${all.slice(0, index + 1).join("/")}`,
      }));

  if (resolvedItems.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[var(--text-muted)]">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="hover:text-[var(--brand-steel)]">
            Home
          </Link>
        </li>
        {resolvedItems.map((item, index) => {
          const isLast = index === resolvedItems.length - 1;

          return (
            <li key={item.href} className="flex items-center gap-2">
              <span>/</span>
              {isLast ? (
                <span className="font-medium text-[var(--text-primary)]">{item.label}</span>
              ) : (
                <Link href={item.href} className="hover:text-[var(--brand-steel)]">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
