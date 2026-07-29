import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

const modules = [
  { title: "Wells", description: "Asset overview and well portfolio." },
  { title: "Well Details", description: "Detailed profiles for each well." },
  { title: "Barrier Verification", description: "Barrier compliance checks." },
  { title: "Annulus Pressure", description: "Pressure trend monitoring." },
  { title: "MAASP", description: "Maximum allowable operating limits." },
  { title: "Risk Matrix", description: "Risk ranking and severity mapping." },
  { title: "Reports", description: "Operational insight and reporting." },
];

export default function WellIntegrityPage() {
  return (
    <AppShell title="Well Integrity" subtitle="Module overview">
      <div className="space-y-6">
        <PageHeader
          title="Integrity modules"
          description="The module structure is now in place with mock data and navigation-ready views."
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {modules.map((module) => (
            <Card key={module.title} title={module.title} description={module.description} className="p-5" />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
