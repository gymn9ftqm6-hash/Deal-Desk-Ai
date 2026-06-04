import Link from "next/link";
import type { Route } from "next";
import { Card } from "@/components/ui/card";

type EmptyStateCardProps = {
  title: string;
  description: string;
  actionHref?: string | Route;
  actionLabel?: string;
};

export function EmptyStateCard({ title, description, actionHref, actionLabel }: EmptyStateCardProps) {
  return (
    <Card className="space-y-4 text-center">
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
        <p className="mx-auto max-w-xl text-sm leading-6 text-slate-600">{description}</p>
      </div>
      {actionHref && actionLabel ? (
        <div>
          <Link
            href={actionHref as Route}
            className="inline-flex rounded-full border border-teal-700 bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
          >
            {actionLabel}
          </Link>
        </div>
      ) : null}
    </Card>
  );
}
