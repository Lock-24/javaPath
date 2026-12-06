import { NextResponse } from "next/server";
import { getConfiguredGeminiModel, isGeminiConfigured } from "@/lib/ai/gemini";

export async function GET() {
  const configured = isGeminiConfigured();
  return NextResponse.json({
    geminiConfigured: configured,
    model: getConfiguredGeminiModel(),
    status: configured ? "available" : "unconfigured",
  });
}
