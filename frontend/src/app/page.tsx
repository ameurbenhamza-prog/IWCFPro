import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

const highlights = [
  {
    title: "Wells",
    description: "Manage all wells and integrity information.",
  },
  {
    title: "Dashboard",
    description: "SCP, MAASP, KPI and monitoring.",
  },
  {
    title: "IWCF Training",
    description: "Courses, exams and certificates.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen px-5 py-10 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          eyebrow="IWCFPro"
          title="Well Integrity Management System"
          description="Enterprise workspace for operational integrity monitoring and access control."
          actions={
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="inline-flex h-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--brand-primary)] bg-[var(--brand-primary)] px-4 text-sm font-medium text-white transition hover:brightness-95"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="inline-flex h-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-default)] bg-white px-4 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--surface-muted)]"
              >
                Register
              </Link>
            </div>
          }
        />

        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <Card key={item.title} title={item.title} description={item.description} />
          ))}
        </div>
      </div>
    </main>
  );
}