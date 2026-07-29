import type { ReactNode } from "react";
import { Card } from "./Card";

type ChartCardProps = {
  title: string;
  description?: string;
  footer?: ReactNode;
  children: ReactNode;
};

export function ChartCard({ title, description, footer, children }: ChartCardProps) {
  return (
    <Card title={title} description={description}>
      <div className="min-h-48">{children}</div>
      {footer ? <div className="mt-4 border-t border-[var(--border-default)] pt-4">{footer}</div> : null}
    </Card>
  );
}
