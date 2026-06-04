import Link from "next/link";
import type { Route } from "next";
import { DataSourceBanner } from "@/components/app/data-source-banner";
import { DisclaimerBanner } from "@/components/app/disclaimer-banner";
import { DetailStat } from "@/components/app/detail-stat";
import { EmptyStateCard } from "@/components/app/empty-state-card";
import { ProgressBar } from "@/components/app/progress-bar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDealById } from "@/lib/data/deals";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function DealDetailPage({ params }: { params: Promise<{ dealId: string }> }) {
  const { dealId } = await params;
  const { deal, source } = await getDealById(dealId);
  const completedCount = deal.checklist.filter((item) => item.status === "completed").length;

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Deal Dashboard"
        title={deal.propertyAddress}
        description="Central transaction view for dates, paperwork gaps, key parties, warnings, and next actions."
      />
      <DisclaimerBanner />
      <DataSourceBanner source={source} />
      <Card className="space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">{deal.dealType}</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">{deal.clientNames.join(", ")}</h2>
            <p className="mt-1 text-sm text-slate-600">
              {deal.side} side • {deal.status}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="info">{deal.side}</Badge>
            <Badge tone={deal.warnings.length ? "warning" : "success"}>{deal.status}</Badge>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <DetailStat label="Price" value={formatCurrency(deal.purchasePrice)} />
          <DetailStat label="Deposit" value={formatCurrency(deal.depositAmount)} />
          <DetailStat label="Offer Date" value={formatDate(deal.offerDate)} />
          <DetailStat label="Subject Removal" value={formatDate(deal.subjectRemovalDate)} />
          <DetailStat label="Completion" value={formatDate(deal.completionDate)} />
          <DetailStat label="Possession" value={formatDate(deal.possessionDate)} />
          <DetailStat label="Adjustment" value={formatDate(deal.adjustmentDate)} />
          <DetailStat label="Missing Paperwork" value={`${deal.missingPaperwork.length} items`} />
          <DetailStat label="Warnings" value={`${deal.warnings.length} review items`} />
        </div>
      </Card>
      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">Next actions</h3>
          {deal.nextActions.length > 0 ? (
            <div className="space-y-3">
              {deal.nextActions.map((action) => (
                <div key={action} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  {action}
                </div>
              ))}
            </div>
          ) : (
            <EmptyStateCard
              title="No next actions yet"
              description="Add documents or tasks to start building out the deal workflow."
              actionHref={`/app/deals/${deal.id}/documents`}
              actionLabel="Open documents"
            />
          )}
          <ProgressBar completed={completedCount} total={deal.checklist.length} />
          <div className="flex flex-wrap gap-3">
            <Link href={`/app/deals/${deal.id}/documents` as Route} className="rounded-full border border-teal-700 bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700">
              Open documents
            </Link>
            <Link href={`/app/deals/${deal.id}/review` as Route} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900">
              Review flags
            </Link>
          </div>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">Paperwork and warnings</h3>
          {deal.missingPaperwork.length > 0 ? (
            <div className="space-y-2">
              {deal.missingPaperwork.map((item) => (
                <div key={item} className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  Missing information: {item}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">No missing paperwork has been detected yet from the current record.</div>
          )}
          {deal.warnings.length > 0 ? (
            <div className="space-y-2">
              {deal.warnings.map((item) => (
                <div key={item} className="rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
                  Review recommended: {item}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">No warnings are currently stored for this deal. Confirm dates and compliance items before relying on that status.</div>
          )}
        </Card>
      </div>
    </div>
  );
}
