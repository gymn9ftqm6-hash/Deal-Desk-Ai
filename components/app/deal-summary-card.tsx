import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, TriangleAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Deal } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

export function DealSummaryCard({ deal }: { deal: Deal }) {
  return (
    <Card className="space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">{deal.dealType}</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900">{deal.propertyAddress}</h3>
          <p className="mt-1 text-sm text-slate-600">{deal.clientNames.join(", ")}</p>
        </div>
        <Badge tone={deal.warnings.length ? "warning" : "success"}>{deal.status}</Badge>
      </div>
      <div className="grid grid-cols-2 gap-3 text-sm text-slate-700">
        <div className="rounded-2xl bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Price</p>
          <p className="mt-1 font-semibold text-slate-900">{formatCurrency(deal.purchasePrice)}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Deposit</p>
          <p className="mt-1 font-semibold text-slate-900">{formatCurrency(deal.depositAmount)}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Subject Removal</p>
          <p className="mt-1 font-semibold text-slate-900">{formatDate(deal.subjectRemovalDate)}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Completion</p>
          <p className="mt-1 font-semibold text-slate-900">{formatDate(deal.completionDate)}</p>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
          <TriangleAlert className="h-4 w-4 text-amber-600" />
          <span>Potential issues</span>
        </div>
        <ul className="space-y-2 text-sm text-slate-600">
          {deal.warnings.map((warning) => (
            <li key={warning} className="rounded-2xl bg-amber-50 px-3 py-2">
              {warning}
            </li>
          ))}
        </ul>
      </div>
      <Link href={`/app/deals/${deal.id}` as Route} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
        Open deal dashboard
        <ArrowRight className="h-4 w-4" />
      </Link>
    </Card>
  );
}
