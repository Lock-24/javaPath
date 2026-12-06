import { NextResponse } from "next/server";
import { getConfiguredGeminiModel, isGeminiConfigured } from "@/lib/ai/gemini";
import { withServerTiming } from "@/lib/perf-server";


export async function GET() {
  return withServerTiming("api/ai-tutor/status#GET", async () => {
    const configured = isGeminiConfigured();
    return NextResponse.json({
      geminiConfigured: configured,
      model: getConfiguredGeminiModel(),
      status: configured ? "available" : "unconfigured",
    });
  });
}
