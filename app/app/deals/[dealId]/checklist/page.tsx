import { DataSourceBanner } from "@/components/app/data-source-banner";
import { DisclaimerBanner } from "@/components/app/disclaimer-banner";
import { EmptyStateCard } from "@/components/app/empty-state-card";
import { ProgressBar } from "@/components/app/progress-bar";
import { TaskList } from "@/components/app/task-list";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDealById } from "@/lib/data/deals";

export default async function DealChecklistPage({ params }: { params: Promise<{ dealId: string }> }) {
  const { dealId } = await params;
  const { deal, source } = await getDealById(dealId);
  const completedCount = deal.checklist.filter((item) => item.status === "completed").length;

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Checklist"
        title="Transaction checklist"
        description="Checklist items are generated from the deal type and can be tailored as the file evolves."
      />
      <DisclaimerBanner />
      <DataSourceBanner source={source} />
      <Card className="space-y-4">
        <ProgressBar completed={completedCount} total={deal.checklist.length} />
        <p className="text-sm leading-6 text-slate-600">
          Review recommended before marking items complete. Final brokerage, legal, and compliance requirements may vary.
        </p>
      </Card>
      {deal.checklist.length > 0 ? (
        <TaskList tasks={deal.checklist} />
      ) : (
        <EmptyStateCard
          title="No checklist tasks yet"
          description="Checklist tasks will appear here once they are generated or saved for the deal."
        />
      )}
    </div>
  );
}
