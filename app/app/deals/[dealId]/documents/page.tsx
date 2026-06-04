import { DocumentUploadForm } from "@/components/app/document-upload-form";
import { DataSourceBanner } from "@/components/app/data-source-banner";
import { DisclaimerBanner } from "@/components/app/disclaimer-banner";
import { EmptyStateCard } from "@/components/app/empty-state-card";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { uploadDocumentAction } from "@/app/app/deals/[dealId]/documents/actions";
import { getDealById } from "@/lib/data/deals";
import { formatDate } from "@/lib/utils";

const uploadTypes = [
  "Contract of Purchase and Sale",
  "Addenda",
  "MLS sheet",
  "Property Disclosure Statement",
  "Strata documents",
  "FINTRAC-related docs",
  "Disclosure forms",
  "Accepted offer PDFs"
];

export default async function DealDocumentsPage({
  params,
  searchParams
}: {
  params: Promise<{ dealId: string }>;
  searchParams: Promise<{ error?: string; success?: string }>;
}) {
  const { dealId } = await params;
  const { error, success } = await searchParams;
  const { deal, source } = await getDealById(dealId);

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Documents"
        title="Upload and track deal paperwork"
        description="Documents are intended for Supabase Storage in V1, with extracted text and metadata saved in the database."
      />
      <DisclaimerBanner />
      <DataSourceBanner source={source} />
      <DocumentUploadForm
        dealId={deal.id}
        uploadTypes={uploadTypes}
        action={uploadDocumentAction}
        message={error ?? success}
        messageTone={error ? "error" : "success"}
      />
      {deal.documents.length > 0 ? (
        <div className="space-y-3">
          {deal.documents.map((document) => (
            <Card key={document.id}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{document.fileName}</p>
                  <p className="mt-1 text-sm text-slate-600">
                    {document.fileType} • Uploaded {formatDate(document.uploadedAt)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Storage path: {document.storagePath}</p>
                </div>
                <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-700">Stored</span>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyStateCard
          title="No documents uploaded yet"
          description="This deal does not have stored documents yet. The upload UI is ready, and the next Phase 1 step is wiring this form into Supabase Storage with metadata persistence."
        />
      )}
    </div>
  );
}
