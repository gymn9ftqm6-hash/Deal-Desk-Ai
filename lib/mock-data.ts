import { Deal, ExtractedDealData, ReviewFlag, TimelineTask } from "@/lib/types";

const sharedDisclaimer =
  "AI-generated information is a draft only. Confirm details with the Realtor, managing broker, and/or lawyer before use.";

const sampleFlags: ReviewFlag[] = [
  {
    id: "flag-1",
    severity: "high",
    issue: "Missing subject removal date",
    whyItMatters: "A missing subject removal deadline can create confusion around when conditions must be satisfied or waived.",
    suggestedNextStep: "Confirm the intended date in the accepted offer and update the transaction record before relying on the timeline.",
    disclaimer: sharedDisclaimer
  },
  {
    id: "flag-2",
    severity: "medium",
    issue: "GST not clearly addressed",
    whyItMatters: "Unclear GST language may affect closing adjustments and client expectations.",
    suggestedNextStep: "Review GST wording with the Realtor and confirm whether the purchase price includes GST or if it is additional.",
    disclaimer: sharedDisclaimer
  },
  {
    id: "flag-3",
    severity: "medium",
    issue: "Strata document review should be confirmed",
    whyItMatters: "For strata transactions, buyers often need time to review minutes, bylaws, financials, and Form B information.",
    suggestedNextStep: "Confirm the deal includes an appropriate strata document review process and add a checklist task if needed.",
    disclaimer: sharedDisclaimer
  }
];

const checklist: TimelineTask[] = [
  {
    id: "task-1",
    title: "Confirm agency disclosure complete",
    description: "Review agency disclosure and retain signed copy in the file.",
    dueDate: "2026-05-13",
    status: "completed",
    priority: "high"
  },
  {
    id: "task-2",
    title: "Confirm FINTRAC",
    description: "Verify identity documents and record keeping are complete.",
    dueDate: "2026-05-13",
    status: "upcoming",
    priority: "high"
  },
  {
    id: "task-3",
    title: "Collect subject removal",
    description: "Track financing, inspection, insurance, and strata review subjects.",
    dueDate: "2026-05-18",
    status: "upcoming",
    priority: "high"
  },
  {
    id: "task-4",
    title: "Send accepted offer to lawyer",
    description: "Send a clean accepted offer package and party contact details.",
    dueDate: "2026-05-19",
    status: "upcoming",
    priority: "medium"
  }
];

const timeline: TimelineTask[] = [
  {
    id: "time-1",
    title: "Deposit deadline",
    description: "Confirm deposit received and receipted.",
    dueDate: "2026-05-13",
    status: "overdue",
    priority: "high"
  },
  {
    id: "time-2",
    title: "Subject removal",
    description: "Review outstanding conditions and signed removal form.",
    dueDate: "2026-05-18",
    status: "upcoming",
    priority: "high"
  },
  {
    id: "time-3",
    title: "Lawyer intro",
    description: "Introduce buyer to conveyancer and share contract package.",
    dueDate: "2026-05-19",
    status: "upcoming",
    priority: "medium"
  },
  {
    id: "time-4",
    title: "Completion",
    description: "Check lender, lawyer, and completion-day readiness.",
    dueDate: "2026-06-28",
    status: "upcoming",
    priority: "high"
  }
];

