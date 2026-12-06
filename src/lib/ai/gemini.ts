import {
  buildSharedTutorSystemPrompt,
  buildTutorUserPrompt,
  resolveLessonRecommendation,
} from "./prompts";
import type { HybridTutorRequest, HybridTutorResult } from "./types";

const GEMINI_TIMEOUT_MS = 12_000;

export type GeminiErrorCode =
  | "MISSING_API_KEY"
  | "TIMEOUT"
  | "RATE_LIMITED"
  | "API_ERROR"
  | "INVALID_RESPONSE"
  | "NETWORK_ERROR";

export class GeminiTutorError extends Error {
  code: GeminiErrorCode;
  constructor(code: GeminiErrorCode, message: string) {
    super(message);
    this.code = code;
  }
}

export function getConfiguredGeminiModel(): string {
  return process.env.GEMINI_MODEL || "gemini-2.0-flash";
}

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 0);
}

export async function callGeminiTutor(req: HybridTutorRequest): Promise<HybridTutorResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new GeminiTutorError("MISSING_API_KEY", "GEMINI_API_KEY is not configured on the server.");
  }

  const model = getConfiguredGeminiModel();
  const systemPrompt = buildSharedTutorSystemPrompt(req, false);
  const userPrompt = buildTutorUserPrompt(req);

  // Build multi-turn conversation context (last 8 messages max)
  const historyContents = (req.history ?? []).slice(-8).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS);

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [
            ...historyContents,
            { role: "user", parts: [{ text: userPrompt }] },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 800,
          },
        }),
      }
    );

    if (res.status === 429) {
      throw new GeminiTutorError("RATE_LIMITED", "Gemini API rate limit reached (HTTP 429).");
    }

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new GeminiTutorError(
        "API_ERROR",
        `Gemini API returned HTTP ${res.status}: ${errText.slice(0, 160)}`
      );
    }

    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };

    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!reply) {
      throw new GeminiTutorError("INVALID_RESPONSE", "Gemini returned an empty or invalid response.");
    }

    const rec = resolveLessonRecommendation(req);
    return {
      reply,
      source: "GEMINI",
      modelName: model,
      isFallback: false,
      ...rec,
    };
  } catch (err) {
    if (err instanceof GeminiTutorError) throw err;
    if (err instanceof Error && err.name === "AbortError") {
      throw new GeminiTutorError("TIMEOUT", "Gemini API request timed out after 12s.");
    }
    throw new GeminiTutorError(
      "NETWORK_ERROR",
      err instanceof Error ? err.message : "Network error reaching Gemini API."
    );
  } finally {
    clearTimeout(timer);
  }
}
