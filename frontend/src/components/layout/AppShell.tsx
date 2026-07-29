import type { ReactNode } from "react";
import { Breadcrumb } from "./Breadcrumb";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

type AppShellProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function AppShell({ title, subtitle, children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[var(--surface-app)]">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <Sidebar />
        <div className="flex-1 bg-[var(--surface-app)]">
          <Navbar title={title} subtitle={subtitle} />
          <main className="px-5 py-6 lg:px-8">
            <Breadcrumb />
            {children}
            <Footer />
          </main>
        </div>
      </div>
    </div>
  );
}