export const mockDeals: Deal[] = [
  {
    id: "deal-101",
    clientNames: ["Mia Chen", "Ethan Chen"],
    propertyAddress: "2108 1328 W Pender St, Vancouver, BC",
    dealType: "condo/strata",
    side: "buyer",
    status: "subjects",
    purchasePrice: 948000,
    depositAmount: 45000,
    offerDate: "2026-05-12",
    subjectRemovalDate: "2026-05-18",
    completionDate: "2026-06-28",
    possessionDate: "2026-06-29",
    adjustmentDate: "2026-06-28",
    missingPaperwork: ["Strata meeting minutes", "Buyer rescission disclosure"],
    warnings: ["Deposit deadline wording should be confirmed", "GST wording requires review"],
    nextActions: ["Request Form B and strata package", "Draft lawyer introduction email"],
    includedItems: ["Kitchen appliances", "Window coverings"],
    excludedItems: ["Dining room light fixture"],
    subjectClauses: ["Financing", "Inspection", "Insurance", "Strata document review"],
    tenancyDetails: "Vacant possession expected on completion.",
    gstNotes: "GST wording not clearly stated in uploaded draft.",
    strataNotes: "Strata documents partially received. Review recommended before subject removal.",
    parties: [
      { id: "party-1", role: "buyer", name: "Mia Chen", email: "mia@example.com", phone: "604-555-0181" },
      { id: "party-2", role: "buyer", name: "Ethan Chen", email: "ethan@example.com", phone: "604-555-0182" },
      { id: "party-3", role: "lawyer", name: "Harper Law", email: "closings@harperlaw.ca", phone: "604-555-0191" }
    ],
    documents: [
      {
        id: "doc-1",
        dealId: "deal-101",
        fileName: "Accepted-Offer.pdf",
        fileType: "Contract of Purchase and Sale",
        storagePath: "deal-101/accepted-offer.pdf",
        extractedText: "Contract text placeholder",
        uploadedAt: "2026-05-12T19:00:00.000Z"
      },
      {
        id: "doc-2",
        dealId: "deal-101",
        fileName: "MLS-Sheet.pdf",
        fileType: "MLS sheet",
        storagePath: "deal-101/mls-sheet.pdf",
        uploadedAt: "2026-05-12T19:05:00.000Z"
      }
    ],
    reviewFlags: sampleFlags,
    checklist,
    timeline,
    emails: [
      {
        id: "email-1",
        templateType: "intro to lawyer",
        subject: "Accepted Offer Introduction | 1328 W Pender St",
        body:
          "Hello Harper Law,\n\nPlease find the accepted offer package for 2108 1328 W Pender St attached. The buyer clients are Mia Chen and Ethan Chen. Completion is scheduled for June 28, 2026, with possession June 29, 2026.\n\nPlease let us know what additional information you need.\n\nThis draft should be reviewed by the Realtor before sending."
      }
    ]
  },
  {
    id: "deal-102",
    clientNames: ["Noah Patel"],
    propertyAddress: "4821 Cedar Ridge Rd, Nanaimo, BC",
    dealType: "detached house",
    side: "seller",
    status: "closing",
    purchasePrice: 1195000,
    depositAmount: 60000,
    offerDate: "2026-05-02",
    subjectRemovalDate: "2026-05-07",
    completionDate: "2026-06-14",
    possessionDate: "2026-06-15",
    adjustmentDate: "2026-06-14",
    missingPaperwork: ["Commission instructions"],
    warnings: ["Conveyance package still needs final review"],
    nextActions: ["Send possession reminder", "Confirm key release logistics"],
    includedItems: ["Pool equipment", "Garden shed"],
    excludedItems: [],
    subjectClauses: ["Subject-free offer"],
    gstNotes: "GST not applicable based on current draft summary.",
    parties: [{ id: "party-4", role: "seller", name: "Noah Patel", email: "noah@example.com" }],
    documents: [],
    reviewFlags: [
      {
        id: "flag-4",
        severity: "low",
        issue: "Commission/remuneration disclosure reminder",
        whyItMatters: "File compliance may require confirmation that remuneration disclosure is complete.",
        suggestedNextStep: "Review the brokerage checklist and confirm the disclosure is in the file.",
        disclaimer: sharedDisclaimer
      }
    ],
    checklist,
    timeline,
    emails: [
      {
        id: "email-2",
        templateType: "possession reminder",
        subject: "Possession Reminder | 4821 Cedar Ridge Rd",
        body:
          "Hello Noah,\n\nThis is a draft reminder that possession is scheduled for June 15, 2026. Please confirm final moving logistics, utility transfers, and key arrangements with your Realtor.\n\nPlease review this draft before use."
      }
    ]
  }
];

export function getMockDeal(dealId: string) {
  return mockDeals.find((deal) => deal.id === dealId) ?? mockDeals[0];
}

export const mockExtractedDealData: ExtractedDealData = {
  buyerNames: ["Mia Chen", "Ethan Chen"],
  sellerNames: ["Seller Name Placeholder"],
  propertyAddress: "2108 1328 W Pender St, Vancouver, BC",
  purchasePrice: "948000",
  deposit: "45000",
  includedItems: ["Kitchen appliances", "Window coverings"],
  excludedItems: ["Dining room light fixture"],
  subjectClauses: ["Financing", "Inspection", "Insurance", "Strata document review"],
  dates: {
    offerDate: "2026-05-12",
    subjectRemovalDate: "2026-05-18",
    completionDate: "2026-06-28",
    possessionDate: "2026-06-29",
    adjustmentDate: "2026-06-28"
  },
  tenancyDetails: "Vacant possession expected on completion.",
  gstNotes: "Review GST wording in final accepted contract.",
  strataNotes: "Minutes and Form B requested; further review recommended.",
  lawyerDetails: "Harper Law, closings@harperlaw.ca"
};
