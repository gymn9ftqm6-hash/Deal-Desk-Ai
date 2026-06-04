import { DataSourceBanner } from "@/components/app/data-source-banner";
import { DisclaimerBanner } from "@/components/app/disclaimer-banner";
import { EmptyStateCard } from "@/components/app/empty-state-card";
import { ReviewFlagCard } from "@/components/app/review-flag-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDealById } from "@/lib/data/deals";

export default async function DealReviewPage({ params }: { params: Promise<{ dealId: string }> }) {
  const { dealId } = await params;
  const { deal, source } = await getDealById(dealId);

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="AI Review"
        title="Potential issues and review prompts"
        description="This review is meant to help surface missing information, ambiguous wording, and process reminders. It is not an approval or legal sign-off."
      />
      <DisclaimerBanner />
      <DataSourceBanner source={source} />
      {deal.reviewFlags.length > 0 ? (
        <div className="space-y-4">
          {deal.reviewFlags.map((flag) => (
            <ReviewFlagCard key={flag.id} flag={flag} />
          ))}
        </div>
      ) : (
        <EmptyStateCard
          title="No review flags yet"
          description="AI contract review flags will appear here once review results are saved for this deal. Until then, confirm dates and compliance items manually."
        />
      )}
    </div>
  );
}
