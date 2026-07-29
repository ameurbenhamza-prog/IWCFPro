"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiBarChart2,
  FiDatabase,
  FiHome,
  FiLock,
  FiShield,
  FiUsers,
} from "react-icons/fi";

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: FiHome },
  { href: "/wells", label: "Wells", icon: FiDatabase },
  { href: "/roles", label: "Roles & Permissions", icon: FiShield },
  { href: "/login", label: "Login", icon: FiLock },
  { href: "/register", label: "Register", icon: FiUsers },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full border-b border-[var(--sidebar-border)] bg-[var(--sidebar-bg)] text-[var(--sidebar-text)] lg:w-72 lg:border-r lg:border-b-0">
      <div className="flex h-full flex-col p-6">
        <Link href="/dashboard" className="mb-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-primary)] text-lg font-semibold text-white shadow-[var(--shadow-soft)]">
            I
          </div>
          <div>
            <p className="text-sm font-semibold text-white">IWCFPro</p>
            <p className="text-sm text-[var(--sidebar-text-muted)]">Integrity Suite</p>
          </div>
        </Link>

        <nav className="space-y-1.5">
          {navigation.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-3 text-sm font-medium transition ${pathname === href ? "bg-[var(--sidebar-active-bg)] text-white" : "text-[var(--sidebar-text)] hover:bg-[var(--sidebar-hover-bg)] hover:text-white"}`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-auto rounded-[var(--radius-md)] border border-[var(--sidebar-border)] bg-[var(--sidebar-soft)] p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
            <FiBarChart2 className="h-4 w-4 text-[var(--brand-primary)]" />
            Operational Overview
          </div>
          <p className="text-sm leading-6 text-[var(--sidebar-text-muted)]">
            Monitor wells, access control, and integrity risk from one place.
          </p>
        </div>
      </div>
    </aside>
  );
}
