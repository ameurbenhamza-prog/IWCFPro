import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Table } from "@/components/ui/Table";

const mockWells = [
  { name: "A-17", status: "Healthy", location: "North Sea" },
  { name: "C-02", status: "Monitoring", location: "Gulf" },
  { name: "D-10", status: "Inspection", location: "North Sea" },
];

const columns = [
  { key: "name" as const, header: "Well" },
  {
    key: "status" as const,
    header: "Status",
    render: (row: (typeof mockWells)[number]) => <StatusBadge status={row.status} />,
  },
  { key: "location" as const, header: "Location" },
];

export default function WellIntegrityWellsPage() {
  return (
    <AppShell title="Wells" subtitle="Well module">
      <div className="space-y-6">
        <PageHeader title="Well listing" description="Overview of wells in the well integrity module." />
        <Card>
          <Table columns={columns} data={mockWells} rowKey={(row) => row.name} />
        </Card>
      </div>
    </AppShell>
  );
}
