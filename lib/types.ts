export type DealSide = "buyer" | "seller";
export type DealStatus = "intake" | "active" | "subjects" | "closing" | "completed";
export type Severity = "low" | "medium" | "high";
export type TaskStatus = "upcoming" | "overdue" | "completed";
export type DealType =
  | "detached house"
  | "condo/strata"
  | "townhome"
  | "tenanted property"
  | "new construction"
  | "assignment"
  | "court/judicial sale"
  | "subject-free offer";

export type DealParty = {
  id: string;
  role: string;
  name: string;
  email?: string;
  phone?: string;
};

export type DealDocument = {
  id: string;
  dealId: string;
  fileName: string;
  fileType: string;
  storagePath: string;
  extractedText?: string;
  uploadedAt: string;
};

export type ReviewFlag = {
  id: string;
  severity: Severity;
  issue: string;
  whyItMatters: string;
  suggestedNextStep: string;
  disclaimer: string;
};

export type TimelineTask = {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: TaskStatus;
  priority: "low" | "medium" | "high";
  kind?: "checklist" | "timeline";
};

export type EmailDraft = {
  id: string;
  templateType: string;
  subject: string;
  body: string;
};

export type Deal = {
  id: string;
  clientNames: string[];
  propertyAddress: string;
  dealType: DealType;
  side: DealSide;
  status: DealStatus;
  purchasePrice: number;
  depositAmount: number;
  offerDate: string;
  subjectRemovalDate?: string;
  completionDate?: string;
  possessionDate?: string;
  adjustmentDate?: string;
  missingPaperwork: string[];
  warnings: string[];
  nextActions: string[];
  includedItems: string[];
  excludedItems: string[];
  subjectClauses: string[];
  tenancyDetails?: string;
  gstNotes?: string;
  strataNotes?: string;
  parties: DealParty[];
  documents: DealDocument[];
  reviewFlags: ReviewFlag[];
  checklist: TimelineTask[];
  timeline: TimelineTask[];
  emails: EmailDraft[];
};

export type ExtractedDealData = {
  buyerNames: string[];
  sellerNames: string[];
  propertyAddress: string;
  purchasePrice: string;
  deposit: string;
  includedItems: string[];
  excludedItems: string[];
  subjectClauses: string[];
  dates: Record<string, string>;
  tenancyDetails?: string;
  gstNotes?: string;
  strataNotes?: string;
  lawyerDetails?: string;
};
