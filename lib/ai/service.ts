import { AI_DISCLAIMER } from "@/lib/ai/prompts";
import { mockDeals, mockExtractedDealData } from "@/lib/mock-data";
import { ExtractedDealData, ReviewFlag, TimelineTask } from "@/lib/types";

type GenerateEmailInput = {
  emailType: string;
  dealId?: string;
};

export async function extractDealData(documentText: string): Promise<ExtractedDealData> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return {
      ...mockExtractedDealData,
      gstNotes: documentText ? mockExtractedDealData.gstNotes : "No document text supplied. Review recommended."
    };
  }

  return mockExtractedDealData;
}

export async function reviewContract(): Promise<ReviewFlag[]> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return mockDeals[0].reviewFlags;
  }

  return mockDeals[0].reviewFlags;
}

export async function generateChecklist(dealType: string): Promise<TimelineTask[]> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return mockDeals.find((deal) => deal.dealType === dealType)?.checklist ?? mockDeals[0].checklist;
  }

  return mockDeals[0].checklist;
}

export async function generateEmailDraft({ emailType, dealId }: GenerateEmailInput) {
  const apiKey = process.env.OPENAI_API_KEY;
  const deal = mockDeals.find((item) => item.id === dealId) ?? mockDeals[0];
  const existing = deal.emails.find((item) => item.templateType === emailType);

  if (!apiKey) {
    return (
      existing ?? {
        id: "draft-generated",
        templateType: emailType,
        subject: `${emailType} | ${deal.propertyAddress}`,
        body: `Hello,\n\nThis is a draft ${emailType} for ${deal.propertyAddress}.\n\n${AI_DISCLAIMER}`
      }
    );
  }

  return (
    existing ?? {
      id: "draft-generated",
      templateType: emailType,
      subject: `${emailType} | ${deal.propertyAddress}`,
      body: `Hello,\n\nThis is a draft ${emailType} for ${deal.propertyAddress}.\n\n${AI_DISCLAIMER}`
    }
  );
}
