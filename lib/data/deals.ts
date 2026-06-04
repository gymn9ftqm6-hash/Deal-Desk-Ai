import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { buildDefaultChecklist, buildDefaultTimeline } from "@/lib/defaults";
import { isSupabaseConfigured } from "@/lib/env";
import { getMockDeal, mockDeals } from "@/lib/mock-data";
import { getSupabaseAdminClient, getSupabaseServerClient } from "@/lib/supabase/server";
import { Deal, DealDocument, DealParty, DealStatus, DealType, EmailDraft, ReviewFlag, TimelineTask } from "@/lib/types";

type SourceMode = "supabase" | "demo";

type DealRow = {
  id: string;
  user_id: string | null;
  property_address: string;
  deal_type: DealType;
  side: "buyer" | "seller";
  status: DealStatus;
  purchase_price: number | null;
  deposit_amount: number | null;
  offer_date: string | null;
  subject_removal_date: string | null;
  completion_date: string | null;
  possession_date: string | null;
  adjustment_date: string | null;
  created_at: string;
  updated_at: string;
};

type DealPartyRow = {
  id: string;
  deal_id: string;
  role: string;
  name: string;
  email: string | null;
  phone: string | null;
};

type DocumentRow = {
  id: string;
  deal_id: string;
  file_name: string;
  file_type: string;
  storage_path: string;
  extracted_text: string | null;
  uploaded_at: string;
};

type ReviewRow = {
  id: string;
  deal_id: string;
  severity: "low" | "medium" | "high";
  issue: string;
  why_it_matters: string;
  suggested_next_step: string;
  created_at: string;
};

type TaskRow = {
  id: string;
  deal_id: string;
  title: string;
  description: string | null;
  task_kind?: "checklist" | "timeline";
  due_date: string | null;
  status: "upcoming" | "overdue" | "completed";
  priority: "low" | "medium" | "high";
  created_at: string;
};

type EmailRow = {
  id: string;
  deal_id: string;
  template_type: string;
  subject: string;
  body: string;
  created_at: string;
};

export type DashboardDealsResult = {
  deals: Deal[];
  source: SourceMode;
};

export type DealDetailResult = {
  deal: Deal;
  source: SourceMode;
};

export type CreateDealInput = {
  clientNames: string[];
  propertyAddress: string;
  side: "buyer" | "seller";
  dealType: DealType;
  status: DealStatus;
  purchasePrice?: number;
  depositAmount?: number;
  offerDate?: string;
  subjectRemovalDate?: string;
  completionDate?: string;
  possessionDate?: string;
  adjustmentDate?: string;
};

export type UploadDealDocumentInput = {
  dealId: string;
  fileName: string;
  fileType: string;
  fileBuffer: ArrayBuffer;
  mimeType: string;
};

function mapParty(row: DealPartyRow): DealParty {
  return {
    id: row.id,
    role: row.role,
    name: row.name,
    email: row.email ?? undefined,
    phone: row.phone ?? undefined
  };
}

function mapDocument(row: DocumentRow): DealDocument {
  return {
    id: row.id,
    dealId: row.deal_id,
    fileName: row.file_name,
    fileType: row.file_type,
    storagePath: row.storage_path,
    extractedText: row.extracted_text ?? undefined,
    uploadedAt: row.uploaded_at
  };
}

function mapReview(row: ReviewRow): ReviewFlag {
  return {
    id: row.id,
    severity: row.severity,
    issue: row.issue,
    whyItMatters: row.why_it_matters,
    suggestedNextStep: row.suggested_next_step,
    disclaimer:
      "AI-generated review notes are drafts only. Review with the Realtor, managing broker, and/or lawyer before use."
  };
}

function mapTask(row: TaskRow): TimelineTask {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    dueDate: row.due_date ?? new Date().toISOString(),
    status: row.status,
    priority: row.priority,
    kind: row.task_kind ?? "checklist"
  };
}

function mapEmail(row: EmailRow): EmailDraft {
  return {
    id: row.id,
    templateType: row.template_type,
    subject: row.subject,
    body: row.body
  };
}

function getRequiredDocuments(dealType: DealType) {
  const base = ["Contract of Purchase and Sale", "FINTRAC-related docs", "Disclosure forms"];

  if (dealType === "condo/strata" || dealType === "townhome") {
    return [...base, "Strata documents", "Property Disclosure Statement"];
  }

  if (dealType === "new construction") {
    return [...base, "Property Disclosure Statement"];
  }

  return [...base, "Property Disclosure Statement"];
}

function buildDerivedWarnings(deal: DealRow, reviews: ReviewFlag[]) {
  const warnings = reviews.map((review) => review.issue);

  if (!deal.completion_date) {
    warnings.push("Completion date is missing and should be confirmed");
  }

  if (!deal.possession_date) {
    warnings.push("Possession date is missing and should be confirmed");
  }

  if (!deal.adjustment_date) {
    warnings.push("Adjustment date is missing and should be confirmed");
  }

  return Array.from(new Set(warnings));
}

