import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Select } from "@/components/ui/Select";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Table } from "@/components/ui/Table";

const wells = [
  { name: "Well A-17", status: "Healthy", risk: "Low" },
  { name: "Well C-02", status: "Monitoring", risk: "Medium" },
  { name: "Well D-10", status: "Inspection", risk: "High" },
];

const columns = [
  {
    key: "name" as const,
    header: "Well",
  },
  {
    key: "status" as const,
    header: "Status",
    render: (row: (typeof wells)[number]) => <StatusBadge status={row.status} />,
  },
  {
    key: "risk" as const,
    header: "Risk",
    render: (row: (typeof wells)[number]) => <StatusBadge status={row.risk} />,
  },
];

export default function WellsPage() {
  return (
    <AppShell title="Wells" subtitle="Well portfolio">
      <div className="space-y-6">
        <PageHeader
          title="Well inventory"
          description="Track integrity status and current risk level."
          actions={<Button>Add well</Button>}
        />

        <Card>
          <div className="mb-5 grid gap-4 md:grid-cols-[220px_1fr]">
            <Select
              label="Filter status"
              defaultValue="all"
              options={[
                { label: "All statuses", value: "all" },
                { label: "Healthy", value: "healthy" },
                { label: "Monitoring", value: "monitoring" },
                { label: "Inspection", value: "inspection" },
              ]}
            />
          </div>
          <Table columns={columns} data={wells} rowKey={(row) => row.name} />
        </Card>
      </div>
    </AppShell>
  );
}
