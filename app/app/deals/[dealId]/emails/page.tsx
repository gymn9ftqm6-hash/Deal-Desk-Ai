import { DataSourceBanner } from "@/components/app/data-source-banner";
import { DisclaimerBanner } from "@/components/app/disclaimer-banner";
import { EmptyStateCard } from "@/components/app/empty-state-card";
import { EmailDraftCard } from "@/components/app/email-draft-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDealById } from "@/lib/data/deals";

export default async function DealEmailsPage({ params }: { params: Promise<{ dealId: string }> }) {
  const { dealId } = await params;
  const { deal, source } = await getDealById(dealId);

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Email Drafts"
        title="Editable AI-assisted email templates"
        description="Draft intros, reminders, and summaries based on deal context. Review all wording, recipients, and facts before use."
      />
      <DisclaimerBanner />
      <DataSourceBanner source={source} />
      {deal.emails.length > 0 ? (
        <div className="space-y-4">
          {deal.emails.map((draft) => (
            <EmailDraftCard key={draft.id} draft={draft} />
          ))}
        </div>
      ) : (
        <EmptyStateCard
          title="No email drafts yet"
          description="Generated or saved email drafts will appear here once email drafting is connected to real persistence."
        />
      )}
    </div>
  );
}
