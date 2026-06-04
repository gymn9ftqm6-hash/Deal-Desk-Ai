import { NextResponse } from "next/server";
import { generateChecklist } from "@/lib/ai/service";

export async function POST(request: Request) {
  const body = (await request.json()) as { dealType?: string };
  const tasks = await generateChecklist(body.dealType ?? "condo/strata");

  return NextResponse.json({
    mode: process.env.OPENAI_API_KEY ? "openai-ready" : "mock",
    disclaimer:
      "Checklist items are drafts for transaction coordination. Confirm brokerage, legal, and contract-specific requirements before use.",
    tasks
  });
}