function buildNextActions(tasks: TimelineTask[], missingPaperwork: string[]) {
  const prioritized = tasks
    .filter((task) => task.status !== "completed")
    .sort((left, right) => left.dueDate.localeCompare(right.dueDate))
    .slice(0, 3)
    .map((task) => task.title);

  if (prioritized.length > 0) {
    return prioritized;
  }

  return missingPaperwork.length > 0 ? missingPaperwork.map((item) => `Collect ${item}`).slice(0, 3) : ["Review recommended before next client update"];
}

function toDeal(row: DealRow, rows: {
  parties: DealPartyRow[];
  documents: DocumentRow[];
  reviews: ReviewRow[];
  tasks: TaskRow[];
  emails: EmailRow[];
}): Deal {
  const parties = rows.parties.map(mapParty);
  const documents = rows.documents.map(mapDocument);
  const reviewFlags = rows.reviews.map(mapReview);
  const tasks = rows.tasks.map(mapTask);
  const checklist = tasks.filter((task) => task.kind === "checklist");
  const timeline = tasks.filter((task) => task.kind === "timeline");
  const requiredDocuments = getRequiredDocuments(row.deal_type);
  const presentDocumentTypes = new Set(documents.map((document) => document.fileType));
  const missingPaperwork = requiredDocuments.filter((item) => !presentDocumentTypes.has(item));
  const clientNames =
    parties
      .filter((party) => party.role === row.side)
      .map((party) => party.name)
      .filter(Boolean);

  return {
    id: row.id,
    clientNames: clientNames.length > 0 ? clientNames : ["Client details pending"],
    propertyAddress: row.property_address,
    dealType: row.deal_type,
    side: row.side,
    status: row.status,
    purchasePrice: row.purchase_price ?? 0,
    depositAmount: row.deposit_amount ?? 0,
    offerDate: row.offer_date ?? row.created_at,
    subjectRemovalDate: row.subject_removal_date ?? undefined,
    completionDate: row.completion_date ?? undefined,
    possessionDate: row.possession_date ?? undefined,
    adjustmentDate: row.adjustment_date ?? undefined,
    missingPaperwork,
    warnings: buildDerivedWarnings(row, reviewFlags),
    nextActions: buildNextActions([...timeline, ...checklist], missingPaperwork),
    includedItems: [],
    excludedItems: [],
    subjectClauses: [],
    tenancyDetails: undefined,
    gstNotes: undefined,
    strataNotes: undefined,
    parties,
    documents,
    reviewFlags,
    checklist,
    timeline,
    emails: rows.emails.map(mapEmail)
  };
}

export async function getDashboardDeals(): Promise<DashboardDealsResult> {
  const supabase = await getSupabaseServerClient();

  if (!supabase || !isSupabaseConfigured()) {
    return { deals: mockDeals, source: "demo" };
  }

  const user = await getCurrentUser();

  if (!user) {
    return { deals: [], source: "supabase" };
  }

  const { data: dealRows, error } = await supabase
    .from("deals")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error || !dealRows) {
    return { deals: mockDeals, source: "demo" };
  }

  if (dealRows.length === 0) {
    return { deals: [], source: "supabase" };
  }

  const dealIds = dealRows.map((deal) => deal.id);
  const [partiesResult, documentsResult, reviewsResult, tasksResult, emailsResult] = await Promise.all([
    supabase.from("deal_parties").select("*").in("deal_id", dealIds),
    supabase.from("documents").select("*").in("deal_id", dealIds),
    supabase.from("ai_reviews").select("*").in("deal_id", dealIds),
    supabase.from("tasks").select("*").in("deal_id", dealIds),
    supabase.from("email_drafts").select("*").in("deal_id", dealIds)
  ]);

  const parties = partiesResult.data ?? [];
  const documents = documentsResult.data ?? [];
  const reviews = reviewsResult.data ?? [];
  const tasks = tasksResult.data ?? [];
  const emails = emailsResult.data ?? [];

  const deals = (dealRows as DealRow[]).map((deal) =>
    toDeal(deal, {
      parties: parties.filter((party) => party.deal_id === deal.id),
      documents: documents.filter((document) => document.deal_id === deal.id),
      reviews: reviews.filter((review) => review.deal_id === deal.id),
      tasks: tasks.filter((task) => task.deal_id === deal.id),
      emails: emails.filter((email) => email.deal_id === deal.id)
    })
  );

  return { deals, source: "supabase" };
}

