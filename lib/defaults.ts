import { DealType, TaskStatus, TimelineTask } from "@/lib/types";

type DefaultTaskInput = {
  dealType: DealType;
  offerDate?: string;
  subjectRemovalDate?: string;
  completionDate?: string;
  possessionDate?: string;
  adjustmentDate?: string;
};

function addDays(dateString: string, days: number) {
  const date = new Date(`${dateString}T12:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString();
}

function normalizeDueDate(dateString?: string) {
  return dateString ? `${dateString}T12:00:00.000Z` : new Date().toISOString();
}

function createTask(
  id: string,
  title: string,
  description: string,
  dueDate: string,
  priority: "low" | "medium" | "high",
  status: TaskStatus = "upcoming"
): TimelineTask {
  return {
    id,
    title,
    description,
    dueDate,
    priority,
    status
  };
}

export function buildDefaultChecklist(input: DefaultTaskInput): TimelineTask[] {
  const shared = [
    createTask("check-1", "Confirm agency disclosure complete", "Retain signed agency disclosure documents in the file.", normalizeDueDate(input.offerDate), "high"),
    createTask("check-2", "Confirm remuneration disclosure", "Verify commission or remuneration disclosure is complete where required.", normalizeDueDate(input.offerDate), "medium"),
    createTask("check-3", "Confirm FINTRAC", "Verify identity collection and record-keeping requirements are satisfied.", normalizeDueDate(input.offerDate), "high"),
    createTask("check-4", "Send accepted offer to lawyer", "Share the accepted offer and contact details with the lawyer or conveyancer.", normalizeDueDate(input.completionDate ?? input.offerDate), "medium"),
    createTask("check-5", "Confirm keys and possession logistics", "Review possession timing, keys, building access, and any move-in procedures.", normalizeDueDate(input.possessionDate ?? input.completionDate), "medium")
  ];

  if (input.dealType === "condo/strata" || input.dealType === "townhome") {
    shared.splice(
      3,
      0,
      createTask("check-6", "Review strata documents", "Confirm minutes, bylaws, financials, Form B, and any strata review conditions are addressed.", normalizeDueDate(input.subjectRemovalDate ?? input.offerDate), "high")
    );
  }

  if (input.dealType === "tenanted property") {
    shared.push(
      createTask("check-7", "Confirm tenancy documentation", "Review tenancy wording, notices, and tenant information before proceeding.", normalizeDueDate(input.subjectRemovalDate ?? input.offerDate), "high")
    );
  }

  if (input.dealType === "new construction") {
    shared.push(
      createTask("check-8", "Review GST and disclosure statements", "Confirm GST treatment and new-construction disclosures are addressed in the file.", normalizeDueDate(input.subjectRemovalDate ?? input.offerDate), "high")
    );
  }

  return shared;
}

export function buildDefaultTimeline(input: DefaultTaskInput): TimelineTask[] {
  const offerReference = input.offerDate ? addDays(input.offerDate, 1) : new Date().toISOString();

  return [
    createTask("time-1", "Deposit deadline", "Confirm deposit due date and verify receipt into trust or as instructed.", offerReference, "high"),
    createTask("time-2", "Subject removal", "Track subject satisfaction, supporting documents, and signed removal paperwork.", normalizeDueDate(input.subjectRemovalDate ?? input.offerDate), "high"),
    createTask("time-3", "Lawyer introduction", "Introduce the client to the lawyer or conveyancer and share the contract package.", input.offerDate ? addDays(input.offerDate, 2) : new Date().toISOString(), "medium"),
    createTask("time-4", "Completion", "Confirm funds, conveyancing coordination, and final closing readiness.", normalizeDueDate(input.completionDate ?? input.offerDate), "high"),
    createTask("time-5", "Possession", "Review access details, key handoff, and occupancy timing.", normalizeDueDate(input.possessionDate ?? input.completionDate), "high"),
    createTask("time-6", "Adjustment", "Confirm adjustment statements and final closing details are accounted for.", normalizeDueDate(input.adjustmentDate ?? input.completionDate), "medium")
  ];
}
