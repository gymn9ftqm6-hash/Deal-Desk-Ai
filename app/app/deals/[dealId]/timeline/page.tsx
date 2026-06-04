import { DataSourceBanner } from "@/components/app/data-source-banner";
import { DisclaimerBanner } from "@/components/app/disclaimer-banner";
import { EmptyStateCard } from "@/components/app/empty-state-card";
import { TaskList } from "@/components/app/task-list";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDealById } from "@/lib/data/deals";

export default async function DealTimelinePage({ params }: { params: Promise<{ dealId: string }> }) {
  const { dealId } = await params;
  const { deal, source } = await getDealById(dealId);

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Timeline"
        title="Important dates and tasks"
        description="Generated timeline tasks help track approaching deadlines, overdue follow-up, and completion milestones."
      />
      <DisclaimerBanner />
      <DataSourceBanner source={source} />
      <Card className="text-sm leading-6 text-slate-600">
        Upcoming, overdue, and completed labels are administrative helpers only. Confirm dates against the signed contract and supporting paperwork before acting.
      </Card>
      {deal.timeline.length > 0 ? (
        <TaskList tasks={deal.timeline} />
      ) : (
        <EmptyStateCard
          title="No timeline tasks yet"
          description="Timeline tasks will appear here once key dates are saved or generated for this deal."
        />
      )}
    </div>
  );
}
