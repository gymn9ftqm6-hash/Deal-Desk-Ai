import { NextResponse } from "next/server";
import { extractDealData } from "@/lib/ai/service";

export async function POST(request: Request) {
  const body = (await request.json()) as { documentText?: string };
  const data = await extractDealData(body.documentText ?? "");

  return NextResponse.json({
    mode: process.env.OPENAI_API_KEY ? "openai-ready" : "mock",
    disclaimer:
      "AI outputs are drafts only. Review with the Realtor, managing broker, or lawyer before use. This app does not provide legal advice.",
    data
  });
}
