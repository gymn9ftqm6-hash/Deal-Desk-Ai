import { NextResponse } from "next/server";
import { reviewContract } from "@/lib/ai/service";

export async function POST() {
  const flags = await reviewContract();

  return NextResponse.json({
    mode: process.env.OPENAI_API_KEY ? "openai-ready" : "mock",
    disclaimer:
      "Potential issues only. Review recommended with the Realtor, managing broker, and/or lawyer before relying on this output.",
    flags
  });
}
