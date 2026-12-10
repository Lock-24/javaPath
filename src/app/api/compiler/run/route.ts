import { NextRequest, NextResponse } from "next/server";
import { getSandboxCapabilities, runJavaCode } from "@/lib/java-runner";
import { withServerTiming } from "@/lib/perf-server";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_RUNS = 45;
const clientBuckets = new Map<string, { windowStart: number; count: number }>();

function checkRunRateLimit(req: NextRequest): boolean {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "local";
  const now = Date.now();
  const entry = clientBuckets.get(ip);
  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    clientBuckets.set(ip, { windowStart: now, count: 1 });
    return true;
  }
  if (entry.count >= RATE_MAX_RUNS) return false;
  entry.count += 1;
  return true;
}

export async function GET() {
  return withServerTiming("api/compiler/run#GET", async () => {
    return NextResponse.json(getSandboxCapabilities());
  });
}

export async function POST(req: NextRequest) {
  return withServerTiming("api/compiler/run#POST", async () => {
    try {
      if (!checkRunRateLimit(req)) {
        return NextResponse.json(
          { error: "Too many code executions. Please wait a moment before running again." },
          { status: 429 }
        );
      }

      const body = (await req.json()) as { code?: unknown; stdin?: unknown };
      if (!body.code || typeof body.code !== "string" || !body.code.trim()) {
        return NextResponse.json({ error: "Java source code is required." }, { status: 400 });
      }
      if (body.code.length > 50_000) {
        return NextResponse.json({ error: "Source code exceeds 50KB limit." }, { status: 413 });
      }
      if (body.stdin !== undefined && typeof body.stdin !== "string") {
        return NextResponse.json({ error: "Standard input must be a string." }, { status: 400 });
      }
      if (typeof body.stdin === "string" && body.stdin.length > 32_768) {
        return NextResponse.json({ error: "Standard input exceeds 32KB limit." }, { status: 413 });
      }

      const result = await runJavaCode(body.code, body.stdin ?? "");
      return NextResponse.json(result);
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Compiler service error" },
        { status: 500 }
      );
    }
  });
}
