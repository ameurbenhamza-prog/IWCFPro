import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { PageHeader } from "@/components/ui/PageHeader";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md">
        <PageHeader
          eyebrow="IWCFPro"
          title="Sign in"
          description="Access your integrity operations workspace."
        />
        <Alert
          variant="info"
          title="Secure access"
          message="Use your enterprise credentials to access the platform."
          className="mb-6"
        />
        <form className="space-y-4">
          <Input id="email" type="email" label="Email" placeholder="name@company.com" />
          <Input id="password" type="password" label="Password" placeholder="••••••••" />

          <Button type="button" className="w-full">
            Continue
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--text-muted)]">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="font-medium text-[var(--brand-steel)] hover:underline">
            Create one
          </Link>
        </p>
      </Card>
    </main>
  );
}