export async function getDealById(dealId: string): Promise<DealDetailResult> {
  const supabase = await getSupabaseServerClient();

  if (!supabase || !isSupabaseConfigured()) {
    const mockDeal = mockDeals.find((deal) => deal.id === dealId) ?? getMockDeal(dealId);
    return { deal: mockDeal, source: "demo" };
  }

  const user = await getCurrentUser();

  if (!user) {
    notFound();
  }

  const { data: dealRow, error } = await supabase
    .from("deals")
    .select("*")
    .eq("id", dealId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !dealRow) {
    notFound();
  }

  const [partiesResult, documentsResult, reviewsResult, tasksResult, emailsResult] = await Promise.all([
    supabase.from("deal_parties").select("*").eq("deal_id", dealId),
    supabase.from("documents").select("*").eq("deal_id", dealId),
    supabase.from("ai_reviews").select("*").eq("deal_id", dealId),
    supabase.from("tasks").select("*").eq("deal_id", dealId),
    supabase.from("email_drafts").select("*").eq("deal_id", dealId)
  ]);

  return {
    deal: toDeal(dealRow as DealRow, {
      parties: (partiesResult.data ?? []) as DealPartyRow[],
      documents: (documentsResult.data ?? []) as DocumentRow[],
      reviews: (reviewsResult.data ?? []) as ReviewRow[],
      tasks: (tasksResult.data ?? []) as TaskRow[],
      emails: (emailsResult.data ?? []) as EmailRow[]
    }),
    source: "supabase"
  };
}

export async function createDeal(input: CreateDealInput) {
  const supabase = await getSupabaseServerClient();

  if (!supabase || !isSupabaseConfigured()) {
    return { success: false as const, message: "Supabase is not configured yet. Add your env vars to create persistent deals." };
  }

  const user = await getCurrentUser();

  if (!user) {
    return { success: false as const, message: "You must be signed in to create a deal." };
  }

  const { data: insertedDeal, error: dealError } = await supabase
    .from("deals")
    .insert({
      user_id: user.id,
      property_address: input.propertyAddress,
      deal_type: input.dealType,
      side: input.side,
      status: input.status,
      purchase_price: input.purchasePrice ?? null,
      deposit_amount: input.depositAmount ?? null,
      offer_date: input.offerDate ?? null,
      subject_removal_date: input.subjectRemovalDate ?? null,
      completion_date: input.completionDate ?? null,
      possession_date: input.possessionDate ?? null,
      adjustment_date: input.adjustmentDate ?? null
    })
    .select("id")
    .single();

  if (dealError || !insertedDeal) {
    return { success: false as const, message: dealError?.message ?? "Could not create the deal." };
  }

  if (input.clientNames.length > 0) {
    const { error: partiesError } = await supabase.from("deal_parties").insert(
      input.clientNames.map((name) => ({
        deal_id: insertedDeal.id,
        role: input.side,
        name
      }))
    );

    if (partiesError) {
      return { success: false as const, message: partiesError.message };
    }
  }

  const checklist = buildDefaultChecklist(input);
  const timeline = buildDefaultTimeline(input);
  const tasksToInsert = [...checklist, ...timeline].map((task) => ({
    deal_id: insertedDeal.id,
    title: task.title,
    description: task.description,
    task_kind: task.kind ?? (checklist.some((item) => item.id === task.id) ? "checklist" : "timeline"),
    due_date: task.dueDate,
    status: task.status,
    priority: task.priority
  }));

  const { error: tasksError } = await supabase.from("tasks").insert(tasksToInsert);

  if (tasksError) {
    return { success: false as const, message: tasksError.message };
  }

  return { success: true as const, dealId: insertedDeal.id };
}

function sanitizeFileName(fileName: string) {
  return fileName.replace(/[^a-zA-Z0-9._-]/g, "-");
}

export async function uploadDealDocument(input: UploadDealDocumentInput) {
  const supabase = await getSupabaseServerClient();
  const admin = getSupabaseAdminClient();

  if (!supabase || !admin || !isSupabaseConfigured()) {
    return {
      success: false as const,
      message: "Supabase auth/storage is not fully configured yet. Add your env vars before uploading persistent documents."
    };
  }

  const user = await getCurrentUser();

  if (!user) {
    return {
      success: false as const,
      message: "You must be signed in to upload a document."
    };
  }

  const { data: ownedDeal } = await supabase
    .from("deals")
    .select("id")
    .eq("id", input.dealId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (!ownedDeal) {
    return {
      success: false as const,
      message: "This deal could not be found for the current user."
    };
  }

  const safeName = sanitizeFileName(input.fileName);
  const storagePath = `${input.dealId}/${Date.now()}-${safeName}`;
  const bucket = process.env.SUPABASE_STORAGE_BUCKET ?? "deal-documents";

  const { error: storageError } = await admin.storage
    .from(bucket)
    .upload(storagePath, input.fileBuffer, {
      contentType: input.mimeType,
      upsert: false
    });

  if (storageError) {
    return {
      success: false as const,
      message: storageError.message
    };
  }

  const { error: insertError } = await supabase.from("documents").insert({
    deal_id: input.dealId,
    file_name: input.fileName,
    file_type: input.fileType,
    storage_path: storagePath,
    extracted_text: null
  });

  if (insertError) {
    await admin.storage.from(bucket).remove([storagePath]);

    return {
      success: false as const,
      message: insertError.message
    };
  }

  return {
    success: true as const,
    storagePath
  };
}
