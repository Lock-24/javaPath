import { NextRequest, NextResponse } from "next/server";
import { callGeminiTutor, GeminiTutorError } from "@/lib/ai/gemini";
import { withServerTiming } from "@/lib/perf-server";
import type { HybridTutorRequest } from "@/lib/ai/types";


export async function POST(req: NextRequest) {
  return withServerTiming("api/ai-tutor#POST", async () => {
    try {
      const body = (await req.json()) as HybridTutorRequest;
      if (!body.message || typeof body.message !== "string") {
        return NextResponse.json({ error: "Message is required." }, { status: 400 });
      }

      const result = await callGeminiTutor(body);
      return NextResponse.json(result);
    } catch (err) {
      if (err instanceof GeminiTutorError) {
        const status =
          err.code === "RATE_LIMITED"
            ? 429
            : err.code === "MISSING_API_KEY"
              ? 503
              : 502;
        return NextResponse.json(
          { error: err.message, code: err.code },
          { status }
        );
      }
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Gemini service error", code: "API_ERROR" },
        { status: 500 }
      );
    }
  });
}
