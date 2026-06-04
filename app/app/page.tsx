import { DataSourceBanner } from "@/components/app/data-source-banner";
import { DisclaimerBanner } from "@/components/app/disclaimer-banner";
import { EmptyStateCard } from "@/components/app/empty-state-card";
import { DealSummaryCard } from "@/components/app/deal-summary-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDashboardDeals } from "@/lib/data/deals";

export default async function DealsDashboardPage() {
  const { deals, source } = await getDashboardDeals();

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Dashboard"
        title="Active deals at a glance"
        description="Track paperwork gaps, milestone dates, warnings, and next actions across current transactions."
      />
      <DisclaimerBanner />
      <DataSourceBanner source={source} />
      {deals.length > 0 ? (
        <div className="grid gap-5 xl:grid-cols-2">
          {deals.map((deal) => (
            <DealSummaryCard key={deal.id} deal={deal} />
          ))}
        </div>
      ) : (
        <EmptyStateCard
          title="No deals yet"
          description="Create your first transaction workspace to start tracking dates, documents, and follow-up."
          actionHref="/app/deals/new"
          actionLabel="Create first deal"
        />
      )}
    </div>
  );
}
