import { NextResponse } from "next/server";
import { generateEmailDraft } from "@/lib/ai/service";

export async function POST(request: Request) {
  const body = (await request.json()) as { emailType?: string; dealId?: string };
  const draft = await generateEmailDraft({
    emailType: body.emailType ?? "accepted offer summary to buyer",
    dealId: body.dealId
  });

  return NextResponse.json({
    mode: process.env.OPENAI_API_KEY ? "openai-ready" : "mock",
    disclaimer:
      "Email content is a draft only. Review all wording, recipients, facts, and brokerage requirements before sending.",
    draft
  });
}
