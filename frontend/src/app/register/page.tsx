import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { PageHeader } from "@/components/ui/PageHeader";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md">
        <PageHeader
          eyebrow="IWCFPro"
          title="Create account"
          description="Join the platform and start managing well operations."
        />
        <form className="space-y-4">
          <Input id="name" type="text" label="Full name" placeholder="Alex Turner" />
          <Input id="email" type="email" label="Email" placeholder="name@company.com" />
          <Input id="password" type="password" label="Password" placeholder="••••••••" />

          <Button type="button" className="w-full">
            Register
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--text-muted)]">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-[var(--brand-steel)] hover:underline">
            Log in
          </Link>
        </p>
      </Card>
    </main>
  );
}
